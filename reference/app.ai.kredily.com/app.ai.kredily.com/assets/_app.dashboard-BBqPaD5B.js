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
    n as s,
    s as c
} from "./client-CDgxSnfv.js";
import {
    D as l,
    j as u,
    p as d,
    t as f,
    y as p
} from "./useAuth-DkEkuI-s.js";
import {
    n as m
} from "./OrgLocaleProvider-DNA7X0rP.js";
import {
    n as h
} from "./Toast-3fL0CG5X.js";
import "./ui-DNbO7hJK.js";
import {
    a as g,
    n as _
} from "./flags-cTElMGO7.js";
import "./flags-NQsAO1qb.js";
import {
    _ as v,
    d as y,
    f as b,
    h as x,
    m as S,
    o as C,
    r as w,
    s as T
} from "./schemas-0EXweDvc.js";
import {
    n as E,
    r as D
} from "./anchors-4hyAoLnb.js";
import {
    I as ee,
    Y as te,
    j as O,
    n as ne,
    r as k
} from "./api-J6LtgQA3.js";
import {
    $n as A,
    Bn as re,
    Fn as j,
    Hn as ie,
    Jn as ae,
    Kn as oe,
    Un as se,
    Vn as ce,
    Wn as le,
    Xn as ue,
    Yn as de,
    ar as M,
    ca as N,
    cr as P,
    fr as fe,
    ir as F,
    lr as pe,
    mt as I,
    or as me,
    pt as L,
    qn as he,
    ut as ge,
    wi as R
} from "./index-BxvwRR6o.js";
import {
    t as z
} from "./_app.dashboard-C1YCwYRZ.js";
import {
    a as _e,
    n as ve,
    o as ye
} from "./activation-DwKKCpmM.js";
import {
    p as B
} from "./hooks-BR6DqM2E.js";
import {
    i as V
} from "./nudges-BaS3_D3b.js";
var H = b({
        name: x(),
        logo: x().nullable()
    }),
    be = b({
        company_name: x(),
        company_logo: x().nullable(),
        company_domain: x(),
        employee_name: x(),
        employee_logo: x().nullable(),
        employee_designation: x().nullable(),
        employee_department: x().nullable(),
        role: x(),
        role_display: x(),
        is_admin: T(),
        is_indian_company: T(),
        total_employees: y(),
        app_settings: S(x(), T()),
        addons: S(x(), T()).default({})
    }),
    U = b({
        present_count: y(),
        absent_count: y(),
        leave_count: y(),
        late_count: y(),
        total_count: y(),
        present_list: C(H),
        absent_list: C(H),
        leave_list: C(H),
        late_list: C(H)
    }),
    xe = b({
        id: y(),
        message: x(),
        type: x().nullable(),
        created_on: x()
    }),
    Se = b({
        clocked_in: T(),
        time_in: x().nullable(),
        shift_start_time: x().nullable().optional(),
        shift_end_time: x().nullable().optional(),
        selfie_required: T().optional(),
        show_clock_in: T().optional()
    });
b({
    present_days: y(),
    absent_days: y(),
    leave_days: y(),
    total_days: y(),
    late_check_count: y(),
    early_check_out_count: y(),
    salary_earned: y()
});
var Ce = b({
        kpis: b({
            on_leave_today: y(),
            total_active: y(),
            pending_approvals: y(),
            avg_presence_month: y().nullable(),
            anomalies_month: y(),
            attrition_30d_pct: y().optional(),
            attrition_12m_pct: y().optional()
        }),
        att_snapshot: b({
            present: y(),
            absent: y(),
            on_leave: y(),
            total: y()
        }),
        recent_checkins: C(b({
            employee_uu: x(),
            name: x(),
            logo: x().nullable(),
            at: x().nullable(),
            location: x().nullable()
        })),
        pending_actions: C(b({
            type: x(),
            label: x(),
            count: y(),
            sub: x(),
            href: x().optional()
        })),
        payroll_countdown: b({
            days_left: y(),
            message: x()
        }).nullable(),
        headcount_trend: C(b({
            year: y(),
            month: y(),
            value: y().nullable()
        })).optional(),
        payroll_spend_trend: C(b({
            year: y(),
            month: y(),
            value: y().nullable()
        })).optional(),
        payroll_current_cycle: b({
            year: y(),
            month: y(),
            net: y().nullable(),
            gross: y().nullable()
        }).nullable().optional(),
        compliance: b({
            score: y().nullable(),
            overall_status: x().nullable(),
            attention_areas: C(x()),
            scored_areas: C(x()).optional()
        }).nullable().optional(),
        ai_insight: b({
            text: x(),
            cta_label: x().nullable(),
            cta_href: x().nullable()
        }).nullable(),
        payroll_visible: T().optional()
    }),
    we = b({
        org_kpis: b({
            headcount: y(),
            avg_presence_month: y().nullable(),
            open_positions: y().nullable(),
            attrition_30d_pct: y()
        }),
        dept_breakdown: C(b({
            dept: x(),
            headcount: y(),
            present: y(),
            absent: y(),
            on_leave: y(),
            presence_pct: y()
        })),
        headcount_trend: C(b({
            year: y(),
            month: y(),
            value: y().nullable()
        })).optional(),
        payroll_spend_trend: C(b({
            year: y(),
            month: y(),
            value: y().nullable()
        })).optional(),
        payroll_current_cycle: b({
            year: y(),
            month: y(),
            net: y().nullable(),
            gross: y().nullable()
        }).nullable().optional(),
        compliance: b({
            score: y().nullable(),
            overall_status: x().nullable(),
            attention_areas: C(x()),
            scored_areas: C(x()).optional(),
            areas: C(b({
                area: x(),
                status: x(),
                checked: y(),
                summary: x()
            })).optional()
        }).nullable().optional(),
        recent_activity: C(b({
            icon: x().default(`↻`),
            title: x(),
            meta: x(),
            time: x()
        })).optional(),
        ai_insight: v().nullable()
    }),
    Te = b({
        team_snapshot: b({
            present: y(),
            absent: y(),
            on_leave: y(),
            wfh: y(),
            total: y()
        }),
        pending_approvals: y(),
        team_members: C(b({
            employee_uu: x(),
            name: x(),
            logo: x().nullable(),
            status: w([`present`, `absent`, `leave`, `wfh`]),
            checkin_at: x().nullable()
        }))
    }),
    Ee = b({
        stats: b({
            days_present_month: y(),
            leave_balance_total: y(),
            pending_actions_count: y()
        }),
        leave_balance: C(b({
            type: x(),
            balance: y(),
            total: y().nullable(),
            accrued: y().optional(),
            availed: y().optional(),
            carry_forward: y().default(0)
        })),
        pending_actions: C(b({
            id: x(),
            type: x(),
            description: x(),
            href: x()
        })),
        ai_insight: v().nullable()
    }),
    De = b({
        birthdays: C(b({
            name: x(),
            logo: x().nullable(),
            date: x(),
            in_days: y()
        })),
        anniversaries: C(b({
            name: x(),
            logo: x().nullable(),
            date: x(),
            in_days: y(),
            years: y().nullable()
        })),
        holidays: C(b({
            title: x(),
            date: x(),
            is_optional: T()
        }))
    }),
    Oe = b({
        shell: be,
        attendance: U,
        announcements: C(xe),
        clock_status: Se,
        events: De
    });

function W() {
    return o({
        queryKey: [`dashboard`, `bootstrap`],
        queryFn: async () => {
            let e = await s(`/kapi/v1/company/dashboard/bootstrap/`);
            return Oe.parse(e.data)
        },
        staleTime: 6e4,
        refetchInterval: e => e.state.status === `error` ? !1 : 6e4
    })
}
var G = r(),
    ke = {
        background: `linear-gradient(90deg, var(--surface-2,rgba(0,0,0,.06)) 25%, var(--surface-3,rgba(0,0,0,.10)) 50%, var(--surface-2,rgba(0,0,0,.06)) 75%)`,
        backgroundSize: `400% 100%`,
        animation: `das-shimmer 1.6s ease-in-out infinite`,
        borderRadius: 10
    };

function K({
    w: e = `100%`,
    h: t = 16,
    r: n = 10,
    style: r = {}
}) {
    return (0, G.jsx)(`div`, {
        style: {
            width: e,
            height: t,
            borderRadius: n,
            ...ke,
            ...r
        }
    })
}

function Ae() {
    return (0, G.jsxs)(`div`, {
        className: `role-panel active`,
        children: [(0, G.jsx)(`style`, {
            children: `@keyframes das-shimmer{0%{background-position:100% 0}100%{background-position:-100% 0}}`
        }), (0, G.jsxs)(`div`, {
            className: `das-layout`,
            children: [(0, G.jsxs)(`div`, {
                className: `das-main`,
                children: [(0, G.jsxs)(`div`, {
                    className: `das-greeting`,
                    children: [(0, G.jsx)(K, {
                        w: `40%`,
                        h: 28,
                        r: 8
                    }), (0, G.jsx)(K, {
                        w: `55%`,
                        h: 14,
                        r: 6,
                        style: {
                            marginTop: 8
                        }
                    })]
                }), (0, G.jsx)(K, {
                    h: 88,
                    r: 16,
                    style: {
                        marginTop: 4
                    }
                }), (0, G.jsx)(`div`, {
                    style: {
                        display: `grid`,
                        gridTemplateColumns: `repeat(5,1fr)`,
                        gap: 10,
                        marginTop: 4
                    },
                    children: [0, 1, 2, 3, 4].map(e => (0, G.jsxs)(`div`, {
                        style: {
                            background: `rgba(255,255,255,.55)`,
                            borderRadius: 14,
                            padding: `14px 16px`,
                            display: `flex`,
                            flexDirection: `column`,
                            gap: 8
                        },
                        children: [(0, G.jsx)(K, {
                            w: `60%`,
                            h: 11
                        }), (0, G.jsx)(K, {
                            w: `70%`,
                            h: 26
                        }), (0, G.jsx)(K, {
                            w: `50%`,
                            h: 10
                        })]
                    }, e))
                }), (0, G.jsxs)(`div`, {
                    style: {
                        background: `rgba(255,255,255,.55)`,
                        borderRadius: 16,
                        padding: `16px 18px`,
                        marginTop: 4
                    },
                    children: [(0, G.jsxs)(`div`, {
                        style: {
                            display: `flex`,
                            justifyContent: `space-between`,
                            marginBottom: 14
                        },
                        children: [(0, G.jsx)(K, {
                            w: `25%`,
                            h: 14
                        }), (0, G.jsx)(K, {
                            w: `15%`,
                            h: 14
                        })]
                    }), (0, G.jsx)(`div`, {
                        style: {
                            display: `grid`,
                            gridTemplateColumns: `repeat(4,1fr)`,
                            gap: 10,
                            marginBottom: 16
                        },
                        children: [0, 1, 2, 3].map(e => (0, G.jsxs)(`div`, {
                            style: {
                                display: `flex`,
                                flexDirection: `column`,
                                gap: 6
                            },
                            children: [(0, G.jsx)(K, {
                                w: `60%`,
                                h: 11
                            }), (0, G.jsx)(K, {
                                w: `40%`,
                                h: 28
                            })]
                        }, e))
                    }), (0, G.jsx)(`div`, {
                        style: {
                            display: `flex`,
                            gap: 10
                        },
                        children: [0, 1, 2, 3, 4].map(e => (0, G.jsxs)(`div`, {
                            style: {
                                display: `flex`,
                                alignItems: `center`,
                                gap: 8,
                                flex: 1
                            },
                            children: [(0, G.jsx)(K, {
                                w: 32,
                                h: 32,
                                r: 16
                            }), (0, G.jsx)(K, {
                                h: 12,
                                style: {
                                    flex: 1
                                }
                            })]
                        }, e))
                    })]
                })]
            }), (0, G.jsxs)(`div`, {
                className: `das-right`,
                children: [(0, G.jsxs)(`div`, {
                    className: `clock-widget`,
                    style: {
                        display: `flex`,
                        flexDirection: `column`,
                        gap: 10
                    },
                    children: [(0, G.jsx)(K, {
                        w: `40%`,
                        h: 12
                    }), (0, G.jsx)(K, {
                        h: 42,
                        r: 12
                    }), (0, G.jsx)(K, {
                        w: `60%`,
                        h: 11
                    })]
                }), (0, G.jsxs)(`div`, {
                    className: `side-panel`,
                    children: [(0, G.jsx)(K, {
                        w: `50%`,
                        h: 14,
                        style: {
                            marginBottom: 14
                        }
                    }), (0, G.jsx)(`div`, {
                        style: {
                            display: `flex`,
                            gap: 10
                        },
                        children: [0, 1].map(e => (0, G.jsxs)(`div`, {
                            style: {
                                minWidth: 180,
                                display: `flex`,
                                flexDirection: `column`,
                                gap: 6
                            },
                            children: [(0, G.jsx)(K, {
                                w: `80%`,
                                h: 13
                            }), (0, G.jsx)(K, {
                                w: `40%`,
                                h: 10
                            })]
                        }, e))
                    })]
                }), (0, G.jsxs)(`div`, {
                    className: `side-panel`,
                    children: [(0, G.jsx)(K, {
                        w: `45%`,
                        h: 14,
                        style: {
                            marginBottom: 14
                        }
                    }), [0, 1, 2].map(e => (0, G.jsxs)(`div`, {
                        style: {
                            display: `flex`,
                            gap: 10,
                            alignItems: `center`,
                            marginBottom: 12
                        },
                        children: [(0, G.jsx)(K, {
                            w: 32,
                            h: 32,
                            r: 16
                        }), (0, G.jsxs)(`div`, {
                            style: {
                                flex: 1,
                                display: `flex`,
                                flexDirection: `column`,
                                gap: 5
                            },
                            children: [(0, G.jsx)(K, {
                                w: `60%`,
                                h: 12
                            }), (0, G.jsx)(K, {
                                w: `40%`,
                                h: 10
                            })]
                        }), (0, G.jsx)(K, {
                            w: 50,
                            h: 12
                        })]
                    }, e))]
                }), (0, G.jsxs)(`div`, {
                    className: `side-panel`,
                    children: [(0, G.jsx)(K, {
                        w: `35%`,
                        h: 14,
                        style: {
                            marginBottom: 14
                        }
                    }), [0, 1, 2].map(e => (0, G.jsxs)(`div`, {
                        style: {
                            display: `flex`,
                            gap: 10,
                            alignItems: `center`,
                            marginBottom: 12
                        },
                        children: [(0, G.jsx)(K, {
                            w: 36,
                            h: 42,
                            r: 8
                        }), (0, G.jsxs)(`div`, {
                            style: {
                                flex: 1,
                                display: `flex`,
                                flexDirection: `column`,
                                gap: 5
                            },
                            children: [(0, G.jsx)(K, {
                                w: `55%`,
                                h: 12
                            }), (0, G.jsx)(K, {
                                w: `35%`,
                                h: 10
                            })]
                        })]
                    }, e))]
                })]
            })]
        })]
    })
}
var q = e(t(), 1);

function J() {
    let e = W();
    return {
        data: e.data ? .shell,
        isLoading: e.isLoading,
        error: e.error
    }
}

function je(e) {
    let t = W(),
        n = o({
            queryKey: [`dashboard`, `attendance`, e],
            queryFn: async () => {
                let t = await s(`/kapi/v1/company/dashboard/attendance/?date=${e}`);
                return U.parse(t.data)
            },
            staleTime: 6e4,
            enabled: !!e
        });
    return e ? {
        data: n.data,
        isLoading: n.isLoading,
        error: n.error
    } : {
        data: t.data ? .attendance,
        isLoading: t.isLoading,
        error: t.error
    }
}

function Me() {
    return o({
        queryKey: [`dashboard`, `admin`],
        queryFn: async () => {
            let e = await s(`/kapi/v1/company/dashboard/admin/`);
            return Ce.parse(e.data)
        },
        staleTime: 2 * 6e4
    })
}

function Ne() {
    let e = J(),
        t = je(),
        n = Me();
    return {
        isLoading: e.isLoading || t.isLoading,
        error: e.error ? ? t.error,
        data: e.data && t.data ? {
            employeeName: e.data.employee_name,
            totalEmployees: e.data.total_employees,
            isAdmin: e.data.is_admin,
            attendance: t.data,
            kpis: n.data ? .kpis ? ? null,
            recentCheckins: (n.data ? .recent_checkins ? ? []).map((e, t) => ({
                employeeId: e.employee_uu,
                name: e.name,
                avatarColor: t % 8,
                at: e.at ? ? ``,
                location: e.location ? ? `Office`
            })),
            pendingActions: n.data ? .pending_actions ? ? [],
            payrollCountdown: n.data ? .payroll_countdown ? ? null,
            headcountTrend: n.data ? .headcount_trend ? ? null,
            payrollSpendTrend: n.data ? .payroll_spend_trend ? ? null,
            payrollCurrentCycle: n.data ? .payroll_current_cycle ? ? null,
            compliance: n.data ? .compliance ? ? null,
            aiInsight: n.data ? .ai_insight ? ? null,
            payrollVisible: n.data ? .payroll_visible !== !1
        } : void 0
    }
}

function Pe(e, t) {
    let [n, r] = (0, q.useState)(() => {
        try {
            let n = window.localStorage.getItem(e);
            return n ? JSON.parse(n) : t
        } catch {
            return t
        }
    });
    return [n, (0, q.useCallback)(t => {
        try {
            let i = t instanceof Function ? t(n) : t;
            r(i), window.localStorage.setItem(e, JSON.stringify(i))
        } catch {}
    }, [e, n]), (0, q.useCallback)(() => {
        try {
            window.localStorage.removeItem(e), r(t)
        } catch {}
    }, [e, t])]
}
var Fe = [{
        icon: `📊`,
        label: `Attendance`,
        bg: `rgba(91,91,255,.1)`,
        nav: `/attendance`
    }, {
        icon: `🏖`,
        label: `Leave`,
        bg: `rgba(16,185,129,.1)`,
        nav: `/leave-request/employeeLeaves/`,
        adminNav: `/leave-request/viewLeaveStatus/`,
        external: !0
    }, {
        icon: `💰`,
        label: `Payroll`,
        bg: `rgba(234,179,8,.1)`,
        nav: `/payroll/declaration/`,
        external: !0
    }, {
        icon: `👥`,
        label: `Directory`,
        bg: `rgba(59,130,246,.1)`,
        nav: `/company/emp_list/`,
        external: !0
    }, {
        icon: `🏆`,
        label: `Performance`,
        bg: `rgba(239,68,68,.1)`,
        nav: `/performance_management/`,
        external: !0
    }, {
        icon: `🪪`,
        label: `ID Card`,
        bg: `rgba(107,114,128,.1)`,
        nav: `/stationery/id-card`,
        external: !0
    }, {
        icon: `🛡`,
        label: `Insurance`,
        bg: `rgba(14,165,233,.1)`,
        nav: `/insuranceb2b/`,
        external: !0,
        badge: `NEW`
    }, {
        icon: `🧾`,
        label: `Expense`,
        bg: `rgba(249,115,22,.1)`,
        nav: `/expense_management/`,
        external: !0,
        badge: `NEW`
    }, {
        icon: `💬`,
        label: `Konnect`,
        bg: `rgba(139,92,246,.1)`,
        nav: `/discussions/show_posts/`,
        external: !0
    }, {
        icon: `⏱`,
        label: `Timesheet`,
        bg: `rgba(20,184,166,.1)`,
        nav: `https://timesheet.kredily.com/timetracker`,
        external: !0,
        sso: !0
    }, {
        icon: `🛍`,
        label: `Bazaar`,
        bg: `rgba(236,72,153,.1)`,
        nav: `/bazaar/dashboard/`,
        external: !0,
        badge: `NEW`
    }, {
        icon: `⚙️`,
        label: `Setup Wizard`,
        bg: `rgba(107,114,128,.1)`,
        nav: `/setup_wizard/`,
        external: !0,
        adminOnly: !0
    }],
    Ie = {
        Leave: `/leave`,
        Payroll: `/payroll`,
        Directory: `/directory`,
        Insurance: `/insurance`,
        Performance: `/pms`,
        Expense: `/expense`,
        "ID Card": `/idstudio`,
        Konnect: `/peoplexp`,
        Bazaar: `/peoplexp`,
        Timesheet: `/timesheet`,
        "Setup Wizard": `/onboarding`
    },
    Le = Fe.slice(0, 10).map(e => e.label);

function Y({
    gridId: e = `mod-grid`
}) {
    let {
        user: t
    } = f(), n = i(), [r, a] = Pe(`qa-visible-${e}`, Le), [o, s] = (0, q.useState)(!1), c = t ? .actualRole === `admin` || !!t ? .isMultiCompany, l = ge(I(), L()), u = e => e.label !== `Expense` || l, d = Fe.filter(e => e.adminOnly && !c || !u(e) ? !1 : r.includes(e.label)).map(e => {
        let t = Ie[e.label];
        return t ? { ...e,
            nav: t,
            adminNav: void 0,
            external: !1,
            sso: !1
        } : e
    }), p = Fe.filter(e => !(e.adminOnly && !c) && u(e)), m = (e, t) => {
        a(n => t ? [...n, e] : n.filter(t => t !== e))
    }, h = e => {
        let t = c && e.adminNav ? e.adminNav : e.nav;
        if (e.sso) {
            let e = document.cookie.match(/csrftoken=([^;]*)/) ? .[1] ? ? ``;
            fetch(`/accounts/set_user_cookie/`, {
                method: `POST`,
                credentials: `include`,
                headers: {
                    "X-CSRFToken": e,
                    "Content-Type": `application/json`
                }
            }).finally(() => {
                setTimeout(() => window.open(t, `_blank`), 700)
            })
        } else e.external ? window.location.href = t : n({
            to: t
        })
    };
    return (0, G.jsxs)(G.Fragment, {
        children: [(0, G.jsxs)(`div`, {
            className: `side-panel`,
            children: [(0, G.jsxs)(`div`, {
                className: `side-panel-title`,
                children: [`⚡ Quick Access`, (0, G.jsxs)(`span`, {
                    style: {
                        marginLeft: `auto`,
                        display: `flex`,
                        alignItems: `center`,
                        gap: 4
                    },
                    children: [(0, G.jsx)(`span`, {
                        style: {
                            fontSize: 12,
                            color: `var(--ink-muted)`,
                            fontWeight: 400
                        },
                        children: `Customisable`
                    }), (0, G.jsx)(`button`, {
                        type: `button`,
                        className: `qa-gear`,
                        title: `Add or remove shortcuts`,
                        onClick: e => {
                            e.stopPropagation(), s(!0)
                        },
                        children: `⚙`
                    })]
                })]
            }), (0, G.jsx)(`div`, {
                className: `mod-grid`,
                id: e,
                ...e === `emp-mod-grid` ? E(`emp.quickAccess`) : {},
                children: d.map(e => (0, G.jsxs)(`div`, {
                    className: `mod-icon-btn`,
                    title: e.label,
                    role: `button`,
                    tabIndex: 0,
                    onClick: () => h(e),
                    onKeyDown: t => t.key === `Enter` && h(e),
                    style: {
                        cursor: `pointer`
                    },
                    children: [e.badge && (0, G.jsx)(`span`, {
                        className: `mod-icon-new`,
                        children: e.badge
                    }), (0, G.jsx)(`div`, {
                        className: `mod-icon-wrap`,
                        style: {
                            background: e.bg
                        },
                        children: e.icon
                    }), (0, G.jsx)(`div`, {
                        className: `mod-icon-label`,
                        children: e.label
                    })]
                }, e.label))
            })]
        }), (0, G.jsx)(`div`, {
            id: `qaPicker`,
            className: `qa-picker-ov${o?` open`:``}`,
            onClick: e => {
                e.target === e.currentTarget && s(!1)
            },
            children: (0, G.jsxs)(`div`, {
                className: `qa-picker`,
                children: [(0, G.jsxs)(`div`, {
                    className: `qa-picker-hd`,
                    children: [(0, G.jsx)(`b`, {
                        children: `⚡ Quick Access shortcuts`
                    }), (0, G.jsx)(`button`, {
                        type: `button`,
                        className: `qa-picker-x`,
                        onClick: () => s(!1),
                        children: `✕`
                    })]
                }), (0, G.jsx)(`div`, {
                    className: `qa-picker-sub`,
                    children: `Toggle the shortcuts you want pinned to your dashboard.`
                }), (0, G.jsx)(`div`, {
                    className: `qa-picker-grid`,
                    children: p.map(e => {
                        let t = r.includes(e.label);
                        return (0, G.jsxs)(`label`, {
                            className: `qa-picker-item${t?` on`:``}`,
                            children: [(0, G.jsx)(`input`, {
                                type: `checkbox`,
                                checked: t,
                                onChange: t => m(e.label, t.target.checked)
                            }), (0, G.jsx)(`span`, {
                                className: `qa-picker-ic`,
                                style: {
                                    background: e.bg
                                },
                                children: e.icon
                            }), (0, G.jsx)(`span`, {
                                className: `qa-picker-lbl`,
                                children: e.label
                            })]
                        }, e.label)
                    })
                })]
            })
        })]
    })
}

function Re() {
    let e = W();
    return {
        data: e.data ? .announcements,
        isLoading: e.isLoading,
        error: e.error
    }
}

function ze() {
    let e = W();
    return {
        data: e.data ? .clock_status,
        isLoading: e.isLoading,
        error: e.error
    }
}

function Be(e) {
    return e.split(` `).filter(Boolean).slice(0, 2).map(e => e[0].toUpperCase()).join(``) || `?`
}

function Ve(e, t, n) {
    return t === 0 ? `Today` : t === 1 ? `Tomorrow` : n(e, `dayMonth`)
}

function He() {
    let {
        locale: e,
        formatDate: t
    } = m(), n = W(), r = n.data ? .events;
    return {
        isLoading: n.isLoading,
        error: n.error,
        birthdays: (r ? .birthdays ? ? []).map((e, n) => ({
            initials: Be(e.name),
            av: n % 8,
            name: e.name,
            dept: ``,
            date: Ve(e.date, e.in_days, t),
            today: e.in_days === 0
        })),
        anniversaries: (r ? .anniversaries ? ? []).map((e, n) => ({
            initials: Be(e.name),
            av: n % 8,
            name: e.name,
            dept: e.years ? `${e.years} year${e.years>1?`s`:``} 🎊` : ``,
            date: Ve(e.date, e.in_days, t),
            today: e.in_days === 0
        })),
        holidays: (r ? .holidays ? ? []).map(t => {
            let n = l(t.date, e);
            return {
                month: n ? d[n.month - 1].toUpperCase() : ``,
                day: n ? String(n.day) : ``,
                name: t.title,
                type: t.is_optional ? `Optional holiday` : `Company holiday`
            }
        })
    }
}
var Ue = `training`;

function We(e) {
    let t = new Date(e.session_start),
        n = new Date(e.session_end);
    if (Number.isNaN(t.getTime())) return ``;
    let r = t.toLocaleDateString(`en-IN`, {
            weekday: `short`,
            day: `numeric`,
            month: `short`
        }),
        i = e => e.toLocaleTimeString(`en-IN`, {
            hour: `numeric`,
            minute: `2-digit`,
            hour12: !0
        });
    return Number.isNaN(n.getTime()) ? `${r} · ${i(t)}` : `${r} · ${i(t)}–${i(n)}`
}

function Ge() {
    let {
        data: e
    } = N([Ue]), t = R(), n = e ? .nudges ? .[Ue], r = n ? n.carousel.length ? n.carousel : [n] : [];
    return r.length === 0 ? null : (0, G.jsxs)(`div`, {
        className: `side-panel`,
        children: [(0, G.jsx)(`div`, {
            className: `side-panel-title`,
            children: `🎓 Training sessions`
        }), r.map(e => (0, G.jsxs)(`div`, {
            className: `bday-item`,
            children: [(0, G.jsxs)(`div`, {
                style: {
                    minWidth: 0
                },
                children: [(0, G.jsx)(`div`, {
                    style: {
                        fontSize: 13,
                        fontWeight: 600,
                        overflowWrap: `anywhere`
                    },
                    children: e.title
                }), (0, G.jsx)(`div`, {
                    style: {
                        fontSize: `11.5px`,
                        color: `var(--ink-muted)`
                    },
                    children: We(e)
                })]
            }), (0, G.jsx)(`div`, {
                className: `bday-date`,
                children: (0, G.jsx)(`button`, {
                    className: `btn bp bxs`,
                    type: `button`,
                    style: {
                        fontSize: 11,
                        padding: `2px 8px`
                    },
                    onClick: () => void t(e, Ue),
                    children: `Join`
                })
            })]
        }, e.key))]
    })
}

function Ke(e) {
    let t = Math.floor((Date.now() - new Date(e).getTime()) / 1e3);
    return t < 60 ? `Just now` : t < 3600 ? `${Math.floor(t/60)} min ago` : t < 86400 ? `${Math.floor(t/3600)}h ago` : t < 172800 ? `Yesterday` : `${Math.floor(t/86400)} days ago`
}

function qe() {
    return (0, G.jsxs)(`svg`, {
        width: `26`,
        height: `26`,
        viewBox: `0 0 40 40`,
        xmlns: `http://www.w3.org/2000/svg`,
        children: [(0, G.jsx)(`rect`, {
            width: `40`,
            height: `40`,
            rx: `7`,
            fill: `#2874F0`
        }), (0, G.jsx)(`text`, {
            x: `20`,
            y: `29`,
            textAnchor: `middle`,
            fill: `#fff`,
            fontFamily: `Arial,sans-serif`,
            fontSize: `24`,
            fontWeight: `900`,
            children: `F`
        })]
    })
}

function Je() {
    return (0, G.jsxs)(`svg`, {
        width: `26`,
        height: `26`,
        viewBox: `0 0 40 40`,
        xmlns: `http://www.w3.org/2000/svg`,
        children: [(0, G.jsx)(`rect`, {
            width: `40`,
            height: `40`,
            rx: `7`,
            fill: `#232F3E`
        }), (0, G.jsx)(`text`, {
            x: `20`,
            y: `24`,
            textAnchor: `middle`,
            fill: `#FF9900`,
            fontFamily: `Arial,sans-serif`,
            fontSize: `11`,
            fontWeight: `800`,
            children: `amazon`
        }), (0, G.jsx)(`path`, {
            d: `M10 28 Q20 33 30 28`,
            fill: `none`,
            stroke: `#FF9900`,
            strokeWidth: `2`,
            strokeLinecap: `round`
        })]
    })
}

function Ye() {
    return (0, G.jsxs)(`svg`, {
        width: `26`,
        height: `26`,
        viewBox: `0 0 40 40`,
        xmlns: `http://www.w3.org/2000/svg`,
        children: [(0, G.jsx)(`rect`, {
            width: `40`,
            height: `40`,
            rx: `7`,
            fill: `#FF3F6C`
        }), (0, G.jsx)(`text`, {
            x: `20`,
            y: `29`,
            textAnchor: `middle`,
            fill: `#fff`,
            fontFamily: `Arial,sans-serif`,
            fontSize: `22`,
            fontWeight: `900`,
            children: `M`
        })]
    })
}
var Xe = [],
    Ze = [],
    Qe = [];

function X({
    birthdays: e,
    anniversaries: t,
    holidays: r,
    clockId: o = `clockBtn`
}) {
    let l = i(),
        d = Re(),
        p = ze(),
        m = He(),
        {
            user: g
        } = f(),
        v = u(e => e.role),
        y = a(),
        b = le(),
        x = se(),
        {
            toast: S
        } = h(),
        C = (g ? .actualRole === `admin` || g ? .actualRole === `ceo` || !!g ? .isMultiCompany) && (v === `admin` || v === `ceo`);
    e ? ? = m.birthdays.length || !m.isLoading ? m.birthdays : Xe, t ? ? = m.anniversaries.length || !m.isLoading ? m.anniversaries : Ze, r ? ? = m.holidays.length || !m.isLoading ? m.holidays : Qe;
    let [w, T] = (0, q.useState)(``), [D, ee] = (0, q.useState)(!1), [te, O] = (0, q.useState)(``), [ne, k] = (0, q.useState)(!1), [A, j] = (0, q.useState)(null), [M, N] = (0, q.useState)(``), [P, fe] = (0, q.useState)(!1), [F, pe] = (0, q.useState)(!1), [I, me] = (0, q.useState)(0), L = de(), ge = (0, q.useRef)(0), R = (0, q.useRef)(null);
    (0, q.useEffect)(() => {
        if (p.data != null) {
            if (p.data.clocked_in) {
                pe(!0);
                let e = 0;
                if (p.data.time_in) {
                    let t = new Date(p.data.time_in).getTime();
                    Number.isNaN(t) || (e = Math.max(0, Math.floor((Date.now() - t) / 1e3)))
                }
                ge.current = Date.now() - e * 1e3, me(e), R.current = setInterval(() => {
                    me(Math.floor((Date.now() - ge.current) / 1e3))
                }, 1e3)
            } else pe(!1), me(0);
            return () => {
                R.current && clearInterval(R.current)
            }
        }
    }, [p.data]);
    let z = () => void y.invalidateQueries({
            queryKey: [`dashboard`, `bootstrap`]
        }),
        _e = async () => {
            if (!(!w.trim() || D)) {
                ee(!0), O(``);
                try {
                    await s(`/kapi/v1/company/dashboard/announcements/`, {
                        method: `POST`,
                        body: JSON.stringify({
                            message: w.trim()
                        })
                    }), T(``), k(!1), z()
                } catch {
                    O(`Failed to post. Try again.`)
                } finally {
                    ee(!1)
                }
            }
        },
        ve = async e => {
            if (!(!M.trim() || P)) {
                fe(!0);
                try {
                    await s(`/kapi/v1/company/dashboard/announcements/${e}/`, {
                        method: `PUT`,
                        body: JSON.stringify({
                            message: M.trim()
                        })
                    }), j(null), N(``), z()
                } catch {
                    O(`Failed to update. Try again.`)
                } finally {
                    fe(!1)
                }
            }
        },
        ye = async e => {
            try {
                await s(`/kapi/v1/company/dashboard/announcements/${e}/`, {
                    method: `DELETE`
                }), A === e && j(null), z()
            } catch {
                O(`Failed to delete. Try again.`)
            }
        },
        [B, V] = (0, q.useState)(null),
        H = !!p.data ? .selfie_required,
        be = p.data != null && p.data ? .show_clock_in !== !1,
        U = e => {
            if (!be) return;
            if (L > 0 && e) {
                V(null), S({
                    title: `Please wait`,
                    message: `The next punch is available in ${L}s.`,
                    variant: `info`
                });
                return
            }
            if (L > 0 || b.isPending || x.isPending) return;
            let t = F,
                n = t ? x : b;
            if (H && !e) {
                V(t ? `out` : `in`);
                return
            }
            n.mutate(e ? {
                selfie_image: e
            } : void 0, {
                onSuccess: () => {
                    V(null), e && ie(y), ae(), he(y)
                },
                onError: n => {
                    if (!e && ce(n)) {
                        V(t ? `out` : `in`);
                        return
                    }
                    if (oe(n)) {
                        V(null), ue(), S({
                            title: `Please wait`,
                            message: n.message,
                            variant: `info`
                        });
                        return
                    }
                    let r = n instanceof c ? n.message : `Could not record your punch. Please try again.`;
                    S({
                        title: t ? `Clock-out failed` : `Clock-in failed`,
                        message: r,
                        variant: `error`
                    })
                }
            })
        };
    (0, q.useEffect)(() => () => {
        R.current && clearInterval(R.current)
    }, []);
    let xe = String(Math.floor(I / 3600)).padStart(2, `0`),
        Se = String(Math.floor(I % 3600 / 60)).padStart(2, `0`),
        Ce = String(I % 60).padStart(2, `0`);
    return (0, G.jsxs)(`div`, {
        className: `das-right`,
        children: [(0, G.jsxs)(`div`, {
            className: `clock-widget`,
            children: [(0, G.jsx)(`div`, {
                className: `clock-widget-label`,
                children: `⏱ Work Hours`
            }), be && (0, G.jsx)(`button`, {
                className: `clock-widget-btn${F?` clocked-in`:``}`,
                type: `button`,
                id: o,
                ...o === `clockBtn-emp` ? E(`emp.clockIn`) : {},
                disabled: L > 0 || b.isPending || x.isPending,
                onClick: () => U(),
                style: L > 0 || b.isPending || x.isPending ? {
                    opacity: .6,
                    cursor: `not-allowed`
                } : void 0,
                children: b.isPending ? `Clocking in…` : x.isPending ? `Clocking out…` : L > 0 ? `Available in ${L}s` : F ? `🔴 Clock Out` : `🕐 Clock In`
            }), (0, G.jsx)(`div`, {
                className: `clock-widget-info`,
                id: `clockInfo-${o}`,
                children: F ? (0, G.jsxs)(G.Fragment, {
                    children: [(0, G.jsxs)(`div`, {
                        className: `clock-widget-timer`,
                        children: [xe, `:`, Se, `:`, Ce]
                    }), (0, G.jsx)(`div`, {
                        className: `clock-widget-timer-label`,
                        children: `worked today`
                    })]
                }) : (0, G.jsxs)(`div`, {
                    className: `clock-widget-hours`,
                    children: [`Office hours: `, p.data ? .shift_start_time && p.data ? .shift_end_time ? `${p.data.shift_start_time} – ${p.data.shift_end_time}` : `—`]
                })
            })]
        }), (0, G.jsxs)(`div`, {
            className: `side-panel ann-widget`,
            children: [(0, G.jsxs)(`div`, {
                className: `side-panel-title`,
                children: [`📢 Announcements`, C && (0, G.jsx)(`button`, {
                    type: `button`,
                    className: `btn bp bxs`,
                    style: {
                        fontSize: 11,
                        padding: `2px 8px`
                    },
                    onClick: () => {
                        k(e => !e), T(``), O(``)
                    },
                    children: `+ New`
                })]
            }), C && ne && (0, G.jsxs)(`div`, {
                className: `ann-form`,
                children: [(0, G.jsx)(`textarea`, {
                    className: `announce-input ann-input`,
                    maxLength: 160,
                    placeholder: `Write an announcement… (max 160 chars)`,
                    rows: 2,
                    autoFocus: !0,
                    value: w,
                    onChange: e => {
                        T(e.target.value), O(``)
                    }
                }), (0, G.jsxs)(`div`, {
                    className: `ann-form-bar`,
                    children: [(0, G.jsxs)(`span`, {
                        style: {
                            fontSize: 11,
                            color: `var(--ink-subtle)`
                        },
                        children: [w.length, `/160`]
                    }), (0, G.jsxs)(`span`, {
                        style: {
                            display: `flex`,
                            gap: 6
                        },
                        children: [(0, G.jsx)(`button`, {
                            className: `btn bs bsm`,
                            type: `button`,
                            onClick: () => {
                                k(!1), T(``)
                            },
                            children: `Cancel`
                        }), (0, G.jsx)(`button`, {
                            className: `btn bp bsm`,
                            type: `button`,
                            disabled: !w.trim() || D,
                            onClick: () => void _e(),
                            children: D ? `Posting…` : `Post`
                        })]
                    })]
                })]
            }), te && (0, G.jsx)(`div`, {
                style: {
                    fontSize: 11,
                    color: `var(--red,#ef4444)`,
                    marginBottom: 6
                },
                children: te
            }), (0, G.jsxs)(`div`, {
                className: `announce-list`,
                children: [(d.data ? ? []).length === 0 && (0, G.jsx)(`div`, {
                    className: `ann-empty`,
                    children: `No announcements yet.`
                }), (d.data ? ? []).map(e => (0, G.jsx)(`div`, {
                    className: `announce-item`,
                    children: C && A === e.id ? (0, G.jsxs)(G.Fragment, {
                        children: [(0, G.jsx)(`textarea`, {
                            className: `announce-input ann-input`,
                            maxLength: 160,
                            rows: 2,
                            autoFocus: !0,
                            value: M,
                            onChange: e => N(e.target.value)
                        }), (0, G.jsxs)(`div`, {
                            className: `ann-form-bar`,
                            children: [(0, G.jsxs)(`span`, {
                                style: {
                                    fontSize: 11,
                                    color: `var(--ink-subtle)`
                                },
                                children: [M.length, `/160`]
                            }), (0, G.jsxs)(`span`, {
                                style: {
                                    display: `flex`,
                                    gap: 6
                                },
                                children: [(0, G.jsx)(`button`, {
                                    className: `btn bs bsm`,
                                    type: `button`,
                                    onClick: () => j(null),
                                    children: `Cancel`
                                }), (0, G.jsx)(`button`, {
                                    className: `btn bp bsm`,
                                    type: `button`,
                                    disabled: !M.trim() || P,
                                    onClick: () => void ve(e.id),
                                    children: P ? `Saving…` : `Save`
                                })]
                            })]
                        })]
                    }) : (0, G.jsxs)(`div`, {
                        className: `ann-row`,
                        children: [(0, G.jsxs)(`div`, {
                            className: `ann-body`,
                            children: [(0, G.jsx)(`div`, {
                                style: {
                                    fontSize: `12.5px`,
                                    fontWeight: 500,
                                    lineHeight: 1.5,
                                    overflowWrap: `anywhere`
                                },
                                children: e.message
                            }), (0, G.jsx)(`div`, {
                                style: {
                                    fontSize: 11,
                                    color: `var(--ink-subtle)`,
                                    marginTop: 4
                                },
                                children: Ke(e.created_on)
                            })]
                        }), C && (0, G.jsxs)(`div`, {
                            className: `ann-acts`,
                            children: [(0, G.jsx)(`button`, {
                                className: `ann-ic`,
                                title: `Edit`,
                                type: `button`,
                                onClick: () => {
                                    j(e.id), N(e.message)
                                },
                                children: `✎`
                            }), (0, G.jsx)(`button`, {
                                className: `ann-ic del`,
                                title: `Delete`,
                                type: `button`,
                                onClick: () => void ye(e.id),
                                children: `🗑`
                            })]
                        })]
                    })
                }, e.id))]
            })]
        }), (0, G.jsx)(Ge, {}), (0, G.jsxs)(`div`, {
            className: `voucher-rail`,
            style: {
                cursor: `pointer`
            },
            onClick: () => {
                l({
                    to: `/peoplexp`
                })
            },
            children: [(0, G.jsxs)(`div`, {
                className: `voucher-rail-head`,
                children: [(0, G.jsx)(`div`, {
                    className: `voucher-rail-title`,
                    children: `🏷️ Discount Vouchers`
                }), (0, G.jsx)(n, {
                    className: `voucher-rail-link`,
                    onClick: e => e.stopPropagation(),
                    to: `/peoplexp`,
                    children: `All brands →`
                })]
            }), (0, G.jsxs)(`div`, {
                className: `voucher-rail-brands`,
                children: [(0, G.jsxs)(`div`, {
                    className: `voucher-rail-brand`,
                    children: [(0, G.jsx)(qe, {}), (0, G.jsx)(`div`, {
                        className: `vrb-cashback`,
                        children: `5%`
                    })]
                }), (0, G.jsxs)(`div`, {
                    className: `voucher-rail-brand`,
                    children: [(0, G.jsx)(Je, {}), (0, G.jsx)(`div`, {
                        className: `vrb-cashback`,
                        children: `4%`
                    })]
                }), (0, G.jsxs)(`div`, {
                    className: `voucher-rail-brand`,
                    children: [(0, G.jsx)(Ye, {}), (0, G.jsx)(`div`, {
                        className: `vrb-cashback`,
                        children: `12%`
                    })]
                }), (0, G.jsx)(`span`, {
                    className: `voucher-rail-more`,
                    children: `+97 more brands`
                })]
            }), (0, G.jsx)(`button`, {
                className: `voucher-rail-cta`,
                type: `button`,
                onClick: e => {
                    e.stopPropagation(), l({
                        to: `/peoplexp`
                    })
                },
                children: `Shop 100+ Brands →`
            })]
        }), (0, G.jsxs)(`div`, {
            className: `side-panel`,
            children: [(0, G.jsx)(`div`, {
                className: `side-panel-title`,
                children: `🎂 Upcoming Birthdays`
            }), e.length === 0 && (0, G.jsx)(`div`, {
                style: {
                    fontSize: 12,
                    color: `var(--ink-subtle)`,
                    paddingTop: 4
                },
                children: `No birthdays in the next 30 days.`
            }), e.map(({
                initials: e,
                av: t,
                name: n,
                dept: r,
                date: i,
                today: a
            }) => (0, G.jsxs)(`div`, {
                className: `bday-item`,
                children: [(0, G.jsx)(`div`, {
                    className: `av av-sm av${t}`,
                    style: {
                        flexShrink: 0
                    },
                    children: e
                }), (0, G.jsxs)(`div`, {
                    children: [(0, G.jsx)(`div`, {
                        style: {
                            fontSize: 13,
                            fontWeight: 600
                        },
                        children: n
                    }), (0, G.jsx)(`div`, {
                        style: {
                            fontSize: `11.5px`,
                            color: `var(--ink-muted)`
                        },
                        children: r
                    })]
                }), (0, G.jsx)(`div`, {
                    className: `bday-date`,
                    children: a ? (0, G.jsx)(`span`, {
                        style: {
                            background: `rgba(234,179,8,.15)`,
                            color: `var(--amber)`,
                            fontSize: 11,
                            padding: `2px 7px`,
                            borderRadius: 8,
                            fontWeight: 600
                        },
                        children: `Today! 🎉`
                    }) : i === `Tomorrow` ? (0, G.jsx)(`span`, {
                        style: {
                            background: `rgba(234,179,8,.15)`,
                            color: `var(--amber)`,
                            fontSize: 11,
                            padding: `2px 7px`,
                            borderRadius: 8,
                            fontWeight: 600
                        },
                        children: `Tomorrow`
                    }) : i
                })]
            }, n))]
        }), t.length > 0 && (0, G.jsxs)(`div`, {
            className: `side-panel`,
            children: [(0, G.jsx)(`div`, {
                className: `side-panel-title`,
                children: `🎉 Work Anniversaries`
            }), t.map(({
                initials: e,
                av: t,
                name: n,
                dept: r,
                date: i
            }) => (0, G.jsxs)(`div`, {
                className: `bday-item`,
                children: [(0, G.jsx)(`div`, {
                    className: `av av-sm av${t}`,
                    style: {
                        flexShrink: 0
                    },
                    children: e
                }), (0, G.jsxs)(`div`, {
                    children: [(0, G.jsx)(`div`, {
                        style: {
                            fontSize: 13,
                            fontWeight: 600
                        },
                        children: n
                    }), (0, G.jsx)(`div`, {
                        style: {
                            fontSize: `11.5px`,
                            color: `var(--ink-muted)`
                        },
                        children: r
                    })]
                }), (0, G.jsx)(`div`, {
                    className: `bday-date`,
                    children: i
                })]
            }, n))]
        }), (0, G.jsxs)(`div`, {
            className: `side-panel`,
            children: [(0, G.jsxs)(`div`, {
                className: `side-panel-title`,
                children: [`🗓️ Holidays`, (0, G.jsx)(n, {
                    to: `/holiday`,
                    style: {
                        fontSize: 12,
                        color: `var(--accent)`,
                        fontWeight: 500,
                        marginLeft: `auto`,
                        cursor: `pointer`
                    },
                    children: `View all →`
                })]
            }), r.length === 0 && (0, G.jsx)(`div`, {
                style: {
                    fontSize: 12,
                    color: `var(--ink-subtle)`,
                    paddingTop: 4
                },
                children: `No upcoming holidays.`
            }), r.map(({
                month: e,
                day: t,
                name: n,
                type: r
            }) => (0, G.jsxs)(`div`, {
                className: `holiday-item`,
                children: [(0, G.jsxs)(`div`, {
                    className: `holiday-badge`,
                    children: [(0, G.jsx)(`div`, {
                        className: `holiday-month`,
                        children: e
                    }), (0, G.jsx)(`div`, {
                        className: `holiday-day`,
                        children: t
                    })]
                }), (0, G.jsxs)(`div`, {
                    children: [(0, G.jsx)(`div`, {
                        style: {
                            fontSize: `13px`,
                            fontWeight: 600
                        },
                        children: n
                    }), (0, G.jsx)(`div`, {
                        style: {
                            fontSize: `11.5px`,
                            color: `var(--ink-muted)`
                        },
                        children: r
                    })]
                })]
            }, n))]
        }), _(`referrals.v2`) && (0, G.jsxs)(`div`, {
            className: `side-panel`,
            children: [(0, G.jsxs)(`div`, {
                style: {
                    display: `flex`,
                    alignItems: `center`,
                    gap: 6,
                    marginBottom: 8
                },
                children: [(0, G.jsx)(`span`, {
                    style: {
                        fontSize: 15
                    },
                    children: `🎁`
                }), (0, G.jsx)(`span`, {
                    style: {
                        fontWeight: 700,
                        fontSize: 13
                    },
                    children: `Refer & Earn`
                })]
            }), (0, G.jsxs)(`div`, {
                style: {
                    fontSize: 12,
                    color: `var(--ink-muted)`,
                    marginBottom: 4
                },
                children: [`✅ They get `, (0, G.jsx)(`strong`, {
                    children: `₹40,000 plan free for 1 Year`
                })]
            }), (0, G.jsxs)(`div`, {
                style: {
                    fontSize: 12,
                    color: `var(--ink-muted)`,
                    marginBottom: 12
                },
                children: [`✅ You get `, (0, G.jsx)(`strong`, {
                    children: `₹10,000 Amazon voucher`
                })]
            }), (0, G.jsx)(`button`, {
                className: `btn bp bsm`,
                type: `button`,
                style: {
                    width: `100%`,
                    justifyContent: `center`
                },
                onClick: () => {
                    l({
                        to: `/referrals`
                    })
                },
                children: `Share Now`
            })]
        }), (0, G.jsx)(re, {
            open: B !== null,
            action: B ? ? `in`,
            busy: b.isPending || x.isPending,
            onCancel: () => V(null),
            onConfirm: e => {
                if (B === `out` !== F) {
                    V(null);
                    return
                }
                U(e)
            }
        })]
    })
}
var $e = b({
    banners: C(b({
        id: y(),
        message: x().catch(``),
        banner: x().catch(``),
        banner_mobile: x().catch(``),
        route: x().catch(``)
    })).catch([])
});

function et() {
    return o({
        queryKey: [`dashboard`, `attendance-nudge-banners`],
        queryFn: async () => {
            let e = await s(`/kapi/v1/company/dashboard/attendance-banners/`);
            return $e.parse(e.data).banners
        },
        staleTime: 1 / 0,
        retry: !1
    })
}

function tt() {
    let {
        data: e,
        isError: t
    } = et(), [n, r] = (0, q.useState)(0);
    if (t || !e ? .length) return null;
    let i = e[n] ? ? e[0],
        a = (0, G.jsxs)(`picture`, {
            children: [i.banner_mobile && (0, G.jsx)(`source`, {
                media: `(max-width: 720px)`,
                srcSet: i.banner_mobile
            }), (0, G.jsx)(`img`, {
                src: i.banner,
                alt: i.message,
                style: {
                    display: `block`,
                    width: `100%`,
                    height: `auto`
                }
            })]
        });
    return (0, G.jsxs)(`div`, {
        className: `upgrade-nudge`,
        style: {
            padding: 0,
            display: `block`
        },
        "data-testid": `attendance-nudge-banner`,
        children: [i.route ? (0, G.jsx)(`button`, {
            type: `button`,
            onClick: () => {
                /^https?:\/\//.test(i.route) ? window.open(i.route, `_blank`, `noopener`) : window.location.assign(i.route)
            },
            style: {
                display: `block`,
                width: `100%`,
                padding: 0,
                border: `none`,
                background: `none`,
                cursor: `pointer`
            },
            children: a
        }) : a, e.length > 1 && (0, G.jsx)(`div`, {
            style: {
                position: `absolute`,
                bottom: 8,
                left: 0,
                right: 0,
                display: `flex`,
                justifyContent: `center`,
                gap: 6
            },
            children: e.map((t, i) => (0, G.jsx)(`button`, {
                type: `button`,
                "aria-label": `Show banner ${i+1} of ${e.length}`,
                "aria-current": i === n,
                onClick: () => r(i),
                style: {
                    width: 8,
                    height: 8,
                    padding: 0,
                    borderRadius: `50%`,
                    border: `none`,
                    cursor: `pointer`,
                    background: i === n ? `var(--accent)` : `rgba(255,255,255,.7)`
                }
            }, t.id))
        })]
    })
}
var nt = `/onboarding`;

function rt() {
    let {
        user: e
    } = f(), t = i(), {
        data: n,
        isError: r,
        isLoading: a
    } = B(), o = _e(e ? .id), s = ye(e => e.expandNonce), c = (0, q.useRef)(s), [l, u] = (0, q.useState)(!0), [d, p] = (0, q.useState)(!1), m = g(`guide.v1`), h = e ? ee(e) : null, _ = e => {
        if (!m) return null;
        let t = k(e),
            n = t ? te(t) : void 0;
        return n && O(n, h) ? n : null
    };
    (0, q.useEffect)(() => {
        s !== c.current && (c.current = s, u(!1))
    }, [s]);
    let v = (0, q.useCallback)(() => {
            ye.getState().dismiss(e ? .id)
        }, [e ? .id]),
        y = (0, q.useCallback)(() => t({
            to: nt
        }), [t]);
    if (r || o) return null;
    if (!n) return a ? (0, G.jsx)(`span`, {
        hidden: !0,
        ...D(`dashboard.setup`)
    }) : null;
    if (n.tasks.length === 0) return null;
    let {
        tasks: b
    } = n, x = b.length, S = b.filter(e => e.status === `done`).length;
    if (S >= x) return null;
    let C = x - S,
        w = Math.round(S / x * 100),
        T = b.find(e => e.status !== `done`),
        A = b.filter(e => e.status === `done`);
    return (0, G.jsxs)(`div`, {
        className: `kob-card${l?` mini`:``}`,
        id: `kob-card`,
        ...E(`dashboard.setup`),
        children: [(0, G.jsxs)(`div`, {
            className: `kob-hd`,
            children: [(0, G.jsx)(`div`, {
                className: `kob-hd-ic`,
                id: `kob-hd-ic`,
                children: `🚀`
            }), (0, G.jsxs)(`div`, {
                className: `kob-hd-body`,
                children: [(0, G.jsxs)(`div`, {
                    className: `kob-hd-t`,
                    children: [(0, G.jsx)(`span`, {
                        id: `kob-hd-t`,
                        children: `Finish setting up Kredily`
                    }), (0, G.jsx)(`span`, {
                        className: `kob-hd-badge`,
                        id: `kob-hd-badge`,
                        children: `Setup`
                    })]
                }), (0, G.jsx)(`div`, {
                    className: `kob-hd-sub`,
                    id: `kob-hd-sub`,
                    children: T ? `${T.name} · ${T.tag}` : `Almost there.`
                })]
            }), (0, G.jsxs)(`div`, {
                className: `kob-hd-right`,
                children: [(0, G.jsx)(`button`, {
                    className: `btn bp bxs kob-mini-cta`,
                    id: `kob-mini-cta`,
                    type: `button`,
                    onClick: y,
                    children: `Continue setup →`
                }), (0, G.jsxs)(`span`, {
                    className: `kob-count`,
                    id: `kob-count`,
                    children: [S, ` / `, x, ` done`]
                }), (0, G.jsx)(`button`, {
                    className: `kob-ic-btn kob-caret`,
                    id: `kob-caret`,
                    type: `button`,
                    onClick: () => u(e => !e),
                    title: l ? `Expand` : `Collapse`,
                    "aria-label": l ? `Expand checklist` : `Collapse checklist`,
                    children: `▾`
                }), (0, G.jsx)(`button`, {
                    className: `kob-ic-btn`,
                    type: `button`,
                    onClick: v,
                    title: `Hide for now`,
                    "aria-label": `Hide checklist`,
                    children: `✕`
                })]
            })]
        }), (0, G.jsx)(`div`, {
            className: `kob-bar`,
            children: (0, G.jsx)(`div`, {
                className: `kob-bar-fill`,
                id: `kob-bar-fill`,
                style: {
                    width: `${w}%`
                }
            })
        }), (0, G.jsxs)(`div`, {
            className: `kob-tasks`,
            id: `kob-tasks`,
            children: [A.length > 0 && (0, G.jsxs)(`button`, {
                type: `button`,
                className: `kob-task kob-fold${d?` open`:``}`,
                "aria-expanded": d,
                onClick: () => p(e => !e),
                children: [(0, G.jsx)(`div`, {
                    className: `kob-task-n`,
                    children: `✓`
                }), (0, G.jsxs)(`div`, {
                    className: `kob-task-body`,
                    children: [(0, G.jsxs)(`div`, {
                        className: `kob-task-t`,
                        children: [A.length, ` completed`]
                    }), (0, G.jsx)(`div`, {
                        className: `kob-task-d`,
                        children: A.map(e => e.name).join(` · `)
                    })]
                }), (0, G.jsx)(`div`, {
                    className: `kob-task-right`,
                    children: (0, G.jsx)(`span`, {
                        className: `kob-fold-caret`,
                        "aria-hidden": `true`,
                        children: `▾`
                    })
                })]
            }), b.map((e, t) => {
                let n = e.status === `done`;
                if (n && !d) return null;
                let r = !!T && T.id === e.id,
                    i = n ? null : _(e.id);
                return (0, G.jsxs)(`div`, {
                    className: `kob-task${n?` done`:r?` now`:``}`,
                    ...r ? E(`dashboard.setupNext`) : {},
                    children: [(0, G.jsx)(`div`, {
                        className: `kob-task-n`,
                        children: n ? `✓` : t + 1
                    }), (0, G.jsxs)(`div`, {
                        className: `kob-task-body`,
                        children: [(0, G.jsxs)(`div`, {
                            className: `kob-task-t`,
                            children: [e.ic, ` `, e.name]
                        }), (0, G.jsx)(`div`, {
                            className: `kob-task-d`,
                            children: e.tag
                        })]
                    }), (0, G.jsx)(`div`, {
                        className: `kob-task-right`,
                        children: n ? (0, G.jsx)(`span`, {
                            className: `chip cp`,
                            children: `Done`
                        }) : (0, G.jsxs)(G.Fragment, {
                            children: [i && (0, G.jsx)(`button`, {
                                className: `gd-mini`,
                                type: `button`,
                                title: `Take the ${i.mins} tour`,
                                "aria-label": `Show me: ${i.t}`,
                                onClick: e => {
                                    e.stopPropagation(), ne(i.id, `checklist`)
                                },
                                children: `▶ Show me`
                            }), (0, G.jsx)(`button`, {
                                className: `btn ${r?`bp`:`bs`} bxs`,
                                type: `button`,
                                onClick: y,
                                children: `Set up`
                            })]
                        })
                    })]
                }, e.id)
            })]
        }), (0, G.jsxs)(`div`, {
            className: `kob-foot`,
            children: [(0, G.jsxs)(`span`, {
                id: `kob-foot-hint`,
                children: [C, ` step`, C === 1 ? `` : `s`, ` left · leave and come back any time`]
            }), (0, G.jsx)(`button`, {
                className: `kob-foot-link`,
                type: `button`,
                onClick: v,
                children: `Hide for now`
            })]
        })]
    })
}
var it = b({
    banners: C(b({
        id: y(),
        message: x().nullable(),
        image: x(),
        image_mobile: x().nullable(),
        route: x().nullable()
    }))
});

function at() {
    return o({
        queryKey: [`dashboard`, `payroll-banners`],
        queryFn: async () => {
            let e = await s(`/kapi/v1/company/dashboard/payroll-banners/`);
            return it.parse(e.data).banners
        },
        staleTime: 10 * 6e4,
        retry: !1
    })
}

function ot() {
    let {
        data: e,
        isError: t
    } = at();
    return t || !e ? .length ? null : (0, G.jsx)(`div`, {
        style: {
            display: `flex`,
            flexDirection: `column`,
            gap: 10
        },
        children: e.map(e => (0, G.jsx)(lt, {
            banner: e
        }, e.id))
    })
}
var st = e => e.startsWith(`/`) && !e.startsWith(`//`),
    ct = e => /^https?:\/\//i.test(e);

function lt({
    banner: e
}) {
    let t = (0, G.jsxs)(`picture`, {
            children: [e.image_mobile && (0, G.jsx)(`source`, {
                media: `(max-width: 640px)`,
                srcSet: e.image_mobile
            }), (0, G.jsx)(`img`, {
                src: e.image,
                alt: e.message ? ? ``,
                style: {
                    display: `block`,
                    width: `100%`,
                    height: `auto`
                }
            })]
        }),
        n = {
            display: `block`,
            padding: 0
        },
        r = e.route;
    return r && ct(r) ? (0, G.jsx)(`a`, {
        className: `upgrade-nudge`,
        style: n,
        href: r,
        target: `_blank`,
        rel: `noopener noreferrer`,
        children: t
    }) : r && st(r) ? (0, G.jsx)(`a`, {
        className: `upgrade-nudge`,
        style: n,
        href: r,
        children: t
    }) : (0, G.jsx)(`div`, {
        className: `upgrade-nudge`,
        style: n,
        children: t
    })
}
var ut = [`Jan`, `Feb`, `Mar`, `Apr`, `May`, `Jun`, `Jul`, `Aug`, `Sep`, `Oct`, `Nov`, `Dec`];

function dt(e, t) {
    return p(e, t)
}

function ft(e) {
    let t = [...e ? ? []].reverse().filter(e => e.value != null),
        n = t[0] ? ? null,
        r = t[1] ? ? null;
    return {
        latest: n,
        prev: r,
        deltaPct: n ? .value != null && r ? .value ? (n.value - r.value) / r.value * 100 : null
    }
}

function pt(e, t) {
    return !e || e.net == null ? {
        val: `—`,
        sub: `awaiting payroll run`
    } : {
        val: dt(e.net, t),
        sub: `${ut[e.month-1]} ${e.year} · net payout`
    }
}

function mt(e) {
    if (!e || e.score == null) return {
        val: `—`,
        sub: `not assessed`
    };
    let t = e.attention_areas,
        n = t.slice(0, 3).join(` · `),
        r = t.length > 3 ? ` +${t.length-3}` : ``,
        i = e.scored_areas;
    if (Array.isArray(i) && i.length === 0) return {
        val: `${e.score}%`,
        sub: `no area to check`
    };
    if (i ? .length) {
        let a = `${i.length} area${i.length===1?``:`s`} checked`;
        return {
            val: `${e.score}%`,
            sub: t.length ? `▼ ${n}${r} · ${a}` : `${a} · all clear`
        }
    }
    return {
        val: `${e.score}%`,
        sub: t.length ? `▼ ${n}${r}` : `PF · ESI · PT · TDS clear`
    }
}

function ht(e) {
    let t = e.area;
    if (e.checked === 0 && e.status !== `violation`) return {
        label: t,
        status: `Not assessed`,
        color: `var(--ink-muted)`
    };
    switch (e.status) {
        case `violation`:
            return {
                label: t,
                status: `⚠ Violation`,
                color: `var(--danger)`
            };
        case `warning`:
            return {
                label: t,
                status: `⚠ Needs review`,
                color: `var(--warning)`
            };
        case `compliant`:
            return {
                label: t,
                status: `✓ Compliant`,
                color: `var(--success)`
            };
        case `not_applicable`:
            return {
                label: t,
                status: `Not applicable`,
                color: `var(--ink-muted)`
            };
        case `error`:
            return {
                label: t,
                status: `Check failed`,
                color: `var(--ink-muted)`
            };
        default:
            return {
                label: t,
                status: e.status,
                color: `var(--ink-muted)`
            }
    }
}

function gt(e) {
    let t = e ? .find(e => e.value != null) ? .value ? ? null,
        n = [...e ? ? []].reverse().find(e => e.value != null) ? .value ? ? null;
    return t != null && n != null ? n - t : null
}

function _t({
    series: e,
    color: t
}) {
    let n = e.map(e => e.value).filter(e => e != null),
        r = n.length ? Math.max(...n) : 0;
    return (0, G.jsx)(`div`, {
        style: {
            display: `flex`,
            alignItems: `flex-end`,
            gap: 8,
            height: 88,
            padding: `0 2px`
        },
        children: e.map((n, i) => {
            let a = i === e.length - 1,
                o = n.value == null || !r ? 6 : Math.max(8, Math.round(n.value / r * 88));
            return (0, G.jsxs)(`div`, {
                style: {
                    flex: 1,
                    display: `flex`,
                    flexDirection: `column`,
                    alignItems: `center`,
                    gap: 3,
                    justifyContent: `flex-end`,
                    height: `100%`
                },
                children: [(0, G.jsx)(`div`, {
                    title: n.value == null ? `No data` : String(n.value),
                    style: {
                        background: t,
                        opacity: n.value == null ? .12 : a ? 1 : .55,
                        borderRadius: `4px 4px 0 0`,
                        width: `100%`,
                        height: o
                    }
                }), (0, G.jsx)(`span`, {
                    style: {
                        fontSize: 10,
                        color: a ? t : `var(--ink-muted)`,
                        fontWeight: a ? 700 : 400
                    },
                    children: ut[n.month - 1]
                })]
            }, `${n.year}-${n.month}`)
        })
    })
}
var vt = {
        morning: `Good morning`,
        afternoon: `Good afternoon`,
        evening: `Good evening`,
        night: `Good night`
    },
    Z = [`#5B5BFF`, `#8A4DFF`, `#10B981`, `#F59E0B`, `#EF4444`, `#F97316`, `#8B5CF6`, `#06B6D4`];

function yt() {
    let {
        user: e
    } = f(), {
        data: t
    } = Ne(), [n, r] = (0, q.useState)(!1), [i, a] = (0, q.useState)(!1), o = t ? .employeeName ? .split(` `)[0] ? ? e ? .name.split(` `)[0] ? ? `Admin`, {
        formatDate: s,
        locale: c
    } = m(), l = pt(t ? .payrollCurrentCycle, c), u = mt(t ? .compliance), d = t ? .attendance, p = t ? .kpis ? .attrition_12m_pct ? ? null, h = (e, t) => Math.max(0, (e ? ? 0) - Math.min(4, t)), g = vt[j()];
    return (0, G.jsx)(`div`, {
        className: `role-panel active`,
        id: `das-admin`,
        children: (0, G.jsxs)(`div`, {
            className: `das-layout`,
            children: [(0, G.jsxs)(`div`, {
                className: `das-main`,
                children: [(0, G.jsxs)(`div`, {
                    className: `das-greeting`,
                    children: [(0, G.jsxs)(`h1`, {
                        id: `greetMsg`,
                        children: [g, `, `, o, ` 👋`]
                    }), (0, G.jsxs)(`div`, {
                        className: `greeting-sub`,
                        id: `greetSub`,
                        children: [s(new Date, `weekdayLong`), t ? .payrollCountdown && (0, G.jsxs)(G.Fragment, {
                            children: [`\xA0·\xA0`, (0, G.jsxs)(`span`, {
                                style: {
                                    color: `var(--danger)`,
                                    fontWeight: 600
                                },
                                children: [`⚠ `, t.payrollCountdown.message]
                            })]
                        }), `\xA0·\xA0`, t ? .attendance.total_count ? ? 0, ` employees active`]
                    })]
                }), (0, G.jsx)(rt, {}), (0, G.jsx)(V, {}), (0, G.jsx)(ot, {}), !n && t ? .aiInsight && (0, G.jsxs)(`div`, {
                    className: `ai-strip`,
                    id: `aiStrip`,
                    children: [(0, G.jsx)(`div`, {
                        className: `ai-icon`,
                        children: `✦`
                    }), (0, G.jsxs)(`div`, {
                        style: {
                            flex: 1,
                            minWidth: 0
                        },
                        children: [(0, G.jsx)(`div`, {
                            className: `ai-label`,
                            children: `KAI · HR Insight`
                        }), (0, G.jsx)(`div`, {
                            className: `ai-text`,
                            children: t.aiInsight.text
                        })]
                    }), (0, G.jsxs)(`div`, {
                        className: `ai-actions`,
                        children: [(0, G.jsx)(`button`, {
                            className: `btn bp bsm`,
                            type: `button`,
                            children: `Review →`
                        }), (0, G.jsx)(`button`, {
                            className: `btn bs bsm`,
                            type: `button`,
                            onClick: () => r(!0),
                            children: `✕`
                        })]
                    })]
                }), (0, G.jsxs)(`div`, {
                    className: `stat-grid-5`,
                    children: [(0, G.jsxs)(`div`, {
                        className: `stat-tile-sm`,
                        children: [(0, G.jsx)(`div`, {
                            className: `st-label`,
                            children: `Headcount`
                        }), (0, G.jsx)(`div`, {
                            className: `st-val`,
                            style: {
                                color: `var(--accent)`
                            },
                            children: t ? .attendance.total_count ? ? 0
                        }), (0, G.jsx)(`div`, {
                            className: `st-sub`,
                            children: `active employees`
                        })]
                    }), t ? .payrollVisible !== !1 && (0, G.jsxs)(G.Fragment, {
                        children: [(0, G.jsxs)(`div`, {
                            className: `stat-tile-sm`,
                            children: [(0, G.jsx)(`div`, {
                                className: `st-label`,
                                children: `Monthly Payroll`
                            }), (0, G.jsx)(`div`, {
                                className: `st-val`,
                                style: {
                                    color: `var(--success)`
                                },
                                children: l.val
                            }), (0, G.jsx)(`div`, {
                                className: `st-sub`,
                                children: l.sub
                            })]
                        }), (0, G.jsxs)(`div`, {
                            className: `stat-tile-sm`,
                            title: `Share of the PF, ESI, PT and TDS checks that passed. A warning counts half, a violation counts zero, and an area with nothing to check is left out. ▼ names the areas that need action.`,
                            "data-compliance-tile": ``,
                            children: [(0, G.jsxs)(`div`, {
                                className: `st-label`,
                                children: [`Compliance `, (0, G.jsx)(`button`, {
                                    type: `button`,
                                    "aria-label": `What Compliance % means`,
                                    "aria-expanded": i,
                                    "aria-controls": `compliance-definition`,
                                    onClick: () => a(e => !e),
                                    title: `Share of the PF, ESI, PT and TDS checks that passed. A warning counts half, a violation counts zero, and an area with nothing to check is left out. ▼ names the areas that need action.`,
                                    style: {
                                        cursor: `help`,
                                        opacity: .7,
                                        background: `none`,
                                        border: 0,
                                        padding: 0,
                                        font: `inherit`,
                                        color: `inherit`
                                    },
                                    children: `ⓘ`
                                })]
                            }), (0, G.jsx)(`div`, {
                                className: `st-val`,
                                style: {
                                    color: `var(--warning)`
                                },
                                children: u.val
                            }), (0, G.jsx)(`div`, {
                                className: `st-sub`,
                                style: {
                                    color: u.sub.startsWith(`▼`) ? `var(--danger)` : void 0
                                },
                                children: u.sub
                            }), i && (0, G.jsx)(`div`, {
                                id: `compliance-definition`,
                                className: `st-sub`,
                                "data-compliance-definition": ``,
                                children: `Share of the PF, ESI, PT and TDS checks that passed. A warning counts half, a violation counts zero, and an area with nothing to check is left out. ▼ names the areas that need action.`
                            })]
                        })]
                    }), (0, G.jsxs)(`div`, {
                        className: `stat-tile-sm`,
                        children: [(0, G.jsx)(`div`, {
                            className: `st-label`,
                            children: `Attrition Rate`
                        }), (0, G.jsx)(`div`, {
                            className: `st-val`,
                            style: {
                                color: `var(--info)`
                            },
                            children: p == null ? `—` : `${p}%`
                        }), (0, G.jsx)(`div`, {
                            className: `st-sub`,
                            children: `Rolling 12 mo`
                        })]
                    }), (0, G.jsxs)(`div`, {
                        className: `stat-tile-sm`,
                        children: [(0, G.jsx)(`div`, {
                            className: `st-label`,
                            children: `Pending`
                        }), (0, G.jsx)(`div`, {
                            className: `st-val`,
                            style: {
                                color: `var(--danger)`
                            },
                            children: t ? .kpis ? .pending_approvals ? ? 0
                        }), (0, G.jsx)(`div`, {
                            className: `st-sub`,
                            children: `leave requests`
                        })]
                    })]
                }), (0, G.jsxs)(`div`, {
                    className: `att-snapshot`,
                    children: [(0, G.jsxs)(`div`, {
                        className: `att-snapshot-header`,
                        children: [(0, G.jsx)(`div`, {
                            className: `att-snapshot-title`,
                            children: `📊 Attendance Snapshot`
                        }), (0, G.jsx)(`div`, {
                            className: `att-snapshot-today`,
                            style: {
                                cursor: `pointer`
                            },
                            role: `button`,
                            tabIndex: 0,
                            onClick: () => {
                                window.location.href = `/attendance`
                            },
                            onKeyDown: e => e.key === `Enter` && (window.location.href = `/attendance`),
                            children: `Today 📅`
                        })]
                    }), (0, G.jsxs)(`div`, {
                        className: `att-snapshot-cols`,
                        children: [(0, G.jsxs)(`div`, {
                            className: `att-col`,
                            children: [(0, G.jsxs)(`div`, {
                                className: `att-col-label`,
                                children: [`Late Arrival `, (0, G.jsx)(`span`, {
                                    className: `att-badge att-badge-amber`,
                                    children: t ? .attendance.late_count ? ? 0
                                })]
                            }), (0, G.jsx)(`div`, {
                                className: `att-chips`,
                                id: `late-chips`,
                                children: (t ? .attendance.late_list ? ? []).slice(0, 4).map(({
                                    name: e
                                }, t) => (0, G.jsxs)(`div`, {
                                    className: `att-chip`,
                                    children: [(0, G.jsx)(`div`, {
                                        className: `av-xs`,
                                        style: {
                                            background: Z[t % Z.length]
                                        },
                                        children: e[0]
                                    }), e]
                                }, e))
                            }), (0, G.jsxs)(`div`, {
                                className: `att-view-all`,
                                style: {
                                    cursor: `pointer`
                                },
                                role: `button`,
                                tabIndex: 0,
                                onClick: () => {
                                    window.location.href = `/attendance`
                                },
                                onKeyDown: e => e.key === `Enter` && (window.location.href = `/attendance`),
                                children: [h(d ? .late_count ? ? 0, d ? .late_list ? .length ? ? 0) > 0 && (0, G.jsxs)(`span`, {
                                    children: [`+`, h(d ? .late_count ? ? 0, d ? .late_list ? .length ? ? 0)]
                                }), ` View All`]
                            })]
                        }), (0, G.jsxs)(`div`, {
                            className: `att-col`,
                            children: [(0, G.jsxs)(`div`, {
                                className: `att-col-label`,
                                children: [`On Leave `, (0, G.jsx)(`span`, {
                                    className: `att-badge att-badge-blue`,
                                    children: t ? .attendance.leave_count ? ? 0
                                })]
                            }), (0, G.jsx)(`div`, {
                                className: `att-chips`,
                                id: `onleave-chips`,
                                children: (t ? .attendance.leave_list ? ? []).length === 0 ? (0, G.jsx)(`div`, {
                                    style: {
                                        fontSize: 12,
                                        color: `var(--ink-subtle)`,
                                        paddingTop: 4
                                    },
                                    children: `No one on leave today`
                                }) : (t ? .attendance.leave_list ? ? []).slice(0, 4).map(({
                                    name: e
                                }, t) => (0, G.jsxs)(`div`, {
                                    className: `att-chip`,
                                    children: [(0, G.jsx)(`div`, {
                                        className: `av-xs`,
                                        style: {
                                            background: Z[t % Z.length]
                                        },
                                        children: e[0]
                                    }), e]
                                }, e))
                            }), (0, G.jsxs)(`div`, {
                                className: `att-view-all`,
                                style: {
                                    cursor: `pointer`
                                },
                                role: `button`,
                                tabIndex: 0,
                                onClick: () => {
                                    window.location.href = `/attendance`
                                },
                                onKeyDown: e => e.key === `Enter` && (window.location.href = `/attendance`),
                                children: [h(d ? .leave_count ? ? 0, d ? .leave_list ? .length ? ? 0) > 0 && (0, G.jsxs)(`span`, {
                                    children: [`+`, h(d ? .leave_count ? ? 0, d ? .leave_list ? .length ? ? 0)]
                                }), ` View All`]
                            })]
                        }), (0, G.jsxs)(`div`, {
                            className: `att-col`,
                            children: [(0, G.jsxs)(`div`, {
                                className: `att-col-label`,
                                children: [`Absent `, (0, G.jsx)(`span`, {
                                    className: `att-badge att-badge-red`,
                                    children: t ? .attendance.absent_count ? ? 0
                                })]
                            }), (0, G.jsx)(`div`, {
                                className: `att-chips`,
                                id: `absent-chips`,
                                children: (t ? .attendance.absent_list ? ? []).slice(0, 4).map(({
                                    name: e
                                }, t) => (0, G.jsxs)(`div`, {
                                    className: `att-chip`,
                                    children: [(0, G.jsx)(`div`, {
                                        className: `av-xs`,
                                        style: {
                                            background: Z[t % Z.length]
                                        },
                                        children: e[0]
                                    }), e]
                                }, e))
                            }), (0, G.jsxs)(`div`, {
                                className: `att-view-all`,
                                style: {
                                    cursor: `pointer`
                                },
                                role: `button`,
                                tabIndex: 0,
                                onClick: () => {
                                    window.location.href = `/attendance`
                                },
                                onKeyDown: e => e.key === `Enter` && (window.location.href = `/attendance`),
                                children: [h(d ? .absent_count ? ? 0, d ? .absent_list ? .length ? ? 0) > 0 && (0, G.jsxs)(`span`, {
                                    children: [`+`, h(d ? .absent_count ? ? 0, d ? .absent_list ? .length ? ? 0)]
                                }), ` View All`]
                            })]
                        })]
                    })]
                }), (0, G.jsx)(tt, {}), (0, G.jsx)(Y, {
                    gridId: `admin-mod-grid`
                }), (0, G.jsxs)(`div`, {
                    className: `side-panel`,
                    children: [(0, G.jsxs)(`div`, {
                        className: `side-panel-title`,
                        children: [`Pending Actions`, (0, G.jsxs)(`span`, {
                            className: `chip ca`,
                            style: {
                                fontSize: 11
                            },
                            children: [t ? .kpis ? .pending_approvals ? ? 0, ` urgent`]
                        })]
                    }), (0, G.jsx)(`div`, {
                        style: {
                            display: `flex`,
                            flexDirection: `column`,
                            gap: 8
                        },
                        children: (t ? .pendingActions ? ? []).map(({
                            count: e,
                            label: t,
                            sub: n,
                            href: r
                        }, i) => {
                            let a = [{
                                    iconBg: `var(--amber-bg)`,
                                    iconColor: `var(--warning)`
                                }, {
                                    iconBg: `var(--red-bg)`,
                                    iconColor: `var(--danger)`
                                }, {
                                    iconBg: `var(--blue-bg)`,
                                    iconColor: `var(--info)`
                                }, {
                                    iconBg: `var(--green-bg)`,
                                    iconColor: `var(--success)`
                                }],
                                {
                                    iconBg: o,
                                    iconColor: s
                                } = a[i % a.length];
                            return {
                                n: e,
                                label: t,
                                sub: n,
                                href: r,
                                iconBg: o,
                                iconColor: s
                            }
                        }).map(({
                            n: e,
                            label: t,
                            sub: n,
                            href: r,
                            iconBg: i,
                            iconColor: a
                        }) => (0, G.jsxs)(`div`, {
                            className: `activity-item`,
                            role: `button`,
                            tabIndex: 0,
                            onClick: () => {
                                window.location.href = r ? ? `/attendance`
                            },
                            onKeyDown: e => e.key === `Enter` && (window.location.href = r ? ? `/attendance`),
                            style: {
                                padding: `10px 12px`,
                                background: `var(--surface)`,
                                borderRadius: 14,
                                cursor: `pointer`,
                                border: `1px solid var(--edge)`
                            },
                            children: [(0, G.jsx)(`div`, {
                                className: `activity-icon`,
                                style: {
                                    background: i,
                                    fontSize: 13,
                                    fontWeight: 800,
                                    color: a
                                },
                                children: e
                            }), (0, G.jsxs)(`div`, {
                                children: [(0, G.jsx)(`div`, {
                                    style: {
                                        fontSize: 13,
                                        fontWeight: 600
                                    },
                                    children: t
                                }), (0, G.jsx)(`div`, {
                                    style: {
                                        fontSize: 12,
                                        color: `var(--ink-muted)`
                                    },
                                    children: n
                                })]
                            }), (0, G.jsx)(`div`, {
                                style: {
                                    marginLeft: `auto`,
                                    fontSize: 20,
                                    color: `var(--ink-subtle)`
                                },
                                children: `›`
                            })]
                        }, t))
                    })]
                })]
            }), (0, G.jsx)(X, {
                clockId: `clockBtn-admin`
            })]
        })
    })
}

function bt() {
    return o({
        queryKey: [`dashboard`, `ceo`],
        queryFn: async () => {
            let e = await s(`/kapi/v1/company/dashboard/ceo/`);
            return we.parse(e.data)
        },
        staleTime: 10 * 6e4
    })
}

function xt() {
    let e = J(),
        t = bt(),
        n = je();
    return {
        isLoading: e.isLoading,
        error: e.error,
        data: e.data ? {
            greeting: {
                name: e.data.employee_name.split(` `)[0],
                subtitle: ``
            },
            employeeName: e.data.employee_name,
            companyName: e.data.company_name,
            totalEmployees: e.data.total_employees,
            attendance: n.data ? ? null,
            orgKpis: t.data ? .org_kpis ? ? null,
            headcountTrend: t.data ? .headcount_trend ? ? null,
            payrollSpendTrend: t.data ? .payroll_spend_trend ? ? null,
            payrollCurrentCycle: t.data ? .payroll_current_cycle ? ? null,
            compliance: t.data ? .compliance ? ? null,
            complianceAreas: t.data ? .compliance ? .areas,
            recentActivity: t.data ? .recent_activity,
            deptBreakdown: (t.data ? .dept_breakdown ? ? []).map(e => ({
                dept: e.dept,
                headcount: e.headcount,
                present: e.present,
                absent: e.absent,
                onLeave: e.on_leave,
                presencePct: e.presence_pct
            }))
        } : void 0
    }
}
var St = {
        morning: `Good morning`,
        afternoon: `Good afternoon`,
        evening: `Good evening`,
        night: `Good evening`
    },
    Q = [`#5B5BFF`, `#8A4DFF`, `#10B981`, `#F59E0B`, `#EF4444`, `#F97316`, `#8B5CF6`, `#06B6D4`],
    Ct = 4,
    $ = (e, t) => Math.max(0, e - Math.min(Ct, t));

function wt() {
    let {
        data: e
    } = xt(), t = i(), [n, r] = (0, q.useState)(!1), {
        formatDate: a,
        locale: o
    } = m(), s = St[j()], c = e ? .orgKpis ? .headcount ? ? e ? .totalEmployees ? ? 0, l = e ? .complianceAreas, u = e ? .recentActivity, d = e ? .headcountTrend ? ? null, f = e ? .payrollSpendTrend ? ? null, {
        latest: p,
        deltaPct: h
    } = ft(f), g = pt(e ? .payrollCurrentCycle, o), _ = mt(e ? .compliance), v = e ? .attendance ? ? null, y = v ? .late_list ? ? [], b = v ? .leave_list ? ? [], x = v ? .absent_list ? ? [], S = v ? .late_count ? ? 0, C = v ? .leave_count ? ? 0, w = v ? .absent_count ? ? 0, T = gt(d);
    return (0, G.jsx)(`div`, {
        className: `role-panel active`,
        id: `das-ceo`,
        children: (0, G.jsxs)(`div`, {
            className: `das-layout`,
            children: [(0, G.jsxs)(`div`, {
                className: `das-main`,
                children: [(0, G.jsxs)(`div`, {
                    className: `das-greeting`,
                    children: [(0, G.jsxs)(`h1`, {
                        id: `greetMsg-ceo`,
                        children: [s, `, `, e ? .greeting.name ? ? `Devendra`, ` 👋`]
                    }), (0, G.jsxs)(`div`, {
                        className: `greeting-sub`,
                        children: [a(new Date, `weekdayLong`), `\xA0·\xA0`, e ? .companyName ? ? ``, `\xA0·\xA0`, e ? .orgKpis ? .headcount ? ? e ? .totalEmployees ? ? 0, ` employees`]
                    })]
                }), (0, G.jsx)(V, {}), (0, G.jsx)(ot, {}), !n && (0, G.jsxs)(`div`, {
                    className: `ai-strip`,
                    children: [(0, G.jsx)(`div`, {
                        className: `ai-icon`,
                        children: `✦`
                    }), (0, G.jsxs)(`div`, {
                        style: {
                            flex: 1
                        },
                        children: [(0, G.jsx)(`div`, {
                            className: `ai-label`,
                            children: `KAI · CEO Insight`
                        }), (0, G.jsx)(`div`, {
                            className: `ai-text`,
                            children: `Headcount grew 1.6% this month. Payroll up 2.3% — within budget. Attrition risk: 2 senior engineers flagged. 3 compliance items need attention before Jun 15.`
                        })]
                    }), (0, G.jsxs)(`div`, {
                        className: `ai-actions`,
                        children: [(0, G.jsx)(`button`, {
                            className: `btn bp bsm`,
                            type: `button`,
                            onClick: () => t({
                                to: `/reports`
                            }),
                            children: `View Report →`
                        }), (0, G.jsx)(`button`, {
                            className: `btn bs bsm`,
                            type: `button`,
                            onClick: () => r(!0),
                            children: `Dismiss`
                        })]
                    })]
                }), (0, G.jsx)(`div`, {
                    className: `stat-grid-5`,
                    children: [{
                        label: `Headcount`,
                        val: String(e ? .orgKpis ? .headcount ? ? 0),
                        sub: `active employees`,
                        valColor: `var(--accent)`
                    }, {
                        label: `Monthly Payroll`,
                        val: g.val,
                        sub: g.sub,
                        valColor: `var(--success)`
                    }, {
                        label: `Compliance Score`,
                        val: _.val,
                        sub: _.sub,
                        valColor: `var(--warning)`
                    }, {
                        label: `Avg Presence`,
                        val: e ? .orgKpis ? .avg_presence_month == null ? `—` : `${e.orgKpis.avg_presence_month}%`,
                        sub: `this month`,
                        valColor: `var(--info)`
                    }, {
                        label: `Attrition (30d)`,
                        val: `${e?.orgKpis?.attrition_30d_pct??0}%`,
                        sub: `terminations / headcount`,
                        valColor: `var(--danger)`
                    }].map(({
                        label: e,
                        val: t,
                        sub: n,
                        valColor: r
                    }) => (0, G.jsxs)(`div`, {
                        className: `stat-tile-sm`,
                        children: [(0, G.jsx)(`div`, {
                            className: `st-label`,
                            children: e
                        }), (0, G.jsx)(`div`, {
                            className: `st-val`,
                            style: {
                                color: r
                            },
                            children: t
                        }), (0, G.jsx)(`div`, {
                            className: `st-sub`,
                            children: n
                        })]
                    }, e))
                }), (0, G.jsxs)(`div`, {
                    className: `mkt-2col`,
                    children: [(0, G.jsxs)(`div`, {
                        className: `side-panel`,
                        children: [(0, G.jsxs)(`div`, {
                            className: `side-panel-title`,
                            children: [`📈 Headcount Trend`, (0, G.jsx)(`span`, {
                                style: {
                                    fontSize: 11,
                                    color: `var(--ink-muted)`,
                                    fontWeight: 400
                                },
                                children: `6 months`
                            })]
                        }), d ? .length ? (0, G.jsx)(_t, {
                            series: d,
                            color: `var(--accent)`
                        }) : (0, G.jsx)(`div`, {
                            style: {
                                height: 88,
                                display: `flex`,
                                alignItems: `center`,
                                justifyContent: `center`,
                                fontSize: 11,
                                color: `var(--ink-muted)`
                            },
                            children: `No headcount history available`
                        }), (0, G.jsxs)(`div`, {
                            style: {
                                fontSize: 11,
                                color: `var(--ink-muted)`,
                                marginTop: 8
                            },
                            children: [c, ` employees`, T != null && (0, G.jsxs)(G.Fragment, {
                                children: [` · `, (0, G.jsxs)(`span`, {
                                    style: {
                                        color: T >= 0 ? `var(--success)` : `var(--danger)`
                                    },
                                    children: [T >= 0 ? `▲` : `▼`, ` `, T >= 0 ? `+` : ``, T, ` over 6 months`]
                                })]
                            })]
                        })]
                    }), (0, G.jsxs)(`div`, {
                        className: `side-panel`,
                        children: [(0, G.jsxs)(`div`, {
                            className: `side-panel-title`,
                            children: [`💰 Payroll Spend`, (0, G.jsx)(`span`, {
                                style: {
                                    fontSize: 11,
                                    color: `var(--ink-muted)`,
                                    fontWeight: 400
                                },
                                children: `₹ Cr · 6 months`
                            })]
                        }), f ? .length ? (0, G.jsx)(_t, {
                            series: f,
                            color: `var(--success)`
                        }) : (0, G.jsx)(`div`, {
                            style: {
                                height: 88,
                                display: `flex`,
                                alignItems: `center`,
                                justifyContent: `center`,
                                fontSize: 11,
                                color: `var(--ink-muted)`
                            },
                            children: `No payroll history available`
                        }), (0, G.jsx)(`div`, {
                            style: {
                                fontSize: 11,
                                color: `var(--ink-muted)`,
                                marginTop: 8
                            },
                            children: p ? .value == null ? (0, G.jsx)(`span`, {
                                children: `No completed payroll run in this period`
                            }) : (0, G.jsxs)(G.Fragment, {
                                children: [dt(p.value, o), ` · `, ut[p.month - 1], ` `, p.year, h != null && (0, G.jsxs)(G.Fragment, {
                                    children: [` · `, (0, G.jsxs)(`span`, {
                                        style: {
                                            color: h >= 0 ? `var(--success)` : `var(--danger)`
                                        },
                                        children: [h >= 0 ? `▲` : `▼`, ` `, Math.abs(h).toFixed(1), `%`]
                                    })]
                                })]
                            })
                        })]
                    })]
                }), (0, G.jsxs)(`div`, {
                    className: `att-snapshot`,
                    children: [(0, G.jsxs)(`div`, {
                        className: `att-snapshot-header`,
                        children: [(0, G.jsxs)(`div`, {
                            className: `att-snapshot-title`,
                            children: [`📊 Attendance Snapshot `, (0, G.jsx)(`span`, {
                                className: `att-live-badge`,
                                children: `Live`
                            })]
                        }), (0, G.jsxs)(`div`, {
                            className: `att-snapshot-today`,
                            children: [`Today · `, c, ` employees`]
                        })]
                    }), (0, G.jsxs)(`div`, {
                        className: `att-snapshot-cols`,
                        children: [(0, G.jsxs)(`div`, {
                            className: `att-col`,
                            children: [(0, G.jsxs)(`div`, {
                                className: `att-col-label`,
                                children: [`Late Arrival `, (0, G.jsx)(`span`, {
                                    className: `att-badge att-badge-amber`,
                                    children: S
                                })]
                            }), (0, G.jsx)(`div`, {
                                className: `att-chips`,
                                id: `ceo-late-chips`,
                                children: y.length === 0 ? (0, G.jsx)(`div`, {
                                    style: {
                                        fontSize: 12,
                                        color: `var(--ink-subtle)`,
                                        paddingTop: 4
                                    },
                                    children: `No late arrivals today`
                                }) : y.slice(0, 4).map(({
                                    name: e
                                }, t) => (0, G.jsxs)(`div`, {
                                    className: `att-chip`,
                                    children: [(0, G.jsx)(`div`, {
                                        className: `av-xs`,
                                        style: {
                                            background: Q[t % Q.length]
                                        },
                                        children: e[0]
                                    }), e]
                                }, `${e}-${t}`))
                            }), (0, G.jsxs)(`div`, {
                                className: `att-view-all`,
                                role: `button`,
                                tabIndex: 0,
                                onClick: () => t({
                                    to: `/attendance`,
                                    search: {
                                        tab: `hub`
                                    }
                                }),
                                onKeyDown: e => e.key === `Enter` && t({
                                    to: `/attendance`,
                                    search: {
                                        tab: `hub`
                                    }
                                }),
                                children: [$(S, y.length) > 0 && (0, G.jsxs)(`span`, {
                                    children: [`+`, $(S, y.length)]
                                }), ` View All`]
                            })]
                        }), (0, G.jsxs)(`div`, {
                            className: `att-col`,
                            children: [(0, G.jsxs)(`div`, {
                                className: `att-col-label`,
                                children: [`On Leave `, (0, G.jsx)(`span`, {
                                    className: `att-badge att-badge-blue`,
                                    children: C
                                })]
                            }), (0, G.jsx)(`div`, {
                                className: `att-chips`,
                                children: b.length === 0 ? (0, G.jsx)(`div`, {
                                    style: {
                                        fontSize: 12,
                                        color: `var(--ink-subtle)`,
                                        paddingTop: 4
                                    },
                                    children: `No one on leave today`
                                }) : b.slice(0, 4).map(({
                                    name: e
                                }, t) => (0, G.jsxs)(`div`, {
                                    className: `att-chip`,
                                    children: [(0, G.jsx)(`div`, {
                                        className: `av-xs`,
                                        style: {
                                            background: Q[t % Q.length]
                                        },
                                        children: e[0]
                                    }), e]
                                }, `${e}-${t}`))
                            }), (0, G.jsxs)(`div`, {
                                className: `att-view-all`,
                                role: `button`,
                                tabIndex: 0,
                                onClick: () => t({
                                    to: `/leave`
                                }),
                                onKeyDown: e => e.key === `Enter` && t({
                                    to: `/leave`
                                }),
                                children: [$(C, b.length) > 0 && (0, G.jsxs)(`span`, {
                                    children: [`+`, $(C, b.length)]
                                }), ` View All`]
                            })]
                        }), (0, G.jsxs)(`div`, {
                            className: `att-col`,
                            children: [(0, G.jsxs)(`div`, {
                                className: `att-col-label`,
                                children: [`Absent `, (0, G.jsx)(`span`, {
                                    className: `att-badge att-badge-red`,
                                    children: w
                                })]
                            }), (0, G.jsx)(`div`, {
                                className: `att-chips`,
                                id: `ceo-absent-chips`,
                                children: x.length === 0 ? (0, G.jsx)(`div`, {
                                    style: {
                                        fontSize: 12,
                                        color: `var(--ink-subtle)`,
                                        paddingTop: 4
                                    },
                                    children: `No absences today`
                                }) : x.slice(0, 4).map(({
                                    name: e
                                }, t) => (0, G.jsxs)(`div`, {
                                    className: `att-chip`,
                                    children: [(0, G.jsx)(`div`, {
                                        className: `av-xs`,
                                        style: {
                                            background: Q[t % Q.length]
                                        },
                                        children: e[0]
                                    }), e]
                                }, `${e}-${t}`))
                            }), (0, G.jsxs)(`div`, {
                                className: `att-view-all`,
                                role: `button`,
                                tabIndex: 0,
                                onClick: () => t({
                                    to: `/attendance`,
                                    search: {
                                        tab: `hub`
                                    }
                                }),
                                onKeyDown: e => e.key === `Enter` && t({
                                    to: `/attendance`,
                                    search: {
                                        tab: `hub`
                                    }
                                }),
                                children: [$(w, x.length) > 0 && (0, G.jsxs)(`span`, {
                                    children: [`+`, $(w, x.length)]
                                }), ` View All`]
                            })]
                        })]
                    })]
                }), (0, G.jsx)(tt, {}), (0, G.jsx)(Y, {
                    gridId: `ceo-mod-grid`
                }), (0, G.jsxs)(`div`, {
                    className: `mkt-2col`,
                    children: [(0, G.jsxs)(`div`, {
                        className: `side-panel`,
                        children: [(0, G.jsx)(`div`, {
                            className: `side-panel-title`,
                            children: `⚖️ Compliance Status`
                        }), (0, G.jsx)(`div`, {
                            style: {
                                display: `flex`,
                                flexDirection: `column`,
                                gap: 9
                            },
                            children: l ? .length ? l.map(ht).map(({
                                label: e,
                                status: t,
                                color: n
                            }) => (0, G.jsxs)(`div`, {
                                style: {
                                    display: `flex`,
                                    alignItems: `center`,
                                    justifyContent: `space-between`,
                                    fontSize: 13
                                },
                                children: [(0, G.jsx)(`span`, {
                                    children: e
                                }), (0, G.jsx)(`span`, {
                                    style: {
                                        color: n,
                                        fontWeight: 600
                                    },
                                    children: t
                                })]
                            }, e)) : (0, G.jsx)(`div`, {
                                style: {
                                    fontSize: 12,
                                    color: `var(--ink-subtle)`
                                },
                                children: l ? `No PF, ESI, PT or TDS records to assess yet` : `Compliance audit unavailable`
                            })
                        })]
                    }), (0, G.jsxs)(`div`, {
                        className: `side-panel`,
                        children: [(0, G.jsx)(`div`, {
                            className: `side-panel-title`,
                            children: `🕐 Recent Activity`
                        }), u ? .length ? u.map(({
                            icon: e,
                            title: t,
                            meta: n,
                            time: r
                        }, i) => (0, G.jsxs)(`div`, {
                            className: `activity-item`,
                            children: [(0, G.jsx)(`div`, {
                                className: `activity-icon`,
                                style: {
                                    background: `var(--blue-bg)`
                                },
                                children: e
                            }), (0, G.jsxs)(`div`, {
                                children: [(0, G.jsx)(`div`, {
                                    style: {
                                        fontSize: 12,
                                        fontWeight: 600
                                    },
                                    children: t
                                }), (0, G.jsx)(`div`, {
                                    style: {
                                        fontSize: 11,
                                        color: `var(--ink-muted)`
                                    },
                                    children: n
                                })]
                            }), (0, G.jsx)(`div`, {
                                className: `activity-time`,
                                children: r
                            })]
                        }, `${t}-${i}`)) : (0, G.jsx)(`div`, {
                            style: {
                                fontSize: 12,
                                color: `var(--ink-subtle)`
                            },
                            children: u ? `No payroll activity recorded yet` : `Activity feed unavailable`
                        })]
                    })]
                })]
            }), (0, G.jsx)(X, {})]
        })
    })
}

function Tt() {
    return o({
        queryKey: [`dashboard`, `manager`],
        queryFn: async () => {
            let e = await s(`/kapi/v1/company/dashboard/manager/`);
            return Te.parse(e.data)
        },
        staleTime: 2 * 6e4
    })
}

function Et() {
    let e = J(),
        t = Tt();
    return {
        isLoading: e.isLoading || t.isLoading,
        error: e.error ? ? t.error,
        data: e.data ? {
            greeting: {
                name: e.data.employee_name.split(` `)[0],
                subtitle: ``
            },
            teamSnapshot: t.data ? {
                present: t.data.team_snapshot.present,
                absent: t.data.team_snapshot.absent,
                onLeave: t.data.team_snapshot.on_leave,
                wfh: t.data.team_snapshot.wfh,
                total: t.data.team_snapshot.total
            } : void 0,
            pendingApprovals: t.data ? .pending_approvals ? ? 0,
            teamMembers: (t.data ? .team_members ? ? []).map((e, t) => ({
                employeeId: e.employee_uu,
                name: e.name,
                avatarColor: t % 8,
                status: e.status,
                checkinAt: e.checkin_at
            }))
        } : void 0
    }
}
var Dt = e => !!e.approval ? .flow && !e.can_action,
    Ot = {
        morning: `Good morning`,
        afternoon: `Good afternoon`,
        evening: `Good evening`,
        night: `Good evening`
    };

function kt() {
    let {
        data: e
    } = Et(), {
        toast: t
    } = h(), n = a(), r = () => n.invalidateQueries({
        queryKey: [`dashboard`, `manager`]
    }), {
        formatDate: i,
        formatTime: o
    } = m(), s = Ot[j()], c = e ? .teamSnapshot, l = e ? .teamMembers ? ? [], u = l.filter(e => e.status === `leave`), d = l.filter(e => e.status === `wfh`), f = l.filter(e => e.status === `absent`), p = e => e && o(e) || `—`, g = e => e.split(` `).filter(Boolean).slice(0, 2).map(e => e[0].toUpperCase()).join(``) || `?`, _ = e => {
        let t = 0;
        for (let n of e) t = t * 31 + n.charCodeAt(0) | 0;
        return Math.abs(t) % 8
    }, v = e => e && i(e, `dayMonth`) || `—`, y = (e, t) => e && t && e !== t ? `${v(e)} – ${v(t)}` : v(e), b = (pe({
        scope: `approvals`,
        status: `0`
    }).data ? .results ? ? []).filter(e => e.request_status === `0`), x = P(), S = fe(), [C, w] = (0, q.useState)(null), T = {
        present: {
            label: `Present`,
            color: `var(--success)`
        },
        absent: {
            label: `Absent`,
            color: `var(--danger)`
        },
        leave: {
            label: `Leave`,
            color: `var(--info)`
        },
        wfh: {
            label: `WFH`,
            color: `var(--accent)`
        }
    };
    return (0, G.jsxs)(`div`, {
        className: `role-panel active`,
        id: `das-manager`,
        children: [(0, G.jsxs)(`div`, {
            className: `das-layout`,
            children: [(0, G.jsxs)(`div`, {
                className: `das-main`,
                children: [(0, G.jsxs)(`div`, {
                    className: `das-greeting`,
                    children: [(0, G.jsxs)(`h1`, {
                        id: `greetMsg-mgr`,
                        children: [s, `, `, e ? .greeting.name ? ? `Priya`, ` 👋`]
                    }), (0, G.jsxs)(`div`, {
                        className: `greeting-sub`,
                        children: [i(new Date, `weekdayLong`), `\xA0·\xA0Your team · `, c ? .total ? ? 0, ` members\xA0·\xA0`, (0, G.jsxs)(`span`, {
                            style: {
                                color: `var(--warning)`,
                                fontWeight: 600
                            },
                            children: [b.length, ` approvals pending`]
                        })]
                    })]
                }), (0, G.jsx)(V, {}), (0, G.jsx)(`div`, {
                    className: `stat-grid-5`,
                    ...E(`mgr.teamToday`),
                    children: [{
                        label: `Team Size`,
                        val: String(c ? .total ? ? 0),
                        sub: `direct reports`,
                        valColor: `var(--accent)`
                    }, {
                        label: `Pending Approvals`,
                        val: String(b.length),
                        sub: `leave requests`,
                        valColor: `var(--warning)`
                    }, {
                        label: `Present Today`,
                        val: String(c ? .present ? ? 0),
                        sub: c ? .total ? `${Math.round(c.present/c.total*100)}% attendance` : `—`,
                        valColor: `var(--success)`
                    }, {
                        label: `On Leave`,
                        val: String(c ? .onLeave ? ? 0),
                        sub: `today`,
                        valColor: `var(--info)`
                    }, {
                        label: `WFH Today`,
                        val: String(c ? .wfh ? ? 0),
                        sub: `today`,
                        valColor: `var(--accent-2)`
                    }].map(({
                        label: e,
                        val: t,
                        sub: n,
                        valColor: r
                    }) => (0, G.jsxs)(`div`, {
                        className: `stat-tile-sm`,
                        children: [(0, G.jsx)(`div`, {
                            className: `st-label`,
                            children: e
                        }), (0, G.jsx)(`div`, {
                            className: `st-val`,
                            style: {
                                color: r
                            },
                            children: t
                        }), (0, G.jsx)(`div`, {
                            className: `st-sub`,
                            children: n
                        })]
                    }, e))
                }), (0, G.jsxs)(`div`, {
                    className: `att-snapshot`,
                    children: [(0, G.jsxs)(`div`, {
                        className: `att-snapshot-header`,
                        children: [(0, G.jsxs)(`div`, {
                            className: `att-snapshot-title`,
                            children: [`📊 My Team Attendance`, (0, G.jsx)(`span`, {
                                className: `att-live-badge`,
                                children: `Live`
                            })]
                        }), (0, G.jsxs)(`div`, {
                            className: `att-snapshot-today`,
                            children: [`Today · `, c ? .total ? ? 12, ` members`]
                        })]
                    }), (0, G.jsxs)(`div`, {
                        className: `att-snapshot-cols`,
                        children: [(0, G.jsxs)(`div`, {
                            className: `att-col`,
                            children: [(0, G.jsxs)(`div`, {
                                className: `att-col-label`,
                                children: [`Absent `, (0, G.jsx)(`span`, {
                                    className: `att-badge att-badge-amber`,
                                    children: f.length
                                })]
                            }), (0, G.jsx)(`div`, {
                                className: `att-chips`,
                                children: f.slice(0, 4).map(e => (0, G.jsxs)(`div`, {
                                    className: `att-chip`,
                                    children: [(0, G.jsx)(`div`, {
                                        className: `av-xs av${e.avatarColor}`,
                                        children: g(e.name)
                                    }), e.name]
                                }, e.employeeId))
                            })]
                        }), (0, G.jsxs)(`div`, {
                            className: `att-col`,
                            children: [(0, G.jsxs)(`div`, {
                                className: `att-col-label`,
                                children: [`On Leave `, (0, G.jsx)(`span`, {
                                    className: `att-badge att-badge-blue`,
                                    children: u.length
                                })]
                            }), (0, G.jsx)(`div`, {
                                className: `att-chips`,
                                children: u.slice(0, 4).map(e => (0, G.jsxs)(`div`, {
                                    className: `att-chip`,
                                    children: [(0, G.jsx)(`div`, {
                                        className: `av-xs av${e.avatarColor}`,
                                        children: g(e.name)
                                    }), e.name]
                                }, e.employeeId))
                            })]
                        }), (0, G.jsxs)(`div`, {
                            className: `att-col`,
                            children: [(0, G.jsxs)(`div`, {
                                className: `att-col-label`,
                                children: [`WFH `, (0, G.jsx)(`span`, {
                                    className: `att-badge att-badge-violet`,
                                    children: d.length
                                })]
                            }), (0, G.jsx)(`div`, {
                                className: `att-chips`,
                                children: d.slice(0, 4).map(e => (0, G.jsxs)(`div`, {
                                    className: `att-chip`,
                                    children: [(0, G.jsx)(`div`, {
                                        className: `av-xs av${e.avatarColor}`,
                                        children: g(e.name)
                                    }), e.name]
                                }, e.employeeId))
                            })]
                        })]
                    })]
                }), (0, G.jsx)(Y, {
                    gridId: `mgr-mod-grid`
                }), (0, G.jsxs)(`div`, {
                    className: `side-panel`,
                    children: [(0, G.jsxs)(`div`, {
                        className: `side-panel-title`,
                        children: [`✋ Pending Approvals`, (0, G.jsx)(`span`, {
                            className: `chip ca`,
                            style: {
                                fontSize: 11
                            },
                            children: b.length
                        })]
                    }), (0, G.jsxs)(`div`, {
                        style: {
                            display: `flex`,
                            flexDirection: `column`,
                            gap: 8
                        },
                        children: [b.length === 0 && (0, G.jsx)(`div`, {
                            style: {
                                fontSize: 13,
                                color: `var(--ink-muted)`,
                                padding: `10px 12px`
                            },
                            children: `No pending approvals 🎉`
                        }), b.slice(0, 5).map(e => (0, G.jsxs)(`div`, {
                            style: {
                                display: `flex`,
                                alignItems: `center`,
                                gap: 12,
                                padding: `10px 12px`,
                                background: `var(--surface)`,
                                backdropFilter: `blur(16px)`,
                                border: `1px solid var(--edge)`,
                                borderRadius: 12
                            },
                            children: [(0, G.jsx)(`div`, {
                                className: `av av-sm av${_(e.employee_name)}`,
                                style: {
                                    flexShrink: 0
                                },
                                children: g(e.employee_name)
                            }), (0, G.jsxs)(`div`, {
                                style: {
                                    flex: 1
                                },
                                children: [(0, G.jsxs)(`div`, {
                                    style: {
                                        fontSize: 13,
                                        fontWeight: 600
                                    },
                                    children: [e.employee_name, ` — `, e.leave_type_label]
                                }), (0, G.jsxs)(`div`, {
                                    style: {
                                        fontSize: 12,
                                        color: `var(--ink-muted)`
                                    },
                                    children: [y(e.start_date, e.end_date), ` · `, e.total_days, ` `, Number(e.total_days) === 1 ? `day` : `days`]
                                })]
                            }), (0, G.jsx)(`button`, {
                                className: `btn bgr bxs`,
                                type: `button`,
                                disabled: x.isPending || e.is_self || Dt(e),
                                title: Dt(e) ? `With ${e.approval?.waiting_on??`level 2`}` : e.is_self ? `You can't approve your own leave` : `Approve`,
                                onClick: () => x.mutate(e.uu, {
                                    onSuccess: e => {
                                        t({
                                            title: e ? .message || `Leave approved! ✅`,
                                            variant: `success`
                                        }), r()
                                    }
                                }),
                                children: `✓`
                            }), (0, G.jsx)(`button`, {
                                className: `btn br bxs`,
                                type: `button`,
                                disabled: e.is_self || Dt(e),
                                title: Dt(e) ? `With ${e.approval?.waiting_on??`level 2`}` : e.is_self ? `You can't reject your own leave` : `Reject`,
                                onClick: () => w(e),
                                children: `✕`
                            })]
                        }, e.uu))]
                    })]
                }), (0, G.jsxs)(`div`, {
                    className: `side-panel`,
                    children: [(0, G.jsx)(`div`, {
                        className: `side-panel-title`,
                        children: `👥 My Team Today`
                    }), (0, G.jsx)(`div`, {
                        className: `tbl-wrap`,
                        children: (0, G.jsxs)(`table`, {
                            children: [(0, G.jsx)(`thead`, {
                                children: (0, G.jsxs)(`tr`, {
                                    children: [(0, G.jsx)(`th`, {
                                        children: `Member`
                                    }), (0, G.jsx)(`th`, {
                                        children: `In Time`
                                    }), (0, G.jsx)(`th`, {
                                        children: `Status`
                                    }), (0, G.jsx)(`th`, {
                                        children: `Hours`
                                    })]
                                })
                            }), (0, G.jsx)(`tbody`, {
                                children: l.map(e => (0, G.jsxs)(`tr`, {
                                    children: [(0, G.jsx)(`td`, {
                                        children: (0, G.jsxs)(`div`, {
                                            style: {
                                                display: `flex`,
                                                alignItems: `center`,
                                                gap: 8
                                            },
                                            children: [(0, G.jsx)(`div`, {
                                                className: `av av-sm av${e.avatarColor}`,
                                                style: {
                                                    flexShrink: 0
                                                },
                                                children: g(e.name)
                                            }), (0, G.jsx)(`span`, {
                                                style: {
                                                    fontSize: 13,
                                                    fontWeight: 500
                                                },
                                                children: e.name
                                            })]
                                        })
                                    }), (0, G.jsx)(`td`, {
                                        style: {
                                            fontSize: 12.5,
                                            fontVariantNumeric: `tabular-nums`
                                        },
                                        children: p(e.checkinAt)
                                    }), (0, G.jsx)(`td`, {
                                        children: (0, G.jsx)(`span`, {
                                            style: {
                                                fontSize: 12,
                                                fontWeight: 600,
                                                color: T[e.status].color
                                            },
                                            children: T[e.status].label
                                        })
                                    }), (0, G.jsx)(`td`, {
                                        style: {
                                            fontSize: 12.5,
                                            color: `var(--ink-muted)`,
                                            fontVariantNumeric: `tabular-nums`
                                        },
                                        children: `—`
                                    })]
                                }, e.employeeId))
                            })]
                        })
                    })]
                })]
            }), (0, G.jsx)(X, {
                clockId: `clockBtn-mgr`
            })]
        }), C && (0, G.jsx)(A, {
            submitting: S.isPending,
            onClose: () => w(null),
            onConfirm: e => S.mutate({
                uu: C.uu,
                reason: e
            }, {
                onSuccess: () => {
                    t({
                        title: `Leave rejected`,
                        variant: `info`
                    }), w(null), r()
                }
            })
        })]
    })
}

function At() {
    return o({
        queryKey: [`dashboard`, `employee`],
        queryFn: async () => {
            let e = await s(`/kapi/v1/company/dashboard/employee/`);
            return Ee.parse(e.data)
        },
        staleTime: 5 * 6e4
    })
}

function jt() {
    let e = J(),
        t = ze(),
        n = At();
    return {
        isLoading: e.isLoading,
        error: e.error,
        data: e.data ? {
            employeeName: e.data.employee_name,
            designation: e.data.employee_designation,
            department: e.data.employee_department,
            totalEmployees: e.data.total_employees,
            clockStatus: t.data ? ? null,
            stats: n.data ? .stats ? ? null,
            leaveBalance: n.data ? .leave_balance ? ? [],
            pendingActions: n.data ? .pending_actions ? ? []
        } : void 0
    }
}
var Mt = {
        morning: `Good morning`,
        afternoon: `Good afternoon`,
        evening: `Good evening`,
        night: `Good evening`
    },
    Nt = {
        P: {
            label: `Present`,
            chip: `cp`
        },
        WFH: {
            label: `WFH`,
            chip: `cw`
        },
        A: {
            label: `Absent`,
            chip: `ca`
        },
        L: {
            label: `Leave`,
            chip: `cl`
        },
        WO: {
            label: `Weekly Off`,
            chip: `ci`
        },
        HO: {
            label: `Holiday`,
            chip: `cv`
        },
        HL: {
            label: `Half Day`,
            chip: `cl`
        },
        AN: {
            label: `Anomaly`,
            chip: `clt`
        },
        LOP: {
            label: `LOP`,
            chip: `ca`
        },
        NA: {
            label: `—`,
            chip: `ci`
        }
    },
    Pt = `—`;

function Ft(e) {
    let [t, n, r] = e.split(`-`).map(Number);
    return !t || !n || !r ? e : new Date(t, n - 1, r).toLocaleDateString(`en-IN`, {
        day: `numeric`,
        month: `short`
    })
}

function It(e, t) {
    let [n, r] = e.split(`-`).map(Number);
    return !n || !r ? `` : t(e, `monthYear`)
}
var Lt = [`var(--warning)`, `var(--success)`, `var(--danger)`, `var(--teal)`, `var(--info)`, `var(--accent)`, `var(--orange)`, `var(--brand)`];

function Rt(e) {
    let t = e.trim().toLowerCase();
    return t.includes(`loss of pay`) || t === `lop`
}
var zt = {
    overflow: `hidden`,
    textOverflow: `ellipsis`,
    whiteSpace: `nowrap`
};

function Bt() {
    let {
        data: e
    } = jt(), {
        formatDate: t
    } = m(), n = Mt[j()], r = (e ? .leaveBalance ? ? []).filter(e => !Rt(e.type)).map((e, t) => {
        let n = e.total == null ? null : e.total + (e.carry_forward ? ? 0);
        return {
            label: e.type,
            balance: e.balance,
            total: n,
            availed: e.availed,
            color: Lt[t % Lt.length]
        }
    }), {
        start: i
    } = F(), {
        data: a,
        isLoading: o,
        isError: s
    } = me(i, M(new Date)), c = It(i, t), l = [...a ? .attendance_logs ? ? []].filter(e => e.date).sort((e, t) => t.date.localeCompare(e.date)).slice(0, 5);
    return (0, G.jsx)(`div`, {
        className: `role-panel active`,
        id: `das-employee`,
        children: (0, G.jsxs)(`div`, {
            className: `das-layout`,
            children: [(0, G.jsxs)(`div`, {
                className: `das-main`,
                children: [(0, G.jsxs)(`div`, {
                    className: `das-greeting`,
                    children: [(0, G.jsxs)(`h1`, {
                        id: `greetMsg-emp`,
                        children: [n, `, `, e ? .employeeName ? .split(` `)[0] ? ? `Employee`, ` 👋`]
                    }), (0, G.jsxs)(`div`, {
                        className: `greeting-sub`,
                        id: `emp-greet-sub`,
                        children: [t(new Date, `weekdayLong`), e ? .designation && (0, G.jsxs)(G.Fragment, {
                            children: [`\xA0·\xA0`, e.designation, e.department ? ` · ${e.department}` : ``]
                        })]
                    })]
                }), (0, G.jsx)(V, {}), (0, G.jsx)(`div`, {
                    className: `stat-grid-5`,
                    style: {
                        gridTemplateColumns: `repeat(3,1fr)`
                    },
                    children: [{
                        label: `Days Present`,
                        val: String(e ? .stats ? .days_present_month ? ? 0),
                        sub: `this month`,
                        valColor: `var(--success)`
                    }, {
                        label: `Leave Balance`,
                        val: String(e ? .stats ? .leave_balance_total ? ? 0),
                        sub: `days remaining`,
                        valColor: `var(--info)`
                    }, {
                        label: `Pending Actions`,
                        val: String(e ? .stats ? .pending_actions_count ? ? 0),
                        sub: e ? .pendingActions[0] ? .description ? ? `all clear`,
                        valColor: `var(--danger)`
                    }].map(({
                        label: e,
                        val: t,
                        sub: n,
                        valColor: r
                    }) => (0, G.jsxs)(`div`, {
                        className: `stat-tile-sm`,
                        children: [(0, G.jsx)(`div`, {
                            className: `st-label`,
                            children: e
                        }), (0, G.jsx)(`div`, {
                            className: `st-val`,
                            style: {
                                color: r
                            },
                            children: t
                        }), (0, G.jsx)(`div`, {
                            className: `st-sub`,
                            children: n
                        })]
                    }, e))
                }), (0, G.jsx)(Y, {
                    gridId: `emp-mod-grid`
                }), (0, G.jsxs)(`div`, {
                    className: `side-panel`,
                    children: [(0, G.jsx)(`div`, {
                        className: `side-panel-title`,
                        children: `🏖 My Leave Balance`
                    }), r.length === 0 && (0, G.jsx)(`div`, {
                        className: `bal-tile-total`,
                        style: {
                            padding: `8px 0`
                        },
                        children: `No leave types are assigned to you yet.`
                    }), (0, G.jsx)(`div`, {
                        className: `bal-grid`,
                        style: {
                            marginBottom: 12
                        },
                        children: r.map(({
                            label: e,
                            balance: t,
                            total: n,
                            availed: r,
                            color: i
                        }) => (0, G.jsxs)(`div`, {
                            className: `bal-tile`,
                            children: [(0, G.jsx)(`div`, {
                                className: `bal-tile-val`,
                                style: {
                                    color: i
                                },
                                children: t
                            }), (0, G.jsx)(`div`, {
                                className: `bal-tile-label`,
                                style: zt,
                                title: e,
                                children: e
                            }), (0, G.jsxs)(`div`, {
                                className: `bal-tile-total`,
                                children: [`Used: `, r ? ? (n == null ? 0 : n - t), ` / `, n ? ? `—`]
                            })]
                        }, e))
                    }), (0, G.jsx)(`div`, {
                        children: r.map(({
                            label: e,
                            balance: t,
                            total: n,
                            color: r
                        }) => (0, G.jsxs)(`div`, {
                            className: `bal-row`,
                            children: [(0, G.jsx)(`span`, {
                                className: `bal-label`,
                                style: { ...zt,
                                    maxWidth: 130
                                },
                                title: e,
                                children: e
                            }), (0, G.jsx)(`div`, {
                                className: `bal-bar-wrap`,
                                children: (0, G.jsx)(`div`, {
                                    className: `bal-bar`,
                                    style: {
                                        width: `${n?Math.round(t/n*100):0}%`,
                                        background: r
                                    }
                                })
                            }), (0, G.jsxs)(`span`, {
                                className: `bal-count`,
                                style: {
                                    color: r
                                },
                                children: [t, ` / `, n ? ? `—`]
                            })]
                        }, e))
                    })]
                }), (0, G.jsxs)(`div`, {
                    className: `side-panel`,
                    children: [(0, G.jsxs)(`div`, {
                        className: `side-panel-title`,
                        children: [`📅 My Attendance — `, c, (0, G.jsx)(`button`, {
                            className: `btn bs bxs`,
                            type: `button`,
                            onClick: () => {
                                window.location.href = `/attendance`
                            },
                            children: `View all`
                        })]
                    }), (0, G.jsx)(`div`, {
                        className: `tbl-wrap`,
                        children: (0, G.jsxs)(`table`, {
                            children: [(0, G.jsx)(`thead`, {
                                children: (0, G.jsxs)(`tr`, {
                                    children: [(0, G.jsx)(`th`, {
                                        children: `Date`
                                    }), (0, G.jsx)(`th`, {
                                        children: `In`
                                    }), (0, G.jsx)(`th`, {
                                        children: `Out`
                                    }), (0, G.jsx)(`th`, {
                                        children: `Hours`
                                    }), (0, G.jsx)(`th`, {
                                        children: `Status`
                                    })]
                                })
                            }), (0, G.jsxs)(`tbody`, {
                                children: [o && (0, G.jsx)(`tr`, {
                                    children: (0, G.jsx)(`td`, {
                                        colSpan: 5,
                                        style: {
                                            color: `var(--ink-muted)`
                                        },
                                        children: `Loading…`
                                    })
                                }), !o && s && (0, G.jsx)(`tr`, {
                                    children: (0, G.jsx)(`td`, {
                                        colSpan: 5,
                                        style: {
                                            color: `var(--ink-muted)`
                                        },
                                        children: `Couldn’t load attendance.`
                                    })
                                }), !o && !s && l.length === 0 && (0, G.jsx)(`tr`, {
                                    children: (0, G.jsxs)(`td`, {
                                        colSpan: 5,
                                        style: {
                                            color: `var(--ink-muted)`
                                        },
                                        children: [`No attendance recorded in `, c, `.`]
                                    })
                                }), !o && !s && l.map(e => {
                                    let t = Nt[e.att_status ? ? ``] ? ? {
                                        label: e.att_status || Pt,
                                        chip: `ci`
                                    };
                                    return (0, G.jsxs)(`tr`, {
                                        children: [(0, G.jsx)(`td`, {
                                            style: {
                                                fontWeight: 500
                                            },
                                            children: Ft(e.date)
                                        }), (0, G.jsx)(`td`, {
                                            style: {
                                                fontVariantNumeric: `tabular-nums`
                                            },
                                            children: e.emp_time_in ? ? Pt
                                        }), (0, G.jsx)(`td`, {
                                            style: {
                                                fontVariantNumeric: `tabular-nums`
                                            },
                                            children: e.emp_time_out ? ? Pt
                                        }), (0, G.jsx)(`td`, {
                                            style: {
                                                fontVariantNumeric: `tabular-nums`,
                                                color: `var(--ink-muted)`
                                            },
                                            children: e.work_duration ? ? Pt
                                        }), (0, G.jsx)(`td`, {
                                            children: (0, G.jsx)(`span`, {
                                                className: `chip ${t.chip}`,
                                                children: t.label
                                            })
                                        })]
                                    }, e.date)
                                })]
                            })]
                        })
                    })]
                })]
            }), (0, G.jsx)(X, {
                clockId: `clockBtn-emp`
            })]
        })
    })
}

function Vt() {
    let e = g(`dashboard.v2`),
        {
            role: t
        } = u(),
        {
            data: n,
            isLoading: r,
            isError: i,
            refetch: a
        } = W(),
        {
            user: o
        } = f();
    if (!e) return window.location.href = `/legacy/dashboard`, null;
    if (r) return (0, G.jsx)(Ae, {});
    if (i) return (0, G.jsx)(z, {
        onRetry: () => void a()
    });
    let s = n ? .shell.employee_name ? .split(` `)[0] || o ? .name ? .split(` `)[0] || void 0;
    return (0, G.jsxs)(G.Fragment, {
        children: [(0, G.jsx)(Ht, {
            role: t
        }), (0, G.jsx)(ve, {
            firstName: s
        })]
    })
}

function Ht({
    role: e
}) {
    switch (e) {
        case `admin`:
            return (0, G.jsx)(yt, {});
        case `ceo`:
            return (0, G.jsx)(wt, {});
        case `manager`:
            return (0, G.jsx)(kt, {});
        case `employee`:
            return (0, G.jsx)(Bt, {})
    }
}
export {
    Vt as component
};