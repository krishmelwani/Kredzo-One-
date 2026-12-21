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
    T as r,
    p as i,
    t as a
} from "./useQuery-DNYBQ5CA.js";
import {
    t as o
} from "./useMutation-BkznPyBG.js";
import {
    n as s,
    s as c
} from "./client-CDgxSnfv.js";
import {
    M as l,
    j as u
} from "./useAuth-DkEkuI-s.js";
import {
    n as d
} from "./Toast-3fL0CG5X.js";
import {
    a as f,
    p
} from "./ui-DNbO7hJK.js";
import {
    t as m
} from "./Modal-C3p2NS52.js";
import {
    _ as h,
    d as g,
    f as _,
    g as v,
    h as y,
    m as b,
    o as x,
    r as S,
    s as C
} from "./schemas-0EXweDvc.js";
import {
    t as w
} from "./coerce-DnwQ4mW3.js";
import {
    li as T
} from "./index-BxvwRR6o.js";
import {
    t as E
} from "./use-directory-license-t3M3r07u.js";
import {
    t as D
} from "./AppFooter-BHQqfNkl.js";
import {
    a as O,
    c as ee,
    d as k,
    f as A,
    i as te,
    l as j,
    n as ne,
    o as M,
    p as N,
    r as P,
    s as re,
    t as F,
    u as ie
} from "./vouchers-Cq0C5dIJ.js";
var I = e(t(), 1),
    L = n(),
    ae = [{
        t: `Riya Sharma`,
        d: `Thank you for owning the Q3 launch`,
        s: `+50 pts`
    }, {
        t: `Arjun Mehta`,
        d: `Great mentoring of the new joiners`,
        s: `+30 pts`
    }, {
        t: `Neha Iyer`,
        d: `Customer escalation handled overnight`,
        s: `+40 pts`
    }, {
        t: `Karan Das`,
        d: `Shipped the payroll fix ahead of time`,
        s: `+25 pts`
    }];

function R() {
    return (0, L.jsxs)(`div`, {
        style: {
            padding: 24
        },
        children: [(0, L.jsx)(`div`, {
            style: {
                fontSize: 20,
                fontWeight: 800,
                marginBottom: 4
            },
            children: `Rewards & Recognition`
        }), (0, L.jsx)(`div`, {
            style: {
                fontSize: 13,
                color: `var(--ink-muted)`,
                marginBottom: 18
            },
            children: `Peer badges, points and a redeemable rewards catalogue.`
        }), (0, L.jsx)(`div`, {
            style: {
                border: `1px solid var(--edge)`,
                borderRadius: 14,
                background: `#fff`
            },
            children: ae.map(e => (0, L.jsxs)(`div`, {
                style: {
                    display: `flex`,
                    alignItems: `center`,
                    gap: 12,
                    padding: `12px 16px`,
                    borderBottom: `1px solid rgba(15,18,30,.05)`
                },
                children: [(0, L.jsx)(`div`, {
                    style: {
                        width: 32,
                        height: 32,
                        borderRadius: 9,
                        background: `rgba(91,91,255,.10)`
                    }
                }), (0, L.jsxs)(`div`, {
                    style: {
                        flex: 1
                    },
                    children: [(0, L.jsx)(`div`, {
                        style: {
                            fontSize: 13,
                            fontWeight: 700
                        },
                        children: e.t
                    }), (0, L.jsx)(`div`, {
                        style: {
                            fontSize: 12,
                            color: `var(--ink-muted)`
                        },
                        children: e.d
                    })]
                }), (0, L.jsx)(`span`, {
                    style: {
                        fontSize: 11,
                        fontWeight: 700,
                        color: `var(--accent)`
                    },
                    children: e.s
                })]
            }, e.t))
        })]
    })
}
var z = `/kapi/v1/peoplexp`;

function B(e) {
    let [t, n] = e.split(`?`);
    return `${z}${t.endsWith(`/`)?t:`${t}/`}${n?`?${n}`:``}`
}

function V(e) {
    return e && typeof e == `object` && `status` in e && `data` in e ? e.data : e
}

function oe(e, t = {}) {
    return s(B(e), t)
}
var H = {
        get: e => oe(e),
        post: (e, t) => oe(e, {
            method: `POST`,
            body: t ? JSON.stringify(t) : void 0
        }),
        put: (e, t) => oe(e, {
            method: `PUT`,
            body: t ? JSON.stringify(t) : void 0
        }),
        patch: (e, t) => oe(e, {
            method: `PATCH`,
            body: t ? JSON.stringify(t) : void 0
        }),
        del: e => oe(e, {
            method: `DELETE`
        })
    },
    U = _({
        id: y(),
        email: y(),
        name: y(),
        role: y()
    }),
    se = x(_({
        id: y(),
        name: y(),
        description: y().nullable().optional(),
        icon: y().default(``),
        color: y().default(`#5b5bff`),
        points: g().default(0),
        max_per_day_per_user: g().nullable().optional(),
        requires_approval: C().default(!1),
        is_active: C().default(!0),
        category: y().nullish().transform(e => e ? ? ``),
        culture_value_id: y().nullable().optional()
    })),
    W = _({
        id: y(),
        user_id: y(),
        type: y(),
        content: y().default(``),
        media_url: y().nullable().optional(),
        points_assigned: g().default(0),
        recipient_id: y().nullable().optional(),
        badge_id: y().nullable().optional(),
        visibility: y().default(`company`),
        like_count: g().default(0),
        comment_count: g().default(0),
        is_liked: C().default(!1),
        created_at: y().nullable().optional()
    }),
    ce = _({
        posts: x(W).default([]),
        total: g().default(0)
    }),
    le = _({
        id: y(),
        post_id: y(),
        user_id: y(),
        comment: y().default(``),
        created_at: y().nullable().optional()
    }),
    ue = W.extend({
        comments: x(le).default([]),
        liked_by: x(y()).default([])
    }),
    G = _({
        celebrations: x(_({
            type: S([`birthday`, `anniversary`]),
            user_id: v([y(), g()]).nullable().optional(),
            name: y().default(``),
            detail: y().default(``),
            days_away: g().default(0),
            department: y().default(``)
        })).default([])
    });
_({
    recognitions_today: g().default(0),
    recognitions_limit: g().default(5),
    recognitions_remaining: g().default(5),
    points_today: g().default(0),
    points_limit: g().default(200),
    points_remaining: g().default(200)
});
var de = x(_({
        department: y(),
        positive_pct: w().default(0),
        total: g().default(0)
    })),
    fe = _({
        summary: y().default(``),
        trend: y().nullable().optional(),
        trend_reason: y().nullable().optional(),
        insights: x(y()).default([]),
        action_recommended: y().nullable().optional()
    }),
    pe = _({
        balance: w().default(0),
        currency: y().default(`INR`),
        lifetime_earned: w().default(0),
        lifetime_redeemed: w().default(0),
        lifetime_expired: w().default(0),
        buy_points_enabled: C().optional().default(!1),
        buy_points_mode: S([`razorpay`, `demo`, `disabled`]).optional(),
        buy_points_disabled_reason: y().nullable().optional()
    }),
    me = _({
        key_id: y(),
        razorpay_order_id: y(),
        amount_paisa: w(),
        order_uu: y(),
        amount_inr: w(),
        points: w()
    }),
    he = _({
        order_uu: y(),
        payment_status: y().default(`U`),
        status: y().default(`U`),
        credited: C().default(!1),
        balance: w().default(0),
        verified: C().optional()
    }),
    ge = x(_({
        id: y(),
        amount_inr: w().default(0),
        points_credited: w().default(0),
        status: y().default(``),
        created_at: y().nullable().optional()
    })),
    _e = x(_({
        id: y(),
        type: y().default(``),
        description: y().nullable().optional(),
        amount: w().default(0),
        running_balance: w().nullable().optional(),
        created_at: y().nullable().optional()
    })),
    ve = _({
        period_days: g().default(30),
        posts_in_period: g().default(0),
        recognitions_in_period: g().default(0),
        active_users_in_period: g().default(0),
        points_distributed_in_period: g().default(0),
        total_posts_all_time: g().default(0),
        total_recognitions_all_time: g().default(0),
        total_members: g().default(0),
        ai_activity: _({
            days: g().default(30),
            nudges: g().default(0),
            nudges_acted: g().default(0)
        }).default({
            days: 30,
            nudges: 0,
            nudges_acted: 0
        }),
        engagement_trend: x(_({
            month: y(),
            label: y(),
            score: g()
        })).default([])
    }),
    ye = _({
        id: y(),
        name: y(),
        color: y().default(`#5b5bff`),
        icon: y().default(``),
        total_recognitions: g().default(0),
        unique_users: g().default(0),
        unique_givers: g().default(0),
        share_pct: w().default(0)
    }),
    be = _({
        weeks: x(y()).default([]),
        series: x(_({
            name: y(),
            icon: y().default(``),
            color: y().default(`#5b5bff`),
            pts: x(g()).default([])
        })).default([])
    }),
    xe = _({
        scope: y().default(`company`),
        scope_label: y().default(``),
        range_days: g().default(30),
        total_recognitions: g().default(0),
        value_distribution: x(ye).default([]),
        top_value: ye.nullable().optional(),
        weakest_value: ye.nullable().optional(),
        daily_trend: x(b(y(), h())).default([]),
        weekly_value_trend: be.nullable().optional(),
        cooccurrence: x(_({
            pair: y(),
            n: g().default(0),
            pct: w().default(0)
        })).default([]),
        correlation: x(_({
            pair: y(),
            r: w().default(0),
            buckets: g().default(0)
        })).default([]),
        health: _({
            score: w().default(0),
            balance: w().default(0),
            participation: w().default(0),
            trend: w().default(0)
        }).nullable().optional()
    }),
    Se = _({
        reached: g().default(0),
        total_employees: g().default(0),
        pct_reached: w().default(0),
        peer_pct: w().default(0),
        manager_pct: w().default(0),
        concentration_pct: w().default(0),
        overlooked: x(_({
            id: y(),
            name: y(),
            department: y().nullable().optional(),
            role: y().nullable().optional(),
            days_since: g().nullable().optional()
        })).default([]),
        departments: x(y()).default([]),
        designations: x(y()).default([]),
        grades: x(y()).default([]),
        locations: x(y()).default([]),
        statuses: x(y()).default([])
    }),
    Ce = _({
        summary: y().default(``),
        tone: y().default(`neutral`),
        period: y().default(``)
    }),
    we = x(_({
        department: y(),
        members: g().default(0),
        recognitions_given: g().default(0),
        participation_rate: w().default(0),
        top_value: y().nullable().optional(),
        top_value_icon: y().nullable().optional(),
        health_score: w().default(0)
    })),
    Te = x(_({
        id: y(),
        name: y(),
        description: y().nullable().optional(),
        color: y().default(`#5b5bff`),
        icon: y().default(`💎`),
        is_active: C().default(!0),
        behaviors: x(_({
            id: y().optional(),
            text: y().nullable().optional(),
            description: y().nullable().optional()
        })).default([])
    })),
    Ee = x(_({
        id: y(),
        nominator_id: y().nullable().optional(),
        nominee_id: y().nullable().optional(),
        culture_value_name: y().nullable().optional(),
        message: y().nullable().optional(),
        status: y().default(`pending`),
        points_awarded: w().nullable().optional(),
        created_at: y().nullable().optional()
    })),
    De = x(_({
        id: y(),
        name: y(),
        email: y(),
        role: y(),
        department: y().default(``),
        designation: y().default(``)
    })),
    Oe = _({
        min: w().nullable().optional(),
        max: w().nullable().optional(),
        percentage: w().nullable().optional(),
        flat_discount: w().nullable().optional()
    }),
    ke = x(_({
        id: y(),
        name: y(),
        brand: y(),
        category: y().nullable().optional(),
        image: y().nullable().optional(),
        cashback: w().nullable().optional(),
        min_amount: w().nullable().optional(),
        max_amount: w().nullable().optional(),
        denominations: x(w()).default([]),
        denomination_points: b(y(), w()).default({}),
        discount_rules: x(Oe).default([]),
        cashback_rules: x(Oe).default([]),
        admin_discount_rules: x(Oe).default([]),
        tnc: x(y()).default([]),
        how_to_redeem: x(y()).default([]),
        description: x(y()).default([]),
        is_featured: C().default(!1),
        admin_only: C().default(!1)
    })),
    Ae = _({
        redemption_id: y(),
        status: y(),
        otp_sent: C().default(!1),
        destination: y().nullable().optional(),
        points_used: w().nullable().optional()
    }),
    je = _({
        redemption_id: y(),
        status: y()
    }),
    Me = _({
        daily_recognition_limit: w().default(5),
        daily_points_limit: w().default(500),
        high_value_threshold: w().default(75),
        require_high_value_approval: C().default(!0),
        notify_birthdays: C().default(!0),
        notify_work_anniversaries: C().default(!0),
        notify_recognition: C().default(!0),
        recognition_channels: y().default(`email,whatsapp`),
        points_enabled: C().default(!0)
    }),
    Ne = _({
        faqs: x(_({
            id: y(),
            question: y().default(``),
            answer: y().default(``),
            category: y().nullable().optional()
        })).default([]),
        total: g().default(0)
    }),
    Pe = _({
        name: y().nullish(),
        email_masked: y().nullish(),
        mobile_masked: y().nullish(),
        delivery_mode: S([`email`, `sms`, `both`]).nullish().catch(null)
    }),
    Fe = _({
        id: y(),
        voucher_id: y().nullable().optional(),
        voucher_name: y().nullable().optional(),
        voucher_brand: y().nullable().optional(),
        voucher_image: y().nullable().optional(),
        amount: w().default(0),
        points_used: w().default(0),
        status: y().default(`otp_sent`),
        display_status: y().nullable().optional(),
        status_label: y().nullable().optional(),
        is_gift: C().default(!1),
        recipient_name: y().nullable().optional(),
        recipient_type: y().nullish(),
        recipient_display: Pe.nullish(),
        user_name: y().nullable().optional(),
        created_at: y().nullable().optional(),
        payment_method: S([`points`, `razorpay`]).catch(`points`).default(`points`),
        order_type: y().default(`self`),
        quantity: w().default(1),
        amount_charged: w().nullable().optional()
    }),
    K = y().nullish().transform(e => e ? ? ``),
    q = C().nullish().transform(e => e ? ? !1),
    Ie = _({
        assignment_id: y().nullable().optional(),
        name: y().nullable().optional(),
        status: y().nullable().optional(),
        card_number_masked: y().nullable().optional(),
        expiry: y().nullable().optional(),
        card_type: y().nullable().optional(),
        can_reveal: q
    }),
    Le = _({
        id: y(),
        created_at: y().nullable().optional(),
        updated_at: y().nullable().optional(),
        voucher_name: y().nullable().optional(),
        voucher_brand: y().nullable().optional(),
        voucher_image: y().nullable().optional(),
        face_value: w().default(0),
        quantity: w().default(1),
        subtotal: w().default(0),
        discount: w().nullable().optional(),
        amount_charged: w().nullable().optional(),
        points_used: w().default(0),
        payment_method: S([`points`, `razorpay`]).catch(`points`).default(`points`),
        payment_method_label: y().nullable().optional(),
        razorpay_order_id: y().nullable().optional(),
        paid_at: y().nullable().optional(),
        status: y().default(`otp_sent`),
        display_status: y().nullable().optional(),
        status_label: y().nullable().optional(),
        failure_reason: y().nullable().optional(),
        order_type: y().default(`self`),
        is_gift: q,
        message: y().nullable().optional(),
        buyer_name: y().nullable().optional(),
        recipient_name: y().nullable().optional(),
        recipient_type: y().nullish(),
        recipient_display: Pe.nullish(),
        is_buyer: C().default(!0),
        legacy: _({
            reference_number: y().nullable().optional(),
            order_status: y().nullable().optional(),
            payment_status: y().nullable().optional(),
            payment_time: y().nullable().optional()
        }).nullable().optional(),
        recipients: x(Ie).default([])
    }),
    Re = x(_({
        assignment_id: y(),
        voucher_name: y().nullable().optional(),
        voucher_image: y().nullable().optional(),
        card_number_masked: y().nullable().optional(),
        card_type: y().nullable().optional(),
        amount: w().default(0),
        expiry: y().nullable().optional(),
        is_opened: q,
        is_gift: q,
        message: y().nullable().optional(),
        reference_number: y().nullable().optional(),
        created_at: y().nullable().optional(),
        can_reveal: q
    })),
    ze = _({
        otp_sent: C().default(!0),
        destination: y().nullable().optional(),
        resend_after: w().default(60)
    }),
    Be = _({
        assignment_id: y(),
        card_number: y().nullable(),
        card_balance: w().nullable().optional(),
        card_type: y().nullable().optional(),
        card_name: y().nullable().optional(),
        expiry: y().nullable().optional(),
        image: y().nullable().optional(),
        display_message: y().nullable().optional()
    }),
    Ve = _({
        name: y().nullable().optional(),
        status: y().nullable().optional(),
        card_number_masked: y().nullable().optional(),
        expiry: y().nullable().optional(),
        card_type: y().nullable().optional()
    }),
    He = _({
        id: y(),
        product_name: K,
        product_category: K,
        product_image: y().nullable().optional(),
        created_at: y().nullable().optional(),
        reference_number: K,
        quantity: w().default(0),
        purchased_by: K,
        message: K,
        unit_amount: w().nullable().optional(),
        total_amount: w().nullable().optional(),
        discount_amount: w().nullable().optional(),
        payment_status: K,
        order_status: K,
        is_gift: q,
        redemption_id: y().nullable().optional(),
        cards: x(Ve).default([])
    }),
    Ue = _({
        scope: S([`own`, `company`]).catch(`own`).default(`own`),
        can_view_company_history: q,
        results: x(He).default([]),
        total: w().default(0),
        page: w().default(1),
        page_size: w().default(20),
        filters: _({
            product_name: x(y()).default([]),
            product_category: x(y()).default([]),
            order_status: x(y()).default([])
        }).default({
            product_name: [],
            product_category: [],
            order_status: []
        })
    }),
    We = _({
        money_purchase_enabled: C().default(!1),
        can_buy_for_employees: C().default(!1),
        max_bulk_recipients: w().default(100),
        range_max_amount: w().default(5e3),
        points_redeem_enabled: C().optional().default(!0),
        points_disabled_reason: y().nullable().optional()
    }),
    Ge = _({
        face_value: w(),
        quantity: w(),
        total: w(),
        discount: w(),
        payable: w(),
        points: w().optional()
    }),
    Ke = _({
        redemption_id: y(),
        status: y(),
        key_id: y().optional(),
        razorpay_order_id: y().optional(),
        amount_paisa: w().optional(),
        currency: y().default(`INR`),
        description: y().optional(),
        prefill: _({
            name: y().default(``),
            email: y().default(``),
            contact: y().default(``)
        }).optional()
    }),
    qe = _({
        redemption_id: y(),
        status: y(),
        order_type: y().default(`self`),
        quantity: w().default(1),
        amount_charged: w().nullable().optional(),
        verified: C().optional()
    }),
    Je = x(Fe),
    Ye = x(_({
        id: y(),
        title: y(),
        quarter: y().nullable().optional(),
        year: g().nullable().optional(),
        target_type: y().nullable().optional(),
        target_value: w().nullable().optional(),
        current_value: w().nullable().optional(),
        progress_pct: w().default(0),
        status: y().default(`active`),
        value_name: y().nullable().optional(),
        value_icon: y().nullable().optional(),
        value_color: y().nullable().optional()
    })),
    Xe = _({
        items: x(_({
            id: y(),
            actor_id: y().nullable().optional(),
            actor_name: y().nullable().optional(),
            action: y(),
            summary: y(),
            target_type: y().nullable().optional(),
            target_id: y().nullable().optional(),
            points_delta: g().nullable().optional(),
            metadata: b(y(), h()).nullable().optional(),
            created_at: y()
        })).default([]),
        total: g().default(0),
        limit: g().default(20),
        offset: g().default(0),
        has_more: C().default(!1)
    }),
    J = `peoplexp`;

function Ze() {
    return a({
        queryKey: [J, `profile`],
        queryFn: async () => U.parse(V(await H.get(`/profile`))),
        staleTime: 6e4
    })
}

function Y() {
    return a({
        queryKey: [J, `badges`],
        queryFn: async () => se.parse(V(await H.get(`/badges`))),
        staleTime: 6e4
    })
}

function Qe() {
    let e = i();
    return o({
        mutationFn: e => H.post(`/badges/`, e),
        onSuccess: () => {
            e.invalidateQueries({
                queryKey: [J, `badges`]
            }), e.invalidateQueries({
                queryKey: [J, `audit`]
            })
        }
    })
}

function $e() {
    let e = i();
    return o({
        mutationFn: ({
            id: e,
            ...t
        }) => H.put(`/badges/${e}/`, t),
        onSuccess: () => {
            e.invalidateQueries({
                queryKey: [J, `badges`]
            }), e.invalidateQueries({
                queryKey: [J, `audit`]
            })
        }
    })
}

function et() {
    let e = i();
    return o({
        mutationFn: e => H.del(`/badges/${e}/`),
        onSuccess: () => {
            e.invalidateQueries({
                queryKey: [J, `badges`]
            }), e.invalidateQueries({
                queryKey: [J, `audit`]
            })
        }
    })
}

function tt(e = 0, t = 20) {
    return a({
        queryKey: [J, `audit`, e, t],
        queryFn: async () => Xe.parse(V(await H.get(`/audit/?limit=${t}&offset=${e*t}`))),
        staleTime: 3e4,
        placeholderData: r
    })
}

function nt() {
    return a({
        queryKey: [J, `feed`],
        queryFn: async () => ce.parse(V(await H.get(`/social/feed`))),
        staleTime: 3e4
    })
}

function X() {
    return a({
        queryKey: [J, `celebrations`],
        queryFn: async () => G.parse(V(await H.get(`/social/celebrations`))),
        staleTime: 6e4
    })
}

function rt() {
    return a({
        queryKey: [J, `wallet`],
        queryFn: async () => pe.parse(V(await H.get(`/rewards/wallet`))),
        staleTime: 3e4
    })
}

function it() {
    return a({
        queryKey: [J, `top-recognized`],
        queryFn: async () => V(await H.get(`/analytics/top-recognized`)),
        staleTime: 6e4
    })
}

function at() {
    return a({
        queryKey: [J, `top-recognizers`],
        queryFn: async () => V(await H.get(`/analytics/top-recognizers`)),
        staleTime: 6e4
    })
}

function ot() {
    return a({
        queryKey: [J, `vibe`, `participation`],
        queryFn: async () => V(await H.get(`/vibe/participation`)),
        staleTime: 6e4
    })
}

function st(e = 30) {
    return a({
        queryKey: [J, `analytics-overview`, e],
        queryFn: async () => ve.parse(V(await H.get(`/analytics/overview?days=${e}`))),
        staleTime: 6e4
    })
}

function ct(e = `company`, t = 30) {
    return a({
        queryKey: [J, `culture-analytics`, e, t],
        queryFn: async () => xe.parse(V(await H.get(`/culture/analytics?scope=${e}&days=${t}`))),
        staleTime: 6e4
    })
}

function lt() {
    return a({
        queryKey: [J, `vibe`, `weekly`],
        queryFn: async () => {
            let e = V(await H.get(`/vibe/weekly`));
            return Array.isArray(e) ? e : []
        },
        staleTime: 6e4
    })
}

function ut() {
    return a({
        queryKey: [J, `vibe`, `by-dept`],
        queryFn: async () => de.parse(V(await H.get(`/vibe/by-department`))),
        staleTime: 6e4
    })
}

function dt() {
    return o({
        mutationFn: async () => fe.parse(V(await H.post(`/ai/vibe-summary`)))
    })
}

function ft(e = !1) {
    return a({
        queryKey: [J, `culture-values`, e ? `archived` : `active`],
        queryFn: async () => Te.parse(V(await H.get(e ? `/culture/values?archived=1` : `/culture/values`))),
        staleTime: 6e4
    })
}

function pt() {
    let e = i();
    return o({
        mutationFn: ({
            id: e,
            patch: t
        }) => H.patch(`/culture/values/${e}`, t),
        onSuccess: () => {
            e.invalidateQueries({
                queryKey: [J, `culture-values`]
            }), e.invalidateQueries({
                queryKey: [J, `culture-analytics`]
            })
        }
    })
}

function mt() {
    return a({
        queryKey: [J, `culture-nominations`],
        queryFn: async () => Ee.parse(V(await H.get(`/culture/nominations`))),
        staleTime: 6e4
    })
}

function ht() {
    let e = i();
    return o({
        mutationFn: e => H.post(`/culture/nominations`, e),
        onSuccess: () => {
            e.invalidateQueries({
                queryKey: [J, `culture-nominations`]
            }), e.invalidateQueries({
                queryKey: [J, `audit`]
            })
        }
    })
}

function gt() {
    let e = i();
    return o({
        mutationFn: e => H.post(`/culture/values`, e),
        onSuccess: () => {
            e.invalidateQueries({
                queryKey: [J, `culture-values`]
            }), e.invalidateQueries({
                queryKey: [J, `culture-analytics`]
            })
        }
    })
}

function _t() {
    return a({
        queryKey: [J, `onboarding-archetypes`],
        queryFn: async () => V(await H.get(`/culture/onboarding/archetypes`)),
        staleTime: 3e5
    })
}

function vt() {
    return a({
        queryKey: [J, `onboarding-value-library`],
        queryFn: async () => V(await H.get(`/culture/onboarding/value-library`)),
        staleTime: 3e5
    })
}

function yt() {
    return a({
        queryKey: [J, `onboarding-state`],
        queryFn: async () => V(await H.get(`/culture/onboarding/state`)),
        staleTime: 0
    })
}

function bt() {
    return o({
        mutationFn: e => H.post(`/culture/onboarding/state`, e).then(V)
    })
}

function xt() {
    return o({
        mutationFn: e => H.post(`/culture/onboarding/generate`, e).then(V)
    })
}

function St() {
    let e = i();
    return o({
        mutationFn: () => H.post(`/culture/onboarding/activate`).then(V),
        onSuccess: () => {
            e.invalidateQueries({
                queryKey: [J, `culture-values`]
            }), e.invalidateQueries({
                queryKey: [J, `culture-analytics`]
            }), e.invalidateQueries({
                queryKey: [J, `badges`]
            }), e.invalidateQueries({
                queryKey: [J, `onboarding-state`]
            })
        }
    })
}

function Ct() {
    return a({
        queryKey: [J, `coaching`],
        queryFn: async () => V(await H.get(`/culture/manager/me/coaching`)) ? .tips ? ? [],
        staleTime: 6e4
    })
}

function wt() {
    return a({
        queryKey: [J, `manager-scorecard`],
        queryFn: async () => V(await H.get(`/culture/manager/scorecard`)),
        staleTime: 6e4
    })
}

function Tt() {
    return a({
        queryKey: [J, `coaching-actions`],
        queryFn: async () => V(await H.get(`/culture/coaching/actions`)),
        staleTime: 6e4
    })
}

function Et(e = 30, t = {}) {
    let n = new URLSearchParams({
        days: String(e)
    });
    return [`department`, `designation`, `grade`, `location`, `status`].forEach(e => {
        t[e] && n.set(e, t[e])
    }), a({
        queryKey: [J, `culture-coverage`, e, t.department ? ? ``, t.designation ? ? ``, t.grade ? ? ``, t.location ? ? ``, t.status ? ? ``],
        queryFn: async () => Se.parse(V(await H.get(`/culture/analytics/coverage?${n.toString()}`))),
        staleTime: 6e4
    })
}

function Dt() {
    return a({
        queryKey: [J, `culture-summary`],
        queryFn: async () => Ce.parse(V(await H.get(`/culture/summary`))),
        staleTime: 6e4
    })
}

function Ot() {
    return a({
        queryKey: [J, `culture-departments`],
        queryFn: async () => we.parse(V(await H.get(`/culture/analytics/departments`))),
        staleTime: 6e4
    })
}

function kt() {
    return a({
        queryKey: [J, `team`],
        queryFn: async () => De.parse(V(await H.get(`/team`))),
        staleTime: 6e4
    })
}

function At() {
    return a({
        queryKey: [J, `okrs`],
        queryFn: async () => Ye.parse(V(await H.get(`/culture/okrs`))),
        staleTime: 6e4
    })
}

function jt() {
    let e = i();
    return o({
        mutationFn: e => H.post(`/culture/okrs`, e),
        onSuccess: () => e.invalidateQueries({
            queryKey: [J, `okrs`]
        })
    })
}

function Mt() {
    let e = i();
    return o({
        mutationFn: ({
            id: e,
            ...t
        }) => H.put(`/culture/okrs/${e}`, t),
        onSuccess: () => e.invalidateQueries({
            queryKey: [J, `okrs`]
        })
    })
}

function Nt() {
    let e = i();
    return o({
        mutationFn: e => H.del(`/culture/okrs/${e}`),
        onSuccess: () => e.invalidateQueries({
            queryKey: [J, `okrs`]
        })
    })
}
async function Pt(e, t) {
    try {
        return await e
    } catch (e) {
        if (e instanceof c && e.status === 404) return t;
        throw e
    }
}

function Ft() {
    return a({
        queryKey: [J, `vouchers`],
        queryFn: async () => ke.parse(V(await Pt(H.get(`/vouchers/catalog`), []))),
        staleTime: 6e4
    })
}

function It() {
    return a({
        queryKey: [J, `voucher-orders`],
        queryFn: async () => Je.parse(V(await Pt(H.get(`/vouchers/orders`), []))),
        staleTime: 3e4
    })
}

function Lt(e) {
    return a({
        queryKey: [J, `voucher-orders`, `detail`, e],
        queryFn: async () => Le.parse(V(await H.get(`/vouchers/orders/${e}`))),
        enabled: !!e,
        staleTime: 3e4,
        retry: (e, t) => {
            let n = t.status;
            return n === 401 || n === 403 || n === 404 ? !1 : e < 2
        }
    })
}

function Rt(e = !0) {
    return a({
        queryKey: [J, `voucher-cards`],
        queryFn: async () => Re.parse(V(await Pt(H.get(`/vouchers/cards`), []))),
        enabled: e,
        staleTime: 3e4
    })
}

function zt() {
    return o({
        gcTime: 0,
        mutationFn: async e => ze.parse(V(await H.post(`/vouchers/cards/${e}/otp`, {})))
    })
}

function Bt() {
    let e = i();
    return o({
        gcTime: 0,
        mutationFn: async e => Be.parse(V(await H.post(`/vouchers/cards/${e.assignmentId}/reveal`, {
            otp: e.otp
        }))),
        onSuccess: () => e.invalidateQueries({
            queryKey: [J, `voucher-cards`]
        })
    })
}

function Vt(e, t = !1) {
    let n = new URLSearchParams;
    return n.set(`scope`, e.scope), t ? n.set(`export`, `1`) : (n.set(`page`, String(e.page)), n.set(`page_size`, String(e.pageSize))), e.startDate && n.set(`start_date`, e.startDate), e.endDate && n.set(`end_date`, e.endDate), (e.productName ? ? []).forEach(e => n.append(`product_name`, e)), (e.productCategory ? ? []).forEach(e => n.append(`product_category`, e)), (e.orderStatus ? ? []).forEach(e => n.append(`order_status`, e)), n.toString()
}

function Ht(e, t = !0) {
    return a({
        queryKey: [J, `voucher-orders`, `purchase-history`, e],
        queryFn: async () => Ue.parse(V(await H.get(`/vouchers/purchase-history?${Vt(e)}`))),
        enabled: t,
        placeholderData: r,
        staleTime: 3e4
    })
}
async function Ut(e) {
    return Ue.parse(V(await H.get(`/vouchers/purchase-history?${Vt(e,!0)}`)))
}

function Wt() {
    let e = i();
    return o({
        mutationFn: async e => Ae.parse(V(await H.post(`/vouchers/orders`, { ...e,
            client_request_id: crypto.randomUUID()
        }))),
        onSuccess: () => e.invalidateQueries({
            queryKey: [J, `voucher-orders`]
        })
    })
}

function Gt() {
    let e = i();
    return o({
        mutationFn: async e => je.parse(V(await H.post(`/vouchers/orders/${e.redemption_id}/confirm`, {
            otp: e.otp
        }))),
        onSuccess: () => {
            e.invalidateQueries({
                queryKey: [J, `voucher-orders`]
            }), e.invalidateQueries({
                queryKey: [J, `wallet`]
            })
        }
    })
}

function Kt() {
    return o({
        mutationFn: e => H.post(`/vouchers/orders/${e}/resend-otp`, {})
    })
}

function qt() {
    return a({
        queryKey: [J, `voucher-purchase-options`],
        queryFn: async () => We.parse(V(await Pt(H.get(`/vouchers/purchase-options`), {
            money_purchase_enabled: !1,
            can_buy_for_employees: !1
        }))),
        staleTime: 5 * 6e4
    })
}

function Jt(e) {
    let {
        voucherId: t,
        amount: n,
        orderType: r,
        quantity: i,
        enabled: o
    } = e;
    return a({
        queryKey: [J, `voucher-quote`, t, n, r, i],
        queryFn: async () => Ge.parse(V(await H.get(`/vouchers/catalog/${t}/quote?amount=${n}&order_type=${r}&quantity=${i}`))),
        enabled: o && !!t,
        staleTime: 6e4,
        retry: !1
    })
}

function Yt() {
    let e = i();
    return o({
        mutationFn: async e => Ke.parse(V(await H.post(`/vouchers/purchase`, e))),
        onSettled: () => e.invalidateQueries({
            queryKey: [J, `voucher-orders`]
        })
    })
}

function Xt() {
    let e = i();
    return o({
        mutationFn: async e => qe.parse(V(await H.post(`/vouchers/purchase/${e.redemption_id}/verify`, {
            razorpay_order_id: e.razorpay_order_id,
            razorpay_payment_id: e.razorpay_payment_id,
            razorpay_signature: e.razorpay_signature
        }))),
        onSettled: () => e.invalidateQueries({
            queryKey: [J, `voucher-orders`]
        })
    })
}

function Zt() {
    let e = i();
    return o({
        mutationFn: e => H.post(`/rewards/buy-points`, {
            amount_inr: e,
            client_request_id: crypto.randomUUID()
        }),
        onSuccess: () => {
            e.invalidateQueries({
                queryKey: [J, `wallet`]
            }), e.invalidateQueries({
                queryKey: [J, `purchase-history`]
            }), e.invalidateQueries({
                queryKey: [J, `wallet-transactions`]
            })
        }
    })
}

function Qt() {
    return o({
        mutationFn: async e => me.parse(V(await H.post(`/rewards/buy-points/orders`, e)))
    })
}

function $t() {
    let e = i();
    return o({
        mutationFn: async e => he.parse(V(await H.post(`/rewards/buy-points/orders/${e.order_uu}/verify`, {
            razorpay_order_id: e.razorpay_order_id,
            razorpay_payment_id: e.razorpay_payment_id,
            razorpay_signature: e.razorpay_signature
        }))),
        onSuccess: () => {
            e.invalidateQueries({
                queryKey: [J, `wallet`]
            }), e.invalidateQueries({
                queryKey: [J, `purchase-history`]
            }), e.invalidateQueries({
                queryKey: [J, `wallet-transactions`]
            })
        }
    })
}
async function en(e) {
    return he.parse(V(await H.get(`/rewards/buy-points/orders/${e}`)))
}

function tn() {
    return a({
        queryKey: [J, `purchase-history`],
        queryFn: async () => ge.parse(V(await H.get(`/rewards/purchase-history`))),
        staleTime: 3e4
    })
}

function nn() {
    return a({
        queryKey: [J, `wallet-transactions`],
        queryFn: async () => _e.parse(V(await H.get(`/rewards/transactions`))),
        staleTime: 3e4
    })
}

function rn() {
    let e = i();
    return o({
        mutationFn: e => e.badge_id ? H.post(`/social/posts`, {
            type: `recognition`,
            content: e.content,
            recipient_id: e.recipient_id,
            badge_id: e.badge_id,
            visibility: `company`
        }) : H.post(`/social/posts`, {
            type: `general`,
            content: `👏 ${e.recipient_name} — ${e.content}`,
            visibility: `company`
        }),
        onSuccess: () => {
            e.invalidateQueries({
                queryKey: [J, `feed`]
            }), e.invalidateQueries({
                queryKey: [J, `daily-stats`]
            }), e.invalidateQueries({
                queryKey: [J, `audit`]
            })
        }
    })
}

function an() {
    let e = i();
    return o({
        mutationFn: e => H.post(`/social/posts/${e}/like`),
        onSuccess: () => e.invalidateQueries({
            queryKey: [J, `feed`]
        })
    })
}

function on(e) {
    return a({
        queryKey: [J, `post`, e],
        enabled: !!e,
        queryFn: async () => ue.parse(V(await H.get(`/social/posts/${e}`))),
        staleTime: 15e3
    })
}

function sn(e) {
    let t = i();
    return o({
        mutationFn: t => H.post(`/social/posts/${e}/comments`, {
            comment: t
        }),
        onSuccess: () => {
            t.invalidateQueries({
                queryKey: [J, `post`, e]
            }), t.invalidateQueries({
                queryKey: [J, `feed`]
            })
        }
    })
}

function cn() {
    return a({
        queryKey: [J, `org-settings`],
        queryFn: async () => Me.parse(V(await H.get(`/settings`))),
        staleTime: 6e4
    })
}

function ln() {
    let e = i();
    return o({
        mutationFn: e => H.put(`/settings`, e),
        onSuccess: () => {
            e.invalidateQueries({
                queryKey: [J, `org-settings`]
            }), e.invalidateQueries({
                queryKey: [J, `audit`]
            })
        }
    })
}

function un() {
    return a({
        queryKey: [J, `faqs`],
        queryFn: async () => Ne.parse(V(await H.get(`/faqs`))).faqs,
        staleTime: 3e5
    })
}

function dn() {
    return o({
        mutationFn: e => H.post(`/feedback`, e)
    })
}

function fn() {
    let e = i();
    return o({
        mutationFn: e => H.post(`/vibe/submit`, {
            mood: e.mood,
            emoji: e.emoji
        }),
        onSuccess: () => e.invalidateQueries({
            queryKey: [J, `vibe`]
        })
    })
}

function pn() {
    let e = i();
    return o({
        mutationFn: ({
            content: e,
            visibility: t = `company`,
            type: n = `general`
        }) => H.post(`/social/posts`, {
            type: n,
            content: e,
            visibility: t
        }),
        onSuccess: () => e.invalidateQueries({
            queryKey: [J, `feed`]
        })
    })
}

function mn(e) {
    return e >= 100 ? `Elite` : e >= 55 ? `Premium` : `Standard`
}
var hn = `
.pxp-rec-modal.ex2cl-modal-card{overflow:hidden !important}
/* padding + compensating negative margin so a focused input's outline/ring isn't
   clipped by the scroll container's overflow (nothing shifts position) */
/* KE-9195: the head bleeds -24px upward so its background reaches the card edge,
   but the card is the scroll container and carries padding-top:24px — sticky pins
   to a container's PADDING edge, not its border edge, so top:0 parked the head
   24px lower than its own box and it painted over the first ~10px of the first
   field at scrollTop 0. top:-24px pins it where the bleed already puts it.
   (A compensating margin-top on the scroller only pushed the content down and
   left a visible gap above the head — symptom, not cause.) The 4px padding and
   negative margins stay: they keep a focused input's ring unclipped. */
.pxp-rec-modal>div[style*="flex: 1 1 auto"]{overflow-y:auto;min-height:0;padding:4px 5px;margin:-4px -5px}
.pxp-rec-modal>.ex2cl-head{position:sticky;top:-24px;z-index:3;background:linear-gradient(180deg,rgba(255,255,255,.98),rgba(255,255,255,.9));backdrop-filter:blur(28px) saturate(180%);margin:-24px -26px 14px;padding:22px 26px 12px;border-radius:var(--r-lg) var(--r-lg) 0 0;border-bottom:1px solid rgba(15,18,30,.08)}
.pxp-rec-modal>.ex2cl-foot{flex:0 0 auto;background:rgba(91,91,255,.05);margin:14px -26px -24px;padding:14px 26px;border-radius:0 0 var(--r-lg) var(--r-lg);border-top:1px solid rgba(15,18,30,.08)}
[data-theme="dark"] .pxp-rec-modal>.ex2cl-head,[data-scene="night"] .pxp-rec-modal>.ex2cl-head{background:linear-gradient(180deg,rgba(22,22,32,.98),rgba(22,22,32,.9))}
[data-theme="dark"] .pxp-rec-modal>.ex2cl-foot,[data-scene="night"] .pxp-rec-modal>.ex2cl-foot{background:rgba(255,255,255,.05)}
.pxp-rec-modal .pxp-grid{display:grid;grid-template-columns:repeat(auto-fill,minmax(150px,1fr));gap:10px}
.pxp-rec-modal .pxp-bcard{background:rgba(255,255,255,.6);border:1px solid rgba(127,127,160,.2);border-radius:12px;padding:11px 12px;display:flex;flex-direction:column;gap:4px}
.pxp-rec-modal .pxp-bcard-emo{font-size:22px}
.pxp-rec-modal .pxp-bcard-name{font-size:12.5px;font-weight:800;color:var(--ink)}
.pxp-rec-modal .pxp-bcard-foot{display:flex;gap:6px;align-items:center;margin-top:2px}
.pxp-rec-modal .pxp-pts{font-size:11.5px;font-weight:800;color:var(--warning)}
.pxp-rec-modal .pxp-tier{font-size:9.5px;font-weight:800;text-transform:uppercase;padding:2px 7px;border-radius:20px;background:var(--accent-50);color:var(--accent)}
.pxp-rec-modal .pxp-pick{cursor:pointer;transition:all .15s}
.pxp-rec-modal .pxp-pick.sel{border-color:var(--accent);box-shadow:0 0 0 2px rgba(91,91,255,.28)}
.pxp-rec-modal .pxp-ai{background:linear-gradient(135deg,rgba(91,91,255,.14),rgba(138,77,255,.09));border:1px solid rgba(91,91,255,.26);border-radius:18px;padding:13px 15px;display:flex;align-items:center;gap:12px;box-shadow:var(--gloss-strong),var(--drop-md)}
.pxp-rec-modal .pxp-ai-icon{width:36px;height:36px;border-radius:11px;background:linear-gradient(135deg,var(--accent),var(--accent-2));display:flex;align-items:center;justify-content:center;color:#fff;font-size:17px;flex-shrink:0;box-shadow:0 4px 14px rgba(91,91,255,.36)}
.pxp-rec-modal .pxp-ai-body{flex:1;min-width:0}
.pxp-rec-modal .pxp-ai-label{font-size:10px;font-weight:800;color:var(--accent-2);text-transform:uppercase;letter-spacing:.1em;margin-bottom:2px}
.pxp-rec-modal .pxp-ai-text{font-size:12.5px;font-weight:600;line-height:1.4;color:var(--ink)}
.pxp-rec-modal .pxp-ai-chip{padding:5px 11px;border-radius:20px;font-size:11.5px;font-weight:600;border:1px solid rgba(91,91,255,.2);background:rgba(255,255,255,.7);color:var(--accent);cursor:pointer;font-family:inherit;transition:all .15s;white-space:nowrap}
.pxp-rec-modal .pxp-ai-chip:hover{background:var(--accent);color:#fff}
`;

function gn({
    open: e,
    onOpenChange: t
}) {
    let n = kt(),
        r = Y(),
        i = ft(),
        a = rn(),
        {
            toast: o
        } = d(),
        s = r.data ? ? [],
        [c, l] = (0, I.useState)(``),
        [u, f] = (0, I.useState)(``),
        [p, h] = (0, I.useState)(``),
        g = u || s[0] ? .id || ``,
        _ = () => {
            l(``), f(``), h(``)
        },
        v = (n.data ? ? []).find(e => e.id === c) ? .name ? ? ``;
    return (0, L.jsxs)(m, {
        open: e,
        onOpenChange: t,
        className: `pxp-rec-modal`,
        icon: `🏅`,
        title: `Recognize a Colleague`,
        subtitle: `Send a badge and appreciation to a team member.`,
        footer: (0, L.jsxs)(L.Fragment, {
            children: [(0, L.jsx)(`button`, {
                type: `button`,
                className: `ex2cl-btn ex2cl-btn-ghost`,
                onClick: () => t(!1),
                children: `Cancel`
            }), (0, L.jsx)(`button`, {
                type: `button`,
                className: `ex2cl-btn ex2cl-btn-primary`,
                onClick: () => {
                    !c || !p.trim() || a.mutate({
                        recipient_id: c,
                        recipient_name: v || `a colleague`,
                        content: p.trim(),
                        badge_id: g || void 0
                    }, {
                        onSuccess: () => {
                            o({
                                variant: `success`,
                                title: `Recognition posted 🎉`,
                                description: `Shared to the feed.`
                            }), _(), t(!1)
                        },
                        onError: e => o({
                            variant: `error`,
                            title: `Could not post`,
                            description: String(e)
                        })
                    })
                },
                disabled: !c || !p.trim() || a.isPending,
                children: a.isPending ? `Posting…` : `Give Recognition`
            })]
        }),
        children: [(0, L.jsx)(`style`, {
            children: hn
        }), (0, L.jsxs)(`div`, {
            id: `pxp-rec-form`,
            children: [(0, L.jsxs)(`div`, {
                className: `form-group`,
                children: [(0, L.jsx)(`label`, {
                    className: `form-label`,
                    children: `Who are you recognizing?`
                }), (0, L.jsxs)(`select`, {
                    className: `form-input`,
                    value: c,
                    onChange: e => l(e.target.value),
                    children: [(0, L.jsx)(`option`, {
                        value: ``,
                        children: n.isLoading ? `Loading…` : `Select team member…`
                    }), (n.data ? ? []).map(e => (0, L.jsx)(`option`, {
                        value: e.id,
                        children: e.name
                    }, e.id))]
                })]
            }), (0, L.jsxs)(`div`, {
                className: `form-group`,
                children: [(0, L.jsx)(`label`, {
                    className: `form-label`,
                    children: `Choose a badge`
                }), (0, L.jsx)(`div`, {
                    className: `pxp-grid`,
                    children: s.map(e => (0, L.jsxs)(`label`, {
                        className: `pxp-bcard pxp-pick${g===e.id?` sel`:``}`,
                        onClick: () => f(e.id),
                        children: [(0, L.jsx)(`div`, {
                            className: `pxp-bcard-emo`,
                            children: e.icon || `🏅`
                        }), (0, L.jsx)(`div`, {
                            className: `pxp-bcard-name`,
                            children: e.name
                        }), (0, L.jsxs)(`div`, {
                            className: `pxp-bcard-foot`,
                            children: [(0, L.jsxs)(`span`, {
                                className: `pxp-pts`,
                                children: [e.points, ` pts`]
                            }), (0, L.jsx)(`span`, {
                                className: `pxp-tier`,
                                children: mn(e.points)
                            })]
                        })]
                    }, e.id))
                })]
            }), (i.data ? ? []).length > 0 && (0, L.jsxs)(`div`, {
                className: `form-group`,
                children: [(0, L.jsx)(`label`, {
                    className: `form-label`,
                    children: `Tag a culture value (optional)`
                }), (0, L.jsx)(`div`, {
                    style: {
                        display: `flex`,
                        gap: 6,
                        flexWrap: `wrap`
                    },
                    children: (i.data ? ? []).map(e => (0, L.jsxs)(`span`, {
                        className: `chip ci`,
                        children: [e.icon, ` `, e.name]
                    }, e.id))
                })]
            }), (0, L.jsxs)(`div`, {
                className: `form-group`,
                children: [(0, L.jsx)(`div`, {
                    style: {
                        display: `flex`,
                        alignItems: `center`,
                        justifyContent: `space-between`,
                        gap: 8
                    },
                    children: (0, L.jsx)(`label`, {
                        className: `form-label`,
                        style: {
                            margin: 0
                        },
                        children: `Recognition message`
                    })
                }), (0, L.jsx)(`textarea`, {
                    className: `form-input`,
                    rows: 3,
                    placeholder: `What are you recognizing them for?`,
                    value: p,
                    onChange: e => h(e.target.value)
                })]
            })]
        })]
    })
}
var _n = {
        Ownership: `Take full responsibility for outcomes`,
        Speed: `Move fast, ship iteratively, learn from feedback`,
        Accountability: `Own both successes and failures`,
        Excellence: `Hold a high quality bar in everything`
    },
    vn = `
.pxp-nom-modal.ex2cl-modal-card{overflow:hidden !important}
/* KE-9195: the head bleeds -24px upward so its background reaches the card edge,
   but the card is the scroll container and carries padding-top:24px — sticky pins
   to a container's PADDING edge, not its border edge, so top:0 parked the head
   24px lower than its own box and it painted over the first ~10px of the first
   field at scrollTop 0. top:-24px pins it where the bleed already puts it.
   (A compensating margin-top on the scroller only pushed the content down and
   left a visible gap above the head — symptom, not cause.) The 4px padding and
   negative margins stay: they keep a focused input's ring unclipped. */
.pxp-nom-modal>div[style*="flex: 1 1 auto"]{overflow-y:auto;min-height:0;padding:4px 5px;margin:-4px -5px}
.pxp-nom-modal>.ex2cl-head{position:sticky;top:-24px;z-index:3;background:linear-gradient(180deg,rgba(255,255,255,.98),rgba(255,255,255,.9));backdrop-filter:blur(28px) saturate(180%);margin:-24px -26px 14px;padding:22px 26px 12px;border-radius:var(--r-lg) var(--r-lg) 0 0;border-bottom:1px solid rgba(15,18,30,.08)}
.pxp-nom-modal>.ex2cl-foot{flex:0 0 auto;background:rgba(91,91,255,.05);margin:14px -26px -24px;padding:14px 26px;border-radius:0 0 var(--r-lg) var(--r-lg);border-top:1px solid rgba(15,18,30,.08)}
[data-theme="dark"] .pxp-nom-modal>.ex2cl-head,[data-scene="night"] .pxp-nom-modal>.ex2cl-head{background:linear-gradient(180deg,rgba(22,22,32,.98),rgba(22,22,32,.9))}
[data-theme="dark"] .pxp-nom-modal>.ex2cl-foot,[data-scene="night"] .pxp-nom-modal>.ex2cl-foot{background:rgba(255,255,255,.05)}
.pxp-nom-modal .nom-step{font-size:11.5px;color:var(--ink-muted);margin-bottom:12px}
.pxp-nom-modal .pxp-grid{display:grid;grid-template-columns:repeat(auto-fill,minmax(210px,1fr));gap:12px}
.pxp-nom-modal .pxp-bcard{background:rgba(255,255,255,.6);border:1px solid rgba(127,127,160,.2);border-radius:14px;padding:13px 14px;display:flex;flex-direction:column;gap:5px}
.pxp-nom-modal .pxp-bcard-emo{font-size:24px}
.pxp-nom-modal .pxp-bcard-name{font-size:14px;font-weight:800;color:var(--ink)}
.pxp-nom-modal .pxp-bcard-desc{font-size:12px;color:var(--ink-muted);line-height:1.4}
.pxp-nom-modal .pxp-pick{cursor:pointer;transition:all .15s}
.pxp-nom-modal .pxp-pick.sel{border-color:var(--accent);box-shadow:0 0 0 2px rgba(91,91,255,.28)}
.pxp-nom-modal .nom-hint{font-size:11.5px;color:var(--ink-muted);margin-top:6px}
`;

function yn({
    open: e,
    onOpenChange: t
}) {
    let n = kt(),
        r = Ze(),
        i = ft(),
        a = ht(),
        {
            toast: o
        } = d(),
        [s, c] = (0, I.useState)(1),
        [l, u] = (0, I.useState)(``),
        [f, p] = (0, I.useState)(``),
        [h, g] = (0, I.useState)(``),
        _ = () => {
            c(1), u(``), p(``), g(``)
        },
        v = () => {
            _(), t(!1)
        },
        y = () => {
            !l || !f || !h.trim() || a.mutate({
                nominee_id: f,
                culture_value_id: l,
                message: h.trim()
            }, {
                onSuccess: () => {
                    o({
                        variant: `success`,
                        title: `Nomination submitted`,
                        description: `Sent for approval.`
                    }), v()
                },
                onError: e => o({
                    variant: `error`,
                    title: `Could not nominate`,
                    description: String(e)
                })
            })
        },
        b = (n.data ? ? []).filter(e => e.id !== r.data ? .id),
        x = (i.data ? ? []).find(e => e.id === l),
        S = s === 1 && !l || s === 2 && !f || s === 3 && (!h.trim() || a.isPending),
        C = s === 1 ? `Next — Choose Person` : s === 2 ? `Next — Add Message` : a.isPending ? `Submitting…` : `Submit Nomination`;
    return (0, L.jsxs)(m, {
        open: e,
        onOpenChange: e => e ? t(!0) : v(),
        className: `pxp-nom-modal`,
        icon: `✦`,
        title: `Nominate a Colleague`,
        subtitle: `Recognize a peer who lived a culture value.`,
        footer: (0, L.jsxs)(L.Fragment, {
            children: [(0, L.jsx)(`button`, {
                type: `button`,
                className: `ex2cl-btn ex2cl-btn-ghost`,
                onClick: () => s === 1 ? v() : c(e => e - 1),
                children: s === 1 ? `Cancel` : `Back`
            }), (0, L.jsx)(`button`, {
                type: `button`,
                className: `ex2cl-btn ex2cl-btn-primary`,
                onClick: () => {
                    s === 1 ? c(2) : s === 2 ? c(3) : y()
                },
                disabled: S,
                children: C
            })]
        }),
        children: [(0, L.jsx)(`style`, {
            children: vn
        }), s === 1 && (0, L.jsxs)(L.Fragment, {
            children: [(0, L.jsx)(`div`, {
                className: `nom-step`,
                children: `Step 1 of 3 · Which culture value did they demonstrate?`
            }), (0, L.jsx)(`div`, {
                className: `pxp-grid`,
                children: (i.data ? ? []).map(e => (0, L.jsxs)(`label`, {
                    className: `pxp-bcard pxp-pick${l===e.id?` sel`:``}`,
                    onClick: () => u(e.id),
                    children: [(0, L.jsx)(`div`, {
                        className: `pxp-bcard-emo`,
                        children: e.icon
                    }), (0, L.jsx)(`div`, {
                        className: `pxp-bcard-name`,
                        children: e.name
                    }), (0, L.jsx)(`div`, {
                        className: `pxp-bcard-desc`,
                        children: e.description || _n[e.name] || ``
                    })]
                }, e.id))
            })]
        }), s === 2 && (0, L.jsxs)(L.Fragment, {
            children: [(0, L.jsxs)(`div`, {
                className: `nom-step`,
                children: [`Step 2 of 3 · Who are you nominating for `, (0, L.jsx)(`b`, {
                    children: x ? .name
                }), `?`]
            }), (0, L.jsxs)(`div`, {
                className: `form-group`,
                children: [(0, L.jsx)(`label`, {
                    className: `form-label`,
                    children: `Who are you nominating?`
                }), (0, L.jsxs)(`select`, {
                    className: `form-input`,
                    value: f,
                    onChange: e => p(e.target.value),
                    children: [(0, L.jsx)(`option`, {
                        value: ``,
                        children: n.isLoading ? `Loading…` : `Select a colleague…`
                    }), b.map(e => (0, L.jsx)(`option`, {
                        value: e.id,
                        children: e.name
                    }, e.id))]
                }), !n.isLoading && b.length === 0 && (0, L.jsx)(`div`, {
                    className: `nom-hint`,
                    children: `No colleagues are set up to be nominated yet.`
                })]
            })]
        }), s === 3 && (0, L.jsxs)(L.Fragment, {
            children: [(0, L.jsx)(`div`, {
                className: `nom-step`,
                children: `Step 3 of 3 · Why does this nomination stand out?`
            }), (0, L.jsxs)(`div`, {
                className: `form-group`,
                children: [(0, L.jsx)(`label`, {
                    className: `form-label`,
                    children: `Why?`
                }), (0, L.jsx)(`textarea`, {
                    className: `form-input`,
                    rows: 4,
                    placeholder: `What did they do?`,
                    value: h,
                    onChange: e => g(e.target.value)
                })]
            })]
        })]
    })
}
var bn = [{
    value: `bug_report`,
    label: `Bug Report`
}, {
    value: `feature_request`,
    label: `Feature Request`
}, {
    value: `recognition_issue`,
    label: `Recognition / Points`
}, {
    value: `wallet_issue`,
    label: `Wallet / Payment`
}, {
    value: `general_feedback`,
    label: `General`
}];

function xn({
    open: e,
    onOpenChange: t
}) {
    let n = dn(),
        r = un(),
        {
            toast: i
        } = d(),
        [a, o] = (0, I.useState)(`faq`),
        [s, c] = (0, I.useState)(null),
        [l, u] = (0, I.useState)(`general_feedback`),
        [h, g] = (0, I.useState)(``),
        [_, v] = (0, I.useState)(``);
    return (0, L.jsxs)(m, {
        open: e,
        onOpenChange: t,
        title: `Help & Support`,
        description: `Find answers or tell us what's working.`,
        footer: a === `feedback` ? (0, L.jsxs)(L.Fragment, {
            children: [(0, L.jsx)(`button`, {
                type: `button`,
                className: `ex2cl-btn ex2cl-btn-ghost`,
                onClick: () => t(!1),
                children: `Cancel`
            }), (0, L.jsx)(`button`, {
                type: `button`,
                className: `ex2cl-btn ex2cl-btn-primary`,
                onClick: () => {
                    !h.trim() || !_.trim() || n.mutate({
                        category: l,
                        subject: h.trim(),
                        description: _.trim()
                    }, {
                        onSuccess: () => {
                            i({
                                variant: `success`,
                                title: `Thanks for the feedback!`
                            }), g(``), v(``), t(!1)
                        },
                        onError: e => i({
                            variant: `error`,
                            title: `Could not submit`,
                            description: String(e)
                        })
                    })
                },
                disabled: !h.trim() || !_.trim() || n.isPending,
                children: n.isPending ? `Sending…` : `Submit`
            })]
        }) : (0, L.jsx)(`button`, {
            type: `button`,
            className: `ex2cl-btn ex2cl-btn-ghost`,
            onClick: () => t(!1),
            children: `Close`
        }),
        children: [(0, L.jsxs)(`div`, {
            className: `pxp-feed-tabs`,
            style: {
                marginBottom: 14
            },
            children: [(0, L.jsx)(`button`, {
                type: `button`,
                className: `pxp-ftab${a===`faq`?` active`:``}`,
                onClick: () => o(`faq`),
                children: `FAQ`
            }), (0, L.jsx)(`button`, {
                type: `button`,
                className: `pxp-ftab${a===`feedback`?` active`:``}`,
                onClick: () => o(`feedback`),
                children: `Send Feedback`
            })]
        }), a === `faq` ? (0, L.jsxs)(`div`, {
            className: `flex flex-col gap-2 max-h-[320px] overflow-y-auto`,
            children: [r.isLoading && (0, L.jsx)(`p`, {
                className: `pxp-kpi-sub`,
                children: `Loading…`
            }), r.data && r.data.length === 0 && (0, L.jsx)(`p`, {
                className: `pxp-kpi-sub`,
                children: `No FAQs yet.`
            }), (r.data ? ? []).map(e => (0, L.jsxs)(`div`, {
                className: `pxp-card`,
                style: {
                    padding: 12
                },
                children: [(0, L.jsxs)(`button`, {
                    type: `button`,
                    onClick: () => c(s === e.id ? null : e.id),
                    style: {
                        width: `100%`,
                        textAlign: `left`,
                        fontWeight: 700,
                        fontSize: `13px`,
                        color: `var(--ink)`,
                        cursor: `pointer`
                    },
                    children: [s === e.id ? `▾ ` : `▸ `, e.question]
                }), s === e.id && (0, L.jsx)(`div`, {
                    className: `pxp-kpi-sub`,
                    style: {
                        marginTop: 8,
                        lineHeight: 1.5
                    },
                    children: e.answer
                })]
            }, e.id))]
        }) : (0, L.jsxs)(`div`, {
            className: `flex flex-col gap-4`,
            children: [(0, L.jsxs)(`label`, {
                className: `flex flex-col gap-1.5`,
                children: [(0, L.jsx)(`span`, {
                    className: `text-[13px] font-medium text-[var(--ink)]`,
                    children: `Category`
                }), (0, L.jsx)(f, {
                    value: l,
                    onValueChange: u,
                    options: bn
                })]
            }), (0, L.jsxs)(`label`, {
                className: `flex flex-col gap-1.5`,
                children: [(0, L.jsx)(`span`, {
                    className: `text-[13px] font-medium text-[var(--ink)]`,
                    children: `Subject`
                }), (0, L.jsx)(p, {
                    value: h,
                    onChange: e => g(e.target.value),
                    placeholder: `Short summary`,
                    maxLength: 120
                })]
            }), (0, L.jsxs)(`label`, {
                className: `flex flex-col gap-1.5`,
                children: [(0, L.jsx)(`span`, {
                    className: `text-[13px] font-medium text-[var(--ink)]`,
                    children: `Description`
                }), (0, L.jsx)(`textarea`, {
                    className: `min-h-[96px] rounded-[var(--r-sm)] border border-[var(--edge-soft)] bg-[var(--glass)] px-3 py-2 text-sm text-[var(--ink)] outline-none focus-visible:ring-2 focus-visible:ring-[var(--accent)]`,
                    placeholder: `What happened / what would help?`,
                    value: _,
                    onChange: e => v(e.target.value),
                    maxLength: 2e3
                })]
            })]
        })]
    })
}
var Sn = `pxp:notifs-read-at`,
    Cn = l(e => ({
        readAt: Number(localStorage.getItem(Sn) ? ? 0),
        markAllRead: () => {
            let t = Date.now();
            localStorage.setItem(Sn, String(t)), e({
                readAt: t
            })
        }
    }));

function wn(e) {
    if (!e) return `just now`;
    let t = (Date.now() - new Date(e).getTime()) / 1e3;
    return t < 90 ? `just now` : t < 3600 ? `${Math.round(t/60)}m ago` : t < 86400 ? `${Math.round(t/3600)}h ago` : `${Math.round(t/86400)}d ago`
}

function Tn() {
    let e = nt(),
        t = Ze(),
        n = kt(),
        r = Y(),
        {
            readAt: i,
            markAllRead: a
        } = Cn(),
        o = {};
    for (let e of n.data ? ? []) o[e.id] = e.name;
    t.data && (o[t.data.id] = t.data.name);
    let s = {};
    for (let e of r.data ? ? []) s[e.id] = {
        name: e.name,
        icon: e.icon
    };
    let c = (e.data ? .posts ? ? []).filter(e => e.type === `recognition` || e.type === `announcement` || e.type === `celebration`).slice(0, 8).map(e => {
        let n = o[e.user_id] ? ? `Someone`,
            r = !!e.created_at && new Date(e.created_at).getTime() > i;
        if (e.type === `recognition`) {
            let i = e.recipient_id === t.data ? .id,
                a = i ? `you` : o[e.recipient_id ? ? ``] ? ? `a colleague`,
                c = e.badge_id ? s[e.badge_id] : void 0,
                l = c ? ` the ${c.name} badge` : ` a recognition`,
                u = e.points_assigned > 0 ? ` (+${e.points_assigned} pts)` : ``;
            return {
                id: e.id,
                ic: `🏅`,
                unread: r,
                when: e.created_at,
                title: i ? `You were recognized!` : `${a} was recognized`,
                desc: `${n} gave ${a}${l}${u}`
            }
        }
        return {
            id: e.id,
            ic: e.type === `announcement` ? `📢` : `🎉`,
            unread: r,
            when: e.created_at,
            title: e.type === `announcement` ? `${n} posted a company announcement` : `${n} shared a celebration`,
            desc: e.content.length > 90 ? `${e.content.slice(0,90)}…` : e.content
        }
    });
    return {
        items: c,
        unreadCount: c.filter(e => e.unread).length,
        markAllRead: a
    }
}

function En({
    open: e,
    onOpenChange: t
}) {
    let {
        items: n,
        unreadCount: r,
        markAllRead: i
    } = Tn();
    return (0, L.jsxs)(m, {
        open: e,
        onOpenChange: t,
        title: `🔔 Notifications`,
        description: r > 0 ? `${r} new` : void 0,
        footer: (0, L.jsxs)(L.Fragment, {
            children: [r > 0 && (0, L.jsx)(`button`, {
                type: `button`,
                className: `ex2cl-btn ex2cl-btn-ghost`,
                onClick: i,
                children: `✓ All read`
            }), (0, L.jsx)(`button`, {
                type: `button`,
                className: `ex2cl-btn ex2cl-btn-ghost`,
                onClick: () => t(!1),
                children: `Close`
            })]
        }),
        children: [n.length === 0 && (0, L.jsx)(`div`, {
            style: {
                padding: `18px 0`,
                textAlign: `center`,
                color: `var(--ink-subtle)`,
                fontSize: `12.5px`
            },
            children: `No notifications yet — recognitions and announcements will show up here.`
        }), n.map(e => (0, L.jsxs)(`div`, {
            style: {
                display: `flex`,
                gap: 10,
                alignItems: `flex-start`,
                padding: `9px 0`,
                borderTop: `1px solid var(--edge-soft)`
            },
            children: [(0, L.jsx)(`div`, {
                style: {
                    width: 32,
                    height: 32,
                    fontSize: 15,
                    borderRadius: 10,
                    background: `rgba(91,91,255,.1)`,
                    display: `flex`,
                    alignItems: `center`,
                    justifyContent: `center`,
                    flex: `none`
                },
                children: e.ic
            }), (0, L.jsxs)(`div`, {
                style: {
                    flex: 1
                },
                children: [(0, L.jsxs)(`div`, {
                    style: {
                        fontSize: `12.5px`,
                        fontWeight: 700,
                        color: `var(--ink)`
                    },
                    children: [e.title, e.unread && (0, L.jsx)(`span`, {
                        style: {
                            display: `inline-block`,
                            width: 7,
                            height: 7,
                            borderRadius: `50%`,
                            background: `var(--accent)`,
                            verticalAlign: `middle`,
                            marginLeft: 5
                        }
                    })]
                }), e.desc && (0, L.jsx)(`div`, {
                    style: {
                        fontSize: 12,
                        color: `var(--ink-muted)`,
                        marginTop: 2
                    },
                    children: e.desc
                }), (0, L.jsx)(`div`, {
                    style: {
                        fontSize: `10.5px`,
                        color: `var(--ink-subtle)`,
                        marginTop: 2
                    },
                    children: wn(e.when)
                })]
            })]
        }, e.id)), n.length > 0 && (0, L.jsxs)(`div`, {
            style: {
                textAlign: `center`,
                fontSize: 11,
                color: `var(--ink-subtle)`,
                marginTop: 8
            },
            children: [`Showing last `, n.length, ` notifications`]
        })]
    })
}
var Dn = l(e => ({
        open: !1,
        setOpen: t => e({
            open: t
        })
    })),
    On = l(e => ({
        open: !1,
        setOpen: t => e({
            open: t
        })
    })),
    kn = l(e => ({
        open: !1,
        setOpen: t => e({
            open: t
        })
    })),
    An = l(e => ({
        open: !1,
        setOpen: t => e({
            open: t
        })
    }));

function jn({
    role: e,
    title: t,
    subtitle: n,
    tabs: r,
    active: i,
    onSelect: a,
    children: o
}) {
    let {
        open: s,
        setOpen: c
    } = Dn(), {
        open: l,
        setOpen: u
    } = On(), {
        open: d,
        setOpen: f
    } = kn(), {
        open: p,
        setOpen: m
    } = An(), {
        unreadCount: h
    } = Tn();
    return (0, L.jsxs)(`div`, {
        className: `role-panel active`,
        id: `peo-${e}`,
        children: [(0, L.jsx)(gn, {
            open: s,
            onOpenChange: c
        }), (0, L.jsx)(yn, {
            open: l,
            onOpenChange: u
        }), (0, L.jsx)(xn, {
            open: d,
            onOpenChange: f
        }), (0, L.jsx)(En, {
            open: p,
            onOpenChange: m
        }), (0, L.jsxs)(`div`, {
            className: `pxp-hdr`,
            children: [(0, L.jsxs)(`div`, {
                className: `pxp-hdr-top`,
                children: [(0, L.jsxs)(`div`, {
                    className: `pxp-title`,
                    children: [(0, L.jsx)(`h2`, {
                        children: t
                    }), (0, L.jsx)(`span`, {
                        className: `pxp-pill`,
                        children: `PeopleXP`
                    }), (0, L.jsx)(`p`, {
                        children: n
                    })]
                }), (0, L.jsxs)(`div`, {
                    className: `pxp-hdr-actions`,
                    children: [(0, L.jsx)(`button`, {
                        type: `button`,
                        className: `btn bs bsm`,
                        title: `Help & Support`,
                        onClick: () => f(!0),
                        children: `?`
                    }), (0, L.jsxs)(`button`, {
                        type: `button`,
                        className: `btn bs bsm pxp-bell`,
                        title: `Notifications`,
                        onClick: () => m(!0),
                        children: [`🔔`, h > 0 && (0, L.jsx)(`span`, {
                            className: `pxp-bell-dot`,
                            children: h
                        })]
                    }), (0, L.jsx)(`button`, {
                        type: `button`,
                        className: `btn bp bsm`,
                        onClick: () => c(!0),
                        children: `＋ Recognize`
                    })]
                })]
            }), (0, L.jsx)(`div`, {
                className: `pxp-subtabs`,
                children: r.map(e => (0, L.jsxs)(`button`, {
                    type: `button`,
                    className: `pxp-stab${i===e.key?` active`:``}`,
                    onClick: () => a(e.key),
                    children: [e.star ? `✦ ` : ``, e.label]
                }, e.key))
            })]
        }), o]
    })
}

function Mn({
    id: e,
    children: t
}) {
    return (0, L.jsxs)(`div`, {
        className: `screen active`,
        id: e,
        children: [(0, L.jsx)(`div`, {
            id: `${e}-body`,
            children: t
        }), (0, L.jsx)(D, {})]
    })
}
var Nn = 10;

function Pn(e, t) {
    let n = t.trim().toLowerCase();
    return n ? e.filter(e => e.name.toLowerCase().includes(n) || e.email.toLowerCase().includes(n)).slice(0, Nn) : []
}
var Fn = e => [e.email, e.department].filter(Boolean).join(` · `);

function In({
    colleagues: e,
    value: t,
    onChange: n,
    loading: r
}) {
    let i = (0, I.useId)(),
        a = e.find(e => e.id === t),
        [o, s] = (0, I.useState)(a ? .name ? ? ``),
        [c, l] = (0, I.useState)(!1),
        [u, d] = (0, I.useState)(0),
        f = c ? Pn(e, o) : [],
        p = c && o.trim() !== ``,
        m = (0, I.useRef)(null),
        h = p && f.length > 0;
    (0, I.useEffect)(() => {
        h && m.current ? .scrollIntoView ? .({
            block: `nearest`
        })
    }, [h]), (0, I.useEffect)(() => {
        h && m.current ? .children[u] ? .scrollIntoView ? .({
            block: `nearest`
        })
    }, [h, u]), (0, I.useEffect)(() => {
        if (!p) return;
        let e = e => {
            e.key === `Escape` && (e.stopPropagation(), l(!1))
        };
        return window.addEventListener(`keydown`, e, {
            capture: !0
        }), () => window.removeEventListener(`keydown`, e, {
            capture: !0
        })
    }, [p]);
    let g = e => {
            n(e.id), s(e.name), l(!1)
        },
        _ = e => {
            if (e.key === `ArrowDown` || e.key === `ArrowUp`) {
                if (e.preventDefault(), !c) {
                    l(!0);
                    return
                }
                if (f.length) {
                    let t = e.key === `ArrowDown` ? 1 : -1;
                    d(e => (e + t + f.length) % f.length)
                }
            } else e.key === `Enter` && p && f[u] && (e.preventDefault(), g(f[u]))
        },
        v = !r && e.length === 0;
    return (0, L.jsxs)(`div`, {
        className: `vgm-cs`,
        children: [(0, L.jsx)(`label`, {
            className: `form-label`,
            htmlFor: `${i}-in`,
            children: `Colleague`
        }), (0, L.jsx)(`input`, {
            id: `${i}-in`,
            className: `form-input`,
            role: `combobox`,
            "aria-expanded": p && f.length > 0,
            "aria-controls": `${i}-list`,
            "aria-autocomplete": `list`,
            "aria-activedescendant": p && f[u] ? `${i}-opt-${u}` : void 0,
            autoComplete: `off`,
            disabled: r || v,
            placeholder: r ? `Loading colleagues…` : `Search by name or email`,
            value: o,
            onChange: e => {
                s(e.target.value), d(0), l(!0), t && n(``)
            },
            onFocus: () => l(!0),
            onBlur: () => l(!1),
            onKeyDown: _
        }), p && f.length === 0 && (0, L.jsxs)(`div`, {
            className: `vgm-note`,
            role: `status`,
            style: {
                marginTop: 4
            },
            children: [`No colleagues match “`, o.trim(), `”.`]
        }), p && f.length > 0 && (0, L.jsx)(`ul`, {
            ref: m,
            className: `vgm-cs-list`,
            role: `listbox`,
            id: `${i}-list`,
            "aria-label": `Colleagues`,
            children: f.map((e, t) => (0, L.jsxs)(`li`, {
                id: `${i}-opt-${t}`,
                role: `option`,
                "aria-selected": t === u,
                className: t === u ? `on` : void 0,
                onMouseDown: t => {
                    t.preventDefault(), g(e)
                },
                children: [e.name, Fn(e) && (0, L.jsx)(`span`, {
                    className: `vgm-pick-sub`,
                    children: Fn(e)
                })]
            }, e.id))
        }), a && !p && Fn(a) && (0, L.jsx)(`div`, {
            className: `vgm-note`,
            style: {
                marginTop: 4
            },
            children: Fn(a)
        }), !a && !c && o.trim() !== `` && (0, L.jsx)(`div`, {
            className: `vgm-err`,
            role: `status`,
            children: `Pick a colleague from the list.`
        }), v && (0, L.jsx)(`div`, {
            className: `vgm-note`,
            style: {
                marginTop: 4
            },
            children: `No colleagues are set up to receive a gift yet.`
        })]
    })
}
var Ln = [500, 1e3, 2e3, 5e3],
    Rn = 25,
    Z = e => `₹${e.toLocaleString(`en-IN`,{maximumFractionDigits:2})}`,
    zn = e => e instanceof Error ? e.message : String(e),
    Bn = e => `Buy ${Z(Number(e.min??0))} & get ${e.flat_discount?Z(Number(e.flat_discount)):`${e.percentage??0}%`} OFF`,
    Vn = `
/* Scroll containment (same treatment as .pxp-rec-modal): the body scrolls
   between a sticky header and a solid footer band, so content never slides
   underneath the action buttons. */
.pxp-vgm.ex2cl-modal-card{overflow:hidden !important}
/* KE-9195: the head bleeds -24px upward so its background reaches the card edge,
   but the card is the scroll container and carries padding-top:24px — sticky pins
   to a container's PADDING edge, not its border edge, so top:0 parked the head
   24px lower than its own box and it painted over the first ~10px of the first
   field at scrollTop 0. top:-24px pins it where the bleed already puts it.
   (A compensating margin-top on the scroller only pushed the content down and
   left a visible gap above the head — symptom, not cause.) The 4px padding and
   negative margins stay: they keep a focused input's ring unclipped. */
.pxp-vgm>div[style*="flex: 1 1 auto"]{overflow-y:auto;min-height:0;padding:4px 5px;margin:-4px -5px}
.pxp-vgm>.ex2cl-head{position:sticky;top:-24px;z-index:3;background:linear-gradient(180deg,rgba(255,255,255,.98),rgba(255,255,255,.9));backdrop-filter:blur(28px) saturate(180%);margin:-24px -26px 14px;padding:22px 26px 12px;border-radius:var(--r-lg) var(--r-lg) 0 0;border-bottom:1px solid rgba(15,18,30,.08)}
.pxp-vgm>.ex2cl-foot{flex:0 0 auto;background:rgba(91,91,255,.05);margin:14px -26px -24px;padding:14px 26px;border-radius:0 0 var(--r-lg) var(--r-lg);border-top:1px solid rgba(15,18,30,.08)}
[data-theme="dark"] .pxp-vgm>.ex2cl-head,[data-scene="night"] .pxp-vgm>.ex2cl-head{background:linear-gradient(180deg,rgba(22,22,32,.98),rgba(22,22,32,.9))}
[data-theme="dark"] .pxp-vgm>.ex2cl-foot,[data-scene="night"] .pxp-vgm>.ex2cl-foot{background:rgba(255,255,255,.05)}
.pxp-vgm .vgm-col{display:flex;flex-direction:column;gap:14px;padding-top:10px}
.pxp-vgm .form-group{margin-bottom:0}
.pxp-vgm .vgm-banner{border-radius:14px;overflow:hidden;background:rgba(127,127,160,.08);border:1px solid rgba(127,127,160,.16);text-align:center}
.pxp-vgm .vgm-banner img{max-width:100%;max-height:110px;object-fit:contain;display:block;margin:0 auto}
.pxp-vgm .vgm-desc{font-size:12.5px;line-height:1.5;color:var(--ink-muted)}
.pxp-vgm .vgm-grid{display:grid;grid-template-columns:repeat(auto-fill,minmax(108px,1fr));gap:10px}
.pxp-vgm .vgm-grid.two{grid-template-columns:1fr 1fr}
.pxp-vgm .vgm-den{position:relative;display:flex;flex-direction:column;align-items:flex-start;gap:2px;padding:11px 12px;border-radius:12px;background:rgba(255,255,255,.6);border:1px solid rgba(127,127,160,.22);cursor:pointer;font-family:inherit;text-align:left;transition:all .15s}
.pxp-vgm .vgm-den:hover{border-color:rgba(91,91,255,.45)}
.pxp-vgm .vgm-den.sel{border-color:var(--accent);box-shadow:0 0 0 2px rgba(91,91,255,.28);background:rgba(91,91,255,.06)}
.pxp-vgm .vgm-den-face{font-size:15px;font-weight:800;color:var(--ink)}
.pxp-vgm .vgm-den-pts{font-size:11px;font-weight:700;color:var(--warning)}
.pxp-vgm .vgm-who .vgm-den-pts{color:var(--ink-muted);font-weight:600}
.pxp-vgm .vgm-who-emo{font-size:18px}
.pxp-vgm .vgm-den-tag{position:absolute;top:-8px;right:8px;font-size:9px;font-weight:800;text-transform:uppercase;letter-spacing:.04em;padding:2px 7px;border-radius:20px;background:var(--success);color:#fff;box-shadow:0 2px 8px rgba(0,0,0,.14)}
.pxp-vgm .vgm-share{display:flex;align-items:center;gap:8px;font-size:13px;color:var(--ink);cursor:pointer}
.pxp-vgm .vgm-share input{width:15px;height:15px;accent-color:var(--accent)}
.pxp-vgm .vgm-sum{background:rgba(91,91,255,.05);border:1px solid rgba(91,91,255,.14);border-radius:14px;padding:6px 15px}
.pxp-vgm .vgm-row{display:flex;align-items:center;justify-content:space-between;gap:12px;padding:8px 0;font-size:12.5px;color:var(--ink-muted)}
.pxp-vgm .vgm-row+.vgm-row{border-top:1px dashed rgba(127,127,160,.22)}
.pxp-vgm .vgm-row b{font-size:13px;font-weight:800;color:var(--ink)}
.pxp-vgm .vgm-row.vgm-total{color:var(--ink);font-weight:700}
.pxp-vgm .vgm-row.vgm-total b{font-size:15px;color:var(--accent)}
.pxp-vgm .vgm-pos{color:var(--success) !important}
.pxp-vgm .vgm-neg{color:var(--danger) !important}
.pxp-vgm .vgm-info{display:flex;flex-direction:column;gap:6px}
.pxp-vgm .vgm-info details{border:1px solid rgba(127,127,160,.18);border-radius:12px;background:rgba(255,255,255,.45);padding:0 13px}
.pxp-vgm .vgm-info summary{cursor:pointer;font-size:12.5px;font-weight:700;color:var(--ink);padding:10px 0;list-style:none;display:flex;align-items:center;gap:6px}
.pxp-vgm .vgm-info summary::-webkit-details-marker{display:none}
.pxp-vgm .vgm-info summary::after{content:'›';margin-left:auto;font-size:15px;color:var(--ink-muted);transition:transform .15s}
.pxp-vgm .vgm-info details[open] summary::after{transform:rotate(90deg)}
.pxp-vgm .vgm-info ul{margin:0 0 10px;padding-left:18px;display:flex;flex-direction:column;gap:4px;font-size:12px;line-height:1.5;color:var(--ink-muted)}
.pxp-vgm .vgm-otp{font-size:17px;letter-spacing:6px;font-weight:700;text-align:center}
.pxp-vgm .vgm-link{align-self:flex-start;background:none;border:none;padding:0;color:var(--accent);cursor:pointer;font-size:13px;font-weight:600;font-family:inherit}
.pxp-vgm .vgm-link:disabled{opacity:.6;cursor:default}
.pxp-vgm .vgm-grid.three{grid-template-columns:repeat(3,1fr)}
.pxp-vgm .vgm-pick{border:1px solid rgba(127,127,160,.22);border-radius:12px;max-height:200px;overflow-y:auto;padding:4px 10px}
.pxp-vgm .vgm-pick label{display:flex;align-items:center;gap:8px;padding:6px 0;font-size:13px;color:var(--ink);cursor:pointer}
.pxp-vgm .vgm-pick label+label{border-top:1px dashed rgba(127,127,160,.18)}
.pxp-vgm .vgm-pick input{width:15px;height:15px;accent-color:var(--accent)}
.pxp-vgm .vgm-pick-meta{display:flex;justify-content:space-between;align-items:center;font-size:12px;color:var(--ink-muted);margin-top:6px}
.pxp-vgm .vgm-note{font-size:12px;line-height:1.5;color:var(--ink-muted)}
.pxp-vgm .vgm-done{display:flex;flex-direction:column;align-items:center;text-align:center;gap:12px;padding:26px 6px 10px}
.pxp-vgm .vgm-done-ico{width:72px;height:72px;border-radius:50%;display:flex;align-items:center;justify-content:center;font-size:36px;background:rgba(34,197,94,.14);box-shadow:0 0 0 8px rgba(34,197,94,.07)}
.pxp-vgm .vgm-done-title{font-size:20px;font-weight:800;color:var(--ink)}
.pxp-vgm .vgm-done-body{font-size:14px;line-height:1.55;color:var(--ink-muted);max-width:360px}
.pxp-vgm .vgm-err{font-size:12px;color:var(--danger);margin-top:4px}
.pxp-vgm .vgm-deals{display:flex;flex-wrap:wrap;gap:6px}
.pxp-vgm .vgm-deal{font-size:11.5px;font-weight:700;padding:3px 9px;border-radius:20px;background:rgba(34,197,94,.12);color:var(--success)}
.pxp-vgm .vgm-pick-sub{display:block;font-size:11px;color:var(--ink-muted)}
.pxp-vgm .vgm-cs-list{list-style:none;margin:6px 0 0;padding:4px;border:1px solid rgba(127,127,160,.22);border-radius:12px;max-height:240px;overflow-y:auto;background:rgba(255,255,255,.85)}
.pxp-vgm .vgm-cs-list li{padding:7px 10px;border-radius:8px;font-size:13px;color:var(--ink);cursor:pointer}
.pxp-vgm .vgm-cs-list li:hover{background:rgba(91,91,255,.05)}
.pxp-vgm .vgm-cs-list li.on{background:rgba(91,91,255,.12);box-shadow:inset 3px 0 0 var(--accent)}
[data-theme="dark"] .pxp-vgm .vgm-cs-list,[data-scene="night"] .pxp-vgm .vgm-cs-list{background:rgba(255,255,255,.05)}
.pxp-vgm .vgm-pick input:disabled+span{opacity:.5}
.pxp-vgm textarea.form-input{min-height:56px;resize:vertical}
[data-theme="dark"] .pxp-vgm .vgm-den,[data-scene="night"] .pxp-vgm .vgm-den{background:rgba(255,255,255,.05)}
[data-theme="dark"] .pxp-vgm .vgm-info details,[data-scene="night"] .pxp-vgm .vgm-info details{background:rgba(255,255,255,.04)}
`;

function Hn({
    voucher: e,
    balance: t,
    onClose: n
}) {
    let r = kt(),
        i = Ze(),
        a = pn(),
        o = Wt(),
        s = Gt(),
        c = Kt(),
        l = qt(),
        u = Yt(),
        f = Xt(),
        {
            toast: p
        } = d(),
        [h, g] = (0, I.useState)(`points`),
        [_, v] = (0, I.useState)([]),
        [y, b] = (0, I.useState)(``),
        [x, S] = (0, I.useState)(!1),
        C = (0, I.useRef)(null),
        w = e ? .denominations ? ? [],
        T = w.length === 0,
        D = e ? .min_amount ? ? 1,
        O = Math.min(e ? .max_amount ? ? 1 / 0, l.data ? .range_max_amount ? ? 5e3),
        k = e => e ? .denominations ? .length ? e.denominations[0] : e ? .min_amount ? ? 0,
        [A, te] = (0, I.useState)(k(e)),
        [M, ae] = (0, I.useState)(String(k(e))),
        [R, z] = (0, I.useState)(`self`),
        [B, V] = (0, I.useState)(``),
        [oe, H] = (0, I.useState)(``),
        [U, se] = (0, I.useState)(``),
        [W, ce] = (0, I.useState)(``),
        [le, ue] = (0, I.useState)(``),
        [G, de] = (0, I.useState)(`both`),
        [fe, pe] = (0, I.useState)({}),
        [me, he] = (0, I.useState)(!1),
        [ge, _e] = (0, I.useState)(null),
        [ve, ye] = (0, I.useState)(!1),
        [be, xe] = (0, I.useState)(!1),
        [Se, Ce] = (0, I.useState)(`form`),
        [we, Te] = (0, I.useState)(null),
        [Ee, De] = (0, I.useState)(``),
        [Oe, ke] = (0, I.useState)(``),
        [Ae, je] = (0, I.useState)(``),
        [Me, Ne] = (0, I.useState)(null);
    (0, I.useEffect)(() => {
        Ce(`form`), De(``), je(``), ke(``), Ne(null), z(`self`), V(``), xe(!1), Te(null), g(`points`), v([]), b(``), S(!1), H(``), se(``), ce(``), ue(``), de(`both`), pe({}), he(!1), _e(null), ye(!1), C.current = null, te(k(e)), ae(String(k(e)))
    }, [e ? .id]), (0, I.useEffect)(() => {
        C.current = null
    }, [A, R, B, _.join(`,`), oe, h, U, W, le, G, me]);
    let Pe = T ? Number.isInteger(A) && A >= D && A <= O : w.includes(A),
        Fe = R === `employees` ? `admin_bulk` : R === `colleague` || R === `external` ? `gift` : `self`,
        K = R === `employees` ? Math.max(1, _.length) : 1,
        [q, Ie] = (0, I.useState)({
            amount: A,
            quantity: K
        });
    (0, I.useEffect)(() => {
        let e = setTimeout(() => Ie({
            amount: A,
            quantity: K
        }), 300);
        return () => clearTimeout(e)
    }, [A, K]);
    let Le = q.amount === A && q.quantity === K,
        Re = Pe && Le && (R !== `employees` || _.length > 0),
        ze = Jt({
            voucherId: e ? .id,
            amount: q.amount,
            orderType: Fe,
            quantity: q.quantity,
            enabled: Re
        });
    if (!e) return null;
    let Be = Re && !!ze.data,
        Ve = ze.data ? .points ? ? e.denomination_points[String(A)] ? ? A,
        He = Be ? ze.data.discount : 0,
        Ue = Be ? ze.data.payable : null,
        We = (r.data ? ? []).find(e => e.id === B) ? .name,
        Ge = (r.data ? ? []).filter(e => e.id !== i.data ? .id),
        Ke = !!l.data ? .money_purchase_enabled,
        qe = !!l.data ? .can_buy_for_employees,
        Je = l.data ? .max_bulk_recipients ? ? 100,
        Ye = l.data ? .points_redeem_enabled === !1,
        Xe = l.data ? .points_disabled_reason ? ? `Vouchers can't be redeemed with points for your company yet.`,
        J = Ye && Ke ? `money` : h,
        Y = Ke && J === `money`,
        Qe = !Y && t < Ve,
        $e = G !== `sms`,
        et = G !== `email`,
        tt = ie(le),
        nt = {
            name: U.trim() ? U.trim().length > 100 ? `Name can be at most 100 characters.` : P.test(U) ? `Receiver name can't contain & = ? # < > or quotes.` : null : `Enter the receiver’s name.`,
            email: $e ? W.trim() ? W.trim().length > 200 ? `Email can be at most 200 characters.` : re(W) ? ne.test(W) ? `Receiver email can't contain & = ? # < > or quotes.` : null : `Enter a valid email address.` : `Enter the receiver’s email.` : null,
            mobile: et ? le.trim() ? tt ? null : `Enter a valid 10-digit Indian mobile number.` : `Enter the receiver’s mobile number.` : null
        },
        X = (e, t) => (fe[e] || t !== ``) && nt[e] || (ge ? .field === e ? ge.message : null),
        rt = e => t => {
            e(t), _e(null)
        },
        it = e => pe(t => ({ ...t,
            [e]: !0
        })),
        at = R === `external` && Object.values(nt).some(Boolean),
        ot = [$e ? ee(W) : ``, et && tt ? j(tt) : ``].filter(Boolean).join(` · `),
        st = R === `external` ? {
            recipient_type: `external`,
            recipient: {
                name: U.trim(),
                email: $e ? W.trim() : ``,
                mobile: et ? tt ? ? `` : ``,
                delivery_mode: G
            },
            anonymous: me
        } : R === `colleague` ? {
            anonymous: me
        } : {},
        ct = R === `self` ? `yourself` : R === `employees` ? `${_.length} employee${_.length===1?``:`s`}` : R === `external` ? U.trim() || `someone` : We ? ? `a colleague`,
        lt = y.trim().toLowerCase(),
        ut = Ge.filter(e => !lt || [e.name, e.email, e.department].some(e => e.toLowerCase().includes(lt))),
        dt = _.length >= Je,
        ft = e => v(t => t.includes(e) ? t.filter(t => t !== e) : t.length >= Je ? t : [...t, e]),
        pt = R === `employees` ? e.admin_discount_rules : e.discount_rules,
        mt = !T || Pe ? null : Number.isInteger(A) ? A < D ? `Amount cannot be less than ${Z(D)}.` : `Amount cannot be more than ${Z(O)}.` : `Enter a whole rupee amount.`,
        ht = e => {
            ae(e), te(e.trim() === `` ? NaN : Number(e))
        },
        gt = R !== `self` && oe.trim() ? oe.trim() : void 0,
        _t = e => {
            g(e), C.current = null, e === `points` && R === `employees` && z(`self`)
        },
        vt = async () => {
            C.current || = crypto.randomUUID(), S(!0);
            try {
                let t = await u.mutateAsync({
                    voucher_id: e.id,
                    amount: A,
                    client_request_id: C.current,
                    order_type: Fe,
                    recipient_user_id: R === `colleague` ? B : void 0,
                    recipient_user_ids: R === `employees` ? _ : void 0,
                    message: gt,
                    ...st
                });
                if (t.status !== `payment_pending` || !t.razorpay_order_id || !t.key_id) {
                    S(!1), C.current = null, p({
                        variant: `info`,
                        title: `This purchase was already processed`,
                        description: `Check My Orders for its status.`
                    }), n();
                    return
                }
                if (!await E()) throw Error(`sdk`);
                let r = window.Razorpay,
                    i = new r({
                        key: t.key_id,
                        amount: t.amount_paisa,
                        currency: t.currency,
                        order_id: t.razorpay_order_id,
                        name: `Kredily`,
                        description: `${e.brand} voucher · ₹${A.toLocaleString(`en-IN`)}${R===`employees`?` × ${_.length}`:``}`,
                        prefill: t.prefill,
                        theme: {
                            color: `#5b5bff`
                        },
                        handler: n => {
                            ye(!1), S(!1), C.current = null;
                            let r = () => {
                                Te({
                                    title: `Payment received`,
                                    body: R === `self` ? `Your ${e.brand} voucher (₹${A.toLocaleString(`en-IN`)}) will be emailed to you shortly.` : R === `external` ? `${e.brand} voucher (₹${A.toLocaleString(`en-IN`)}) will be sent to ${ct} (${F[G]}) shortly.` : `${e.brand} voucher${R===`employees`?`s`:``} (₹${A.toLocaleString(`en-IN`)}${R===`employees`?` each`:``}) will be emailed to ${ct} shortly.`
                                }), Ce(`done`)
                            };
                            f.mutate({
                                redemption_id: t.redemption_id,
                                ...n
                            }, {
                                onSuccess: r,
                                onError: r
                            })
                        },
                        modal: {
                            ondismiss: () => {
                                ye(!1), S(!1)
                            }
                        }
                    });
                ye(!0), i.open()
            } catch (e) {
                ye(!1), S(!1), e instanceof Error && e.message === `sdk` ? p({
                    variant: `error`,
                    title: `Payment window failed to open`,
                    description: `Please retry — nothing has been charged.`
                }) : (C.current = null, R === `external` && _e(N(e)), p({
                    variant: `error`,
                    title: `Could not start payment`,
                    description: zn(e)
                }))
            }
        },
        yt = () => {
            if (Qe) {
                p({
                    variant: `error`,
                    title: `Not enough points`,
                    description: `You need ${Ve.toLocaleString(`en-IN`)} pts.`
                });
                return
            }
            o.mutate({
                voucher_id: e.id,
                points_used: Ve,
                amount: A,
                is_gift: R !== `self`,
                recipient_user_id: R === `colleague` ? B : void 0,
                recipient_name: R === `colleague` ? We : void 0,
                message: gt,
                ...st
            }, {
                onSuccess: e => {
                    De(e.redemption_id), ke(e.destination ? ? ``), e.points_used != null && Ne(e.points_used), Ce(`otp`)
                },
                onError: e => {
                    R === `external` && _e(N(e)), p({
                        variant: `error`,
                        title: `Could not start redemption`,
                        description: zn(e)
                    })
                }
            })
        },
        bt = () => {
            s.mutate({
                redemption_id: Ee,
                otp: Ae.trim()
            }, {
                onSuccess: () => {
                    be && R === `colleague` && !me && a.mutate({
                        content: `🎁 Sent ${ct} a ${e.brand} gift voucher (₹${A.toLocaleString(`en-IN`)}) — thanks for being awesome!`
                    }), p({
                        variant: `success`,
                        title: R === `self` ? `Voucher redeemed` : `Gift sent`,
                        description: `${e.brand} · ₹${A.toLocaleString(`en-IN`)} to ${ct}.`
                    }), n()
                },
                onError: e => p({
                    variant: `error`,
                    title: `Confirmation failed`,
                    description: zn(e)
                })
            })
        },
        xt = R === `colleague` && !B || R === `employees` && _.length === 0 || at,
        St = x || u.isPending || f.isPending,
        Ct = Se === `done` ? (0, L.jsx)(`button`, {
            type: `button`,
            className: `ex2cl-btn ex2cl-btn-primary`,
            onClick: n,
            children: `Done`
        }) : Se === `form` ? (0, L.jsxs)(L.Fragment, {
            children: [(0, L.jsx)(`button`, {
                type: `button`,
                className: `ex2cl-btn ex2cl-btn-ghost`,
                onClick: n,
                children: `Cancel`
            }), Y ? (0, L.jsx)(`button`, {
                type: `button`,
                className: `ex2cl-btn ex2cl-btn-primary`,
                onClick: vt,
                disabled: xt || St || !Be,
                children: St ? `Processing…` : Be ? R === `employees` ? `Pay ${Z(Ue)} for ${_.length} employee${_.length===1?``:`s`} →` : `Pay ${Z(Ue)} →` : `Pay →`
            }) : (0, L.jsx)(`button`, {
                type: `button`,
                className: `ex2cl-btn ex2cl-btn-primary`,
                onClick: yt,
                disabled: Ye || xt || o.isPending || Qe || !Be,
                children: o.isPending ? `Sending OTP…` : R === `self` ? `Redeem →` : `Send gift →`
            })]
        }) : (0, L.jsxs)(L.Fragment, {
            children: [(0, L.jsx)(`button`, {
                type: `button`,
                className: `ex2cl-btn ex2cl-btn-ghost`,
                onClick: () => {
                    Ce(`form`), je(``)
                },
                children: `Back`
            }), (0, L.jsx)(`button`, {
                type: `button`,
                className: `ex2cl-btn ex2cl-btn-primary`,
                onClick: bt,
                disabled: Ae.trim().length < 4 || s.isPending,
                children: s.isPending ? `Confirming…` : `Confirm`
            })]
        }),
        wt = t => {
            let n = e.denomination_points[String(t)] ? ? t;
            if (n >= t) return null;
            let r = Math.round((t - n) / t * 1e3) / 10;
            return r % 1 ? `${r.toFixed(1)}% off` : `${r}% off`
        },
        Tt = [D, ...Ln].filter((e, t, n) => e >= D && e <= O && n.indexOf(e) === t);
    return (0, L.jsxs)(m, {
        open: !!e && !ve,
        onOpenChange: e => !e && n(),
        className: `pxp-vgm`,
        icon: `🎁`,
        title: `${e.brand} · ${e.category??`Voucher`}`,
        subtitle: Se === `form` ? `Redeem for yourself or send it as a gift.` : Se === `otp` ? `Enter the OTP we just sent you to confirm.` : `All set.`,
        footer: Ct,
        children: [(0, L.jsx)(`style`, {
            children: Vn
        }), Se === `done` ? (0, L.jsxs)(`div`, {
            className: `vgm-done`,
            role: `status`,
            children: [(0, L.jsx)(`div`, {
                className: `vgm-done-ico`,
                children: `✅`
            }), (0, L.jsx)(`div`, {
                className: `vgm-done-title`,
                children: we ? .title
            }), (0, L.jsx)(`div`, {
                className: `vgm-done-body`,
                children: we ? .body
            }), (0, L.jsx)(`div`, {
                className: `vgm-note`,
                children: `You can track it under My Orders.`
            })]
        }) : Se === `form` ? (0, L.jsxs)(`div`, {
            className: `vgm-col`,
            children: [e.image && (0, L.jsx)(`div`, {
                className: `vgm-banner`,
                children: (0, L.jsx)(`img`, {
                    src: e.image,
                    alt: e.brand,
                    onError: e => {
                        e.currentTarget.parentElement.style.display = `none`
                    }
                })
            }), e.description.length > 0 && (0, L.jsx)(`div`, {
                className: `vgm-desc`,
                children: e.description.join(` `)
            }), pt.length > 0 && (0, L.jsx)(`div`, {
                className: `vgm-deals`,
                "aria-label": `Offers`,
                children: pt.map((e, t) => (0, L.jsxs)(`span`, {
                    className: `vgm-deal`,
                    children: [`🏷 `, Bn(e)]
                }, t))
            }), T ? (0, L.jsxs)(`div`, {
                className: `form-group`,
                children: [(0, L.jsx)(`label`, {
                    className: `form-label`,
                    htmlFor: `vgm-amount`,
                    children: `Amount (₹)`
                }), (0, L.jsx)(`input`, {
                    id: `vgm-amount`,
                    className: `form-input`,
                    type: `number`,
                    inputMode: `numeric`,
                    min: D,
                    max: O,
                    step: 1,
                    value: M,
                    onChange: e => ht(e.target.value),
                    "aria-invalid": !!mt
                }), (0, L.jsxs)(`div`, {
                    className: `vgm-note`,
                    children: [`Min limit `, Z(D), ` & Max limit `, Z(O)]
                }), mt && (0, L.jsx)(`div`, {
                    className: `vgm-err`,
                    role: `alert`,
                    children: mt
                }), Tt.length > 1 && (0, L.jsx)(`div`, {
                    className: `vgm-grid`,
                    role: `group`,
                    "aria-label": `Quick amounts`,
                    style: {
                        marginTop: 8
                    },
                    children: Tt.map(e => (0, L.jsx)(`button`, {
                        type: `button`,
                        "aria-pressed": A === e,
                        className: `vgm-den${A===e?` sel`:``}`,
                        onClick: () => ht(String(e)),
                        children: (0, L.jsx)(`span`, {
                            className: `vgm-den-face`,
                            children: Z(e)
                        })
                    }, e))
                })]
            }) : (0, L.jsxs)(`div`, {
                className: `form-group`,
                children: [(0, L.jsx)(`span`, {
                    className: `form-label`,
                    id: `vgm-den-lbl`,
                    style: {
                        display: `block`
                    },
                    children: `Denomination`
                }), (0, L.jsx)(`div`, {
                    className: `vgm-grid`,
                    role: `group`,
                    "aria-labelledby": `vgm-den-lbl`,
                    children: w.map(t => {
                        let n = e.denomination_points[String(t)] ? ? t,
                            r = R === `employees` ? null : wt(t);
                        return (0, L.jsxs)(`button`, {
                            type: `button`,
                            "aria-pressed": A === t,
                            className: `vgm-den${A===t?` sel`:``}`,
                            onClick: () => ht(String(t)),
                            children: [r && (0, L.jsx)(`span`, {
                                className: `vgm-den-tag`,
                                children: r
                            }), (0, L.jsx)(`span`, {
                                className: `vgm-den-face`,
                                children: Z(t)
                            }), !Y && (0, L.jsxs)(`span`, {
                                className: `vgm-den-pts`,
                                children: [n.toLocaleString(`en-IN`), ` pts`]
                            })]
                        }, t)
                    })
                })]
            }), Ke && (0, L.jsxs)(`div`, {
                className: `form-group`,
                children: [(0, L.jsx)(`span`, {
                    className: `form-label`,
                    id: `vgm-pay-lbl`,
                    style: {
                        display: `block`
                    },
                    children: `Pay with`
                }), (0, L.jsx)(`div`, {
                    className: `vgm-grid two`,
                    role: `group`,
                    "aria-labelledby": `vgm-pay-lbl`,
                    children: [
                        [`points`, `★`, `Points`, Ye ? `Not available` : `${t.toLocaleString(`en-IN`)} pts available`],
                        [`money`, `💳`, `Pay ₹`, `Card, UPI or netbanking`]
                    ].map(([e, t, n, r]) => (0, L.jsxs)(`button`, {
                        type: `button`,
                        "aria-pressed": J === e,
                        disabled: e === `points` && Ye,
                        className: `vgm-den vgm-who${J===e?` sel`:``}`,
                        onClick: () => _t(e),
                        style: e === `points` && Ye ? {
                            opacity: .55,
                            cursor: `not-allowed`
                        } : void 0,
                        children: [(0, L.jsx)(`span`, {
                            className: `vgm-who-emo`,
                            children: t
                        }), (0, L.jsx)(`span`, {
                            className: `vgm-den-face`,
                            children: n
                        }), (0, L.jsx)(`span`, {
                            className: `vgm-den-pts`,
                            children: r
                        })]
                    }, e))
                })]
            }), Ye && (0, L.jsx)(`div`, {
                className: Ke ? `vgm-note` : `vgm-err`,
                role: `status`,
                "data-testid": `vgm-points-blocked`,
                children: Xe
            }), (0, L.jsxs)(`div`, {
                className: `form-group`,
                children: [(0, L.jsx)(`span`, {
                    className: `form-label`,
                    id: `vgm-who-lbl`,
                    style: {
                        display: `block`
                    },
                    children: `Who is this for?`
                }), (0, L.jsx)(`div`, {
                    className: `vgm-grid ${Y&&qe?`two`:`three`}`,
                    role: `group`,
                    "aria-labelledby": `vgm-who-lbl`,
                    children: [
                        [`self`, `🙋`, `Myself`, `Delivered to your email`],
                        [`colleague`, `👥`, `A colleague`, `Sent as a gift with a note`],
                        [`external`, `🎁`, `Someone else`, `Gift to anyone by email or SMS`], ...Y && qe ? [
                            [`employees`, `🏢`, `Employees`, `One voucher each`]
                        ] : []
                    ].map(([e, t, n, r]) => (0, L.jsxs)(`button`, {
                        type: `button`,
                        "aria-pressed": R === e,
                        className: `vgm-den vgm-who${R===e?` sel`:``}`,
                        onClick: () => {
                            z(e), _e(null)
                        },
                        children: [(0, L.jsx)(`span`, {
                            className: `vgm-who-emo`,
                            children: t
                        }), (0, L.jsx)(`span`, {
                            className: `vgm-den-face`,
                            children: n
                        }), (0, L.jsx)(`span`, {
                            className: `vgm-den-pts`,
                            children: r
                        })]
                    }, e))
                })]
            }), R === `colleague` && (0, L.jsx)(`div`, {
                className: `form-group`,
                children: (0, L.jsx)(In, {
                    colleagues: Ge,
                    value: B,
                    onChange: V,
                    loading: r.isLoading
                })
            }), R === `external` && (0, L.jsxs)(L.Fragment, {
                children: [(0, L.jsxs)(`div`, {
                    className: `form-group`,
                    children: [(0, L.jsx)(`label`, {
                        className: `form-label`,
                        htmlFor: `vgm-ext-name`,
                        children: `Receiver name`
                    }), (0, L.jsx)(`input`, {
                        id: `vgm-ext-name`,
                        className: `form-input`,
                        maxLength: 100,
                        value: U,
                        onChange: e => rt(se)(e.target.value),
                        onBlur: () => it(`name`),
                        "aria-invalid": !!X(`name`, U)
                    }), X(`name`, U) && (0, L.jsx)(`div`, {
                        className: `vgm-err`,
                        role: `alert`,
                        children: X(`name`, U)
                    })]
                }), (0, L.jsxs)(`div`, {
                    className: `form-group`,
                    children: [(0, L.jsx)(`span`, {
                        className: `form-label`,
                        id: `vgm-dlv-lbl`,
                        style: {
                            display: `block`
                        },
                        children: `Deliver by`
                    }), (0, L.jsx)(`div`, {
                        className: `vgm-grid three`,
                        role: `group`,
                        "aria-labelledby": `vgm-dlv-lbl`,
                        children: [`email`, `sms`, `both`].map(e => (0, L.jsx)(`button`, {
                            type: `button`,
                            "aria-pressed": G === e,
                            className: `vgm-den${G===e?` sel`:``}`,
                            onClick: () => {
                                de(e), _e(null)
                            },
                            children: (0, L.jsx)(`span`, {
                                className: `vgm-den-face`,
                                children: e === `both` ? `Both` : F[e]
                            })
                        }, e))
                    })]
                }), $e && (0, L.jsxs)(`div`, {
                    className: `form-group`,
                    children: [(0, L.jsx)(`label`, {
                        className: `form-label`,
                        htmlFor: `vgm-ext-email`,
                        children: `Receiver email`
                    }), (0, L.jsx)(`input`, {
                        id: `vgm-ext-email`,
                        className: `form-input`,
                        type: `email`,
                        inputMode: `email`,
                        autoComplete: `off`,
                        maxLength: 200,
                        value: W,
                        onChange: e => rt(ce)(e.target.value),
                        onBlur: () => it(`email`),
                        "aria-invalid": !!X(`email`, W)
                    }), X(`email`, W) && (0, L.jsx)(`div`, {
                        className: `vgm-err`,
                        role: `alert`,
                        children: X(`email`, W)
                    })]
                }), et && (0, L.jsxs)(`div`, {
                    className: `form-group`,
                    children: [(0, L.jsx)(`label`, {
                        className: `form-label`,
                        htmlFor: `vgm-ext-mobile`,
                        children: `Receiver mobile`
                    }), (0, L.jsx)(`input`, {
                        id: `vgm-ext-mobile`,
                        className: `form-input`,
                        type: `tel`,
                        inputMode: `tel`,
                        autoComplete: `off`,
                        placeholder: `10-digit mobile number`,
                        value: le,
                        onChange: e => rt(ue)(e.target.value),
                        onBlur: () => it(`mobile`),
                        "aria-invalid": !!X(`mobile`, le)
                    }), X(`mobile`, le) && (0, L.jsx)(`div`, {
                        className: `vgm-err`,
                        role: `alert`,
                        children: X(`mobile`, le)
                    })]
                })]
            }), R === `employees` && (0, L.jsxs)(`div`, {
                className: `form-group`,
                children: [(0, L.jsx)(`span`, {
                    className: `form-label`,
                    style: {
                        display: `block`
                    },
                    children: `Employees`
                }), (0, L.jsx)(`input`, {
                    className: `form-input`,
                    placeholder: `Search employees`,
                    value: y,
                    onChange: e => b(e.target.value)
                }), (0, L.jsxs)(`div`, {
                    className: `vgm-pick`,
                    role: `group`,
                    "aria-label": `Employees`,
                    style: {
                        marginTop: 8
                    },
                    children: [r.isLoading && (0, L.jsx)(`div`, {
                        className: `vgm-note`,
                        style: {
                            padding: `6px 0`
                        },
                        children: `Loading…`
                    }), !r.isLoading && ut.length === 0 && (0, L.jsx)(`div`, {
                        className: `vgm-note`,
                        style: {
                            padding: `6px 0`
                        },
                        children: `No employees found.`
                    }), ut.map(e => {
                        let t = _.includes(e.id);
                        return (0, L.jsxs)(`label`, {
                            children: [(0, L.jsx)(`input`, {
                                type: `checkbox`,
                                checked: t,
                                disabled: !t && dt,
                                onChange: () => ft(e.id)
                            }), (0, L.jsxs)(`span`, {
                                children: [e.name, (0, L.jsx)(`span`, {
                                    className: `vgm-pick-sub`,
                                    children: [e.email, e.department].filter(Boolean).join(` · `)
                                })]
                            })]
                        }, e.id)
                    })]
                }), (0, L.jsxs)(`div`, {
                    className: `vgm-pick-meta`,
                    children: [(0, L.jsxs)(`span`, {
                        children: [_.length, ` of up to `, Je, ` selected`]
                    }), _.length > 0 && (0, L.jsx)(`button`, {
                        type: `button`,
                        className: `vgm-link`,
                        onClick: () => v([]),
                        children: `Clear`
                    })]
                }), dt && (0, L.jsxs)(`div`, {
                    className: `vgm-note`,
                    role: `status`,
                    children: [`You can buy for up to `, Je, ` employees in one order.`]
                })]
            }), R !== `self` && (0, L.jsxs)(`div`, {
                className: `form-group`,
                children: [(0, L.jsx)(`label`, {
                    className: `form-label`,
                    htmlFor: `vgm-note`,
                    children: `Note (optional)`
                }), (0, L.jsx)(`textarea`, {
                    id: `vgm-note`,
                    className: `form-input`,
                    maxLength: Rn,
                    value: oe,
                    onChange: e => H(e.target.value),
                    placeholder: `Sent with the voucher`
                }), (0, L.jsxs)(`div`, {
                    className: `vgm-note`,
                    children: [oe.length, `/`, Rn]
                })]
            }), (R === `colleague` || R === `external`) && (0, L.jsxs)(`label`, {
                className: `vgm-share`,
                children: [(0, L.jsx)(`input`, {
                    type: `checkbox`,
                    checked: me,
                    onChange: e => he(e.target.checked)
                }), `Send anonymously (hide my name)`]
            }), R === `colleague` && !Y && !me && (0, L.jsxs)(`label`, {
                className: `vgm-share`,
                children: [(0, L.jsx)(`input`, {
                    type: `checkbox`,
                    checked: be,
                    onChange: e => xe(e.target.checked)
                }), `Share on the social feed`]
            }), (0, L.jsxs)(`div`, {
                className: `vgm-sum`,
                children: [R === `employees` ? (0, L.jsxs)(L.Fragment, {
                    children: [(0, L.jsxs)(`div`, {
                        className: `vgm-row`,
                        children: [(0, L.jsx)(`span`, {
                            children: `Vouchers`
                        }), (0, L.jsxs)(`b`, {
                            children: [_.length, ` × `, Pe ? Z(A) : `—`]
                        })]
                    }), (0, L.jsxs)(`div`, {
                        className: `vgm-row`,
                        children: [(0, L.jsx)(`span`, {
                            children: `Total amount`
                        }), (0, L.jsx)(`b`, {
                            children: Be ? Z(ze.data.total) : `—`
                        })]
                    })]
                }) : (0, L.jsxs)(`div`, {
                    className: `vgm-row`,
                    children: [(0, L.jsx)(`span`, {
                        children: `Face value`
                    }), (0, L.jsx)(`b`, {
                        children: Pe ? Z(A) : `—`
                    })]
                }), He > 0 && (0, L.jsxs)(`div`, {
                    className: `vgm-row`,
                    children: [(0, L.jsx)(`span`, {
                        children: `Discount`
                    }), (0, L.jsxs)(`b`, {
                        className: `vgm-pos`,
                        children: [`−`, Z(He)]
                    })]
                }), Y ? (0, L.jsxs)(`div`, {
                    className: `vgm-row vgm-total`,
                    children: [(0, L.jsx)(`span`, {
                        children: `You pay`
                    }), (0, L.jsx)(`b`, {
                        children: Be ? Z(Ue) : ze.isError ? `Unavailable` : `…`
                    })]
                }) : (0, L.jsxs)(L.Fragment, {
                    children: [(0, L.jsxs)(`div`, {
                        className: `vgm-row vgm-total`,
                        children: [(0, L.jsx)(`span`, {
                            children: `Points required`
                        }), (0, L.jsx)(`b`, {
                            children: Be ? `${Ve.toLocaleString(`en-IN`)} pts` : `…`
                        })]
                    }), (0, L.jsxs)(`div`, {
                        className: `vgm-row`,
                        children: [(0, L.jsx)(`span`, {
                            children: `Your balance`
                        }), (0, L.jsxs)(`b`, {
                            className: Qe ? `vgm-neg` : `vgm-pos`,
                            children: [t.toLocaleString(`en-IN`), ` pts`]
                        })]
                    })]
                })]
            }), Pe && ze.isError && (0, L.jsx)(`div`, {
                className: `vgm-err`,
                role: `alert`,
                children: zn(ze.error)
            }), Y && (0, L.jsx)(`div`, {
                className: `vgm-note`,
                children: R === `employees` ? `Each employee gets their voucher by email once payment is received.` : R === `colleague` ? `The voucher is emailed to your colleague once payment is received.` : R === `external` ? `The voucher is sent to the receiver by ${F[G]} once payment is received.` : `The voucher is emailed to you once payment is received.`
            }), (e.how_to_redeem.length > 0 || e.tnc.length > 0) && (0, L.jsxs)(`div`, {
                className: `vgm-info`,
                children: [e.how_to_redeem.length > 0 && (0, L.jsxs)(`details`, {
                    children: [(0, L.jsx)(`summary`, {
                        children: `📖 How to redeem`
                    }), (0, L.jsx)(`ul`, {
                        children: e.how_to_redeem.map((e, t) => (0, L.jsx)(`li`, {
                            children: e
                        }, t))
                    })]
                }), e.tnc.length > 0 && (0, L.jsxs)(`details`, {
                    children: [(0, L.jsx)(`summary`, {
                        children: `📋 Terms & conditions`
                    }), (0, L.jsx)(`ul`, {
                        children: e.tnc.map((e, t) => (0, L.jsx)(`li`, {
                            children: e
                        }, t))
                    })]
                })]
            })]
        }) : (0, L.jsxs)(`div`, {
            className: `vgm-col`,
            children: [(0, L.jsxs)(`div`, {
                className: `vgm-sum`,
                children: [(0, L.jsxs)(`div`, {
                    className: `vgm-row`,
                    children: [(0, L.jsxs)(`span`, {
                        children: [e.brand, ` · ₹`, A.toLocaleString(`en-IN`), ` for `, ct]
                    }), (0, L.jsxs)(`b`, {
                        children: [(Me ? ? Ve).toLocaleString(`en-IN`), ` pts`]
                    })]
                }), R === `external` && (0, L.jsxs)(`div`, {
                    className: `vgm-row`,
                    "data-testid": `vgm-ext-confirm`,
                    children: [(0, L.jsxs)(`span`, {
                        children: [`Gift to `, ct, ot ? ` · ${ot}` : ``]
                    }), (0, L.jsx)(`b`, {
                        children: F[G]
                    })]
                }), me && R !== `self` && (0, L.jsxs)(`div`, {
                    className: `vgm-row`,
                    children: [(0, L.jsx)(`span`, {
                        children: `Sent anonymously`
                    }), (0, L.jsx)(`b`, {
                        children: `Your name is hidden`
                    })]
                })]
            }), (0, L.jsxs)(`div`, {
                className: `form-group`,
                children: [(0, L.jsxs)(`label`, {
                    className: `form-label`,
                    htmlFor: `vgm-otp`,
                    children: [`One-time password`, Oe ? ` (sent to ${Oe})` : ``]
                }), (0, L.jsx)(`input`, {
                    id: `vgm-otp`,
                    type: `text`,
                    inputMode: `numeric`,
                    autoComplete: `one-time-code`,
                    maxLength: 8,
                    className: `form-input vgm-otp`,
                    value: Ae,
                    onChange: e => je(e.target.value),
                    placeholder: `Enter OTP`
                })]
            }), (0, L.jsx)(`button`, {
                type: `button`,
                className: `vgm-link`,
                disabled: c.isPending,
                onClick: () => c.mutate(Ee, {
                    onSuccess: () => p({
                        variant: `success`,
                        title: `OTP re-sent`
                    }),
                    onError: e => p({
                        variant: `error`,
                        title: `Could not resend OTP`,
                        description: zn(e)
                    })
                }),
                children: c.isPending ? `Re-sending…` : `Resend OTP`
            })]
        })]
    })
}
var Un = `
.pxp-crm .crm-col{display:flex;flex-direction:column;gap:12px;padding-top:6px}
.pxp-crm .crm-head{font-size:13px;color:var(--ink);line-height:1.45}
.pxp-crm .crm-otp{font-size:17px;letter-spacing:6px;font-weight:700;text-align:center}
.pxp-crm .crm-resend{display:flex;justify-content:flex-end}
.pxp-crm .crm-link{background:none;border:0;padding:0;font-weight:700;font-size:12.5px;color:var(--accent);cursor:pointer}
.pxp-crm .crm-link:disabled{color:var(--ink-muted);cursor:not-allowed}
.pxp-crm .crm-note{font-size:12px;color:var(--ink-muted)}
.pxp-crm .crm-err{font-size:12px;color:var(--danger,#d33)}
.pxp-crm .crm-sec{border:1px solid rgba(127,127,160,.18);border-radius:12px;padding:12px 14px;display:flex;flex-direction:column;gap:8px}
.pxp-crm .crm-row{display:flex;align-items:center;justify-content:space-between;gap:10px;font-size:12.5px;color:var(--ink)}
.pxp-crm .crm-row>span:first-child{color:var(--ink-muted)}
.pxp-crm .crm-mono{font-family:ui-monospace,SFMono-Regular,Menlo,monospace;font-size:14px;font-weight:800;letter-spacing:1px}
.pxp-crm .crm-copy{margin-left:8px;font-size:11px;padding:3px 8px;border-radius:8px;border:1px solid rgba(127,127,160,.3);background:none;color:var(--ink);cursor:pointer}
.pxp-crm .crm-info{font-size:12px;color:var(--ink-muted);border-radius:10px;padding:8px 12px;background:rgba(91,91,255,.06)}
`,
    Wn = 6,
    Gn = e => e instanceof Error ? e.message : String(e),
    Kn = `An unexpected error occurred.`,
    qn = `Too many OTP requests. Please wait a minute before requesting a new OTP.`,
    Jn = e => {
        let t = Gn(e);
        return !t || t === Kn ? qn : t
    };

function Yn(e) {
    if (!(e instanceof c) || e.status !== 429) return null;
    let t = e.details;
    return typeof t ? .retry_after == `number` ? t.retry_after : 60
}

function Xn({
    value: e,
    label: t
}) {
    let [n, r] = (0, I.useState)(!1);
    return (0, L.jsx)(`button`, {
        type: `button`,
        className: `crm-copy`,
        "aria-label": `Copy ${t}`,
        onClick: () => {
            navigator.clipboard ? .writeText(e).then(() => r(!0), () => r(!1))
        },
        children: n ? `Copied` : `Copy`
    })
}

function Zn({
    assignmentId: e,
    onClose: t
}) {
    let n = zt(),
        r = Bt(),
        [i, a] = (0, I.useState)(``),
        [o, s] = (0, I.useState)(``),
        [c, l] = (0, I.useState)(``),
        [u, d] = (0, I.useState)(60),
        [f, p] = (0, I.useState)(null),
        [h, g] = (0, I.useState)(!1),
        _ = (0, I.useRef)(null),
        v = (0, I.useRef)(!1),
        {
            mutateAsync: y,
            reset: b
        } = n,
        {
            reset: x
        } = r,
        S = (0, I.useRef)(!1);
    (0, I.useEffect)(() => (S.current = !0, () => {
        S.current = !1, x(), b()
    }), [x, b]);
    let C = e => d(Math.max(0, Math.ceil(e))),
        w = {
            onSuccess: e => {
                g(!0), C(e.resend_after ? ? 60)
            },
            onError: e => {
                let t = Yn(e);
                if (t != null) {
                    g(!1), C(t), l(Jn(e));
                    return
                }
                C(0), l(Gn(e) || `There was a error sending OTP. Please try after sometime.`)
            }
        },
        T = e => {
            y(e).then(e => {
                S.current && w.onSuccess(e)
            }, e => {
                S.current && w.onError(e)
            })
        },
        E = e => {
            l(``), C(60), T(e)
        };
    (0, I.useEffect)(() => {
        !e || _.current === e || (_.current = e, T(e))
    }, [e]), (0, I.useEffect)(() => {
        if (u <= 0) return;
        let e = setTimeout(() => d(e => Math.max(0, e - 1)), 1e3);
        return () => clearTimeout(e)
    }, [u]);
    let D = () => {
            if (!e || r.isPending || v.current) return;
            let t = i.trim();
            if (t.length < Wn) {
                s(`Please enter valid OTP`);
                return
            }
            s(``), v.current = !0, r.mutate({
                assignmentId: e,
                otp: t
            }, {
                onSuccess: e => {
                    p(e), a(``)
                },
                onError: e => s(Gn(e) || `Error getting card details, please try again later`),
                onSettled: () => {
                    v.current = !1
                }
            })
        },
        O = () => {
            p(null), a(``), x(), t()
        },
        ee = f ? (0, L.jsx)(`button`, {
            type: `button`,
            className: `ex2cl-btn ex2cl-btn-primary`,
            onClick: O,
            children: `Done`
        }) : (0, L.jsx)(`button`, {
            type: `button`,
            className: `ex2cl-btn ex2cl-btn-primary`,
            onClick: D,
            disabled: r.isPending,
            children: r.isPending ? `Getting details…` : `Get Details`
        });
    return (0, L.jsxs)(m, {
        open: !!e,
        onOpenChange: e => !e && O(),
        className: `pxp-crm`,
        icon: `🔐`,
        title: `Card Details OTP`,
        footer: ee,
        children: [(0, L.jsx)(`style`, {
            children: Un
        }), f ? (0, L.jsxs)(`div`, {
            className: `crm-col`,
            "data-testid": `crm-card`,
            children: [(0, L.jsxs)(`div`, {
                className: `crm-sec`,
                children: [f.card_name && (0, L.jsxs)(`div`, {
                    className: `crm-row`,
                    children: [(0, L.jsx)(`span`, {
                        children: `Card`
                    }), (0, L.jsx)(`b`, {
                        children: f.card_name
                    })]
                }), f.card_number ? (0, L.jsxs)(`div`, {
                    className: `crm-row`,
                    children: [(0, L.jsxs)(`span`, {
                        children: [`Gift `, f.card_type === `gift_card` ? `Card` : `Voucher`, ` Code`]
                    }), (0, L.jsxs)(`span`, {
                        children: [(0, L.jsx)(`b`, {
                            className: `crm-mono`,
                            "data-testid": `crm-number`,
                            children: M(f.card_number, f.card_type)
                        }), (0, L.jsx)(Xn, {
                            value: f.card_number,
                            label: `card number`
                        })]
                    })]
                }) : (0, L.jsxs)(`div`, {
                    className: `crm-row`,
                    "data-testid": `crm-code-emailed`,
                    children: [(0, L.jsx)(`span`, {
                        children: `Gift Voucher Code`
                    }), (0, L.jsx)(`b`, {
                        children: `Delivered by email/SMS`
                    })]
                }), f.card_balance != null && (0, L.jsxs)(`div`, {
                    className: `crm-row`,
                    children: [(0, L.jsx)(`span`, {
                        children: `Balance`
                    }), (0, L.jsxs)(`b`, {
                        children: [`₹`, f.card_balance.toLocaleString(`en-IN`)]
                    })]
                }), f.expiry && (0, L.jsxs)(`div`, {
                    className: `crm-row`,
                    children: [(0, L.jsx)(`span`, {
                        children: `Expiry`
                    }), (0, L.jsx)(`b`, {
                        children: f.expiry
                    })]
                })]
            }), f.display_message && (0, L.jsx)(`div`, {
                className: `crm-info`,
                role: `status`,
                children: f.display_message
            })]
        }) : (0, L.jsxs)(`div`, {
            className: `crm-col`,
            children: [h && (0, L.jsxs)(`div`, {
                className: `crm-head`,
                "data-testid": `crm-sent`,
                children: [`OTP has been sent to Kredily Registered`, (0, L.jsx)(`br`, {}), `Mobile Number/Email`]
            }), !h && !c && n.isPending && (0, L.jsx)(`div`, {
                className: `crm-note`,
                role: `status`,
                children: `Sending OTP…`
            }), c && (0, L.jsx)(`div`, {
                className: `crm-err`,
                role: `alert`,
                children: c
            }), (0, L.jsx)(`input`, {
                className: `form-input crm-otp`,
                "aria-label": `Enter OTP`,
                placeholder: `Enter OTP`,
                inputMode: `numeric`,
                autoComplete: `one-time-code`,
                maxLength: Wn,
                autoFocus: !0,
                disabled: r.isPending,
                value: i,
                onChange: e => a(e.target.value.replace(/\D/g, ``)),
                onKeyDown: e => {
                    e.key === `Enter` && D()
                }
            }), o && (0, L.jsx)(`div`, {
                className: `crm-err`,
                role: `alert`,
                "data-testid": `crm-error`,
                children: o
            }), (0, L.jsx)(`div`, {
                className: `crm-resend`,
                children: (0, L.jsx)(`button`, {
                    type: `button`,
                    className: `crm-link`,
                    disabled: u > 0 || n.isPending,
                    onClick: () => e && E(e),
                    children: `Resend OTP`
                })
            }), u > 0 && (0, L.jsxs)(`p`, {
                className: `crm-note`,
                "data-testid": `crm-resend-note`,
                children: [`Resend OTP button will be enabled after 1 minute. (`, u, `s)`]
            })]
        })]
    })
}
var Qn = `
/* KE-11164: the card is the shared Modal's scroll container, and its flex:1 body
   wrapper (min-height:0) shrinks below a long order, so the content overflowed it
   and .ex2cl-foot was laid out over the Recipients row, taking the clicks meant for
   SHOW CARD NUMBER. Scroll the body instead and keep the footer in its own row. */
.pxp-odm.ex2cl-modal-card{overflow:hidden !important}
.pxp-odm>div[style*="flex: 1 1 auto"]{overflow-y:auto;min-height:0}
.pxp-odm>.ex2cl-foot{flex:0 0 auto;margin-top:14px}
.pxp-odm .odm-col{display:flex;flex-direction:column;gap:14px;padding-top:6px}
.pxp-odm .odm-head{display:flex;align-items:center;gap:12px;flex-wrap:wrap}
.pxp-odm .odm-img{width:64px;height:44px;border-radius:10px;overflow:hidden;background:rgba(127,127,160,.08);border:1px solid rgba(127,127,160,.16);display:flex;align-items:center;justify-content:center;flex:0 0 auto}
.pxp-odm .odm-img img{max-width:100%;max-height:100%;object-fit:contain}
.pxp-odm .odm-title{font-size:15px;font-weight:800;color:var(--ink)}
.pxp-odm .odm-sub{font-size:12px;color:var(--ink-muted)}
.pxp-odm .odm-chip{display:inline-block;font-size:11px;font-weight:700;padding:3px 9px;border-radius:999px;background:rgba(91,91,255,.1);color:var(--accent)}
.pxp-odm .odm-chip.ok{background:rgba(20,160,90,.12);color:var(--success)}
.pxp-odm .odm-chip.bad{background:rgba(220,50,50,.12);color:var(--danger,#d33)}
.pxp-odm .odm-chip.wait{background:rgba(230,150,20,.14);color:var(--warning)}
.pxp-odm .odm-sec{border:1px solid rgba(127,127,160,.18);border-radius:12px;padding:12px 14px}
.pxp-odm .odm-sec-title{font-size:11px;font-weight:800;letter-spacing:.04em;text-transform:uppercase;color:var(--ink-subtle,var(--ink-muted));margin-bottom:8px}
.pxp-odm .odm-row{display:flex;justify-content:space-between;gap:12px;font-size:12.5px;padding:3px 0;color:var(--ink)}
.pxp-odm .odm-row>span:first-child{color:var(--ink-muted)}
.pxp-odm .odm-row b{font-weight:800}
.pxp-odm .odm-mono{font-family:ui-monospace,SFMono-Regular,Menlo,monospace;font-size:12px}
.pxp-odm .odm-fail{border-radius:12px;padding:10px 14px;background:rgba(220,50,50,.08);border:1px solid rgba(220,50,50,.25);font-size:12.5px;color:var(--ink)}
.pxp-odm table{width:100%;border-collapse:collapse;font-size:12.5px}
.pxp-odm th{text-align:left;font-size:11px;font-weight:700;color:var(--ink-muted);padding:4px 6px;border-bottom:1px solid rgba(127,127,160,.18)}
.pxp-odm td{padding:6px;border-bottom:1px solid rgba(127,127,160,.1);color:var(--ink)}
.pxp-odm .odm-empty{font-size:12px;color:var(--ink-muted)}
.pxp-odm .odm-nowrap{white-space:nowrap}
.pxp-odm .odm-card{display:flex;flex-direction:column;align-items:flex-start}
.pxp-odm .odm-reveal{display:block;margin-top:5px;font-size:10.5px;font-weight:800;padding:3px 8px;border-radius:8px;border:1px solid var(--accent);background:none;color:var(--accent);cursor:pointer;white-space:nowrap}
/* A phone leaves ~270px inside the Recipients box, which four columns can't fit
   (the Expiry column was pushed out of view): stack each recipient as label/value
   rows instead (KE-11164 it.2). */
@media (max-width:520px){
.pxp-odm table thead{display:none}
.pxp-odm table,.pxp-odm tbody,.pxp-odm tr{display:block}
.pxp-odm tr{padding:4px 0;border-bottom:1px solid rgba(127,127,160,.1)}
.pxp-odm tr:last-child{border-bottom:0}
.pxp-odm td{display:flex;justify-content:space-between;align-items:flex-start;gap:12px;border:0;padding:3px 0}
.pxp-odm td::before{content:attr(data-label);flex:0 0 auto;white-space:nowrap;font-size:11px;font-weight:700;color:var(--ink-muted)}
.pxp-odm .odm-card{align-items:flex-end}
}
`,
    $n = new Set([`failed`, `payment_failed`, `refunded`, `rejected_insufficient`, `needs_review`, `failed_refund_pending`]);

function er(e) {
    return e === `completed` ? `odm-chip ok` : $n.has(e) ? `odm-chip bad` : e === `payment_pending` || e === `processing` || e === `otp_sent` ? `odm-chip wait` : `odm-chip`
}
var tr = e => `₹${e.toLocaleString(`en-IN`,{maximumFractionDigits:2})}`;

function nr(e) {
    if (!e) return `—`;
    let t = new Date(e);
    return Number.isNaN(t.getTime()) ? `—` : t.toLocaleString(`en-IN`, {
        day: `2-digit`,
        month: `short`,
        year: `numeric`,
        hour: `2-digit`,
        minute: `2-digit`
    })
}

function rr(e, t, n = ``) {
    return e === `completed` || e === `processing` ? `${n}${t.toLocaleString(`en-IN`)} pts` : e === `refunded` ? `Not charged · points returned` : e === `needs_review` ? t > 0 ? `${n}${t.toLocaleString(`en-IN`)} pts · on hold` : `Under review` : `Not charged`
}

function ir(e) {
    return e.payment_method === `points` ? rr(e.status, e.points_used) : e.status === `completed` && e.amount_charged != null && e.display_status === `refunded` ? `${tr(e.amount_charged)} · refunded` : e.status === `completed` && e.amount_charged != null ? tr(e.amount_charged) : `Not charged`
}

function ar({
    o: e,
    onReveal: t
}) {
    let n = e.legacy ? .reference_number || e.id,
        r = e.recipient_type === `external` ? e.recipient_display : null,
        i = e.recipient_name || r ? .name,
        a = e.display_status ? ? e.status;
    return (0, L.jsxs)(`div`, {
        className: `odm-col`,
        children: [(0, L.jsxs)(`div`, {
            className: `odm-head`,
            children: [e.voucher_image && (0, L.jsx)(`div`, {
                className: `odm-img`,
                children: (0, L.jsx)(`img`, {
                    src: e.voucher_image,
                    alt: e.voucher_brand ? ? ``,
                    onError: e => {
                        e.currentTarget.parentElement.style.display = `none`
                    }
                })
            }), (0, L.jsxs)(`div`, {
                style: {
                    flex: 1,
                    minWidth: 0
                },
                children: [(0, L.jsx)(`div`, {
                    className: `odm-title`,
                    children: e.voucher_brand ? ? e.voucher_name
                }), (0, L.jsxs)(`div`, {
                    className: `odm-sub`,
                    children: [`Order `, (0, L.jsx)(`span`, {
                        className: `odm-mono`,
                        "data-testid": `odm-ref`,
                        children: n
                    }), ` · `, nr(e.created_at)]
                })]
            }), (0, L.jsx)(`span`, {
                className: er(a),
                "data-testid": `odm-status`,
                children: e.status_label ? ? a
            })]
        }), $n.has(a) && e.failure_reason && (0, L.jsx)(`div`, {
            className: `odm-fail`,
            role: `alert`,
            "data-testid": `odm-failure`,
            children: e.failure_reason
        }), (0, L.jsxs)(`div`, {
            className: `odm-sec`,
            children: [(0, L.jsx)(`div`, {
                className: `odm-sec-title`,
                children: `Voucher`
            }), e.voucher_name && e.voucher_name !== e.voucher_brand && (0, L.jsxs)(`div`, {
                className: `odm-row`,
                children: [(0, L.jsx)(`span`, {
                    children: `Voucher`
                }), (0, L.jsx)(`b`, {
                    children: e.voucher_name
                })]
            }), (0, L.jsxs)(`div`, {
                className: `odm-row`,
                children: [(0, L.jsx)(`span`, {
                    children: `Face value`
                }), (0, L.jsxs)(`b`, {
                    children: [tr(e.face_value), ` × `, e.quantity]
                })]
            }), (0, L.jsxs)(`div`, {
                className: `odm-row`,
                children: [(0, L.jsx)(`span`, {
                    children: `Subtotal`
                }), (0, L.jsx)(`b`, {
                    children: tr(e.subtotal)
                })]
            }), e.discount != null && e.discount > 0 && (0, L.jsxs)(`div`, {
                className: `odm-row`,
                children: [(0, L.jsx)(`span`, {
                    children: `Discount`
                }), (0, L.jsxs)(`b`, {
                    children: [`−`, tr(e.discount)]
                })]
            }), (0, L.jsxs)(`div`, {
                className: `odm-row`,
                children: [(0, L.jsx)(`span`, {
                    children: e.payment_method === `points` ? `Points used` : `Amount charged`
                }), (0, L.jsx)(`b`, {
                    "data-testid": `odm-charged`,
                    children: ir(e)
                })]
            }), (e.is_gift || !!r) && i && (0, L.jsxs)(`div`, {
                className: `odm-row`,
                children: [(0, L.jsx)(`span`, {
                    children: `Gift to`
                }), (0, L.jsx)(`b`, {
                    "data-testid": `odm-gift-to`,
                    children: i
                })]
            }), r ? .email_masked && (0, L.jsxs)(`div`, {
                className: `odm-row`,
                children: [(0, L.jsx)(`span`, {
                    children: `Receiver email`
                }), (0, L.jsx)(`b`, {
                    children: r.email_masked
                })]
            }), r ? .mobile_masked && (0, L.jsxs)(`div`, {
                className: `odm-row`,
                children: [(0, L.jsx)(`span`, {
                    children: `Receiver mobile`
                }), (0, L.jsx)(`b`, {
                    children: r.mobile_masked
                })]
            }), r ? .delivery_mode && (0, L.jsxs)(`div`, {
                className: `odm-row`,
                children: [(0, L.jsx)(`span`, {
                    children: `Delivered by`
                }), (0, L.jsx)(`b`, {
                    children: F[r.delivery_mode]
                })]
            }), !e.is_buyer && e.buyer_name && (0, L.jsxs)(`div`, {
                className: `odm-row`,
                children: [(0, L.jsx)(`span`, {
                    children: `From`
                }), (0, L.jsx)(`b`, {
                    children: e.buyer_name
                })]
            }), e.message && (0, L.jsxs)(`div`, {
                className: `odm-row`,
                children: [(0, L.jsx)(`span`, {
                    children: `Message`
                }), (0, L.jsx)(`b`, {
                    children: e.message
                })]
            })]
        }), (0, L.jsxs)(`div`, {
            className: `odm-sec`,
            children: [(0, L.jsx)(`div`, {
                className: `odm-sec-title`,
                children: `Payment`
            }), (0, L.jsxs)(`div`, {
                className: `odm-row`,
                children: [(0, L.jsx)(`span`, {
                    children: `Method`
                }), (0, L.jsx)(`b`, {
                    children: e.payment_method_label ? ? e.payment_method
                })]
            }), e.razorpay_order_id && (0, L.jsxs)(`div`, {
                className: `odm-row`,
                children: [(0, L.jsx)(`span`, {
                    children: `Razorpay order ID`
                }), (0, L.jsx)(`b`, {
                    className: `odm-mono`,
                    children: e.razorpay_order_id
                })]
            }), e.paid_at && (0, L.jsxs)(`div`, {
                className: `odm-row`,
                children: [(0, L.jsx)(`span`, {
                    children: `Paid on`
                }), (0, L.jsx)(`b`, {
                    children: nr(e.paid_at)
                })]
            }), e.legacy ? .order_status && (0, L.jsxs)(`div`, {
                className: `odm-row`,
                children: [(0, L.jsx)(`span`, {
                    children: `Order status`
                }), (0, L.jsx)(`b`, {
                    children: e.legacy.order_status
                })]
            })]
        }), (0, L.jsxs)(`div`, {
            className: `odm-sec`,
            children: [(0, L.jsx)(`div`, {
                className: `odm-sec-title`,
                children: `Recipients`
            }), e.recipients.length === 0 ? (0, L.jsx)(`div`, {
                className: `odm-empty`,
                children: `Card details will appear here once the voucher is issued.`
            }) : (0, L.jsxs)(`table`, {
                children: [(0, L.jsx)(`thead`, {
                    children: (0, L.jsxs)(`tr`, {
                        children: [(0, L.jsx)(`th`, {
                            children: `Name`
                        }), (0, L.jsx)(`th`, {
                            children: `Status`
                        }), (0, L.jsx)(`th`, {
                            children: `Card number`
                        }), (0, L.jsx)(`th`, {
                            children: `Expiry`
                        })]
                    })
                }), (0, L.jsx)(`tbody`, {
                    children: e.recipients.map((e, n) => (0, L.jsxs)(`tr`, {
                        children: [(0, L.jsx)(`td`, {
                            "data-label": `Name`,
                            children: e.name || `—`
                        }), (0, L.jsx)(`td`, {
                            "data-label": `Status`,
                            children: e.status || `—`
                        }), (0, L.jsx)(`td`, {
                            "data-label": `Card number`,
                            children: (0, L.jsxs)(`div`, {
                                className: `odm-card`,
                                children: [(0, L.jsx)(`span`, {
                                    className: `odm-mono odm-nowrap`,
                                    children: e.card_number_masked || `—`
                                }), e.can_reveal && e.assignment_id && (0, L.jsx)(`button`, {
                                    type: `button`,
                                    className: `odm-reveal`,
                                    onClick: () => t(e.assignment_id),
                                    children: `SHOW CARD NUMBER`
                                })]
                            })
                        }), (0, L.jsx)(`td`, {
                            "data-label": `Expiry`,
                            className: `odm-nowrap`,
                            children: e.expiry || `—`
                        })]
                    }, n))
                })]
            })]
        })]
    })
}

function or({
    orderId: e,
    onClose: t
}) {
    let n = Lt(e),
        [r, i] = (0, I.useState)(null),
        a = () => {
            i(null), t()
        };
    return (0, L.jsxs)(L.Fragment, {
        children: [(0, L.jsxs)(m, {
            open: !!e,
            onOpenChange: e => !e && a(),
            className: `pxp-odm`,
            icon: `🧾`,
            title: `Order details`,
            footer: (0, L.jsx)(`button`, {
                type: `button`,
                className: `ex2cl-btn ex2cl-btn-primary`,
                onClick: a,
                children: `Close`
            }),
            children: [(0, L.jsx)(`style`, {
                children: Qn
            }), n.data ? (0, L.jsx)(ar, {
                o: n.data,
                onReveal: i
            }) : n.isLoading ? (0, L.jsx)(`div`, {
                className: `odm-empty`,
                role: `status`,
                children: `Loading order…`
            }) : (0, L.jsx)(`div`, {
                className: `odm-fail`,
                role: `alert`,
                children: `We couldn't load this order. Please try again.`
            })]
        }), e && r && (0, L.jsx)(Zn, {
            assignmentId: r,
            onClose: () => i(null)
        }, r)]
    })
}

function sr({
    h: e = 16,
    w: t = `100%`,
    radius: n = 8,
    style: r
}) {
    return (0, L.jsx)(`div`, {
        className: `animate-pulse`,
        style: {
            height: e,
            width: t,
            borderRadius: n,
            background: `var(--edge-soft, rgba(0,0,0,.06))`,
            ...r
        }
    })
}

function cr({
    count: e = 3
}) {
    return (0, L.jsx)(`div`, {
        style: {
            display: `flex`,
            flexDirection: `column`,
            gap: 12
        },
        children: Array.from({
            length: e
        }).map((e, t) => (0, L.jsxs)(`div`, {
            className: `pxp-card`,
            style: {
                display: `flex`,
                flexDirection: `column`,
                gap: 10
            },
            children: [(0, L.jsxs)(`div`, {
                style: {
                    display: `flex`,
                    gap: 10,
                    alignItems: `center`
                },
                children: [(0, L.jsx)(sr, {
                    h: 34,
                    w: 34,
                    radius: 999
                }), (0, L.jsx)(sr, {
                    h: 14,
                    w: `40%`
                })]
            }), (0, L.jsx)(sr, {
                h: 12,
                w: `90%`
            }), (0, L.jsx)(sr, {
                h: 12,
                w: `70%`
            })]
        }, t))
    })
}

function lr({
    count: e = 6
}) {
    return (0, L.jsx)(`div`, {
        className: `pxp-grid`,
        children: Array.from({
            length: e
        }).map((e, t) => (0, L.jsxs)(`div`, {
            className: `pxp-bcard`,
            style: {
                display: `flex`,
                flexDirection: `column`,
                gap: 8
            },
            children: [(0, L.jsx)(sr, {
                h: 12,
                w: `50%`
            }), (0, L.jsx)(sr, {
                h: 16,
                w: `80%`
            }), (0, L.jsx)(sr, {
                h: 28,
                w: `100%`
            })]
        }, t))
    })
}
var ur = `
#view-peoplexp2 .pxp-mycard{display:flex;flex-direction:column;gap:6px}
#view-peoplexp2 .pxp-mycard-img{margin:-2px 0 6px;border-radius:8px;overflow:hidden;background:var(--surface-2,rgba(127,127,127,.06));text-align:center}
#view-peoplexp2 .pxp-mycard-img img{max-width:100%;max-height:84px;object-fit:contain}
#view-peoplexp2 .pxp-mycard-lbl{font-size:11px;color:var(--ink-muted);font-weight:700}
#view-peoplexp2 .pxp-mycard-num{font-family:ui-monospace,SFMono-Regular,Menlo,monospace;font-size:13px;font-weight:800;letter-spacing:.5px}
#view-peoplexp2 .pxp-mycard-amt{font-size:16px;font-weight:800}
`,
    dr = e => `₹${e.toLocaleString(`en-IN`,{maximumFractionDigits:2})}`;

function fr({
    card: e,
    onReveal: t
}) {
    let n = e.card_type === `gift_card` ? `Card` : `Voucher`;
    return (0, L.jsxs)(`div`, {
        className: `pxp-bcard pxp-mycard`,
        "data-testid": `my-card`,
        children: [e.voucher_image && (0, L.jsx)(`div`, {
            className: `pxp-mycard-img`,
            children: (0, L.jsx)(`img`, {
                src: e.voucher_image,
                alt: e.voucher_name ? ? ``,
                loading: `lazy`,
                onError: e => {
                    e.currentTarget.parentElement.style.display = `none`
                }
            })
        }), e.voucher_name && (0, L.jsx)(`div`, {
            className: `pxp-bcard-name`,
            children: e.voucher_name
        }), (0, L.jsxs)(`div`, {
            className: `pxp-mycard-lbl`,
            children: [`Gift `, n, ` Code`]
        }), (0, L.jsx)(`div`, {
            className: `pxp-mycard-num`,
            children: e.card_number_masked || `XXXX-XXXX`
        }), (0, L.jsxs)(`div`, {
            className: `pxp-bcard-foot`,
            style: {
                alignItems: `flex-end`
            },
            children: [(0, L.jsxs)(`span`, {
                children: [(0, L.jsx)(`span`, {
                    className: `pxp-mycard-amt`,
                    children: dr(e.amount)
                }), e.expiry && (0, L.jsxs)(`span`, {
                    style: {
                        display: `block`,
                        fontSize: 11,
                        color: `var(--ink-muted)`
                    },
                    children: [`Expiry: `, e.expiry]
                })]
            }), e.can_reveal && (0, L.jsx)(`button`, {
                type: `button`,
                className: `btn bp bxs`,
                style: {
                    marginLeft: `auto`
                },
                onClick: () => t(e.assignment_id),
                children: `SHOW CARD NUMBER`
            })]
        })]
    })
}

function pr() {
    let e = Rt(),
        [t, n] = (0, I.useState)(null);
    return (0, L.jsxs)(L.Fragment, {
        children: [(0, L.jsx)(`style`, {
            children: ur
        }), (0, L.jsxs)(`div`, {
            className: `pxp-grid`,
            children: [e.isLoading && (0, L.jsx)(lr, {
                count: 3
            }), e.isError && !e.data && (0, L.jsx)(`div`, {
                role: `alert`,
                style: {
                    padding: 22,
                    textAlign: `center`,
                    color: `var(--ink-subtle)`,
                    fontSize: `12.5px`
                },
                children: `We couldn't load your cards. Please try again.`
            }), e.data && e.data.length === 0 && (0, L.jsx)(`div`, {
                style: {
                    padding: 22,
                    textAlign: `center`,
                    color: `var(--ink-subtle)`,
                    fontSize: `12.5px`
                },
                children: `You don't have any assigned cards`
            }), (e.data ? ? []).map(e => (0, L.jsx)(fr, {
                card: e,
                onReveal: n
            }, e.assignment_id))]
        }), t && (0, L.jsx)(Zn, {
            assignmentId: t,
            onClose: () => n(null)
        }, t)]
    })
}

function mr(e) {
    let t = e == null ? `` : String(e);
    return typeof e == `string` && /^[=+\-@\t\r]/.test(t) && (t = `'${t}`), /[",\n\r]/.test(t) ? `"${t.replace(/"/g,`""`)}"` : t
}

function hr(e, t) {
    return `${e.map(e=>mr(e.label)).join(`,`)}\n${t.map(t=>e.map(e=>mr(e.val(t))).join(`,`)).join(`
`)}`
}

function gr(e, t, n) {
    let r = new Blob([`\ufeff${hr(t,n)}`], {
            type: `text/csv;charset=utf-8;`
        }),
        i = URL.createObjectURL(r),
        a = document.createElement(`a`);
    return a.href = i, a.download = e.endsWith(`.csv`) ? e : `${e}.csv`, document.body.appendChild(a), a.click(), a.remove(), setTimeout(() => URL.revokeObjectURL(i), 1e3), n.length
}
var _r = `
#view-peoplexp2 .pxp-ph-bar{display:flex;flex-wrap:wrap;gap:8px;align-items:center;margin:4px 0 10px}
#view-peoplexp2 .pxp-ph-bar label{font-size:11.5px;color:var(--ink-muted);font-weight:700;display:flex;gap:6px;align-items:center}
#view-peoplexp2 .pxp-ph-bar select,#view-peoplexp2 .pxp-ph-bar input,#view-peoplexp2 .pxp-ph th select{font-size:12px;padding:4px 6px;border-radius:8px;border:1px solid rgba(127,127,160,.3);background:var(--surface,transparent);color:var(--ink)}
#view-peoplexp2 .pxp-ph-wrap{overflow-x:auto}
#view-peoplexp2 .pxp-ph{width:100%;border-collapse:collapse;font-size:12.5px;min-width:760px}
#view-peoplexp2 .pxp-ph th{text-align:left;font-size:11px;font-weight:700;color:var(--ink-muted);padding:6px;border-bottom:1px solid rgba(127,127,160,.18);vertical-align:top;white-space:nowrap}
#view-peoplexp2 .pxp-ph td{padding:7px 6px;border-bottom:1px solid rgba(127,127,160,.1);color:var(--ink);vertical-align:top}
#view-peoplexp2 .pxp-ph .ph-info{margin-left:6px;border:0;background:none;cursor:pointer;color:var(--accent);font-size:13px;padding:0}
#view-peoplexp2 .pxp-ph-pager{display:flex;gap:4px;align-items:center;justify-content:flex-end;margin-top:10px;flex-wrap:wrap}
#view-peoplexp2 .pxp-ph-pager button{font-size:11.5px;font-weight:700;padding:4px 9px;border-radius:8px;border:1px solid rgba(127,127,160,.25);background:none;color:var(--ink);cursor:pointer}
#view-peoplexp2 .pxp-ph-pager button[aria-current="page"]{background:var(--accent);color:#fff;border-color:var(--accent)}
#view-peoplexp2 .pxp-ph-pager button:disabled{opacity:.45;cursor:not-allowed}
`,
    vr = `
.pxp-phc table{width:100%;border-collapse:collapse;font-size:12.5px}
.pxp-phc th{text-align:left;font-size:11px;font-weight:700;color:var(--ink-muted);padding:4px 6px;border-bottom:1px solid rgba(127,127,160,.18)}
.pxp-phc td{padding:6px;border-bottom:1px solid rgba(127,127,160,.1);color:var(--ink)}
.pxp-phc .phc-mono{font-family:ui-monospace,SFMono-Regular,Menlo,monospace;font-size:12px}
.pxp-phc .phc-empty{font-size:12px;color:var(--ink-muted)}
`;

function yr(e) {
    let t = [{
        label: `Product Name`,
        val: e => e.product_name
    }, {
        label: `Created On`,
        val: e => nr(e.created_at)
    }, {
        label: `Product Category`,
        val: e => e.product_category
    }, {
        label: `Reference Number`,
        val: e => e.reference_number
    }, {
        label: `Quantity`,
        val: e => e.quantity
    }, {
        label: `Purchased By`,
        val: e => e.purchased_by
    }, {
        label: `Message`,
        val: e => e.message
    }, {
        label: `Unit Amount`,
        val: e => e.unit_amount ? ? ``
    }, {
        label: `Total Amount`,
        val: e => e.total_amount ? ? ``
    }];
    return e && t.push({
        label: `Order Status`,
        val: e => e.order_status
    }), t
}

function br({
    row: e,
    onClose: t,
    onOpenOrder: n
}) {
    return (0, L.jsxs)(m, {
        open: !!e,
        onOpenChange: e => !e && t(),
        className: `pxp-phc`,
        icon: `💳`,
        title: `Card details`,
        subtitle: e ? `${e.product_name} · Qty ${e.quantity}` : void 0,
        footer: (0, L.jsxs)(L.Fragment, {
            children: [e ? .redemption_id && (0, L.jsx)(`button`, {
                type: `button`,
                className: `ex2cl-btn ex2cl-btn-ghost`,
                onClick: () => n(e.redemption_id),
                children: `View order details`
            }), (0, L.jsx)(`button`, {
                type: `button`,
                className: `ex2cl-btn ex2cl-btn-primary`,
                onClick: t,
                children: `Close`
            })]
        }),
        children: [(0, L.jsx)(`style`, {
            children: vr
        }), e && (e.cards.length === 0 ? (0, L.jsx)(`div`, {
            className: `phc-empty`,
            children: `Card details will appear here once the voucher is issued.`
        }) : (0, L.jsxs)(`table`, {
            children: [(0, L.jsx)(`thead`, {
                children: (0, L.jsxs)(`tr`, {
                    children: [(0, L.jsx)(`th`, {
                        children: `Recipient`
                    }), (0, L.jsx)(`th`, {
                        children: `Status`
                    }), (0, L.jsx)(`th`, {
                        children: `Card number`
                    }), (0, L.jsx)(`th`, {
                        children: `Expiry`
                    })]
                })
            }), (0, L.jsx)(`tbody`, {
                children: e.cards.map((e, t) => (0, L.jsxs)(`tr`, {
                    children: [(0, L.jsx)(`td`, {
                        children: e.name || `—`
                    }), (0, L.jsx)(`td`, {
                        children: e.status || `—`
                    }), (0, L.jsx)(`td`, {
                        className: `phc-mono`,
                        children: e.card_number_masked || `—`
                    }), (0, L.jsx)(`td`, {
                        children: e.expiry || `—`
                    })]
                }, t))
            })]
        }))]
    })
}

function xr({
    label: e,
    options: t,
    value: n,
    onChange: r
}) {
    return (0, L.jsxs)(`select`, {
        "aria-label": `Filter ${e}`,
        value: n,
        onChange: e => r(e.target.value),
        style: {
            display: `block`,
            marginTop: 4,
            maxWidth: 150
        },
        children: [(0, L.jsx)(`option`, {
            value: ``,
            children: `All`
        }), t.map(e => (0, L.jsx)(`option`, {
            value: e,
            children: e
        }, e))]
    })
}

function Sr() {
    let [e, t] = (0, I.useState)(`own`), [n, r] = (0, I.useState)(!1), i = (0, I.useCallback)(e => {
        e && r(!0)
    }, []);
    return (0, L.jsxs)(L.Fragment, {
        children: [n && (0, L.jsxs)(`div`, {
            className: `pxp-feed-tabs`,
            style: {
                marginBottom: 2
            },
            children: [(0, L.jsx)(`button`, {
                type: `button`,
                className: `pxp-ftab${e===`own`?` active`:``}`,
                onClick: () => t(`own`),
                children: `My Purchases`
            }), (0, L.jsx)(`button`, {
                type: `button`,
                className: `pxp-ftab${e===`company`?` active`:``}`,
                onClick: () => t(`company`),
                children: `Company Purchases`
            })]
        }), (0, L.jsx)(Cr, {
            scope: e,
            onCaps: i
        }, e)]
    })
}

function Cr({
    scope: e,
    onCaps: t
}) {
    let n = e === `company`,
        [r, i] = (0, I.useState)(1),
        [a, o] = (0, I.useState)(20),
        [s, c] = (0, I.useState)(`all`),
        [l, u] = (0, I.useState)(``),
        [d, f] = (0, I.useState)(``),
        [p, m] = (0, I.useState)(``),
        [h, g] = (0, I.useState)(``),
        [_, v] = (0, I.useState)(``),
        [y, b] = (0, I.useState)(null),
        [x, S] = (0, I.useState)(null),
        [C, w] = (0, I.useState)(!1),
        [T, E] = (0, I.useState)(``),
        [D, ee] = (0, I.useState)(``),
        j = s === `custom` ? l && d ? [l, d] : void 0 : A(s),
        ne = {
            scope: e,
            page: r,
            pageSize: a,
            startDate: j ? .[0],
            endDate: j ? .[1],
            productName: p ? [p] : [],
            productCategory: h ? [h] : [],
            orderStatus: n && _ ? [_] : []
        },
        M = Ht(ne),
        N = M.data,
        P = N ? .total ? ? 0,
        re = Math.max(1, Math.ceil(P / a)),
        F = N ? .results ? ? [],
        ie = N ? .filters ? ? {
            product_name: [],
            product_category: [],
            order_status: []
        },
        ae = !!N ? .can_view_company_history;
    (0, I.useEffect)(() => {
        t(ae)
    }, [ae, t]);
    let R = e => t => {
            e(t), i(1)
        },
        z = async () => {
            w(!0), E(``), ee(``);
            try {
                let e = await Ut(ne),
                    t = gr(`${n?`company`:`my`}-voucher-purchase-history-${new Date().toISOString().slice(0,10)}`, yr(n), e.results);
                e.total > t && ee(`Exported the first ${t.toLocaleString(`en-IN`)} of ${e.total.toLocaleString(`en-IN`)} rows — narrow the date range to export the rest.`)
            } catch {
                E(`Export failed. Please try again.`)
            } finally {
                w(!1)
            }
        },
        B = n ? 8 : 7;
    return (0, L.jsxs)(L.Fragment, {
        children: [(0, L.jsx)(`style`, {
            children: _r
        }), (0, L.jsxs)(`div`, {
            className: `pxp-ph-bar`,
            children: [(0, L.jsxs)(`label`, {
                children: [`Select Range`, (0, L.jsx)(`select`, {
                    "aria-label": `Select Range`,
                    value: s,
                    onChange: e => R(c)(e.target.value),
                    children: O.map(([e, t]) => (0, L.jsx)(`option`, {
                        value: e,
                        children: t
                    }, e))
                })]
            }), s === `custom` && (0, L.jsxs)(L.Fragment, {
                children: [(0, L.jsx)(`input`, {
                    type: `date`,
                    "aria-label": `Start date`,
                    value: l,
                    max: d || void 0,
                    onChange: e => R(u)(e.target.value)
                }), (0, L.jsx)(`input`, {
                    type: `date`,
                    "aria-label": `End date`,
                    value: d,
                    min: l || void 0,
                    onChange: e => R(f)(e.target.value)
                })]
            }), (0, L.jsxs)(`label`, {
                children: [`Show`, (0, L.jsx)(`select`, {
                    "aria-label": `Page size`,
                    value: a,
                    onChange: e => R(o)(Number(e.target.value)),
                    children: te.map(e => (0, L.jsx)(`option`, {
                        value: e,
                        children: e
                    }, e))
                })]
            }), (0, L.jsx)(`button`, {
                type: `button`,
                className: `btn bs bxs`,
                style: {
                    marginLeft: `auto`
                },
                onClick: z,
                disabled: C || P === 0,
                children: C ? `Exporting…` : `⬇ Export`
            })]
        }), T && (0, L.jsx)(`div`, {
            role: `alert`,
            style: {
                fontSize: 12,
                color: `var(--danger)`,
                marginBottom: 6
            },
            children: T
        }), D && (0, L.jsx)(`div`, {
            role: `status`,
            "data-testid": `ph-export-note`,
            style: {
                fontSize: 12,
                color: `var(--ink-muted)`,
                marginBottom: 6
            },
            children: D
        }), (0, L.jsx)(`div`, {
            className: `pxp-ph-wrap`,
            children: (0, L.jsxs)(`table`, {
                className: `pxp-ph`,
                "aria-busy": M.isPlaceholderData || void 0,
                style: M.isPlaceholderData ? {
                    opacity: .6,
                    transition: `opacity .15s`
                } : void 0,
                children: [(0, L.jsx)(`thead`, {
                    children: (0, L.jsxs)(`tr`, {
                        children: [(0, L.jsxs)(`th`, {
                            children: [`Product Name`, n && (0, L.jsx)(xr, {
                                label: `Product Name`,
                                options: ie.product_name,
                                value: p,
                                onChange: R(m)
                            })]
                        }), (0, L.jsx)(`th`, {
                            children: `Created On`
                        }), (0, L.jsxs)(`th`, {
                            children: [`Product Category`, n && (0, L.jsx)(xr, {
                                label: `Product Category`,
                                options: ie.product_category,
                                value: h,
                                onChange: R(g)
                            })]
                        }), (0, L.jsx)(`th`, {
                            children: `Reference Number`
                        }), (0, L.jsx)(`th`, {
                            children: `Quantity`
                        }), (0, L.jsx)(`th`, {
                            children: `Purchased By`
                        }), (0, L.jsx)(`th`, {
                            children: `Message`
                        }), n && (0, L.jsxs)(`th`, {
                            children: [`Order Status`, (0, L.jsx)(xr, {
                                label: `Order Status`,
                                options: ie.order_status,
                                value: _,
                                onChange: R(v)
                            })]
                        })]
                    })
                }), (0, L.jsxs)(`tbody`, {
                    children: [M.isLoading && (0, L.jsx)(`tr`, {
                        children: (0, L.jsx)(`td`, {
                            colSpan: B,
                            role: `status`,
                            children: `Loading…`
                        })
                    }), M.isError && !N && (0, L.jsx)(`tr`, {
                        children: (0, L.jsx)(`td`, {
                            colSpan: B,
                            role: `alert`,
                            children: `We couldn't load the purchase history. Please try again.`
                        })
                    }), N && F.length === 0 && (0, L.jsx)(`tr`, {
                        children: (0, L.jsx)(`td`, {
                            colSpan: B,
                            children: `No purchases found.`
                        })
                    }), F.map(e => (0, L.jsxs)(`tr`, {
                        "data-testid": `ph-row`,
                        children: [(0, L.jsx)(`td`, {
                            children: e.product_name || `—`
                        }), (0, L.jsx)(`td`, {
                            children: nr(e.created_at)
                        }), (0, L.jsx)(`td`, {
                            children: e.product_category || `—`
                        }), (0, L.jsx)(`td`, {
                            children: e.reference_number || `—`
                        }), (0, L.jsxs)(`td`, {
                            children: [e.quantity, (0, L.jsx)(`button`, {
                                type: `button`,
                                className: `ph-info`,
                                "aria-label": `Card details for ${e.reference_number||e.product_name}`,
                                onClick: () => b(e),
                                children: `ⓘ`
                            })]
                        }), (0, L.jsx)(`td`, {
                            children: e.purchased_by || `—`
                        }), (0, L.jsx)(`td`, {
                            children: e.message || `—`
                        }), n && (0, L.jsx)(`td`, {
                            children: e.order_status || `—`
                        })]
                    }, e.id))]
                })]
            })
        }), P > 0 && (0, L.jsxs)(`nav`, {
            className: `pxp-ph-pager`,
            "aria-label": `Purchase history pages`,
            children: [(0, L.jsxs)(`span`, {
                style: {
                    fontSize: 11.5,
                    color: `var(--ink-muted)`,
                    marginRight: `auto`
                },
                children: [`Showing `, Math.min((r - 1) * a + 1, P), `–`, Math.min(r * a, P), ` of `, P]
            }), (0, L.jsx)(`button`, {
                type: `button`,
                disabled: r <= 1,
                onClick: () => i(r - 1),
                children: `PREVIOUS`
            }), k(r, re).map((e, t) => e === `…` ? (0, L.jsx)(`span`, {
                style: {
                    padding: `0 4px`
                },
                children: `…`
            }, `e${t}`) : (0, L.jsx)(`button`, {
                type: `button`,
                "aria-current": e === r ? `page` : void 0,
                onClick: () => i(e),
                children: e
            }, e)), (0, L.jsx)(`button`, {
                type: `button`,
                disabled: r >= re,
                onClick: () => i(r + 1),
                children: `NEXT`
            })]
        }), (0, L.jsx)(br, {
            row: y,
            onClose: () => b(null),
            onOpenOrder: e => {
                b(null), S(e)
            }
        }), (0, L.jsx)(or, {
            orderId: x,
            onClose: () => S(null)
        })]
    })
}

function wr(e) {
    return (e || `?`).split(` `).map(e => e[0]).slice(0, 2).join(``).toUpperCase()
}

function Tr({
    postId: e,
    names: t,
    onClose: n
}) {
    let r = on(e),
        i = sn(e ? ? ``),
        a = Ze(),
        {
            toast: o
        } = d(),
        [s, c] = (0, I.useState)(``),
        l = () => {
            let e = s.trim();
            if (!e) {
                o({
                    variant: `error`,
                    title: `Write a comment first`
                });
                return
            }
            i.mutate(e, {
                onSuccess: () => c(``),
                onError: e => o({
                    variant: `error`,
                    title: `Could not comment`,
                    description: String(e)
                })
            })
        },
        u = r.data ? .comments ? ? [],
        f = r.data ? t[r.data.user_id] ? ? `Someone` : ``,
        p = a.data ? .name ? ? ``,
        h = `1px solid var(--edge-soft)`;
    return (0, L.jsxs)(m, {
        open: !!e,
        onOpenChange: e => {
            e || n()
        },
        title: `💬 Comments`,
        description: r.data ? `${u.length} comment${u.length===1?``:`s`}` : void 0,
        footer: (0, L.jsxs)(L.Fragment, {
            children: [(0, L.jsx)(`button`, {
                type: `button`,
                className: `ex2cl-btn ex2cl-btn-ghost`,
                onClick: n,
                children: `Close`
            }), (0, L.jsx)(`button`, {
                type: `button`,
                className: `ex2cl-btn ex2cl-btn-primary`,
                onClick: l,
                disabled: i.isPending,
                children: i.isPending ? `Posting…` : `Post Comment`
            })]
        }),
        children: [r.data && (0, L.jsxs)(L.Fragment, {
            children: [(0, L.jsxs)(`div`, {
                className: `pxp-post-byline`,
                style: {
                    marginBottom: 6
                },
                children: [(0, L.jsx)(`div`, {
                    className: `pxp-av sm`,
                    children: wr(f)
                }), (0, L.jsx)(`span`, {
                    style: {
                        fontWeight: 700,
                        color: `var(--ink)`
                    },
                    children: f
                })]
            }), (0, L.jsx)(`div`, {
                className: `pxp-post-body`,
                style: {
                    marginBottom: 12
                },
                children: r.data.content
            })]
        }), (0, L.jsxs)(`div`, {
            style: {
                maxHeight: 260,
                overflowY: `auto`
            },
            children: [r.isLoading && (0, L.jsx)(`p`, {
                className: `pxp-kpi-sub`,
                children: `Loading…`
            }), r.data && u.length === 0 && (0, L.jsx)(`div`, {
                style: {
                    padding: `14px 0`,
                    textAlign: `center`,
                    color: `var(--ink-subtle)`,
                    fontSize: 12,
                    borderTop: h
                },
                children: `No comments yet — be the first.`
            }), u.map(e => {
                let n = t[e.user_id] ? ? `Someone`;
                return (0, L.jsxs)(`div`, {
                    style: {
                        display: `flex`,
                        gap: 9,
                        padding: `9px 0`,
                        borderTop: h
                    },
                    children: [(0, L.jsx)(`div`, {
                        className: `pxp-av sm`,
                        children: wr(n)
                    }), (0, L.jsxs)(`div`, {
                        style: {
                            flex: 1
                        },
                        children: [(0, L.jsx)(`div`, {
                            style: {
                                fontSize: `12.5px`,
                                fontWeight: 700,
                                color: `var(--ink)`
                            },
                            children: n
                        }), (0, L.jsx)(`div`, {
                            style: {
                                fontSize: `12.5px`,
                                color: `var(--ink)`,
                                marginTop: 2
                            },
                            children: e.comment
                        })]
                    })]
                }, e.id)
            })]
        }), (0, L.jsxs)(`div`, {
            className: `pxp-composer`,
            style: {
                marginTop: 12
            },
            children: [(0, L.jsx)(`div`, {
                className: `pxp-av sm`,
                children: wr(p)
            }), (0, L.jsx)(`input`, {
                className: `pxp-composer-in`,
                style: {
                    minHeight: 0
                },
                placeholder: `Write a comment…`,
                value: s,
                onChange: e => c(e.target.value),
                onKeyDown: e => {
                    e.key === `Enter` && l()
                }
            })]
        })]
    })
}
var Er = {
        name: ``,
        points: 50,
        description: ``,
        icon: `🏅`,
        color: `#5b5bff`,
        category: `Culture OS`,
        requires_approval: !1
    },
    Dr = `
.pxp-badge-modal.ex2cl-modal-card{overflow:hidden !important}
/* KE-9195: the head bleeds -24px upward so its background reaches the card edge,
   but the card is the scroll container and carries padding-top:24px — sticky pins
   to a container's PADDING edge, not its border edge, so top:0 parked the head
   24px lower than its own box and it painted over the first ~10px of the first
   field at scrollTop 0. top:-24px pins it where the bleed already puts it.
   (A compensating margin-top on the scroller only pushed the content down and
   left a visible gap above the head — symptom, not cause.) The 4px padding and
   negative margins stay: they keep a focused input's ring unclipped. */
.pxp-badge-modal>div[style*="flex: 1 1 auto"]{overflow-y:auto;min-height:0;padding:4px 5px;margin:-4px -5px}
.pxp-badge-modal>.ex2cl-head{position:sticky;top:-24px;z-index:3;background:linear-gradient(180deg,rgba(255,255,255,.98),rgba(255,255,255,.9));backdrop-filter:blur(28px) saturate(180%);margin:-24px -26px 14px;padding:22px 26px 12px;border-radius:var(--r-lg) var(--r-lg) 0 0;border-bottom:1px solid rgba(15,18,30,.08)}
.pxp-badge-modal>.ex2cl-foot{flex:0 0 auto;background:rgba(91,91,255,.05);margin:14px -26px -24px;padding:14px 26px;border-radius:0 0 var(--r-lg) var(--r-lg);border-top:1px solid rgba(15,18,30,.08)}
[data-theme="dark"] .pxp-badge-modal>.ex2cl-head,[data-scene="night"] .pxp-badge-modal>.ex2cl-head{background:linear-gradient(180deg,rgba(22,22,32,.98),rgba(22,22,32,.9))}
[data-theme="dark"] .pxp-badge-modal>.ex2cl-foot,[data-scene="night"] .pxp-badge-modal>.ex2cl-foot{background:rgba(255,255,255,.05)}
`;

function Or({
    open: e,
    onOpenChange: t,
    badge: n
}) {
    let r = Qe(),
        i = $e(),
        {
            toast: a
        } = d(),
        [o, s] = (0, I.useState)(Er);
    (0, I.useEffect)(() => {
        e && s(n ? {
            name: n.name,
            points: n.points,
            description: n.description ? ? ``,
            icon: n.icon || `🏅`,
            color: n.color || `#5b5bff`,
            category: n.category ? ? ``,
            requires_approval: n.requires_approval
        } : Er)
    }, [e, n]);
    let c = (e, t) => s(n => ({ ...n,
            [e]: t
        })),
        l = r.isPending || i.isPending,
        u = o.name.trim().length > 0 && Number.isFinite(o.points) && o.points >= 0;
    return (0, L.jsxs)(m, {
        open: e,
        onOpenChange: t,
        className: `pxp-badge-modal`,
        icon: `🏅`,
        title: n ? `Edit Badge` : `New Badge`,
        subtitle: `Badges carry points and an optional culture category.`,
        footer: (0, L.jsxs)(L.Fragment, {
            children: [(0, L.jsx)(`button`, {
                type: `button`,
                className: `ex2cl-btn ex2cl-btn-ghost`,
                onClick: () => t(!1),
                children: `Cancel`
            }), (0, L.jsx)(`button`, {
                type: `button`,
                className: `ex2cl-btn ex2cl-btn-primary`,
                onClick: () => {
                    if (!u) return;
                    let e = {
                        onSuccess: () => {
                            a({
                                variant: `success`,
                                title: n ? `Badge updated` : `Badge created`
                            }), t(!1)
                        },
                        onError: e => a({
                            variant: `error`,
                            title: `Could not save badge`,
                            description: String(e)
                        })
                    };
                    n ? i.mutate({
                        id: n.id,
                        ...o
                    }, e) : r.mutate(o, e)
                },
                disabled: !u || l,
                children: l ? `Saving…` : n ? `Save` : `Create Badge`
            })]
        }),
        children: [(0, L.jsx)(`style`, {
            children: Dr
        }), (0, L.jsxs)(`div`, {
            id: `pxp-badge-form`,
            children: [(0, L.jsxs)(`div`, {
                className: `form-group`,
                style: {
                    display: `flex`,
                    gap: 10
                },
                children: [(0, L.jsxs)(`div`, {
                    style: {
                        width: 84
                    },
                    children: [(0, L.jsx)(`label`, {
                        className: `form-label`,
                        children: `Emoji`
                    }), (0, L.jsx)(`input`, {
                        className: `form-input`,
                        style: {
                            textAlign: `center`,
                            fontSize: 20
                        },
                        maxLength: 4,
                        value: o.icon ? ? ``,
                        onChange: e => c(`icon`, e.target.value)
                    })]
                }), (0, L.jsxs)(`div`, {
                    style: {
                        flex: 1
                    },
                    children: [(0, L.jsx)(`label`, {
                        className: `form-label`,
                        children: `Badge name`
                    }), (0, L.jsx)(`input`, {
                        className: `form-input`,
                        placeholder: `e.g. Ownership Hero`,
                        value: o.name,
                        onChange: e => c(`name`, e.target.value)
                    })]
                })]
            }), (0, L.jsxs)(`div`, {
                className: `form-group`,
                children: [(0, L.jsx)(`label`, {
                    className: `form-label`,
                    children: `Description`
                }), (0, L.jsx)(`input`, {
                    className: `form-input`,
                    placeholder: `What is this badge awarded for?`,
                    value: o.description ? ? ``,
                    onChange: e => c(`description`, e.target.value)
                })]
            }), (0, L.jsxs)(`div`, {
                className: `form-group`,
                style: {
                    display: `flex`,
                    gap: 10
                },
                children: [(0, L.jsxs)(`div`, {
                    style: {
                        flex: 1
                    },
                    children: [(0, L.jsx)(`label`, {
                        className: `form-label`,
                        children: `Points`
                    }), (0, L.jsx)(`input`, {
                        type: `number`,
                        min: 0,
                        className: `form-input`,
                        value: o.points,
                        onChange: e => c(`points`, Number(e.target.value))
                    })]
                }), (0, L.jsxs)(`div`, {
                    style: {
                        flex: 1
                    },
                    children: [(0, L.jsx)(`label`, {
                        className: `form-label`,
                        children: `Category`
                    }), (0, L.jsx)(`input`, {
                        className: `form-input`,
                        placeholder: `e.g. Culture OS`,
                        value: o.category ? ? ``,
                        onChange: e => c(`category`, e.target.value)
                    })]
                })]
            }), (0, L.jsx)(`div`, {
                className: `form-group`,
                children: (0, L.jsxs)(`label`, {
                    className: `form-label`,
                    style: {
                        display: `flex`,
                        alignItems: `center`,
                        gap: 8,
                        cursor: `pointer`
                    },
                    children: [(0, L.jsx)(`input`, {
                        type: `checkbox`,
                        checked: !!o.requires_approval,
                        onChange: e => c(`requires_approval`, e.target.checked)
                    }), `Requires approval before it's awarded`]
                })
            })]
        })]
    })
}
var Q = {
    accent: `rgba(91,91,255,.12)`,
    accent2: `rgba(138,77,255,.14)`,
    success: `rgba(22,163,74,.14)`,
    warning: `rgba(245,158,11,.14)`,
    danger: `rgba(239,68,68,.12)`,
    neutral: `rgba(127,127,160,.14)`
};

function $({
    icon: e,
    label: t,
    value: n,
    sub: r,
    color: i,
    iconBg: a
}) {
    return (0, L.jsxs)(`div`, {
        className: `pxp-kpi`,
        children: [(0, L.jsxs)(`div`, {
            className: `pxp-kpi-head`,
            children: [(0, L.jsx)(`span`, {
                className: `pxp-kpi-icon`,
                style: a ? {
                    background: a
                } : void 0,
                children: e
            }), (0, L.jsx)(`span`, {
                className: `pxp-kpi-lbl`,
                children: t
            })]
        }), (0, L.jsx)(`div`, {
            className: `pxp-kpi-val`,
            style: i ? {
                color: i
            } : void 0,
            children: n
        }), r && (0, L.jsx)(`div`, {
            className: `pxp-kpi-sub`,
            children: r
        })]
    })
}
var kr = [{
        l: `Great`,
        e: `😄`,
        mood: `great`
    }, {
        l: `Good`,
        e: `🙂`,
        mood: `good`
    }, {
        l: `Okay`,
        e: `😐`,
        mood: `okay`
    }, {
        l: `Stressed`,
        e: `😟`,
        mood: `stressed`
    }, {
        l: `Burnt Out`,
        e: `😫`,
        mood: `burnt_out`
    }],
    Ar = [
        [`general`, `💬 General`],
        [`classifieds`, `🏷️ Classifieds`],
        [`announce`, `📢 Announcement`],
        [`celebrate`, `🎉 Celebration`]
    ],
    jr = {
        general: `general`,
        classifieds: `classified`,
        announce: `announcement`,
        celebrate: `celebration`
    },
    Mr = new Set([`announce`, `celebrate`]),
    Nr = [{
        label: `👥 My Team`,
        value: `team`
    }, {
        label: `🏢 My Department`,
        value: `department`
    }, {
        label: `📍 My Location`,
        value: `location`
    }, {
        label: `🌐 Whole organization`,
        value: `company`
    }];

function Pr(e) {
    return (e || `?`).split(` `).map(e => e[0]).slice(0, 2).join(``).toUpperCase()
}

function Fr(e) {
    if (!e) return `just now`;
    let t = (Date.now() - new Date(e).getTime()) / 1e3;
    return t < 90 ? `just now` : t < 3600 ? `${Math.round(t/60)}m ago` : t < 86400 ? `${Math.round(t/3600)}h ago` : `${Math.round(t/86400)}d ago`
}

function Ir({
    post: e,
    names: t,
    roles: n,
    badges: r,
    onLike: i,
    onComment: a
}) {
    let o = t[e.user_id] ? ? `Someone`,
        s = e.type === `recognition` && !!e.recipient_id,
        c = e.badge_id ? r[e.badge_id] : void 0;
    return (0, L.jsxs)(`div`, {
        className: `pxp-post`,
        children: [s && (0, L.jsx)(`div`, {
            className: `pxp-post-rec`,
            children: (0, L.jsxs)(`div`, {
                className: `pxp-post-rechead`,
                children: [(0, L.jsxs)(`span`, {
                    children: [o, ` recognized `, (0, L.jsx)(`b`, {
                        children: t[e.recipient_id] ? ? `a colleague`
                    })]
                }), c && (0, L.jsxs)(`span`, {
                    className: `pxp-badge-chip`,
                    children: [c.icon, ` `, c.name]
                }), e.points_assigned > 0 && (0, L.jsxs)(`span`, {
                    className: `pxp-pts`,
                    children: [`+`, e.points_assigned, ` pts`]
                })]
            })
        }), (0, L.jsxs)(`div`, {
            className: `pxp-post-byline`,
            children: [(0, L.jsx)(`div`, {
                className: `pxp-av sm`,
                children: Pr(o)
            }), (0, L.jsx)(`span`, {
                style: {
                    fontWeight: 700,
                    color: `var(--ink)`
                },
                children: o
            }), ` · `, n[e.user_id] ? ? `Member`, ` · `, Fr(e.created_at)]
        }), (0, L.jsx)(`div`, {
            className: `pxp-post-body`,
            children: e.content
        }), (0, L.jsxs)(`div`, {
            className: `pxp-post-meta`,
            children: [(0, L.jsxs)(`button`, {
                type: `button`,
                className: e.is_liked ? `pxp-liked` : void 0,
                onClick: () => i(e.id),
                children: [e.is_liked ? `♥` : `♡`, ` `, e.like_count, ` likes`]
            }), (0, L.jsxs)(`button`, {
                type: `button`,
                onClick: () => a(e.id),
                children: [`💬 `, e.comment_count, ` comments`]
            })]
        })]
    })
}

function Lr({
    role: e
}) {
    let t = nt(),
        n = X(),
        r = rt(),
        i = kt(),
        a = Y(),
        o = Ze(),
        s = pn(),
        c = fn(),
        l = an(),
        u = Dn(e => e.setOpen),
        f = On(e => e.setOpen),
        {
            toast: p
        } = d(),
        [m, h] = (0, I.useState)(``),
        [g, _] = (0, I.useState)(`general`),
        [v, y] = (0, I.useState)(Nr[0].value),
        [b, x] = (0, I.useState)(null),
        [S, C] = (0, I.useState)(`all`),
        [w, T] = (0, I.useState)(null),
        E = () => {
            let e = m.trim();
            e && s.mutate({
                content: e,
                visibility: v,
                type: jr[g] ? ? `general`
            }, {
                onSuccess: () => {
                    h(``), _(`general`)
                },
                onError: e => p({
                    variant: `error`,
                    title: `Could not post`,
                    description: String(e)
                })
            })
        },
        O = {},
        ee = {};
    for (let e of i.data ? ? []) O[e.id] = e.name, ee[e.id] = e.role;
    o.data && (O[o.data.id] = o.data.name, ee[o.data.id] = o.data.role);
    let k = {};
    for (let e of a.data ? ? []) k[e.id] = e;
    let A = t.data ? .posts ? ? [],
        te = e => e.type === `recognition` ? `recognition` : e.type === `announcement` ? `announce` : e.type === `celebration` ? `celebrate` : e.type === `classified` ? `classifieds` : `general`,
        j = A.reduce((e, t) => {
            let n = te(t);
            return e[n] = (e[n] ? ? 0) + 1, e
        }, {}),
        ne = S === `all` ? A : A.filter(e => te(e) === S),
        M = o.data ? .name ? ? `there`,
        N = A.filter(e => e.type === `recognition`).length,
        P = A.reduce((e, t) => e + (t.points_assigned || 0), 0),
        re = [
            [`all`, `All`, A.length],
            [`recognition`, `🏆 Recognition`, j.recognition ? ? 0],
            [`general`, `💬 General`, j.general ? ? 0],
            [`classifieds`, `🏷️ Classifieds`, j.classifieds ? ? 0],
            [`announce`, `📢 Announce`, j.announce ? ? 0],
            [`celebrate`, `🎉 Celebrate`, j.celebrate ? ? 0]
        ];
    return (0, L.jsxs)(`div`, {
        className: `screen active`,
        id: `peo-${e}-feed`,
        children: [(0, L.jsxs)(`div`, {
            className: `pxp-hub`,
            children: [(0, L.jsxs)(`div`, {
                className: `pxp-hub-main`,
                id: `peo-${e}-feed-main`,
                children: [(0, L.jsxs)(`div`, {
                    className: `pxp-sharewin`,
                    onClick: () => u(!0),
                    role: `button`,
                    children: [(0, L.jsx)(`div`, {
                        className: `pxp-sharewin-ic`,
                        children: `✦`
                    }), (0, L.jsx)(`div`, {
                        style: {
                            flex: 1
                        },
                        children: (0, L.jsx)(`div`, {
                            style: {
                                fontSize: `13.5px`,
                                fontWeight: 800
                            },
                            children: `Share a win — your team wants to celebrate with you!`
                        })
                    }), (0, L.jsx)(`span`, {
                        style: {
                            fontSize: 18,
                            color: `var(--accent)`
                        },
                        children: `›`
                    })]
                }), (0, L.jsxs)(`div`, {
                    className: `pxp-card`,
                    children: [(0, L.jsx)(`div`, {
                        style: {
                            fontSize: 11,
                            fontWeight: 800,
                            color: `var(--accent-2)`,
                            textTransform: `uppercase`,
                            letterSpacing: `.1em`,
                            marginBottom: 8
                        },
                        children: `● Pulse`
                    }), (0, L.jsx)(`div`, {
                        style: {
                            fontSize: `13.5px`,
                            fontWeight: 700,
                            marginBottom: 10
                        },
                        children: `How's your vibe today?`
                    }), (0, L.jsx)(`div`, {
                        className: `pxp-vibe`,
                        children: kr.map(e => (0, L.jsxs)(`button`, {
                            type: `button`,
                            className: `pxp-vibe-btn${b===e.l?` sel`:``}`,
                            onClick: () => {
                                x(e.l), c.mutate({
                                    mood: e.mood,
                                    emoji: e.e
                                })
                            },
                            children: [(0, L.jsx)(`span`, {
                                className: `pxp-vibe-emo`,
                                children: e.e
                            }), (0, L.jsx)(`span`, {
                                className: `pxp-vibe-lbl`,
                                children: e.l
                            })]
                        }, e.l))
                    })]
                }), (0, L.jsxs)(`div`, {
                    className: `pxp-card`,
                    children: [(0, L.jsxs)(`div`, {
                        className: `pxp-composer`,
                        children: [(0, L.jsx)(`div`, {
                            className: `pxp-av`,
                            children: Pr(M)
                        }), (0, L.jsx)(`textarea`, {
                            className: `pxp-composer-in`,
                            rows: 2,
                            placeholder: `Share something with your team, ${M}…`,
                            value: m,
                            onChange: e => h(e.target.value)
                        })]
                    }), (0, L.jsxs)(`div`, {
                        className: `pxp-compose-opts`,
                        children: [(0, L.jsx)(`div`, {
                            className: `pxp-cat-chips`,
                            children: Ar.filter(([t]) => e === `admin` || !Mr.has(t)).map(([e, t]) => (0, L.jsx)(`button`, {
                                type: `button`,
                                className: `pxp-cat-chip${g===e?` sel`:``}`,
                                onClick: () => _(e),
                                children: t
                            }, e))
                        }), (0, L.jsxs)(`span`, {
                            className: `pxp-aud`,
                            children: [(0, L.jsx)(`label`, {
                                children: `Post to`
                            }), (0, L.jsx)(`select`, {
                                className: `pxp-aud-sel`,
                                value: v,
                                onChange: e => y(e.target.value),
                                children: Nr.map(e => (0, L.jsx)(`option`, {
                                    value: e.value,
                                    children: e.label
                                }, e.value))
                            })]
                        })]
                    }), (0, L.jsxs)(`div`, {
                        className: `pxp-composer-bar`,
                        children: [(0, L.jsx)(`button`, {
                            type: `button`,
                            className: `pxp-cbtn`,
                            children: `🖼 Photo`
                        }), (0, L.jsx)(`button`, {
                            type: `button`,
                            className: `pxp-cbtn`,
                            onClick: () => u(!0),
                            children: `🏅 Recognize`
                        }), (0, L.jsx)(`span`, {
                            style: {
                                marginLeft: `auto`
                            }
                        }), (0, L.jsx)(`button`, {
                            type: `button`,
                            className: `btn bp bsm`,
                            onClick: E,
                            disabled: s.isPending || !m.trim(),
                            children: s.isPending ? `Posting…` : `➤ Post`
                        })]
                    })]
                }), (0, L.jsxs)(`div`, {
                    className: `pxp-card`,
                    children: [(0, L.jsx)(`div`, {
                        className: `pxp-feed-tabs`,
                        children: re.map(([e, t, n]) => (0, L.jsxs)(`button`, {
                            type: `button`,
                            className: `pxp-ftab${S===e?` active`:``}`,
                            onClick: () => C(e),
                            children: [t, ` `, (0, L.jsx)(`span`, {
                                className: `pxp-ftab-n`,
                                children: n
                            })]
                        }, e))
                    }), (0, L.jsxs)(`div`, {
                        id: `peo-${e}-posts`,
                        children: [t.isLoading && (0, L.jsx)(cr, {
                            count: 3
                        }), t.data && ne.length === 0 && (0, L.jsx)(`p`, {
                            className: `pxp-kpi-sub`,
                            children: `No posts in this filter yet.`
                        }), ne.map(e => (0, L.jsx)(Ir, {
                            post: e,
                            names: O,
                            roles: ee,
                            badges: k,
                            onLike: e => l.mutate(e),
                            onComment: T
                        }, e.id))]
                    })]
                })]
            }), (0, L.jsxs)(`div`, {
                className: `pxp-hub-side`,
                id: `peo-${e}-feed-side`,
                children: [(0, L.jsxs)(`div`, {
                    className: `pxp-balance`,
                    children: [(0, L.jsx)(`div`, {
                        style: {
                            fontSize: `10.5px`,
                            fontWeight: 800,
                            color: `var(--warning)`,
                            textTransform: `uppercase`,
                            letterSpacing: `.07em`
                        },
                        children: `★ My Balance`
                    }), (0, L.jsxs)(`div`, {
                        className: `pxp-balance-val`,
                        children: [r.data ? r.data.balance.toLocaleString(`en-IN`) : `—`, ` `, (0, L.jsx)(`span`, {
                            style: {
                                fontSize: 14,
                                fontWeight: 700
                            },
                            children: `pts`
                        })]
                    })]
                }), (0, L.jsxs)(`div`, {
                    className: `pxp-cta`,
                    onClick: () => u(!0),
                    role: `button`,
                    children: [(0, L.jsx)(`div`, {
                        className: `pxp-cta-icon`,
                        style: {
                            background: `rgba(245,158,11,.14)`
                        },
                        children: `🏅`
                    }), (0, L.jsxs)(`div`, {
                        children: [(0, L.jsx)(`div`, {
                            className: `pxp-cta-tt`,
                            children: `Recognize`
                        }), (0, L.jsx)(`div`, {
                            className: `pxp-cta-st`,
                            children: `Appreciate a colleague`
                        })]
                    })]
                }), (0, L.jsxs)(`div`, {
                    className: `pxp-cta`,
                    onClick: () => f(!0),
                    role: `button`,
                    children: [(0, L.jsx)(`div`, {
                        className: `pxp-cta-icon`,
                        style: {
                            background: `rgba(138,77,255,.14)`
                        },
                        children: `✦`
                    }), (0, L.jsxs)(`div`, {
                        children: [(0, L.jsx)(`div`, {
                            className: `pxp-cta-tt`,
                            children: `Nominate Peer`
                        }), (0, L.jsx)(`div`, {
                            className: `pxp-cta-st`,
                            children: `For a culture value`
                        })]
                    })]
                }), (0, L.jsxs)(`div`, {
                    className: `pxp-card`,
                    children: [(0, L.jsx)(`div`, {
                        className: `pxp-card-title`,
                        children: `📈 Company Pulse`
                    }), (0, L.jsxs)(`div`, {
                        className: `pxp-mini`,
                        children: [(0, L.jsxs)(`div`, {
                            className: `pxp-mini-tile`,
                            children: [(0, L.jsx)(`div`, {
                                className: `pxp-mini-val`,
                                children: A.length
                            }), (0, L.jsx)(`div`, {
                                className: `pxp-mini-lbl`,
                                children: `Total Posts`
                            })]
                        }), (0, L.jsxs)(`div`, {
                            className: `pxp-mini-tile`,
                            children: [(0, L.jsx)(`div`, {
                                className: `pxp-mini-val`,
                                children: N
                            }), (0, L.jsx)(`div`, {
                                className: `pxp-mini-lbl`,
                                children: `Recognitions`
                            })]
                        }), (0, L.jsxs)(`div`, {
                            className: `pxp-mini-tile`,
                            children: [(0, L.jsx)(`div`, {
                                className: `pxp-mini-val`,
                                children: i.data ? .length ? ? `—`
                            }), (0, L.jsx)(`div`, {
                                className: `pxp-mini-lbl`,
                                children: `Team Size`
                            })]
                        }), (0, L.jsxs)(`div`, {
                            className: `pxp-mini-tile`,
                            children: [(0, L.jsx)(`div`, {
                                className: `pxp-mini-val`,
                                children: P
                            }), (0, L.jsx)(`div`, {
                                className: `pxp-mini-lbl`,
                                children: `Points Given`
                            })]
                        })]
                    })]
                }), (0, L.jsx)(Ai, {
                    title: `Birthdays`,
                    icon: `🎂`,
                    accent: `var(--warning, #f59e0b)`,
                    empty: `No upcoming birthdays.`,
                    items: (n.data ? .celebrations ? ? []).filter(e => e.type === `birthday`)
                }), (0, L.jsx)(Ai, {
                    title: `Work Anniversaries`,
                    icon: `🎊`,
                    accent: `var(--success, #10b981)`,
                    empty: `No upcoming work anniversaries.`,
                    items: (n.data ? .celebrations ? ? []).filter(e => e.type === `anniversary`)
                })]
            })]
        }), (0, L.jsx)(D, {}), (0, L.jsx)(Tr, {
            postId: w,
            names: O,
            onClose: () => T(null)
        })]
    })
}

function Rr({
    title: e,
    head: t,
    rows: n
}) {
    return (0, L.jsxs)(`div`, {
        className: `pxp-card`,
        children: [(0, L.jsx)(`div`, {
            className: `pxp-card-title`,
            children: e
        }), (0, L.jsxs)(`table`, {
            className: `pxp-tbl pxp-tbl-rank`,
            children: [(0, L.jsx)(`thead`, {
                children: (0, L.jsxs)(`tr`, {
                    children: [(0, L.jsx)(`th`, {
                        children: `#`
                    }), (0, L.jsx)(`th`, {
                        children: `Employee`
                    }), (0, L.jsx)(`th`, {
                        style: {
                            textAlign: `right`
                        },
                        children: t
                    })]
                })
            }), (0, L.jsxs)(`tbody`, {
                children: [n.length === 0 && (0, L.jsx)(`tr`, {
                    children: (0, L.jsx)(`td`, {
                        colSpan: 3,
                        style: {
                            color: `var(--ink-subtle)`,
                            padding: 14
                        },
                        children: `No data yet.`
                    })
                }), n.map((e, t) => (0, L.jsxs)(`tr`, {
                    children: [(0, L.jsx)(`td`, {
                        children: (0, L.jsx)(`span`, {
                            className: `pxp-rank`,
                            children: t + 1
                        })
                    }), (0, L.jsx)(`td`, {
                        children: (0, L.jsxs)(`div`, {
                            style: {
                                display: `flex`,
                                alignItems: `center`,
                                gap: 8
                            },
                            children: [(0, L.jsx)(`div`, {
                                className: `pxp-av sm`,
                                children: Pr(e.name)
                            }), e.name]
                        })
                    }), (0, L.jsx)(`td`, {
                        style: {
                            textAlign: `right`,
                            fontWeight: 800
                        },
                        children: e.n.toLocaleString(`en-IN`)
                    })]
                }, e.name))]
            })]
        })]
    })
}

function zr({
    role: e
}) {
    let t = Y(),
        n = nt(),
        r = kt(),
        i = rt(),
        a = it(),
        o = at(),
        s = (n.data ? .posts ? ? []).filter(e => e.type === `recognition`),
        c = (a.data ? ? []).map(e => ({
            name: e.name,
            n: e.points_received
        })).slice(0, 5),
        l = (o.data ? ? []).map(e => ({
            name: e.name,
            n: e.recognitions_given
        })).slice(0, 5),
        u = s.reduce((e, t) => e + (t.points_assigned || 0), 0),
        d = e === `employee` ? [
            [`🏅`, `My Badges`, String(t.data ? .length ? ? `—`), `available`, `var(--accent)`, Q.accent],
            [`★`, `My Points`, (i.data ? .balance ? ? 0).toLocaleString(`en-IN`), `wallet`, `var(--warning)`, Q.warning],
            [`📈`, `My Rank`, `#4`, `of ` + (r.data ? .length ? ? `—`), `var(--success)`, Q.success]
        ] : [
            [`🏆`, `Recognitions`, String(s.length), `this period`, `var(--accent)`, Q.accent],
            [`🏅`, `Badges`, String(t.data ? .length ? ? `—`), `active`, `var(--warning)`, Q.warning],
            [`★`, `Points Given`, u.toLocaleString(`en-IN`), `last 30d`, `var(--success)`, Q.success]
        ];
    return (0, L.jsxs)(Mn, {
        id: `peo-${e}-recognition`,
        children: [(0, L.jsx)(`div`, {
            className: `pxp-kpi-row k3`,
            children: d.map(([e, t, n, r, i, a]) => (0, L.jsx)($, {
                icon: e,
                label: t,
                value: n,
                sub: r,
                color: i,
                iconBg: a
            }, t))
        }), (0, L.jsxs)(`div`, {
            className: `pxp-hub`,
            children: [(0, L.jsx)(`div`, {
                className: `pxp-hub-main`,
                children: (0, L.jsx)(Rr, {
                    title: `🏆 Most Recognized`,
                    head: `Points`,
                    rows: c
                })
            }), (0, L.jsx)(`div`, {
                className: `pxp-hub-side`,
                children: (0, L.jsx)(Rr, {
                    title: `🎖️ Top Recognizers`,
                    head: `Given`,
                    rows: l
                })
            })]
        }), (0, L.jsxs)(`div`, {
            className: `pxp-card`,
            children: [(0, L.jsx)(`div`, {
                className: `pxp-card-title`,
                children: `🏅 Badge Store`
            }), t.isLoading && (0, L.jsx)(`p`, {
                className: `pxp-kpi-sub`,
                children: `Loading badges…`
            }), t.data && t.data.length === 0 && (0, L.jsx)(`p`, {
                className: `pxp-kpi-sub`,
                children: `No badges defined yet.`
            }), (0, L.jsx)(`div`, {
                className: `pxp-grid`,
                children: t.data ? .map(e => (0, L.jsxs)(`div`, {
                    className: `pxp-bstore-card`,
                    children: [(0, L.jsx)(`div`, {
                        className: `pxp-bstore-emo`,
                        children: e.icon || `🏅`
                    }), (0, L.jsxs)(`div`, {
                        className: `pxp-bstore-body`,
                        children: [(0, L.jsx)(`div`, {
                            className: `pxp-bstore-name`,
                            children: e.name
                        }), (0, L.jsx)(`div`, {
                            className: `pxp-bstore-desc`,
                            children: e.description
                        }), (0, L.jsxs)(`div`, {
                            className: `pxp-bstore-foot`,
                            children: [(0, L.jsxs)(`span`, {
                                className: `pxp-pts`,
                                children: [e.points, ` pts`]
                            }), ` `, (0, L.jsx)(`span`, {
                                className: `pxp-tier`,
                                children: e.category
                            })]
                        })]
                    })]
                }, e.id))
            })]
        }), e !== `employee` && (0, L.jsxs)(`div`, {
            className: `pxp-card`,
            children: [(0, L.jsxs)(`div`, {
                className: `pxp-card-title`,
                children: [`✅ Approvals `, (0, L.jsx)(`span`, {
                    className: `chip cl`,
                    children: `0 pending`
                })]
            }), (0, L.jsx)(`div`, {
                style: {
                    padding: 24,
                    textAlign: `center`,
                    color: `var(--ink-subtle)`,
                    fontSize: `12.5px`
                },
                children: `No approval requests right now.`
            })]
        })]
    })
}
var Br = [{
    n: `Starter`,
    pts: 100,
    price: 100
}, {
    n: `Popular`,
    pts: 500,
    price: 500,
    pop: !0
}, {
    n: `Power`,
    pts: 1e3,
    price: 1e3
}, {
    n: `Pro`,
    pts: 2500,
    price: 2500
}];

function Vr({
    style: e
}) {
    let t = rt(),
        n = Zt(),
        r = Qt(),
        a = $t(),
        o = i(),
        {
            toast: s
        } = d(),
        [l, u] = (0, I.useState)(``),
        [f, p] = (0, I.useState)(!1),
        m = (0, I.useRef)(null),
        h = t.data ? .buy_points_mode ? ? (t.data ? .buy_points_enabled ? `demo` : `disabled`),
        g = h !== `disabled`,
        _ = () => {
            let e = Number(l);
            return !Number.isFinite(e) || e <= 0 || !Number.isInteger(e) ? (s({
                variant: `error`,
                title: `Enter a valid amount`,
                description: `The amount must be a whole positive number of rupees.`
            }), null) : e
        },
        v = () => {
            let e = _();
            e != null && n.mutate(e, {
                onSuccess: () => {
                    u(``), s({
                        variant: `success`,
                        title: `${e.toLocaleString(`en-IN`)} points added`
                    })
                },
                onError: e => s({
                    variant: `error`,
                    title: `Point purchase unavailable`,
                    description: e instanceof c && e.code !== `BAD_RESPONSE` ? e.message : `Point purchases are disabled for demo accounts.`
                })
            })
        },
        y = async () => {
            let e = _();
            if (!(e == null || f)) {
                p(!0);
                try {
                    if (!await E()) {
                        s({
                            variant: `error`,
                            title: `Payment window failed to load`,
                            description: `Check your connection and retry — nothing has been charged.`
                        }), p(!1);
                        return
                    }(!m.current || m.current.amount !== e) && (m.current = {
                        amount: e,
                        id: crypto.randomUUID()
                    });
                    let t = await r.mutateAsync({
                        amount_inr: e,
                        client_request_id: m.current.id
                    }).catch(e => (s({
                        variant: `error`,
                        title: `Could not start the payment`,
                        description: e instanceof c && e.code !== `BAD_RESPONSE` ? e.message : `Please retry in a moment.`
                    }), e instanceof c && e.status === 403 && o.invalidateQueries({
                        queryKey: [`peoplexp`, `wallet`]
                    }), null));
                    if (!t) {
                        p(!1);
                        return
                    }
                    let n = window.Razorpay;
                    new n({
                        key: t.key_id,
                        amount: t.amount_paisa,
                        currency: `INR`,
                        order_id: t.razorpay_order_id,
                        name: `Kredily`,
                        description: `PeopleXP points (${t.points.toLocaleString(`en-IN`)} pts)`,
                        theme: {
                            color: `#5b5bff`
                        },
                        handler: e => {
                            p(!1), m.current = null, a.mutate({
                                order_uu: t.order_uu,
                                ...e
                            }, {
                                onSuccess: async e => {
                                    if (u(``), e.credited) s({
                                        variant: `success`,
                                        title: `${t.points.toLocaleString(`en-IN`)} points added`,
                                        description: `New balance: ${e.balance.toLocaleString(`en-IN`)} pts.`
                                    });
                                    else {
                                        await new Promise(e => setTimeout(e, 2500));
                                        let e = await en(t.order_uu).catch(() => null);
                                        e ? .credited ? (o.invalidateQueries({
                                            queryKey: [`peoplexp`, `wallet`]
                                        }), o.invalidateQueries({
                                            queryKey: [`peoplexp`, `purchase-history`]
                                        }), o.invalidateQueries({
                                            queryKey: [`peoplexp`, `wallet-transactions`]
                                        }), s({
                                            variant: `success`,
                                            title: `${t.points.toLocaleString(`en-IN`)} points added`,
                                            description: `New balance: ${e.balance.toLocaleString(`en-IN`)} pts.`
                                        })) : s({
                                            variant: `info`,
                                            title: `Payment received — points on the way`,
                                            description: `Your points will appear within a few minutes.`
                                        })
                                    }
                                },
                                onError: () => s({
                                    variant: `info`,
                                    title: `Payment submitted`,
                                    description: `Your points will appear within a few minutes once the payment settles.`
                                })
                            })
                        },
                        modal: {
                            ondismiss: () => p(!1)
                        }
                    }).open()
                } catch {
                    p(!1), s({
                        variant: `error`,
                        title: `Payment window failed to open`,
                        description: `Please retry — nothing has been charged.`
                    })
                }
            }
        },
        b = () => h === `razorpay` ? y() : v(),
        x = n.isPending || r.isPending || a.isPending || f;
    return (0, L.jsxs)(`div`, {
        className: `pxp-card`,
        style: e,
        children: [(0, L.jsxs)(`div`, {
            className: `pxp-card-title`,
            children: [`🛒 Buy Points `, (0, L.jsx)(`span`, {
                className: `pxp-kpi-sub`,
                style: {
                    marginLeft: 6
                },
                children: `₹1 = 1 point · instant credit after payment`
            })]
        }), (0, L.jsxs)(`div`, {
            className: `pxp-ai`,
            style: {
                marginBottom: 10
            },
            children: [(0, L.jsx)(`div`, {
                className: `pxp-ai-icon`,
                children: `⚡`
            }), (0, L.jsx)(`div`, {
                className: `pxp-ai-body`,
                children: h === `razorpay` ? (0, L.jsxs)(L.Fragment, {
                    children: [(0, L.jsx)(`div`, {
                        className: `pxp-ai-label`,
                        children: `Secure payment via Razorpay`
                    }), (0, L.jsx)(`div`, {
                        className: `pxp-ai-text`,
                        children: `Pay by UPI, card or netbanking. Points are credited to your wallet as soon as the payment settles.`
                    })]
                }) : h === `demo` ? (0, L.jsxs)(L.Fragment, {
                    children: [(0, L.jsx)(`div`, {
                        className: `pxp-ai-label`,
                        children: `Demo Mode — payments are simulated`
                    }), (0, L.jsx)(`div`, {
                        className: `pxp-ai-text`,
                        children: `No real money is charged. Pay Now credits the points to your wallet instantly.`
                    })]
                }) : t.data ? .buy_points_disabled_reason ? (0, L.jsxs)(L.Fragment, {
                    children: [(0, L.jsx)(`div`, {
                        className: `pxp-ai-label`,
                        children: `Buying points is unavailable`
                    }), (0, L.jsx)(`div`, {
                        className: `pxp-ai-text`,
                        "data-testid": `buy-points-disabled-reason`,
                        children: t.data.buy_points_disabled_reason
                    })]
                }) : (0, L.jsxs)(L.Fragment, {
                    children: [(0, L.jsx)(`div`, {
                        className: `pxp-ai-label`,
                        children: `Demo mode — purchases disabled`
                    }), (0, L.jsx)(`div`, {
                        className: `pxp-ai-text`,
                        children: `Point purchases aren't available for demo accounts. Buy-Points credits your wallet when enabled.`
                    })]
                })
            })]
        }), (0, L.jsx)(`div`, {
            className: `pxp-packs`,
            children: Br.map(e => (0, L.jsxs)(`button`, {
                type: `button`,
                className: `pxp-pack${e.pop?` pop`:``}${Number(l)===e.price?` sel`:``}`,
                onClick: () => u(String(e.price)),
                disabled: !g,
                style: {
                    cursor: g ? `pointer` : `not-allowed`,
                    opacity: g ? 1 : .55,
                    textAlign: `center`,
                    ...Number(l) === e.price ? {
                        outline: `2px solid var(--accent)`,
                        outlineOffset: 1
                    } : {}
                },
                children: [e.pop && (0, L.jsx)(`span`, {
                    className: `pxp-pack-tag`,
                    children: `POPULAR`
                }), (0, L.jsx)(`div`, {
                    className: `pxp-pack-lbl`,
                    style: {
                        textTransform: `uppercase`,
                        letterSpacing: `.06em`,
                        fontWeight: 800,
                        marginBottom: 2
                    },
                    children: e.n
                }), (0, L.jsx)(`div`, {
                    className: `pxp-pack-pts`,
                    children: e.pts.toLocaleString(`en-IN`)
                }), (0, L.jsx)(`div`, {
                    className: `pxp-pack-lbl`,
                    children: `points`
                }), (0, L.jsxs)(`div`, {
                    className: `pxp-pack-pr`,
                    children: [`₹`, e.price.toLocaleString(`en-IN`)]
                })]
            }, e.n))
        }), (0, L.jsxs)(`div`, {
            style: {
                display: `flex`,
                alignItems: `flex-end`,
                gap: 10,
                marginTop: 12,
                flexWrap: `wrap`
            },
            children: [(0, L.jsxs)(`div`, {
                style: {
                    flex: `1 1 180px`,
                    maxWidth: 260
                },
                children: [(0, L.jsx)(`div`, {
                    className: `pxp-kpi-sub`,
                    style: {
                        marginBottom: 4
                    },
                    children: `Custom Amount (₹)`
                }), (0, L.jsx)(`input`, {
                    className: `form-input`,
                    type: `number`,
                    min: 1,
                    placeholder: `e.g. 750`,
                    value: l,
                    onChange: e => u(e.target.value),
                    disabled: !g
                })]
            }), (0, L.jsx)(`button`, {
                type: `button`,
                className: `btn bp`,
                disabled: x || !l || !g,
                onClick: b,
                style: {
                    cursor: x ? `wait` : `pointer`
                },
                children: x ? `Processing…` : `💳 Pay Now`
            })]
        })]
    })
}
var Hr = `
#view-peoplexp2 .pxp-vs-name{display:-webkit-box;-webkit-box-orient:vertical;-webkit-line-clamp:2;overflow:hidden;line-height:1.3}
#view-peoplexp2 .pxp-vs-desc{font-size:11.5px;color:var(--ink-muted);line-height:1.45;overflow-wrap:anywhere}
#view-peoplexp2 .pxp-vs-desc.clamped{display:-webkit-box;-webkit-box-orient:vertical;-webkit-line-clamp:3;overflow:hidden}
#view-peoplexp2 .pxp-vs-more{align-self:flex-start;background:none;border:0;padding:0;font-size:11px;font-weight:700;color:var(--accent-2,#8a4dff);cursor:pointer}
#view-peoplexp2 .pxp-vs-more:focus-visible{outline:2px solid currentColor;outline-offset:2px;border-radius:4px}
[data-scene="night"] #view-peoplexp2 .pxp-vs-more{color:#c4a8ff}
#view-peoplexp2 .pxp-vs-foot{margin-top:auto;padding-top:6px;flex-wrap:wrap;row-gap:6px}
#view-peoplexp2 .pxp-vs-price{font-size:11.5px;color:var(--ink-muted);font-weight:700;white-space:nowrap}
#view-peoplexp2 .pxp-vs-cta{margin-left:auto}
`,
    Ur = e => e.toLowerCase().replace(/[^\p{L}\p{N}]+/gu, ``);

function Wr(e) {
    let t = (e.description[0] ? .trim() || e.name ? .trim() || ``).trim();
    if (!t) return null;
    let n = Ur(t);
    return n && n === Ur(e.brand ? ? ``) ? null : t
}

function Gr({
    voucher: e
}) {
    let [t, n] = (0, I.useState)(!1), [r, i] = (0, I.useState)(!1), a = (0, I.useRef)(null), o = Wr(e), s = `pxp-vs-desc-${e.id}`;
    return (0, I.useEffect)(() => {
        let e = a.current;
        if (!e || t) return;
        let n = () => i(e.scrollHeight > e.clientHeight + 1);
        if (n(), typeof ResizeObserver > `u`) return;
        let r = new ResizeObserver(n);
        return r.observe(e), () => r.disconnect()
    }, [o, t]), o ? (0, L.jsxs)(L.Fragment, {
        children: [(0, L.jsx)(`div`, {
            ref: a,
            id: s,
            className: `pxp-vs-desc${t?``:` clamped`}`,
            children: o
        }), (r || t) && (0, L.jsx)(`button`, {
            type: `button`,
            className: `pxp-vs-more`,
            "aria-expanded": t,
            "aria-controls": s,
            "aria-label": `${t?`Show less`:`Read more`} about ${e.brand}`,
            onClick: () => n(e => !e),
            children: t ? `Show less` : `Read more`
        })]
    }) : null
}

function Kr(e) {
    let t = e.admin_discount_rules[0] ? ? e.discount_rules[0];
    if (!t) return null;
    let n = t.flat_discount ? `₹${Number(t.flat_discount).toLocaleString(`en-IN`)}` : t.percentage ? `${t.percentage}%` : null;
    return n ? (0, L.jsxs)(`span`, {
        className: `chip cp`,
        style: {
            fontSize: `9.5px`
        },
        children: [`FLAT `, n, ` OFF`]
    }) : null
}
var qr = {
        payment_pending: `awaiting payment`,
        payment_failed: `payment failed`,
        failed_refund_pending: `failed · refund pending`
    },
    Jr = new Set([`processing`, `failed_refund_pending`, `refunded`]),
    Yr = new Set([`failed_refund_pending`, `refunded`]),
    Xr = {
        background: `rgba(220,50,50,.12)`,
        color: `var(--danger,#d33)`
    };

function Zr(e) {
    let t = e.display_status ? ? e.status;
    return e.payment_method === `razorpay` && Jr.has(t) ? t : null
}

function Qr(e) {
    let t = e.display_status ? ? e.status;
    return Zr(e) && e.status_label ? e.status_label : qr[t] ? ? t
}

function $r(e) {
    let t = Zr(e);
    return t && Yr.has(t) ? Xr : void 0
}

function ei(e) {
    let t = `₹${(e.amount_charged??e.amount*e.quantity).toLocaleString(`en-IN`)}`;
    return e.status === `completed` && e.display_status === `refunded` ? `${t} · refunded` : e.status === `completed` ? `Paid ${t}` : e.status === `payment_pending` ? `${t} · not paid yet` : `Not charged`
}
var ti = `#view-peoplexp2 .pxp-order-card-btn:focus-visible{outline:2px solid var(--accent);outline-offset:2px}`;

function ni(e) {
    let t = e.recipient_display ? .name || e.recipient_name;
    return e.recipient_type === `external` && t ? `${e.voucher_name} · Gift to ${t}` : e.recipient_name ? `${e.voucher_name} → ${e.recipient_name}` : e.voucher_name ? ? ``
}

function ri({
    order: e,
    onOpen: t
}) {
    return (0, L.jsxs)(`div`, {
        className: `pxp-bcard pxp-order-card-btn`,
        role: `button`,
        tabIndex: 0,
        "aria-label": `View order details for ${e.voucher_brand??e.voucher_name??`voucher`} (${Qr(e)})`,
        style: {
            cursor: `pointer`
        },
        onClick: () => t(e.id),
        onKeyDown: n => {
            (n.key === `Enter` || n.key === ` `) && (n.preventDefault(), t(e.id))
        },
        children: [e.voucher_image && (0, L.jsx)(`div`, {
            style: {
                margin: `-2px 0 8px`,
                borderRadius: 8,
                overflow: `hidden`,
                background: `var(--surface-2, rgba(127,127,127,.06))`,
                textAlign: `center`
            },
            children: (0, L.jsx)(`img`, {
                src: e.voucher_image,
                alt: e.voucher_brand ? ? ``,
                loading: `lazy`,
                style: {
                    maxWidth: `100%`,
                    maxHeight: 64,
                    objectFit: `contain`
                },
                onError: e => {
                    e.currentTarget.parentElement.style.display = `none`
                }
            })
        }), (0, L.jsxs)(`div`, {
            style: {
                display: `flex`,
                alignItems: `center`,
                justifyContent: `space-between`,
                gap: 6
            },
            children: [(0, L.jsx)(`span`, {
                className: `pxp-tier`,
                style: $r(e),
                "data-testid": `order-status`,
                children: Qr(e)
            }), e.is_gift && (0, L.jsx)(`span`, {
                className: `pxp-tier`,
                style: {
                    background: `rgba(138,77,255,.14)`,
                    color: `var(--accent-2)`
                },
                children: `Gift`
            }), e.order_type === `admin_bulk` && (0, L.jsxs)(`span`, {
                className: `pxp-tier`,
                style: {
                    background: `rgba(138,77,255,.14)`,
                    color: `var(--accent-2)`
                },
                children: [e.quantity, ` employee`, e.quantity === 1 ? `` : `s`]
            })]
        }), (0, L.jsx)(`div`, {
            className: `pxp-bcard-name`,
            style: {
                marginTop: 6
            },
            children: e.voucher_brand ? ? e.voucher_name
        }), (0, L.jsx)(`div`, {
            className: `pxp-bcard-desc`,
            children: ni(e)
        }), (0, L.jsxs)(`div`, {
            style: {
                fontSize: `11px`,
                color: `var(--ink-muted)`,
                marginTop: 4
            },
            "data-testid": `order-card-meta`,
            children: [nr(e.created_at), e.user_name ? ` · by ${e.user_name}` : ``]
        }), (0, L.jsxs)(`div`, {
            className: `pxp-bcard-foot`,
            children: [(0, L.jsxs)(`span`, {
                style: {
                    fontSize: `11.5px`,
                    color: `var(--ink-muted)`,
                    fontWeight: 700
                },
                children: [`₹`, e.amount.toLocaleString(`en-IN`), e.quantity > 1 ? ` × ${e.quantity}` : ``]
            }), (0, L.jsx)(`span`, {
                style: {
                    marginLeft: `auto`,
                    fontWeight: 800
                },
                children: e.payment_method === `razorpay` ? ei(e) : rr(e.status, e.points_used, `−`)
            })]
        })]
    })
}

function ii({
    order: e,
    onOpen: t
}) {
    return (0, L.jsxs)(`div`, {
        className: `pxp-set-row pxp-order-card-btn`,
        role: `button`,
        tabIndex: 0,
        "aria-label": `View order details for ${e.voucher_brand??e.voucher_name??`voucher`} (${Qr(e)})`,
        style: {
            cursor: `pointer`
        },
        "data-testid": `redemption-row`,
        onClick: () => t(e.id),
        onKeyDown: n => {
            (n.key === `Enter` || n.key === ` `) && (n.preventDefault(), t(e.id))
        },
        children: [(0, L.jsxs)(`span`, {
            style: {
                flex: 1
            },
            className: `pxp-set-lbl`,
            children: [e.voucher_brand ? ? e.voucher_name, e.is_gift && e.recipient_name ? ` → ${e.recipient_name}` : ``, ` `, (0, L.jsx)(`span`, {
                className: `pxp-tier`,
                style: $r(e),
                "data-testid": `order-status`,
                children: Qr(e)
            })]
        }), (0, L.jsx)(`b`, {
            children: e.payment_method === `razorpay` ? ei(e) : rr(e.status, e.points_used, `−`)
        })]
    })
}

function ai({
    role: e
}) {
    let t = rt(),
        n = Ft(),
        r = It(),
        [i, a] = (0, I.useState)(`browse`),
        [o, s] = (0, I.useState)(`all`),
        [c, l] = (0, I.useState)(null),
        [u, d] = (0, I.useState)(null),
        f = t.data ? .balance ? ? 0,
        p = [`all`, ...Array.from(new Set((n.data ? ? []).map(e => e.category).filter(e => e ? .trim())))],
        m = o === `all` ? n.data ? ? [] : (n.data ? ? []).filter(e => e.category === o);
    return (0, L.jsxs)(Mn, {
        id: `peo-${e}-rewards`,
        children: [(0, L.jsxs)(`div`, {
            className: `pxp-kpi-row k4`,
            children: [(0, L.jsx)($, {
                icon: `★`,
                label: `Current Balance`,
                value: f.toLocaleString(`en-IN`),
                sub: `pts`,
                color: `var(--warning)`,
                iconBg: Q.warning
            }), (0, L.jsx)($, {
                icon: `📈`,
                label: `Lifetime Earned`,
                value: (t.data ? .lifetime_earned ? ? 0).toLocaleString(`en-IN`),
                sub: `pts`,
                color: `var(--success)`,
                iconBg: Q.success
            }), (0, L.jsx)($, {
                icon: `🎁`,
                label: `Redeemed`,
                value: (t.data ? .lifetime_redeemed ? ? 0).toLocaleString(`en-IN`),
                sub: `pts`,
                color: `var(--accent-2)`,
                iconBg: Q.accent2
            }), (0, L.jsx)($, {
                icon: `⏳`,
                label: `Expired`,
                value: (t.data ? .lifetime_expired ? ? 0).toLocaleString(`en-IN`),
                sub: `pts`,
                iconBg: Q.neutral
            })]
        }), (0, L.jsx)(Vr, {}), (0, L.jsxs)(`div`, {
            className: `pxp-card`,
            children: [(0, L.jsxs)(`div`, {
                className: `pxp-card-title`,
                children: [`🎁 Gift Vouchers `, (0, L.jsxs)(`span`, {
                    style: {
                        marginLeft: `auto`,
                        fontSize: `11.5px`,
                        color: `var(--ink-muted)`
                    },
                    children: [f.toLocaleString(`en-IN`), ` pts available`]
                })]
            }), (0, L.jsxs)(`div`, {
                style: {
                    fontSize: 12,
                    color: `var(--ink-muted)`,
                    margin: `-4px 0 10px`
                },
                children: [`Redeem with points or pay directly, for yourself or as a `, (0, L.jsx)(`b`, {
                    children: `gift`
                }), ` to a colleague.`]
            }), (0, L.jsxs)(`div`, {
                className: `pxp-feed-tabs`,
                style: {
                    marginBottom: 6
                },
                children: [(0, L.jsx)(`button`, {
                    type: `button`,
                    className: `pxp-ftab${i===`browse`?` active`:``}`,
                    onClick: () => a(`browse`),
                    children: `Browse Vouchers`
                }), (0, L.jsx)(`button`, {
                    type: `button`,
                    className: `pxp-ftab${i===`orders`?` active`:``}`,
                    onClick: () => a(`orders`),
                    children: `My Orders`
                }), (0, L.jsx)(`button`, {
                    type: `button`,
                    className: `pxp-ftab${i===`cards`?` active`:``}`,
                    onClick: () => a(`cards`),
                    children: `My Cards`
                }), (0, L.jsx)(`button`, {
                    type: `button`,
                    className: `pxp-ftab${i===`history`?` active`:``}`,
                    onClick: () => a(`history`),
                    children: `Purchase History`
                })]
            }), i === `cards` ? (0, L.jsx)(pr, {}) : i === `history` ? (0, L.jsx)(Sr, {}) : i === `browse` ? (0, L.jsxs)(L.Fragment, {
                children: [(0, L.jsx)(`div`, {
                    className: `pxp-feed-tabs`,
                    children: p.map(e => (0, L.jsx)(`button`, {
                        type: `button`,
                        className: `pxp-ftab${o===e?` active`:``}`,
                        onClick: () => s(e),
                        children: e === `all` ? `All Vouchers` : e
                    }, e))
                }), (0, L.jsx)(`style`, {
                    children: Hr
                }), (0, L.jsxs)(`div`, {
                    className: `pxp-grid`,
                    children: [n.isLoading && (0, L.jsx)(lr, {
                        count: 6
                    }), !n.isLoading && m.length === 0 && (0, L.jsx)(`div`, {
                        style: {
                            padding: 22,
                            textAlign: `center`,
                            color: `var(--ink-subtle)`,
                            fontSize: `12.5px`
                        },
                        children: `No vouchers available yet — the voucher store hasn't been enabled for your company.`
                    }), m.map(e => (0, L.jsxs)(`div`, {
                        className: `pxp-bcard`,
                        "data-cat": e.category ? ? ``,
                        children: [e.image && (0, L.jsx)(`div`, {
                            style: {
                                margin: `-2px 0 8px`,
                                borderRadius: 8,
                                overflow: `hidden`,
                                background: `var(--surface-2, rgba(127,127,127,.06))`,
                                textAlign: `center`
                            },
                            children: (0, L.jsx)(`img`, {
                                src: e.image,
                                alt: e.brand,
                                loading: `lazy`,
                                style: {
                                    maxWidth: `100%`,
                                    maxHeight: 84,
                                    objectFit: `contain`
                                },
                                onError: e => {
                                    e.currentTarget.parentElement.style.display = `none`
                                }
                            })
                        }), (0, L.jsxs)(`div`, {
                            style: {
                                display: `flex`,
                                alignItems: `center`,
                                justifyContent: `space-between`,
                                gap: 6,
                                flexWrap: `wrap`
                            },
                            children: [Kr(e) ? ? (0, L.jsx)(`span`, {}), (0, L.jsxs)(`span`, {
                                style: {
                                    display: `flex`,
                                    gap: 5,
                                    alignItems: `center`
                                },
                                children: [e.admin_only && (0, L.jsx)(`span`, {
                                    className: `pxp-tier`,
                                    style: {
                                        background: `rgba(138,77,255,.14)`,
                                        color: `var(--accent-2)`
                                    },
                                    children: `Admin`
                                }), e.category ? .trim() ? (0, L.jsx)(`span`, {
                                    className: `pxp-tier`,
                                    children: e.category
                                }) : null]
                            })]
                        }), (0, L.jsx)(`div`, {
                            className: `pxp-bcard-name pxp-vs-name`,
                            style: {
                                marginTop: 6
                            },
                            title: e.brand,
                            children: e.brand
                        }), (0, L.jsx)(Gr, {
                            voucher: e
                        }), (0, L.jsxs)(`div`, {
                            className: `pxp-bcard-foot pxp-vs-foot`,
                            children: [(0, L.jsxs)(`span`, {
                                className: `pxp-vs-price`,
                                children: [`₹`, (e.min_amount ? ? 0).toLocaleString(`en-IN`), ` – ₹`, (e.max_amount ? ? 0).toLocaleString(`en-IN`)]
                            }), (0, L.jsx)(`button`, {
                                type: `button`,
                                className: `btn bp bxs pxp-vs-cta`,
                                onClick: () => l(e),
                                children: `🎁 Gift Voucher →`
                            })]
                        })]
                    }, e.id))]
                })]
            }) : (0, L.jsxs)(`div`, {
                className: `pxp-grid`,
                children: [(0, L.jsx)(`style`, {
                    children: ti
                }), r.isLoading && (0, L.jsx)(lr, {
                    count: 3
                }), r.data && r.data.length === 0 && (0, L.jsx)(`div`, {
                    style: {
                        padding: 22,
                        textAlign: `center`,
                        color: `var(--ink-subtle)`,
                        fontSize: `12.5px`
                    },
                    children: `No redemptions yet — your voucher orders & gifts will appear here.`
                }), (r.data ? ? []).map(e => (0, L.jsx)(ri, {
                    order: e,
                    onOpen: d
                }, e.id))]
            })]
        }), (0, L.jsx)(Hn, {
            voucher: c,
            balance: f,
            onClose: () => l(null)
        }), (0, L.jsx)(or, {
            orderId: u,
            onClose: () => d(null)
        })]
    })
}
var oi = [`🎯`, `⚡`, `💎`, `🤝`, `❤️`, `🛡️`, `🚀`, `💡`, `🧭`, `🌈`];

function si() {
    let e = mt(),
        t = kt(),
        n = On(e => e.setOpen),
        r = {};
    for (let e of t.data ? ? []) r[e.id] = e.name;
    return (0, L.jsxs)(`div`, {
        className: `pxp-card`,
        children: [(0, L.jsxs)(`div`, {
            className: `pxp-card-title`,
            children: [`🏅 Culture Value Nominations`, (0, L.jsx)(`button`, {
                type: `button`,
                className: `btn bp bxs`,
                style: {
                    marginLeft: `auto`
                },
                onClick: () => n(!0),
                children: `＋ Nominate a peer`
            })]
        }), e.isLoading && (0, L.jsx)(`p`, {
            className: `pxp-kpi-sub`,
            children: `Loading…`
        }), e.data && e.data.length === 0 && (0, L.jsx)(`p`, {
            className: `pxp-kpi-sub`,
            children: `No nominations yet — nominate a colleague for living a culture value.`
        }), (e.data ? ? []).map(e => (0, L.jsxs)(`div`, {
            className: `pxp-set-row`,
            children: [(0, L.jsxs)(`div`, {
                style: {
                    flex: 1
                },
                children: [(0, L.jsxs)(`div`, {
                    className: `pxp-set-lbl`,
                    children: [r[e.nominee_id ? ? ``] ? ? `A colleague`, ` · `, e.culture_value_name ? ? `Culture value`]
                }), e.message && (0, L.jsx)(`div`, {
                    className: `pxp-set-hint`,
                    children: e.message
                })]
            }), e.points_awarded ? (0, L.jsxs)(`span`, {
                className: `pxp-pts`,
                style: {
                    marginRight: 8
                },
                children: [`+`, e.points_awarded, ` pts`]
            }) : null, (0, L.jsx)(`span`, {
                className: `pxp-tier`,
                children: e.status
            })]
        }, e.id))]
    })
}

function ci() {
    let [e, t] = (0, I.useState)(!1), n = ft(!1), r = ft(!0), i = gt(), a = pt(), {
        toast: o
    } = d(), [s, c] = (0, I.useState)(!1), [l, u] = (0, I.useState)(null), [f, h] = (0, I.useState)(``), [g, _] = (0, I.useState)(``), [v, y] = (0, I.useState)(`🎯`), b = () => {
        u(null), h(``), _(``), y(`🎯`), c(!0)
    }, x = e => {
        u(e.id), h(e.name), _(e.description ? ? ``), y(e.icon), c(!0)
    }, S = () => {
        if (f.trim()) {
            if (l) {
                a.mutate({
                    id: l,
                    patch: {
                        name: f.trim(),
                        description: g.trim(),
                        icon: v
                    }
                }, {
                    onSuccess: () => {
                        o({
                            variant: `success`,
                            title: `Culture value updated`
                        }), c(!1), u(null)
                    },
                    onError: e => o({
                        variant: `error`,
                        title: `Could not update`,
                        description: String(e)
                    })
                });
                return
            }
            i.mutate({
                name: f.trim(),
                description: g.trim(),
                icon: v,
                color: `#5b5bff`
            }, {
                onSuccess: () => {
                    o({
                        variant: `success`,
                        title: `Culture value created`
                    }), h(``), _(``), c(!1)
                },
                onError: e => o({
                    variant: `error`,
                    title: `Could not create`,
                    description: String(e)
                })
            })
        }
    }, C = (e, t) => a.mutate({
        id: e,
        patch: {
            is_active: t
        }
    }, {
        onSuccess: () => o({
            variant: `success`,
            title: t ? `Value restored` : `Value archived`
        }),
        onError: e => o({
            variant: `error`,
            title: t ? `Could not restore` : `Could not archive`,
            description: String(e)
        })
    }), w = e ? r : n, T = r.data ? .length ? ? 0;
    return (0, L.jsxs)(L.Fragment, {
        children: [(0, L.jsxs)(`div`, {
            className: `pxp-card`,
            children: [(0, L.jsxs)(`div`, {
                className: `pxp-card-title`,
                children: [`🧬 Culture Values`, (0, L.jsxs)(`span`, {
                    style: {
                        marginLeft: `auto`,
                        display: `flex`,
                        gap: 8,
                        alignItems: `center`
                    },
                    children: [(0, L.jsx)(`button`, {
                        type: `button`,
                        className: `pxp-link`,
                        onClick: () => t(e => !e),
                        children: e ? `← Active values` : `Archived (${T})`
                    }), (0, L.jsx)(`button`, {
                        type: `button`,
                        className: `btn bp bsm`,
                        onClick: b,
                        children: `＋ New Value`
                    })]
                })]
            }), (0, L.jsxs)(`div`, {
                className: `pxp-vgrid`,
                children: [w.isLoading && (0, L.jsx)(`p`, {
                    className: `pxp-kpi-sub`,
                    children: `Loading values…`
                }), e && !w.isLoading && T === 0 && (0, L.jsx)(`p`, {
                    className: `pxp-kpi-sub`,
                    children: `No archived values.`
                }), w.data ? .map(t => (0, L.jsxs)(`div`, {
                    className: `pxp-vcard${e?` arch`:``}`,
                    children: [(0, L.jsxs)(`div`, {
                        className: `pxp-vcard-hd`,
                        children: [(0, L.jsx)(`span`, {
                            className: `pxp-vcard-emo`,
                            children: t.icon
                        }), (0, L.jsx)(`span`, {
                            className: `pxp-vcard-name`,
                            style: {
                                flex: 1,
                                minWidth: 0
                            },
                            children: t.name
                        }), (0, L.jsx)(`div`, {
                            className: `pxp-vcard-act`,
                            children: e ? (0, L.jsx)(`button`, {
                                type: `button`,
                                className: `btn bs bxs`,
                                disabled: a.isPending,
                                onClick: () => C(t.id, !0),
                                children: `Restore`
                            }) : (0, L.jsxs)(L.Fragment, {
                                children: [(0, L.jsx)(`button`, {
                                    type: `button`,
                                    className: `pxp-ic-btn2`,
                                    title: `Edit`,
                                    onClick: () => x(t),
                                    children: `✎`
                                }), (0, L.jsx)(`button`, {
                                    type: `button`,
                                    className: `pxp-ic-btn2`,
                                    title: `Archive`,
                                    disabled: a.isPending,
                                    onClick: () => C(t.id, !1),
                                    children: `🗄`
                                })]
                            })
                        })]
                    }), (0, L.jsx)(`div`, {
                        className: `pxp-vcard-desc`,
                        children: t.description
                    }), t.behaviors.length > 0 && (0, L.jsx)(`div`, {
                        className: `pxp-vcard-beh`,
                        children: t.behaviors.map((e, t) => (0, L.jsx)(`span`, {
                            className: `pxp-beh-chip`,
                            children: e.text ? ? e.description
                        }, t))
                    })]
                }, t.id))]
            })]
        }), (0, L.jsx)(m, {
            open: s,
            onOpenChange: c,
            title: l ? `Edit Culture Value` : `New Culture Value`,
            description: l ? `Update the value’s name, description or icon.` : `Define a value your team will be recognized for.`,
            footer: (0, L.jsxs)(L.Fragment, {
                children: [(0, L.jsx)(`button`, {
                    type: `button`,
                    className: `ex2cl-btn ex2cl-btn-ghost`,
                    onClick: () => c(!1),
                    children: `Cancel`
                }), (0, L.jsx)(`button`, {
                    type: `button`,
                    className: `ex2cl-btn ex2cl-btn-primary`,
                    onClick: S,
                    disabled: !f.trim() || i.isPending || a.isPending,
                    children: l ? a.isPending ? `Saving…` : `Save changes` : i.isPending ? `Creating…` : `Create value`
                })]
            }),
            children: (0, L.jsxs)(`div`, {
                className: `flex flex-col gap-4`,
                children: [(0, L.jsxs)(`label`, {
                    className: `flex flex-col gap-1.5`,
                    children: [(0, L.jsx)(`span`, {
                        className: `text-[13px] font-medium text-[var(--ink)]`,
                        children: `Name`
                    }), (0, L.jsx)(p, {
                        value: f,
                        onChange: e => h(e.target.value),
                        placeholder: `e.g. Customer Obsession`
                    })]
                }), (0, L.jsxs)(`label`, {
                    className: `flex flex-col gap-1.5`,
                    children: [(0, L.jsx)(`span`, {
                        className: `text-[13px] font-medium text-[var(--ink)]`,
                        children: `Description`
                    }), (0, L.jsx)(p, {
                        value: g,
                        onChange: e => _(e.target.value),
                        placeholder: `What this value means`
                    })]
                }), (0, L.jsxs)(`div`, {
                    className: `flex flex-col gap-1.5`,
                    children: [(0, L.jsx)(`span`, {
                        className: `text-[13px] font-medium text-[var(--ink)]`,
                        children: `Icon`
                    }), (0, L.jsx)(`div`, {
                        style: {
                            display: `flex`,
                            gap: 6,
                            flexWrap: `wrap`
                        },
                        children: oi.map(e => (0, L.jsx)(`button`, {
                            type: `button`,
                            onClick: () => y(e),
                            style: {
                                fontSize: 20,
                                padding: 6,
                                borderRadius: 8,
                                border: v === e ? `2px solid var(--accent)` : `1px solid var(--edge-soft)`,
                                background: `var(--glass)`
                            },
                            children: e
                        }, e))
                    })]
                })]
            })
        })]
    })
}
var li = e => e === `HIGH` ? `ca` : e === `MEDIUM` ? `cl` : `ci`;

function ui() {
    let e = Ct(),
        t = wt(),
        n = Ot(),
        r = Tt(),
        i = Dn(e => e.setOpen),
        a = t.data,
        o = [...n.data ? ? []].sort((e, t) => t.health_score - e.health_score),
        s = r.data ? ? [],
        c = a ? a.flagged > 0 && a.worst ? `${a.flagged} manager${a.flagged===1?``:`s`}' teams show low recognition coverage — ${a.worst.name} at ${a.worst.coverage}%${a.worst.last_gave_days==null?``:` and a ${a.worst.last_gave_days}-day gap`}. Nudge managers to keep a weekly cadence.` : `Managers are recognising their teams at a healthy cadence — keep it up.` : ``;
    return (0, L.jsxs)(L.Fragment, {
        children: [c && (0, L.jsxs)(`div`, {
            className: `pxp-ai`,
            children: [(0, L.jsx)(`div`, {
                className: `pxp-ai-icon`,
                children: `🧑‍🏫`
            }), (0, L.jsxs)(`div`, {
                className: `pxp-ai-body`,
                children: [(0, L.jsx)(`div`, {
                    className: `pxp-ai-label`,
                    children: `Coaching · Company`
                }), (0, L.jsx)(`div`, {
                    className: `pxp-ai-text`,
                    children: c
                })]
            })]
        }), (0, L.jsxs)(`div`, {
            className: `pxp-card`,
            children: [(0, L.jsxs)(`div`, {
                className: `pxp-card-title`,
                children: [`📋 Manager Recognition Scorecard `, (0, L.jsx)(`span`, {
                    style: {
                        fontSize: 11,
                        color: `var(--ink-muted)`,
                        fontWeight: 600
                    },
                    children: `are managers recognising their teams?`
                })]
            }), t.isLoading && (0, L.jsx)(`p`, {
                className: `pxp-kpi-sub`,
                children: `Loading…`
            }), a && a.managers.length === 0 && (0, L.jsx)(`p`, {
                className: `pxp-kpi-sub`,
                children: `No managers with direct reports yet.`
            }), a && a.managers.length > 0 && (0, L.jsxs)(`table`, {
                className: `pxp-tbl`,
                children: [(0, L.jsx)(`thead`, {
                    children: (0, L.jsxs)(`tr`, {
                        children: [(0, L.jsx)(`th`, {
                            children: `Manager`
                        }), (0, L.jsx)(`th`, {
                            style: {
                                textAlign: `right`
                            },
                            children: `Team`
                        }), (0, L.jsx)(`th`, {
                            style: {
                                textAlign: `right`
                            },
                            children: `Given 30d`
                        }), (0, L.jsx)(`th`, {
                            style: {
                                textAlign: `right`
                            },
                            children: `Team coverage`
                        }), (0, L.jsx)(`th`, {
                            children: `Last gave`
                        }), (0, L.jsx)(`th`, {
                            style: {
                                textAlign: `right`
                            },
                            children: `Status`
                        })]
                    })
                }), (0, L.jsx)(`tbody`, {
                    children: a.managers.map(e => (0, L.jsxs)(`tr`, {
                        children: [(0, L.jsx)(`td`, {
                            children: (0, L.jsxs)(`div`, {
                                style: {
                                    display: `flex`,
                                    alignItems: `center`,
                                    gap: 8
                                },
                                children: [(0, L.jsx)(`div`, {
                                    className: `pxp-av sm`,
                                    children: Pr(e.name)
                                }), e.name]
                            })
                        }), (0, L.jsx)(`td`, {
                            style: {
                                textAlign: `right`
                            },
                            children: e.team
                        }), (0, L.jsx)(`td`, {
                            style: {
                                textAlign: `right`,
                                fontWeight: 700
                            },
                            children: e.given
                        }), (0, L.jsx)(`td`, {
                            style: {
                                textAlign: `right`
                            },
                            children: (0, L.jsxs)(`span`, {
                                className: `chip ${e.coverage>=80?`cp`:`ca`}`,
                                children: [e.coverage, `%`]
                            })
                        }), (0, L.jsx)(`td`, {
                            children: e.last_gave_days == null ? `never` : `${e.last_gave_days}d ago`
                        }), (0, L.jsx)(`td`, {
                            style: {
                                textAlign: `right`
                            },
                            children: e.flag ? (0, L.jsx)(`span`, {
                                className: `chip ca`,
                                children: `Coach`
                            }) : (0, L.jsx)(`span`, {
                                className: `chip cp`,
                                children: `On track`
                            })
                        })]
                    }, e.user_id))
                })]
            })]
        }), (0, L.jsxs)(`div`, {
            className: `pxp-hub`,
            children: [(0, L.jsx)(`div`, {
                className: `pxp-hub-main`,
                children: (0, L.jsxs)(`div`, {
                    className: `pxp-card`,
                    children: [(0, L.jsxs)(`div`, {
                        className: `pxp-card-title`,
                        children: [`✦ AI Coaching Tips `, (0, L.jsx)(`span`, {
                            style: {
                                fontSize: 11,
                                color: `var(--ink-muted)`
                            },
                            children: `this week`
                        })]
                    }), e.isLoading && (0, L.jsx)(`p`, {
                        className: `pxp-kpi-sub`,
                        children: `Loading…`
                    }), e.data && e.data.length === 0 && (0, L.jsx)(`p`, {
                        className: `pxp-kpi-sub`,
                        children: `No coaching tips right now — you're on track 🎉`
                    }), e.data ? .map((e, t) => (0, L.jsxs)(`div`, {
                        className: `pxp-set-row`,
                        children: [(0, L.jsxs)(`div`, {
                            style: {
                                flex: 1
                            },
                            children: [(0, L.jsx)(`div`, {
                                className: `pxp-set-lbl`,
                                children: e.title
                            }), (0, L.jsx)(`div`, {
                                className: `pxp-set-hint`,
                                children: e.body
                            })]
                        }), e.action_label && /recogni[sz]e/i.test(e.action_label) && (0, L.jsx)(`button`, {
                            type: `button`,
                            className: `btn bp bxs`,
                            onClick: () => i(!0),
                            children: e.action_label
                        }), (0, L.jsx)(`span`, {
                            className: `chip ${li((e.priority??`low`).toUpperCase())}`,
                            children: (e.priority ? ? `low`).toUpperCase()
                        })]
                    }, t))]
                })
            }), (0, L.jsx)(`div`, {
                className: `pxp-hub-side`,
                children: (0, L.jsxs)(`div`, {
                    className: `pxp-card`,
                    children: [(0, L.jsx)(`div`, {
                        className: `pxp-card-title`,
                        children: `🏢 Manager Culture Health`
                    }), o.length === 0 && (0, L.jsx)(`p`, {
                        className: `pxp-kpi-sub`,
                        children: `No department activity yet.`
                    }), o.length > 0 && (0, L.jsxs)(`table`, {
                        className: `pxp-tbl pxp-tbl-rank`,
                        children: [(0, L.jsx)(`thead`, {
                            children: (0, L.jsxs)(`tr`, {
                                children: [(0, L.jsx)(`th`, {
                                    children: `#`
                                }), (0, L.jsx)(`th`, {
                                    children: `Department`
                                }), (0, L.jsx)(`th`, {
                                    children: `Participation`
                                }), (0, L.jsx)(`th`, {
                                    children: `Top Value`
                                }), (0, L.jsx)(`th`, {
                                    style: {
                                        textAlign: `right`
                                    },
                                    children: `Health`
                                })]
                            })
                        }), (0, L.jsx)(`tbody`, {
                            children: o.map((e, t) => (0, L.jsxs)(`tr`, {
                                children: [(0, L.jsx)(`td`, {
                                    children: (0, L.jsx)(`span`, {
                                        className: `pxp-rank`,
                                        children: t + 1
                                    })
                                }), (0, L.jsx)(`td`, {
                                    children: e.department
                                }), (0, L.jsxs)(`td`, {
                                    children: [e.participation_rate, `%`]
                                }), (0, L.jsxs)(`td`, {
                                    children: [e.top_value_icon ? `${e.top_value_icon} ` : ``, e.top_value ? ? `—`]
                                }), (0, L.jsx)(`td`, {
                                    style: {
                                        textAlign: `right`,
                                        fontWeight: 800
                                    },
                                    children: e.health_score
                                })]
                            }, e.department))
                        })]
                    })]
                })
            })]
        }), (0, L.jsxs)(`div`, {
            className: `pxp-card`,
            children: [(0, L.jsxs)(`div`, {
                className: `pxp-card-title`,
                children: [`⚡ Action Suggestions `, (0, L.jsx)(`span`, {
                    className: `chip cl`,
                    children: s.length
                })]
            }), s.length === 0 && (0, L.jsx)(`p`, {
                className: `pxp-kpi-sub`,
                children: `No actions pending — nice work 🎉`
            }), s.map((e, t) => (0, L.jsxs)(`div`, {
                className: `pxp-set-row`,
                children: [(0, L.jsxs)(`div`, {
                    style: {
                        flex: 1
                    },
                    children: [(0, L.jsx)(`div`, {
                        className: `pxp-set-lbl`,
                        children: e.title
                    }), (0, L.jsx)(`div`, {
                        className: `pxp-set-hint`,
                        children: e.body
                    })]
                }), (0, L.jsx)(`span`, {
                    className: `chip ${li((e.priority??`medium`).toUpperCase())}`,
                    children: (e.priority ? ? `medium`).toUpperCase()
                })]
            }, t))]
        })]
    })
}
var di = [`Archetype`, `Generate`, `Values`, `Badges`, `Managers`, `Activate`],
    fi = [`startup`, `smb`, `enterprise`],
    pi = [`technology`, `finance`, `healthcare`, `retail`, `services`],
    mi = {
        step: 1,
        archetypes: [],
        company_type: `startup`,
        industry: `technology`,
        values: [],
        badges: [],
        managers: [],
        is_completed: !1
    };

function hi() {
    let e = _t(),
        t = vt(),
        n = yt(),
        r = bt(),
        i = xt(),
        a = St(),
        o = kt(),
        {
            toast: s
        } = d(),
        [c, l] = (0, I.useState)(mi),
        [u, f] = (0, I.useState)([]),
        [p, h] = (0, I.useState)(!1),
        [g, _] = (0, I.useState)(!1),
        [v, y] = (0, I.useState)(``),
        [b, x] = (0, I.useState)(``);
    (0, I.useEffect)(() => {
        if (n.data && !p) {
            let e = n.data;
            l({ ...mi,
                ...e,
                values: (e.values ? ? []).map(e => ({ ...e,
                    behaviors: e.behaviors ? ? []
                })),
                badges: e.badges ? ? [],
                managers: e.managers ? ? []
            }), h(!0)
        }
    }, [n.data, p]);
    let S = c.step,
        C = e.data ? ? [],
        w = () => c.archetypes.map(e => C.find(t => t.id === e) ? .name).filter(Boolean).join(` + `) || `—`,
        T = e => {
            let t = { ...c,
                ...e
            };
            return l(t), r.mutate({
                step: t.step,
                archetypes: t.archetypes,
                company_type: t.company_type,
                industry: t.industry,
                values: t.values,
                badges: t.badges,
                managers: t.managers
            }), t
        },
        E = async () => c.values.length ? c.values : ((await i.mutateAsync({
            archetypes: c.archetypes,
            company_type: c.company_type,
            industry: c.industry,
            custom: u
        })).values ? ? []).map(e => ({ ...e,
            behaviors: e.behaviors ? ? []
        })),
        D = async e => {
            try {
                let t = {
                    step: e
                };
                (e === 2 || e === 3) && (t.values = await E()), e === 4 && (t.badges = (t.values ? ? c.values).map(e => {
                    let t = c.badges.find(t => t.value === e.name),
                        n = t ? .points ? ? 60;
                    return {
                        name: `${e.name} Champion`,
                        value: e.name,
                        icon: e.icon ? ? `🏅`,
                        points: n,
                        approval: t ? .approval ? ? n >= 100
                    }
                })), e === 5 && !c.managers.length && (t.managers = (o.data ? ? []).filter(e => /manager|admin|lead|head/i.test(e.role)).map(e => e.id)), T(t)
            } catch (e) {
                s({
                    variant: `error`,
                    title: `Could not generate culture`,
                    description: String(e)
                })
            }
        },
        O = e => {
            let t = c.archetypes;
            if (t.includes(e)) {
                T({
                    archetypes: t.filter(t => t !== e),
                    values: []
                });
                return
            }
            if (t.length >= 3) {
                s({
                    variant: `error`,
                    title: `Blend up to 3 archetypes`
                });
                return
            }
            T({
                archetypes: [...t, e],
                values: []
            })
        },
        ee = () => {
            let e = v.trim();
            if (!e) {
                s({
                    variant: `error`,
                    title: `Name the value first`
                });
                return
            }
            let t = b.trim() || `A value your team lives by`;
            f(n => [...n, {
                name: e,
                icon: `⭐`,
                description: t,
                behaviors: [`Demonstrates ${e} daily`, `Shares it with the team`, `Leads by example`],
                src: `Custom`
            }]), T({
                values: []
            }), y(``), x(``), _(!1), s({
                variant: `success`,
                title: `Added custom value: ${e}`
            })
        },
        k = (e, t) => l(n => ({ ...n,
            values: n.values.map((n, r) => r === e ? { ...n,
                ...t
            } : n)
        })),
        A = e => T({
            values: c.values.filter((t, n) => n !== e)
        }),
        te = e => {
            if (!c.values.some(t => t.name.toLowerCase() === e.name.toLowerCase())) {
                if (c.values.length >= 8) {
                    s({
                        variant: `error`,
                        title: `That's plenty — focus on your core values`
                    });
                    return
                }
                T({
                    values: [...c.values, { ...e,
                        behaviors: [...e.behaviors],
                        src: `Library`
                    }]
                })
            }
        },
        j = () => {
            if (c.values.length >= 8) {
                s({
                    variant: `error`,
                    title: `That's plenty — focus on your core values`
                });
                return
            }
            T({
                values: [...c.values, {
                    name: `New Value`,
                    icon: `⭐`,
                    description: `A value your team lives by`,
                    behaviors: [`Define an observable behavior`]
                }]
            })
        },
        ne = (e, t) => l(n => ({ ...n,
            badges: n.badges.map((n, r) => r === e ? { ...n,
                ...t
            } : n)
        })),
        M = e => {
            let t = c.managers.map(String);
            T({
                managers: t.includes(e) ? t.filter(t => t !== e) : [...t, e]
            })
        },
        N = async () => {
            try {
                await r.mutateAsync({
                    step: c.step,
                    archetypes: c.archetypes,
                    company_type: c.company_type,
                    industry: c.industry,
                    values: c.values,
                    badges: c.badges,
                    managers: c.managers
                })
            } catch (e) {
                s({
                    variant: `error`,
                    title: `Could not save before activating`,
                    description: String(e)
                });
                return
            }
            a.mutate(void 0, {
                onSuccess: e => {
                    l(e => ({ ...e,
                        is_completed: !0
                    })), s({
                        variant: `success`,
                        title: `Culture activated 🎉`,
                        description: `${e.values_created} values · ${e.behaviors_created} behaviors · ${e.badges_created} badges`
                    })
                },
                onError: e => s({
                    variant: `error`,
                    title: `Activation failed`,
                    description: String(e)
                })
            })
        },
        P = () => {
            f([]), T({ ...mi
            })
        },
        re = c.values.reduce((e, t) => e + t.behaviors.length, 0),
        F = c.badges.filter(e => e.approval).length,
        ie = c.values.map(e => e.name.toLowerCase()),
        ae = (t.data ? ? []).filter(e => !ie.includes(e.name.toLowerCase()));
    if (n.isLoading) return (0, L.jsx)(`div`, {
        className: `pxp-card`,
        children: (0, L.jsx)(`p`, {
            className: `pxp-kpi-sub`,
            children: `Loading…`
        })
    });
    if (c.is_completed && S >= 6) return (0, L.jsxs)(`div`, {
        className: `pxp-card`,
        children: [(0, L.jsxs)(`div`, {
            style: {
                display: `flex`,
                alignItems: `center`,
                gap: 10,
                flexWrap: `wrap`,
                marginBottom: 14
            },
            children: [(0, L.jsx)(`div`, {
                style: {
                    fontSize: 15,
                    fontWeight: 800
                },
                children: `🪄 Culture Onboarding`
            }), (0, L.jsx)(`span`, {
                className: `chip cp`,
                children: `Activated`
            }), (0, L.jsx)(`button`, {
                type: `button`,
                className: `btn bs bxs`,
                style: {
                    marginLeft: `auto`
                },
                onClick: P,
                children: `↺ Start over`
            })]
        }), (0, L.jsxs)(`div`, {
            style: {
                textAlign: `center`,
                padding: `6px 0`
            },
            children: [(0, L.jsx)(wi, {
                pct: 100,
                size: 86,
                val: `✓`,
                color: `var(--success)`
            }), (0, L.jsx)(`div`, {
                style: {
                    fontSize: 15,
                    fontWeight: 800,
                    marginTop: 8
                },
                children: `Culture is live`
            }), (0, L.jsxs)(`div`, {
                style: {
                    fontSize: 12.5,
                    color: `var(--ink-muted)`,
                    maxWidth: 380,
                    margin: `6px auto 0`
                },
                children: [c.values.length, ` values · `, re, ` behaviors · `, c.badges.length, ` badges are active for recognition.`]
            })]
        })]
    });
    let R = (0, L.jsx)(`div`, {
            style: {
                display: `flex`,
                alignItems: `center`,
                gap: 6,
                flexWrap: `wrap`,
                marginBottom: 18
            },
            children: di.map((e, t) => {
                let n = t + 1;
                return (0, L.jsxs)(`span`, {
                    style: {
                        display: `flex`,
                        alignItems: `center`,
                        gap: 5,
                        fontSize: 10.5,
                        fontWeight: 700,
                        color: n === S ? `var(--accent)` : n < S ? `var(--success)` : `var(--ink-subtle)`
                    },
                    children: [(0, L.jsx)(`span`, {
                        style: {
                            width: 18,
                            height: 18,
                            borderRadius: `50%`,
                            display: `inline-flex`,
                            alignItems: `center`,
                            justifyContent: `center`,
                            fontSize: 10,
                            background: n < S ? `var(--success)` : n === S ? `var(--accent)` : `rgba(127,127,160,.2)`,
                            color: `#fff`
                        },
                        children: n < S ? `✓` : n
                    }), e, t < di.length - 1 && (0, L.jsx)(`span`, {
                        style: {
                            flex: 1,
                            height: 1,
                            background: `rgba(127,127,160,.25)`,
                            minWidth: 8
                        }
                    })]
                }, e)
            })
        }),
        z = null,
        B = null;
    if (S === 1) {
        let e = c.archetypes.length,
            t = u.length;
        z = (0, L.jsxs)(L.Fragment, {
            children: [(0, L.jsx)(`div`, {
                style: {
                    fontSize: 13,
                    fontWeight: 700,
                    marginBottom: 2
                },
                children: `Choose your culture archetypes`
            }), (0, L.jsxs)(`div`, {
                style: {
                    fontSize: 12,
                    color: `var(--ink-muted)`,
                    marginBottom: 10
                },
                children: [`Real cultures are a blend — pick `, (0, L.jsx)(`b`, {
                    children: `1–3`
                }), ` and we'll merge them into a deduped set of values`, e ? (0, L.jsxs)(L.Fragment, {
                    children: [` · `, (0, L.jsxs)(`b`, {
                        children: [e, ` selected`]
                    })]
                }) : null, t ? (0, L.jsxs)(L.Fragment, {
                    children: [` · `, (0, L.jsxs)(`b`, {
                        children: [t, ` custom`]
                    })]
                }) : null, `.`]
            }), (0, L.jsx)(`div`, {
                className: `pxp-grid`,
                children: C.map(e => {
                    let t = c.archetypes.includes(e.id);
                    return (0, L.jsxs)(`label`, {
                        className: `pxp-bcard pxp-pick${t?` sel`:``}`,
                        onClick: () => O(e.id),
                        children: [(0, L.jsxs)(`div`, {
                            style: {
                                display: `flex`,
                                alignItems: `center`,
                                justifyContent: `space-between`
                            },
                            children: [(0, L.jsx)(`span`, {
                                style: {
                                    fontSize: 24
                                },
                                children: e.icon ? ? `✦`
                            }), (0, L.jsx)(`span`, {
                                style: {
                                    width: 20,
                                    height: 20,
                                    borderRadius: 6,
                                    border: `1.5px solid ${t?`var(--accent)`:`rgba(127,127,160,.4)`}`,
                                    background: t ? `var(--accent)` : `transparent`,
                                    color: `#fff`,
                                    display: `flex`,
                                    alignItems: `center`,
                                    justifyContent: `center`,
                                    fontSize: 12,
                                    fontWeight: 800
                                },
                                children: t ? `✓` : ``
                            })]
                        }), (0, L.jsx)(`div`, {
                            className: `pxp-bcard-name`,
                            style: {
                                marginTop: 4
                            },
                            children: e.name
                        }), (0, L.jsx)(`div`, {
                            className: `pxp-bcard-desc`,
                            children: e.description
                        })]
                    }, e.id)
                })
            }), (0, L.jsxs)(`div`, {
                className: `form-row`,
                style: {
                    display: `flex`,
                    gap: 10,
                    marginTop: 12
                },
                children: [(0, L.jsxs)(`div`, {
                    className: `form-group`,
                    style: {
                        flex: 1
                    },
                    children: [(0, L.jsx)(`label`, {
                        className: `form-label`,
                        children: `Company type`
                    }), (0, L.jsx)(`select`, {
                        className: `form-input`,
                        value: c.company_type,
                        onChange: e => T({
                            company_type: e.target.value
                        }),
                        children: fi.map(e => (0, L.jsx)(`option`, {
                            value: e,
                            children: e
                        }, e))
                    })]
                }), (0, L.jsxs)(`div`, {
                    className: `form-group`,
                    style: {
                        flex: 1
                    },
                    children: [(0, L.jsx)(`label`, {
                        className: `form-label`,
                        children: `Industry`
                    }), (0, L.jsx)(`select`, {
                        className: `form-input`,
                        value: c.industry,
                        onChange: e => T({
                            industry: e.target.value
                        }),
                        children: pi.map(e => (0, L.jsx)(`option`, {
                            value: e,
                            children: e
                        }, e))
                    })]
                })]
            }), (0, L.jsx)(`button`, {
                type: `button`,
                className: `pxp-link`,
                style: {
                    marginTop: 4
                },
                onClick: () => _(!0),
                children: `✦ Or add a custom value with AI`
            })]
        }), B = (0, L.jsxs)(L.Fragment, {
            children: [(0, L.jsx)(`span`, {
                style: {
                    marginRight: `auto`,
                    fontSize: 11.5,
                    color: `var(--ink-subtle)`
                },
                children: `Resumable — your progress is saved as you go.`
            }), (0, L.jsx)(`button`, {
                type: `button`,
                className: `btn bp`,
                disabled: !(c.archetypes.length || u.length) || i.isPending,
                style: c.archetypes.length || u.length ? void 0 : {
                    opacity: .5
                },
                onClick: () => D(2),
                children: i.isPending ? `Generating…` : `Next — Generate`
            })]
        })
    } else if (S === 2) {
        let e = c.archetypes.length;
        z = (0, L.jsxs)(L.Fragment, {
            children: [(0, L.jsxs)(`div`, {
                style: {
                    textAlign: `center`,
                    padding: `6px 0 12px`
                },
                children: [(0, L.jsx)(wi, {
                    pct: 100,
                    size: 80,
                    val: `✨`,
                    color: `var(--accent)`
                }), (0, L.jsxs)(`div`, {
                    style: {
                        fontSize: 14,
                        fontWeight: 800,
                        marginTop: 8
                    },
                    children: [`Blended culture for `, w()]
                }), (0, L.jsxs)(`div`, {
                    style: {
                        fontSize: 12,
                        color: `var(--ink-muted)`
                    },
                    children: [`Kredily AI merged `, (0, L.jsxs)(`b`, {
                        children: [c.values.length, ` values`]
                    }), ` from your `, e, ` archetype`, e > 1 ? `s` : ``, ` — edit everything next.`]
                })]
            }), (0, L.jsx)(`div`, {
                className: `pxp-grid`,
                children: c.values.map((e, t) => (0, L.jsxs)(`div`, {
                    className: `pxp-bcard`,
                    children: [(0, L.jsx)(`div`, {
                        className: `pxp-bcard-emo`,
                        children: e.icon
                    }), (0, L.jsx)(`div`, {
                        className: `pxp-bcard-name`,
                        children: e.name
                    }), (0, L.jsx)(`div`, {
                        className: `pxp-bcard-desc`,
                        children: e.description
                    }), e.src && (0, L.jsx)(`div`, {
                        className: `pxp-bcard-foot`,
                        children: (0, L.jsx)(`span`, {
                            className: `pxp-tier`,
                            children: e.src
                        })
                    })]
                }, t))
            })]
        }), B = (0, L.jsxs)(L.Fragment, {
            children: [(0, L.jsx)(`button`, {
                type: `button`,
                className: `btn bs`,
                onClick: () => D(1),
                children: `Back`
            }), (0, L.jsx)(`button`, {
                type: `button`,
                className: `btn bp`,
                onClick: () => D(3),
                children: `✨ Generate & Edit`
            })]
        })
    } else if (S === 3) {
        let e = c.values.length,
            t = e > 5;
        z = (0, L.jsxs)(L.Fragment, {
            children: [(0, L.jsxs)(`div`, {
                className: `pxp-ai`,
                style: {
                    marginBottom: 12,
                    background: t ? `linear-gradient(135deg,rgba(245,158,11,.16),rgba(239,68,68,.08))` : `linear-gradient(135deg,rgba(91,91,255,.12),rgba(138,77,255,.07))`,
                    borderColor: t ? `rgba(245,158,11,.3)` : `rgba(91,91,255,.22)`
                },
                children: [(0, L.jsx)(`div`, {
                    className: `pxp-ai-icon`,
                    style: {
                        background: t ? `linear-gradient(135deg,var(--warning),var(--danger))` : `linear-gradient(135deg,var(--accent),var(--accent-2))`
                    },
                    children: t ? `⚠️` : `💡`
                }), (0, L.jsxs)(`div`, {
                    className: `pxp-ai-body`,
                    children: [(0, L.jsxs)(`div`, {
                        className: `pxp-ai-label`,
                        children: [e, ` value`, e === 1 ? `` : `s`, ` selected`]
                    }), (0, L.jsx)(`div`, {
                        className: `pxp-ai-text`,
                        children: t ? (0, L.jsxs)(L.Fragment, {
                            children: [`That's a lot — the strongest cultures focus on `, (0, L.jsx)(`b`, {
                                children: `4–5 core values`
                            }), `. More than that dilutes focus and recognition spreads thin.`]
                        }) : (0, L.jsxs)(L.Fragment, {
                            children: [`Most companies land on `, (0, L.jsx)(`b`, {
                                children: `4–5 core values`
                            }), `. Add from the library or create your own — keep it focused.`]
                        })
                    })]
                })]
            }), (0, L.jsx)(`div`, {
                style: {
                    display: `flex`,
                    alignItems: `center`,
                    marginBottom: 8
                },
                children: (0, L.jsxs)(`div`, {
                    style: {
                        fontSize: 13,
                        fontWeight: 700
                    },
                    children: [`Your culture values `, (0, L.jsx)(`span`, {
                        style: {
                            fontSize: 11,
                            color: `var(--ink-muted)`
                        },
                        children: `behaviors are what get recognized`
                    })]
                })
            }), (0, L.jsx)(`div`, {
                children: c.values.map((e, t) => (0, L.jsxs)(`div`, {
                    className: `pxp-set-row`,
                    style: {
                        alignItems: `flex-start`
                    },
                    children: [(0, L.jsx)(`div`, {
                        style: {
                            fontSize: 20
                        },
                        children: e.icon
                    }), (0, L.jsxs)(`div`, {
                        style: {
                            flex: 1
                        },
                        children: [(0, L.jsx)(`input`, {
                            className: `form-input`,
                            value: e.name,
                            style: {
                                fontWeight: 700,
                                marginBottom: 5
                            },
                            onChange: e => k(t, {
                                name: e.target.value
                            })
                        }), e.src && (0, L.jsx)(`span`, {
                            className: `pxp-tier`,
                            style: {
                                display: `inline-block`,
                                marginBottom: 6
                            },
                            children: e.src
                        }), (0, L.jsx)(`label`, {
                            className: `form-label`,
                            children: `Behaviors (one per line)`
                        }), (0, L.jsx)(`textarea`, {
                            className: `form-input`,
                            rows: 3,
                            value: (e.behaviors ? ? []).join(`
`),
                            onChange: e => k(t, {
                                behaviors: e.target.value.split(`
`)
                            })
                        })]
                    }), (0, L.jsx)(`button`, {
                        type: `button`,
                        className: `btn bs bxs`,
                        onClick: () => A(t),
                        children: `✕`
                    })]
                }, t))
            }), (0, L.jsxs)(`div`, {
                style: {
                    marginTop: 14
                },
                children: [(0, L.jsx)(`div`, {
                    style: {
                        fontSize: 11,
                        fontWeight: 800,
                        color: `var(--ink-subtle)`,
                        textTransform: `uppercase`,
                        letterSpacing: `.06em`,
                        marginBottom: 8
                    },
                    children: `Add from the library`
                }), (0, L.jsxs)(`div`, {
                    style: {
                        display: `flex`,
                        gap: 7,
                        flexWrap: `wrap`
                    },
                    children: [ae.map(e => (0, L.jsxs)(`button`, {
                        type: `button`,
                        className: `pxp-libchip`,
                        onClick: () => te(e),
                        children: [e.icon, ` `, e.name, ` `, (0, L.jsx)(`span`, {
                            style: {
                                opacity: .6,
                                fontWeight: 800
                            },
                            children: `＋`
                        })]
                    }, e.name)), (0, L.jsx)(`button`, {
                        type: `button`,
                        className: `pxp-libchip`,
                        style: {
                            borderStyle: `dashed`
                        },
                        onClick: j,
                        children: `✎ Custom value ＋`
                    })]
                })]
            })]
        }), B = (0, L.jsxs)(L.Fragment, {
            children: [(0, L.jsx)(`button`, {
                type: `button`,
                className: `btn bs`,
                onClick: () => D(2),
                children: `Back`
            }), (0, L.jsx)(`button`, {
                type: `button`,
                className: `btn bp`,
                onClick: () => D(4),
                children: `Next — Badges`
            })]
        })
    } else if (S === 4) z = (0, L.jsxs)(L.Fragment, {
        children: [(0, L.jsxs)(`div`, {
            style: {
                fontSize: 13,
                fontWeight: 700,
                marginBottom: 8
            },
            children: [`Recognition badges `, (0, L.jsx)(`span`, {
                style: {
                    fontSize: 11,
                    color: `var(--ink-muted)`
                },
                children: `auto-mapped to each value · high-value badges can require approval`
            })]
        }), (0, L.jsx)(`div`, {
            children: c.badges.map((e, t) => (0, L.jsxs)(`div`, {
                className: `pxp-set-row`,
                children: [(0, L.jsx)(`div`, {
                    style: {
                        fontSize: 18
                    },
                    children: e.icon
                }), (0, L.jsxs)(`div`, {
                    style: {
                        flex: 1
                    },
                    children: [(0, L.jsx)(`div`, {
                        className: `pxp-set-lbl`,
                        children: e.name
                    }), (0, L.jsxs)(`div`, {
                        className: `pxp-set-hint`,
                        children: [`for `, e.value]
                    })]
                }), (0, L.jsxs)(`div`, {
                    style: {
                        display: `flex`,
                        alignItems: `center`,
                        gap: 12
                    },
                    children: [(0, L.jsxs)(`div`, {
                        style: {
                            display: `flex`,
                            alignItems: `center`,
                            gap: 6
                        },
                        children: [(0, L.jsx)(`input`, {
                            className: `form-input`,
                            type: `number`,
                            value: e.points,
                            style: {
                                width: 72
                            },
                            onChange: e => ne(t, {
                                points: Number(e.target.value) || 0
                            })
                        }), (0, L.jsx)(`span`, {
                            style: {
                                fontSize: 11,
                                color: `var(--ink-muted)`
                            },
                            children: `pts`
                        })]
                    }), (0, L.jsxs)(`div`, {
                        style: {
                            display: `flex`,
                            alignItems: `center`,
                            gap: 6
                        },
                        title: `Require manager approval`,
                        children: [(0, L.jsx)(`span`, {
                            style: {
                                fontSize: 11,
                                color: `var(--ink-muted)`
                            },
                            children: `Approval`
                        }), (0, L.jsx)(`button`, {
                            type: `button`,
                            className: `pxp-sw2 ${e.approval?`on`:``}`,
                            role: `switch`,
                            "aria-checked": e.approval,
                            "aria-label": `Require approval for ${e.name}`,
                            onClick: () => ne(t, {
                                approval: !e.approval
                            }),
                            children: (0, L.jsx)(`span`, {
                                className: `pxp-sw2-k`
                            })
                        })]
                    })]
                })]
            }, t))
        })]
    }), B = (0, L.jsxs)(L.Fragment, {
        children: [(0, L.jsx)(`button`, {
            type: `button`,
            className: `btn bs`,
            onClick: () => D(3),
            children: `Back`
        }), (0, L.jsx)(`button`, {
            type: `button`,
            className: `btn bp`,
            onClick: () => D(5),
            children: `Next — Managers`
        })]
    });
    else if (S === 5) {
        let e = c.managers.map(String);
        z = (0, L.jsxs)(L.Fragment, {
            children: [(0, L.jsx)(`div`, {
                style: {
                    fontSize: 13,
                    fontWeight: 700,
                    marginBottom: 8
                },
                children: `Assign culture managers`
            }), (0, L.jsx)(`div`, {
                style: {
                    fontSize: 12,
                    color: `var(--ink-muted)`,
                    marginBottom: 8
                },
                children: `Managers can approve nominations and high-value badges.`
            }), (0, L.jsxs)(`div`, {
                children: [(o.data ? ? []).map(t => (0, L.jsxs)(`label`, {
                    className: `pxp-set-row`,
                    style: {
                        cursor: `pointer`
                    },
                    children: [(0, L.jsx)(`input`, {
                        type: `checkbox`,
                        checked: e.includes(t.id),
                        onChange: () => M(t.id),
                        style: {
                            width: 16,
                            height: 16,
                            accentColor: `var(--accent)`
                        }
                    }), (0, L.jsxs)(`div`, {
                        style: {
                            flex: 1
                        },
                        children: [(0, L.jsx)(`div`, {
                            className: `pxp-set-lbl`,
                            style: {
                                fontSize: 12.5
                            },
                            children: t.name
                        }), (0, L.jsx)(`div`, {
                            className: `pxp-set-hint`,
                            children: t.role
                        })]
                    })]
                }, t.id)), (o.data ? ? []).length === 0 && (0, L.jsx)(`p`, {
                    className: `pxp-kpi-sub`,
                    children: `No team members found.`
                })]
            })]
        }), B = (0, L.jsxs)(L.Fragment, {
            children: [(0, L.jsx)(`button`, {
                type: `button`,
                className: `btn bs`,
                onClick: () => D(4),
                children: `Back`
            }), (0, L.jsx)(`button`, {
                type: `button`,
                className: `btn bp`,
                onClick: () => D(6),
                children: `Next — Activate`
            })]
        })
    } else z = (0, L.jsxs)(L.Fragment, {
        children: [(0, L.jsxs)(`div`, {
            style: {
                textAlign: `center`,
                padding: `6px 0`
            },
            children: [(0, L.jsx)(wi, {
                pct: 100,
                size: 86,
                val: `✓`,
                color: `var(--success)`
            }), (0, L.jsx)(`div`, {
                style: {
                    fontSize: 15,
                    fontWeight: 800,
                    marginTop: 8
                },
                children: `Ready to activate`
            }), (0, L.jsxs)(`div`, {
                style: {
                    fontSize: 12.5,
                    color: `var(--ink-muted)`,
                    maxWidth: 380,
                    margin: `6px auto 0`
                },
                children: [`For a `, (0, L.jsx)(`b`, {
                    children: w()
                }), ` `, c.company_type, ` in `, c.industry, `, this creates:`]
            })]
        }), (0, L.jsxs)(`div`, {
            className: `pxp-kpi-row k4`,
            style: {
                marginTop: 14
            },
            children: [(0, L.jsx)($, {
                icon: `🧬`,
                label: `Values`,
                value: String(c.values.length),
                color: `var(--accent)`,
                iconBg: Q.accent
            }), (0, L.jsx)($, {
                icon: `📋`,
                label: `Behaviors`,
                value: String(re),
                iconBg: Q.accent2
            }), (0, L.jsx)($, {
                icon: `🏅`,
                label: `Badges`,
                value: String(c.badges.length),
                sub: `${F} need approval`,
                color: `var(--warning)`,
                iconBg: Q.warning
            }), (0, L.jsx)($, {
                icon: `🧑‍🏫`,
                label: `Managers`,
                value: String(c.managers.length),
                color: `var(--success)`,
                iconBg: Q.success
            })]
        }), (0, L.jsxs)(`div`, {
            className: `pxp-card`,
            style: {
                marginTop: 14,
                textAlign: `left`
            },
            children: [(0, L.jsxs)(`div`, {
                className: `pxp-card-title`,
                children: [`🛡️ Program guardrails `, (0, L.jsx)(`span`, {
                    style: {
                        fontSize: 11,
                        color: `var(--ink-muted)`,
                        fontWeight: 600
                    },
                    children: `refine later in Settings → Recognition`
                })]
            }), (0, L.jsxs)(`div`, {
                className: `pxp-set-row`,
                children: [(0, L.jsx)(`div`, {
                    style: {
                        flex: 1
                    },
                    children: (0, L.jsx)(`div`, {
                        className: `pxp-set-lbl`,
                        children: `Daily recognitions / user`
                    })
                }), (0, L.jsx)(`b`, {
                    children: `5`
                })]
            }), (0, L.jsxs)(`div`, {
                className: `pxp-set-row`,
                children: [(0, L.jsx)(`div`, {
                    style: {
                        flex: 1
                    },
                    children: (0, L.jsx)(`div`, {
                        className: `pxp-set-lbl`,
                        children: `Daily points / user`
                    })
                }), (0, L.jsx)(`b`, {
                    children: `500`
                })]
            }), (0, L.jsxs)(`div`, {
                className: `pxp-set-row`,
                children: [(0, L.jsx)(`div`, {
                    style: {
                        flex: 1
                    },
                    children: (0, L.jsx)(`div`, {
                        className: `pxp-set-lbl`,
                        children: `High-value badges require approval`
                    })
                }), (0, L.jsx)(`span`, {
                    className: `chip ${F?`cp`:`ci`}`,
                    children: F ? `On · ${F}` : `Off`
                })]
            })]
        })]
    }), B = (0, L.jsxs)(L.Fragment, {
        children: [(0, L.jsx)(`button`, {
            type: `button`,
            className: `btn bs`,
            onClick: () => D(5),
            children: `Back`
        }), (0, L.jsx)(`button`, {
            type: `button`,
            className: `btn bp`,
            disabled: a.isPending,
            onClick: N,
            children: a.isPending ? `Activating…` : `🚀 Activate Culture`
        })]
    });
    return (0, L.jsxs)(`div`, {
        className: `pxp-card`,
        children: [(0, L.jsxs)(`div`, {
            style: {
                display: `flex`,
                alignItems: `center`,
                gap: 10,
                flexWrap: `wrap`,
                marginBottom: 14
            },
            children: [(0, L.jsx)(`div`, {
                style: {
                    fontSize: 15,
                    fontWeight: 800
                },
                children: `🪄 Culture Onboarding`
            }), (0, L.jsxs)(`span`, {
                className: `chip cl`,
                children: [`Step `, S, ` of 6`]
            }), (0, L.jsx)(`button`, {
                type: `button`,
                className: `btn bs bxs`,
                style: {
                    marginLeft: `auto`
                },
                onClick: P,
                children: `↺ Start over`
            })]
        }), R, z, (0, L.jsx)(`div`, {
            style: {
                display: `flex`,
                alignItems: `center`,
                justifyContent: `flex-end`,
                gap: 8,
                marginTop: 18,
                paddingTop: 14,
                borderTop: `1px solid rgba(15,18,30,.07)`
            },
            children: B
        }), (0, L.jsxs)(m, {
            open: g,
            onOpenChange: _,
            title: `✦ Custom value (AI-assisted)`,
            footer: (0, L.jsxs)(L.Fragment, {
                children: [(0, L.jsx)(`button`, {
                    type: `button`,
                    className: `btn bs`,
                    onClick: () => _(!1),
                    children: `Cancel`
                }), (0, L.jsx)(`button`, {
                    type: `button`,
                    className: `btn bp`,
                    onClick: ee,
                    children: `✦ Add value`
                })]
            }),
            children: [(0, L.jsxs)(`div`, {
                className: `form-group`,
                children: [(0, L.jsx)(`label`, {
                    className: `form-label`,
                    children: `Value name`
                }), (0, L.jsx)(`input`, {
                    className: `form-input`,
                    value: v,
                    placeholder: `e.g. Craftsmanship`,
                    onChange: e => y(e.target.value)
                })]
            }), (0, L.jsxs)(`div`, {
                className: `form-group`,
                children: [(0, L.jsx)(`label`, {
                    className: `form-label`,
                    children: `What does it mean?`
                }), (0, L.jsx)(`textarea`, {
                    className: `form-input`,
                    rows: 2,
                    value: b,
                    placeholder: `Describe the value in a sentence — AI drafts behaviors`,
                    onChange: e => x(e.target.value)
                })]
            })]
        })]
    })
}

function gi({
    cfg: e
}) {
    let t = e.weeks.length;
    if (t < 2 || e.series.length === 0) return (0, L.jsx)(`p`, {
        className: `pxp-kpi-sub`,
        children: `Not enough data for a trend yet.`
    });
    let n = Math.max(...e.series.flatMap(e => e.pts)) + 1,
        r = (e, r) => [r / (t - 1) * 560, 120 - e / n * 120];
    return (0, L.jsxs)(L.Fragment, {
        children: [(0, L.jsx)(`div`, {
            style: {
                display: `flex`,
                gap: 14,
                flexWrap: `wrap`,
                marginBottom: 8
            },
            children: e.series.map(e => (0, L.jsxs)(`span`, {
                style: {
                    display: `inline-flex`,
                    alignItems: `center`,
                    gap: 4,
                    fontSize: `10.5px`,
                    color: `var(--ink-muted)`
                },
                children: [(0, L.jsx)(`span`, {
                    style: {
                        width: 9,
                        height: 9,
                        borderRadius: 3,
                        background: e.color
                    }
                }), e.name]
            }, e.name))
        }), (0, L.jsx)(`svg`, {
            viewBox: `0 0 560 120`,
            preserveAspectRatio: `none`,
            style: {
                width: `100%`,
                height: 120
            },
            children: e.series.map(e => (0, L.jsx)(`path`, {
                d: e.pts.map((e, t) => {
                    let n = r(e, t);
                    return `${t?`L`:`M`}${n[0].toFixed(1)} ${n[1].toFixed(1)}`
                }).join(` `),
                fill: `none`,
                stroke: e.color,
                strokeWidth: `2.5`,
                strokeLinecap: `round`,
                strokeLinejoin: `round`
            }, e.name))
        }), (0, L.jsx)(`div`, {
            style: {
                display: `flex`,
                justifyContent: `space-between`,
                marginTop: 4
            },
            children: e.weeks.map(e => (0, L.jsx)(`span`, {
                style: {
                    fontSize: `9.5px`,
                    color: `var(--ink-subtle)`
                },
                children: e
            }, e))
        })]
    })
}
var _i = e => {
    let t = String(e ? ? ``);
    return /[",\n]/.test(t) ? `"${t.replace(/"/g,`""`)}"` : t
};

function vi({
    role: e
}) {
    let [t, n] = (0, I.useState)(30), [r, i] = (0, I.useState)({}), a = ct(`company`, t), o = Et(t, r), s = !!(r.department || r.designation || r.grade || r.location || r.status), c = Dt(), l = Ot(), {
        toast: u
    } = d(), [f, p] = (0, I.useState)(`dash`), m = () => {
        let n = s ? Object.values(r).filter(Boolean).join(` · `) : `Whole organization`,
            i = [`Culture report,last ${t} days`, ``, `${_i(`Coverage (scope: ${n})`)},Value`, `Coverage reached,${o.data?.reached??0} of ${o.data?.total_employees??0}`, `Peer / manager split,${o.data?.peer_pct??0}% / ${o.data?.manager_pct??0}%`, ``, `Organization-wide,Value`, `Total recognitions,${a.data?.total_recognitions??0}`, `Culture health,${a.data?.health?Math.round(a.data.health.score):``}`, ``, `Value (organization-wide),Recognitions,Unique givers,Share %`, ...(a.data ? .value_distribution ? ? []).map(e => [_i(e.name), e.total_recognitions, e.unique_givers, e.share_pct].join(`,`))];
        e === `admin` && l.data ? .length && (i.push(``, `Department (organization-wide),Members,Recognitions given,Participation %,Top value,Health`), l.data.forEach(e => i.push([_i(e.department), e.members, e.recognitions_given, e.participation_rate, _i(e.top_value ? ? ``), Math.round(e.health_score)].join(`,`))));
        let c = URL.createObjectURL(new Blob([i.join(`
`)], {
                type: `text/csv;charset=utf-8`
            })),
            d = document.createElement(`a`);
        d.href = c, d.download = `culture-report-${t}d.csv`, d.click(), URL.revokeObjectURL(c), u({
            variant: `success`,
            title: `Culture report exported`
        })
    }, h = [
        [7, `7 Days`],
        [30, `30 Days`],
        [90, `90 Days`]
    ], g = e === `admin` ? [
        [`dash`, `📊 Dashboard`],
        [`values`, `🧬 Values`],
        [`nominations`, `🏅 Nominations`],
        [`coaching`, `🧑‍🏫 Coaching`],
        [`onboard`, `🪄 Onboarding`]
    ] : [
        [`dash`, `📊 Dashboard`],
        [`coaching`, `🧑‍🏫 Coaching`]
    ];
    return (0, L.jsxs)(Mn, {
        id: `peo-${e}-culture`,
        children: [g.length > 1 && (0, L.jsx)(`div`, {
            className: `pxp-subrow`,
            style: {
                marginBottom: 12
            },
            children: g.map(([e, t]) => (0, L.jsx)(`button`, {
                type: `button`,
                className: `pxp-stab${f===e?` active`:``}`,
                onClick: () => p(e),
                children: t
            }, e))
        }), f === `values` && (0, L.jsx)(ci, {}), f === `nominations` && (0, L.jsx)(si, {}), f === `coaching` && (0, L.jsx)(ui, {}), f === `onboard` && (0, L.jsx)(hi, {}), f === `dash` && (0, L.jsxs)(L.Fragment, {
            children: [(0, L.jsxs)(`div`, {
                style: {
                    display: `flex`,
                    alignItems: `center`,
                    justifyContent: `space-between`,
                    gap: 10,
                    flexWrap: `wrap`,
                    marginBottom: 12
                },
                children: [(0, L.jsx)(`div`, {
                    style: {
                        fontSize: `13px`,
                        fontWeight: 800
                    },
                    children: `Culture analytics`
                }), (0, L.jsxs)(`div`, {
                    style: {
                        display: `flex`,
                        alignItems: `center`,
                        gap: 8,
                        flexWrap: `wrap`
                    },
                    children: [(0, L.jsx)(`div`, {
                        className: `pxp-feed-tabs`,
                        style: {
                            margin: 0
                        },
                        children: h.map(([e, r]) => (0, L.jsx)(`button`, {
                            type: `button`,
                            className: `pxp-ftab${t===e?` active`:``}`,
                            onClick: () => n(e),
                            children: r
                        }, e))
                    }), (0, L.jsx)(`button`, {
                        type: `button`,
                        className: `btn bs bsm`,
                        disabled: !a.data,
                        onClick: m,
                        children: `⬇ Export`
                    })]
                })]
            }), (0, L.jsxs)(`div`, {
                className: `pxp-filters`,
                children: [(0, L.jsx)(`svg`, {
                    className: `pxp-fl-ic`,
                    viewBox: `0 0 20 20`,
                    fill: `none`,
                    stroke: `currentColor`,
                    strokeWidth: `1.8`,
                    width: `15`,
                    height: `15`,
                    children: (0, L.jsx)(`path`, {
                        d: `M3 5h14M6 10h8M9 15h2`
                    })
                }), (0, L.jsx)(`b`, {
                    children: `Filters`
                }), [
                    [`department`, `All departments`, o.data ? .departments ? ? []],
                    [`designation`, `All designations`, o.data ? .designations ? ? []],
                    [`grade`, `All grades`, o.data ? .grades ? ? []],
                    [`location`, `All locations`, o.data ? .locations ? ? []],
                    [`status`, `Any status`, o.data ? .statuses ? ? []]
                ].map(([e, t, n]) => (0, L.jsx)(`span`, {
                    className: `pxp-fsel${r[e]?` act`:``}`,
                    children: (0, L.jsxs)(`select`, {
                        value: r[e] ? ? ``,
                        onChange: t => i(n => ({ ...n,
                            [e]: t.target.value || void 0
                        })),
                        children: [(0, L.jsx)(`option`, {
                            value: ``,
                            children: t
                        }), n.map(e => (0, L.jsx)(`option`, {
                            value: e,
                            children: e
                        }, e))]
                    })
                }, e)), s && (0, L.jsx)(`button`, {
                    type: `button`,
                    className: `pxp-fclear`,
                    onClick: () => i({}),
                    children: `Clear`
                }), (0, L.jsxs)(`span`, {
                    style: {
                        marginLeft: `auto`,
                        fontSize: `11.5px`,
                        color: `var(--ink-muted)`
                    },
                    children: [`● `, s ? `Filtered` : `Whole organization`, ` · `, o.data ? .total_employees ? ? 0, ` people`]
                })]
            }), (0, L.jsxs)(`div`, {
                className: `pxp-kpi-row k5`,
                children: [(0, L.jsx)($, {
                    icon: `🏆`,
                    label: `Total Recognitions`,
                    value: String(a.data ? .total_recognitions ? ? `—`),
                    color: `var(--accent)`,
                    iconBg: Q.accent
                }), (0, L.jsx)($, {
                    icon: `🧭`,
                    label: `Culture Values`,
                    value: String(a.data ? .value_distribution.length ? ? `—`),
                    iconBg: Q.accent2
                }), (0, L.jsx)($, {
                    icon: `❤️`,
                    label: `Culture Health`,
                    value: a.data ? .health ? `${Math.round(a.data.health.score)}/100` : `—`,
                    sub: a.data ? .health ? `Balance ${Math.round(a.data.health.balance)} · Engage ${Math.round(a.data.health.participation)} · Trend ${Math.round(a.data.health.trend)}` : void 0,
                    color: `var(--success)`,
                    iconBg: Q.success
                }), (0, L.jsx)($, {
                    icon: `🎯`,
                    label: `Top Value`,
                    value: a.data ? .top_value ? .name ? ? `—`,
                    color: `var(--warning)`,
                    iconBg: Q.warning
                }), (0, L.jsx)($, {
                    icon: `💎`,
                    label: `Needs Focus`,
                    value: a.data ? .weakest_value ? .name ? ? `—`,
                    color: `var(--danger)`,
                    iconBg: Q.danger
                })]
            }), (0, L.jsxs)(`div`, {
                className: `pxp-hub`,
                children: [(0, L.jsxs)(`div`, {
                    className: `pxp-hub-main`,
                    children: [(0, L.jsxs)(`div`, {
                        className: `pxp-card`,
                        children: [(0, L.jsxs)(`div`, {
                            className: `pxp-card-title`,
                            children: [`🎯 Recognition Coverage `, (0, L.jsxs)(`span`, {
                                className: `pxp-kpi-sub`,
                                style: {
                                    marginLeft: `auto`
                                },
                                children: [`last `, t, ` days`]
                            })]
                        }), (0, L.jsxs)(`div`, {
                            style: {
                                display: `flex`,
                                alignItems: `center`,
                                gap: 18,
                                flexWrap: `wrap`
                            },
                            children: [(0, L.jsx)(`div`, {
                                style: {
                                    width: 96,
                                    height: 96,
                                    borderRadius: `50%`,
                                    display: `grid`,
                                    placeItems: `center`,
                                    background: `conic-gradient(var(--accent) ${(o.data?.pct_reached??0)*3.6}deg, var(--edge-soft) 0)`
                                },
                                children: (0, L.jsx)(`div`, {
                                    style: {
                                        width: 72,
                                        height: 72,
                                        borderRadius: `50%`,
                                        background: `var(--bg)`,
                                        display: `grid`,
                                        placeItems: `center`
                                    },
                                    children: (0, L.jsxs)(`div`, {
                                        style: {
                                            textAlign: `center`
                                        },
                                        children: [(0, L.jsxs)(`div`, {
                                            style: {
                                                fontSize: 18,
                                                fontWeight: 800
                                            },
                                            children: [o.data ? .pct_reached ? ? 0, `%`]
                                        }), (0, L.jsx)(`div`, {
                                            style: {
                                                fontSize: 10,
                                                color: `var(--ink-muted)`
                                            },
                                            children: `reached`
                                        })]
                                    })
                                })
                            }), (0, L.jsxs)(`div`, {
                                style: {
                                    flex: 1,
                                    minWidth: 200
                                },
                                children: [(0, L.jsxs)(`div`, {
                                    className: `pxp-set-row`,
                                    children: [(0, L.jsx)(`span`, {
                                        style: {
                                            flex: 1
                                        },
                                        className: `pxp-set-lbl`,
                                        children: `Peer vs manager`
                                    }), (0, L.jsxs)(`b`, {
                                        children: [o.data ? .peer_pct ? ? 0, `% / `, o.data ? .manager_pct ? ? 0, `%`]
                                    })]
                                }), (0, L.jsxs)(`div`, {
                                    className: `pxp-set-row`,
                                    children: [(0, L.jsx)(`span`, {
                                        style: {
                                            flex: 1
                                        },
                                        className: `pxp-set-lbl`,
                                        children: `Concentration (top 3)`
                                    }), (0, L.jsxs)(`b`, {
                                        children: [o.data ? .concentration_pct ? ? 0, `%`]
                                    })]
                                }), (0, L.jsxs)(`div`, {
                                    className: `pxp-set-row`,
                                    children: [(0, L.jsx)(`span`, {
                                        style: {
                                            flex: 1
                                        },
                                        className: `pxp-set-lbl`,
                                        children: `Reached`
                                    }), (0, L.jsxs)(`b`, {
                                        children: [o.data ? .reached ? ? 0, ` of `, o.data ? .total_employees ? ? 0]
                                    })]
                                })]
                            })]
                        })]
                    }), (0, L.jsxs)(`div`, {
                        className: `pxp-card`,
                        children: [(0, L.jsx)(`div`, {
                            className: `pxp-card-title`,
                            children: `Recognition Distribution by Culture Value`
                        }), a.data && a.data.value_distribution.length === 0 && (0, L.jsx)(`p`, {
                            children: `No recognition data yet.`
                        }), a.data ? .value_distribution.map(e => (0, L.jsxs)(`div`, {
                            className: `pxp-bar-row`,
                            children: [(0, L.jsxs)(`span`, {
                                className: `pxp-bar-lbl`,
                                children: [e.icon, ` `, e.name]
                            }), (0, L.jsx)(`span`, {
                                className: `pxp-bar-track`,
                                children: (0, L.jsx)(`span`, {
                                    className: `pxp-bar-fill`,
                                    style: {
                                        width: `${e.share_pct}%`,
                                        background: e.color
                                    }
                                })
                            }), (0, L.jsxs)(`span`, {
                                className: `pxp-bar-val`,
                                children: [e.share_pct, `%`]
                            })]
                        }, e.id))]
                    })]
                }), (0, L.jsxs)(`div`, {
                    className: `pxp-hub-side`,
                    children: [(0, L.jsxs)(`div`, {
                        className: `pxp-card`,
                        children: [(0, L.jsxs)(`div`, {
                            className: `pxp-card-title`,
                            children: [`⚠️ Overlooked & at-risk `, o.data && o.data.overlooked.length > 0 && (0, L.jsx)(`span`, {
                                className: `chip ca`,
                                style: {
                                    marginLeft: `auto`
                                },
                                children: o.data.overlooked.length
                            })]
                        }), o.isLoading && (0, L.jsx)(`p`, {
                            className: `pxp-kpi-sub`,
                            children: `Loading…`
                        }), o.data && o.data.overlooked.length === 0 && (0, L.jsx)(`p`, {
                            className: `pxp-kpi-sub`,
                            children: `Everyone's been recognised recently 🎉`
                        }), (o.data ? .overlooked ? ? []).map(e => (0, L.jsx)(`div`, {
                            className: `pxp-set-row`,
                            children: (0, L.jsxs)(`div`, {
                                style: {
                                    flex: 1
                                },
                                children: [(0, L.jsx)(`div`, {
                                    className: `pxp-set-lbl`,
                                    children: e.name
                                }), (0, L.jsxs)(`div`, {
                                    className: `pxp-set-hint`,
                                    children: [e.department, ` · `, e.days_since == null ? `never recognised` : `${e.days_since}d since recognition`]
                                })]
                            })
                        }, e.id))]
                    }), (0, L.jsxs)(`div`, {
                        className: `pxp-card`,
                        children: [(0, L.jsx)(`div`, {
                            className: `pxp-card-title`,
                            children: `All Culture Values`
                        }), (0, L.jsxs)(`table`, {
                            className: `pxp-tbl`,
                            children: [(0, L.jsx)(`thead`, {
                                children: (0, L.jsxs)(`tr`, {
                                    children: [(0, L.jsx)(`th`, {
                                        children: `Value`
                                    }), (0, L.jsx)(`th`, {
                                        style: {
                                            textAlign: `right`
                                        },
                                        children: `Recognitions`
                                    }), (0, L.jsx)(`th`, {
                                        style: {
                                            textAlign: `right`
                                        },
                                        children: `Unique Givers`
                                    }), (0, L.jsx)(`th`, {
                                        style: {
                                            textAlign: `right`
                                        },
                                        children: `Share`
                                    })]
                                })
                            }), (0, L.jsxs)(`tbody`, {
                                children: [(a.data ? .value_distribution ? ? []).map(e => (0, L.jsxs)(`tr`, {
                                    children: [(0, L.jsxs)(`td`, {
                                        children: [e.icon, ` `, e.name]
                                    }), (0, L.jsx)(`td`, {
                                        style: {
                                            textAlign: `right`,
                                            fontWeight: 700
                                        },
                                        children: e.total_recognitions
                                    }), (0, L.jsx)(`td`, {
                                        style: {
                                            textAlign: `right`
                                        },
                                        children: e.unique_givers
                                    }), (0, L.jsxs)(`td`, {
                                        style: {
                                            textAlign: `right`,
                                            fontWeight: 700
                                        },
                                        children: [e.share_pct, `%`]
                                    })]
                                }, e.id)), a.data && a.data.value_distribution.length === 0 && (0, L.jsx)(`tr`, {
                                    children: (0, L.jsx)(`td`, {
                                        colSpan: 4,
                                        className: `pxp-kpi-sub`,
                                        style: {
                                            padding: 14
                                        },
                                        children: `No culture values yet.`
                                    })
                                })]
                            })]
                        })]
                    })]
                })]
            }), (0, L.jsxs)(`div`, {
                className: `pxp-card`,
                children: [(0, L.jsxs)(`div`, {
                    className: `pxp-card-title`,
                    children: [`📈 `, t, `-Day Recognition Trend`]
                }), a.isLoading ? (0, L.jsx)(`p`, {
                    className: `pxp-kpi-sub`,
                    children: `Loading…`
                }) : (0, L.jsx)(gi, {
                    cfg: a.data ? .weekly_value_trend ? ? {
                        weeks: [],
                        series: []
                    }
                })]
            }), c.data ? .summary && (0, L.jsxs)(`div`, {
                className: `pxp-ai`,
                children: [(0, L.jsx)(`div`, {
                    className: `pxp-ai-icon`,
                    children: `✦`
                }), (0, L.jsxs)(`div`, {
                    className: `pxp-ai-body`,
                    children: [(0, L.jsx)(`div`, {
                        className: `pxp-ai-label`,
                        children: `Kredily AI · Culture Summary`
                    }), (0, L.jsx)(`div`, {
                        className: `pxp-ai-text`,
                        children: c.data.summary
                    })]
                })]
            }), e === `admin` && (0, L.jsxs)(`div`, {
                className: `pxp-card`,
                children: [(0, L.jsx)(`div`, {
                    className: `pxp-card-title`,
                    children: `🏢 Department Culture Leaderboard`
                }), (0, L.jsxs)(`table`, {
                    className: `pxp-tbl pxp-tbl-rank`,
                    children: [(0, L.jsx)(`thead`, {
                        children: (0, L.jsxs)(`tr`, {
                            children: [(0, L.jsx)(`th`, {
                                children: `#`
                            }), (0, L.jsx)(`th`, {
                                children: `Department`
                            }), (0, L.jsx)(`th`, {
                                children: `Members`
                            }), (0, L.jsx)(`th`, {
                                children: `Rec. Given`
                            }), (0, L.jsx)(`th`, {
                                children: `Participation`
                            }), (0, L.jsx)(`th`, {
                                children: `Top Value`
                            }), (0, L.jsx)(`th`, {
                                style: {
                                    textAlign: `right`
                                },
                                children: `Health`
                            })]
                        })
                    }), (0, L.jsxs)(`tbody`, {
                        children: [l.data ? .map((e, t) => (0, L.jsxs)(`tr`, {
                            children: [(0, L.jsx)(`td`, {
                                children: (0, L.jsx)(`span`, {
                                    className: `pxp-rank`,
                                    children: t + 1
                                })
                            }), (0, L.jsx)(`td`, {
                                children: e.department
                            }), (0, L.jsx)(`td`, {
                                children: e.members
                            }), (0, L.jsx)(`td`, {
                                children: e.recognitions_given
                            }), (0, L.jsxs)(`td`, {
                                children: [e.participation_rate, `%`]
                            }), (0, L.jsxs)(`td`, {
                                children: [e.top_value_icon, ` `, e.top_value]
                            }), (0, L.jsx)(`td`, {
                                style: {
                                    textAlign: `right`,
                                    fontWeight: 800
                                },
                                children: Math.round(e.health_score)
                            })]
                        }, e.department)), l.data && l.data.length === 0 && (0, L.jsx)(`tr`, {
                            children: (0, L.jsx)(`td`, {
                                colSpan: 7,
                                className: `pxp-kpi-sub`,
                                style: {
                                    padding: 14
                                },
                                children: `No department data yet.`
                            })
                        })]
                    })]
                })]
            }), e === `admin` && (0, L.jsxs)(`div`, {
                className: `pxp-hub`,
                children: [(0, L.jsx)(`div`, {
                    className: `pxp-hub-main`,
                    children: (0, L.jsxs)(`div`, {
                        className: `pxp-card`,
                        children: [(0, L.jsxs)(`div`, {
                            className: `pxp-card-title`,
                            children: [`🔬 Value ↔ Engagement Correlation `, (0, L.jsx)(`span`, {
                                style: {
                                    fontSize: `11px`,
                                    color: `var(--ink-muted)`,
                                    fontWeight: 600
                                },
                                children: `how recognition moves the needle`
                            })]
                        }), (a.data ? .correlation ? ? []).map(e => (0, L.jsxs)(`div`, {
                            className: `pxp-bar-row`,
                            style: {
                                gridTemplateColumns: `240px 1fr 54px`
                            },
                            children: [(0, L.jsx)(`div`, {
                                className: `pxp-bar-lbl`,
                                style: {
                                    fontWeight: 600
                                },
                                children: e.pair
                            }), (0, L.jsx)(`div`, {
                                className: `pxp-bar-track`,
                                children: (0, L.jsx)(`div`, {
                                    className: `pxp-bar-fill`,
                                    style: {
                                        width: `${Math.round(Math.max(0,e.r)*100)}%`,
                                        background: e.r >= .7 ? `var(--success)` : e.r >= .55 ? `var(--accent)` : `var(--warning)`
                                    }
                                })
                            }), (0, L.jsxs)(`div`, {
                                className: `pxp-bar-val`,
                                children: [`r=`, e.r.toFixed(2)]
                            })]
                        }, e.pair)), a.data && a.data.correlation.length === 0 && (0, L.jsx)(`p`, {
                            className: `pxp-kpi-sub`,
                            children: `Needs vibe check-ins across at least 3 periods in range to correlate.`
                        }), (0, L.jsx)(`div`, {
                            className: `pxp-set-hint`,
                            style: {
                                marginTop: 8
                            },
                            children: `Pearson r between recognition activity and the team's vibe score over the selected range.`
                        })]
                    })
                }), (0, L.jsx)(`div`, {
                    className: `pxp-hub-side`,
                    children: (0, L.jsxs)(`div`, {
                        className: `pxp-card`,
                        children: [(0, L.jsxs)(`div`, {
                            className: `pxp-card-title`,
                            children: [`🔗 Value Co-occurrence `, (0, L.jsx)(`span`, {
                                style: {
                                    fontSize: `11px`,
                                    color: `var(--ink-muted)`,
                                    fontWeight: 600
                                },
                                children: `recognised together`
                            })]
                        }), (a.data ? .cooccurrence ? ? []).map(e => (0, L.jsxs)(`div`, {
                            className: `pxp-set-row`,
                            children: [(0, L.jsx)(`div`, {
                                style: {
                                    flex: 1
                                },
                                children: (0, L.jsx)(`div`, {
                                    className: `pxp-set-lbl`,
                                    style: {
                                        fontSize: `12.5px`
                                    },
                                    children: e.pair
                                })
                            }), (0, L.jsxs)(`span`, {
                                style: {
                                    fontSize: `12px`,
                                    color: `var(--ink-muted)`,
                                    fontWeight: 600
                                },
                                children: [e.n, `× · `, e.pct, `%`]
                            })]
                        }, e.pair)), a.data && a.data.cooccurrence.length === 0 && (0, L.jsx)(`p`, {
                            className: `pxp-kpi-sub`,
                            children: `No values recognised together yet.`
                        })]
                    })
                })]
            })]
        })]
    })
}
var yi = [`Q1`, `Q2`, `Q3`, `Q4`];

function bi({
    okr: e,
    defaultQuarter: t,
    onClose: n
}) {
    let r = ft(),
        i = jt(),
        a = Mt(),
        {
            toast: o
        } = d(),
        s = e === `new`,
        c = s ? null : e,
        [l, u] = (0, I.useState)(c ? .title ? ? ``),
        [f, h] = (0, I.useState)(() => (r.data ? ? []).find(e => e.name === c ? .value_name) ? .id ? ? ``),
        [g, _] = (0, I.useState)(!1);
    (0, I.useEffect)(() => {
        if (!g && !f && c ? .value_name && r.data) {
            let e = r.data.find(e => e.name === c.value_name);
            e && h(e.id)
        }
    }, [r.data, g, f, c ? .value_name]);
    let [v, y] = (0, I.useState)(c ? .quarter ? ? t), [b, x] = (0, I.useState)(c ? .year ? ? new Date().getFullYear()), [S, C] = (0, I.useState)(String(c ? .current_value ? ? 0)), [w, T] = (0, I.useState)(String(c ? .target_value ? ? 30)), [E, D] = (0, I.useState)(c ? .target_type ? ? `recognitions`), O = i.isPending || a.isPending;
    return (0, L.jsx)(m, {
        open: !0,
        onOpenChange: e => {
            e || n()
        },
        title: s ? `New Culture OKR` : `Edit Culture OKR`,
        description: `Link an objective to a culture value and track progress.`,
        footer: (0, L.jsxs)(L.Fragment, {
            children: [(0, L.jsx)(`button`, {
                type: `button`,
                className: `ex2cl-btn ex2cl-btn-ghost`,
                onClick: n,
                children: `Cancel`
            }), (0, L.jsx)(`button`, {
                type: `button`,
                className: `ex2cl-btn ex2cl-btn-primary`,
                onClick: () => {
                    if (!l.trim()) {
                        o({
                            variant: `error`,
                            title: `Objective is required`
                        });
                        return
                    }
                    let t = {
                            title: l.trim(),
                            quarter: v,
                            year: b,
                            target_type: E.trim() || `recognitions`,
                            target_value: Number(w) || 0,
                            current_value: Number(S) || 0,
                            culture_value_id: f || null
                        },
                        r = {
                            onSuccess: () => {
                                o({
                                    variant: `success`,
                                    title: s ? `OKR created` : `OKR updated`
                                }), n()
                            },
                            onError: e => o({
                                variant: `error`,
                                title: s ? `Create failed` : `Update failed`,
                                description: String(e)
                            })
                        };
                    s ? i.mutate(t, r) : a.mutate({
                        id: e.id,
                        ...t
                    }, r)
                },
                disabled: !l.trim() || O,
                children: O ? `Saving…` : s ? `Create OKR` : `Save`
            })]
        }),
        children: (0, L.jsxs)(`div`, {
            className: `flex flex-col gap-4`,
            children: [(0, L.jsxs)(`label`, {
                className: `flex flex-col gap-1.5`,
                children: [(0, L.jsx)(`span`, {
                    className: `text-[13px] font-medium text-[var(--ink)]`,
                    children: `Objective`
                }), (0, L.jsx)(p, {
                    value: l,
                    onChange: e => u(e.target.value),
                    placeholder: `e.g. Boost Ownership recognition by 40%`
                })]
            }), (0, L.jsxs)(`div`, {
                style: {
                    display: `flex`,
                    gap: 10
                },
                children: [(0, L.jsxs)(`label`, {
                    className: `flex flex-col gap-1.5`,
                    style: {
                        flex: 1
                    },
                    children: [(0, L.jsx)(`span`, {
                        className: `text-[13px] font-medium text-[var(--ink)]`,
                        children: `Culture Value`
                    }), (0, L.jsxs)(`select`, {
                        className: `form-input`,
                        value: f,
                        onChange: e => {
                            _(!0), h(e.target.value)
                        },
                        children: [(0, L.jsx)(`option`, {
                            value: ``,
                            children: `— None —`
                        }), (r.data ? ? []).map(e => (0, L.jsxs)(`option`, {
                            value: e.id,
                            children: [e.icon, ` `, e.name]
                        }, e.id))]
                    })]
                }), (0, L.jsxs)(`label`, {
                    className: `flex flex-col gap-1.5`,
                    style: {
                        width: 100
                    },
                    children: [(0, L.jsx)(`span`, {
                        className: `text-[13px] font-medium text-[var(--ink)]`,
                        children: `Quarter`
                    }), (0, L.jsx)(`select`, {
                        className: `form-input`,
                        value: v ? ? ``,
                        onChange: e => y(e.target.value),
                        children: yi.map(e => (0, L.jsx)(`option`, {
                            value: e,
                            children: e
                        }, e))
                    })]
                }), (0, L.jsxs)(`label`, {
                    className: `flex flex-col gap-1.5`,
                    style: {
                        width: 90
                    },
                    children: [(0, L.jsx)(`span`, {
                        className: `text-[13px] font-medium text-[var(--ink)]`,
                        children: `Year`
                    }), (0, L.jsx)(p, {
                        type: `number`,
                        value: String(b ? ? ``),
                        onChange: e => x(Number(e.target.value))
                    })]
                })]
            }), (0, L.jsxs)(`div`, {
                style: {
                    display: `flex`,
                    gap: 10
                },
                children: [(0, L.jsxs)(`label`, {
                    className: `flex flex-col gap-1.5`,
                    style: {
                        flex: 1
                    },
                    children: [(0, L.jsx)(`span`, {
                        className: `text-[13px] font-medium text-[var(--ink)]`,
                        children: `Current`
                    }), (0, L.jsx)(p, {
                        type: `number`,
                        value: S,
                        onChange: e => C(e.target.value)
                    })]
                }), (0, L.jsxs)(`label`, {
                    className: `flex flex-col gap-1.5`,
                    style: {
                        flex: 1
                    },
                    children: [(0, L.jsx)(`span`, {
                        className: `text-[13px] font-medium text-[var(--ink)]`,
                        children: `Target`
                    }), (0, L.jsx)(p, {
                        type: `number`,
                        value: w,
                        onChange: e => T(e.target.value)
                    })]
                }), (0, L.jsxs)(`label`, {
                    className: `flex flex-col gap-1.5`,
                    style: {
                        flex: 1
                    },
                    children: [(0, L.jsx)(`span`, {
                        className: `text-[13px] font-medium text-[var(--ink)]`,
                        children: `Unit`
                    }), (0, L.jsx)(p, {
                        value: E ? ? ``,
                        onChange: e => D(e.target.value),
                        placeholder: `recognitions`
                    })]
                })]
            })]
        })
    })
}

function xi({
    role: e
}) {
    let t = At(),
        n = Nt(),
        {
            toast: r
        } = d(),
        [i, a] = (0, I.useState)(`Q${Math.floor(new Date().getMonth()/3)+1}`),
        [o, s] = (0, I.useState)(null),
        c = t.data ? ? [],
        l = new Date().getFullYear(),
        u = c.filter(e => !e.quarter || e.quarter === i && (e.year == null || e.year === l)),
        f = u.filter(e => e.status === `achieved` || e.progress_pct >= 100).length,
        p = u.length ? Math.round(u.reduce((e, t) => e + t.progress_pct, 0) / u.length) : 0,
        m = e => n.mutate(e.id, {
            onSuccess: () => r({
                variant: `success`,
                title: `OKR deleted`
            }),
            onError: e => r({
                variant: `error`,
                title: `Delete failed`,
                description: String(e)
            })
        });
    return (0, L.jsxs)(Mn, {
        id: `peo-${e}-okrs`,
        children: [(0, L.jsxs)(`div`, {
            className: `pxp-card`,
            children: [(0, L.jsxs)(`div`, {
                className: `pxp-card-title`,
                children: [`🎯 Culture OKRs `, (0, L.jsx)(`span`, {
                    style: {
                        fontSize: `11px`,
                        color: `var(--ink-muted)`,
                        fontWeight: 600
                    },
                    children: `objectives linked to culture values`
                })]
            }), (0, L.jsxs)(`div`, {
                style: {
                    display: `flex`,
                    alignItems: `center`,
                    justifyContent: `space-between`,
                    gap: 10,
                    flexWrap: `wrap`,
                    marginBottom: 10
                },
                children: [(0, L.jsxs)(`div`, {
                    className: `pxp-feed-tabs`,
                    style: {
                        margin: 0
                    },
                    children: [yi.map(e => (0, L.jsx)(`button`, {
                        type: `button`,
                        className: `pxp-ftab${i===e?` active`:``}`,
                        onClick: () => a(e),
                        children: e
                    }, e)), (0, L.jsx)(`span`, {
                        style: {
                            fontSize: `11.5px`,
                            color: `var(--ink-muted)`,
                            alignSelf: `center`,
                            marginLeft: 4
                        },
                        children: l
                    })]
                }), e === `admin` && (0, L.jsx)(`button`, {
                    type: `button`,
                    className: `btn bp bxs`,
                    onClick: () => s(`new`),
                    children: `＋ New OKR`
                })]
            }), (0, L.jsxs)(`div`, {
                className: `pxp-kpi-row k3`,
                style: {
                    marginBottom: 12
                },
                children: [(0, L.jsx)($, {
                    icon: `⏳`,
                    label: `Active`,
                    value: String(u.filter(e => e.status === `active`).length),
                    sub: `this quarter`,
                    color: `var(--accent)`,
                    iconBg: Q.accent
                }), (0, L.jsx)($, {
                    icon: `✅`,
                    label: `Achieved`,
                    value: String(f),
                    sub: `this quarter`,
                    color: `var(--success)`,
                    iconBg: Q.success
                }), (0, L.jsx)($, {
                    icon: `📈`,
                    label: `Avg Progress`,
                    value: `${p}%`,
                    sub: `across OKRs`,
                    color: `var(--accent-2)`,
                    iconBg: Q.accent2
                })]
            }), t.isLoading && (0, L.jsx)(`p`, {
                className: `pxp-kpi-sub`,
                children: `Loading OKRs…`
            }), !t.isLoading && u.length === 0 && (0, L.jsxs)(`p`, {
                className: `pxp-kpi-sub`,
                children: [`No OKRs for `, i, ` yet.`]
            }), u.map(t => (0, L.jsxs)(`div`, {
                className: `pxp-okr`,
                children: [(0, L.jsx)(wi, {
                    pct: Math.min(100, t.progress_pct),
                    size: 58,
                    val: `${Math.round(t.progress_pct)}%`,
                    color: t.status === `achieved` ? `var(--success)` : `var(--accent)`
                }), (0, L.jsxs)(`div`, {
                    className: `pxp-okr-body`,
                    children: [(0, L.jsx)(`div`, {
                        className: `pxp-okr-tt`,
                        children: t.title
                    }), (0, L.jsxs)(`div`, {
                        className: `pxp-okr-meta`,
                        children: [t.value_name && (0, L.jsxs)(`span`, {
                            className: `chip ci`,
                            children: [t.value_icon, ` `, t.value_name]
                        }), (0, L.jsxs)(`span`, {
                            children: [t.quarter ? ? `—`, ` `, t.year ? ? ``]
                        }), (0, L.jsxs)(`span`, {
                            children: [t.current_value ? ? 0, ` / `, t.target_value ? ? 0, ` `, t.target_type ? ? ``]
                        }), (0, L.jsx)(`span`, {
                            className: `chip ${t.status===`achieved`?`cp`:`cl`}`,
                            children: t.status
                        })]
                    })]
                }), e === `admin` && (0, L.jsxs)(`div`, {
                    style: {
                        display: `flex`,
                        gap: 6,
                        alignSelf: `center`
                    },
                    children: [(0, L.jsx)(`button`, {
                        type: `button`,
                        className: `btn bs bxs`,
                        onClick: () => s(t),
                        children: `Edit`
                    }), (0, L.jsx)(`button`, {
                        type: `button`,
                        className: `btn bs bxs`,
                        disabled: n.isPending,
                        onClick: () => m(t),
                        children: `🗑`
                    })]
                })]
            }, t.id))]
        }), o && (0, L.jsx)(bi, {
            okr: o,
            defaultQuarter: i,
            onClose: () => s(null)
        })]
    })
}
var Si = {
    up: [`Improving`, `var(--success)`],
    stable: [`Stable`, `var(--success)`],
    down: [`Declining`, `var(--danger)`]
};

function Ci({
    role: e
}) {
    let [t, n] = (0, I.useState)(30), r = st(t), i = nt(), a = Y(), o = lt(), s = ut(), c = dt(), l = ot(), [u, f] = (0, I.useState)(`company`), p = it(), m = at(), {
        toast: h
    } = d(), g = r.data, _ = (i.data ? .posts ? ? []).filter(e => e.type === `recognition`), v = (p.data ? ? []).map(e => ({
        name: e.name,
        n: e.points_received
    })).slice(0, 5), y = {};
    for (let e of _) e.badge_id && (y[e.badge_id] = (y[e.badge_id] ? ? 0) + 1);
    let b = {};
    for (let e of a.data ? ? []) b[e.id] = e;
    let x = Object.entries(y).map(([e, t]) => ({
            b: b[e],
            n: t
        })).filter(e => e.b).sort((e, t) => t.n - e.n),
        S = Math.max(1, ...x.map(e => e.n));
    return (0, L.jsxs)(Mn, {
        id: `peo-${e}-analytics`,
        children: [(0, L.jsxs)(`div`, {
            style: {
                display: `flex`,
                alignItems: `center`,
                justifyContent: `space-between`,
                gap: 10,
                flexWrap: `wrap`,
                marginBottom: 12
            },
            children: [(0, L.jsx)(`div`, {
                style: {
                    fontSize: `12.5px`,
                    color: `var(--ink-muted)`
                },
                children: `Engagement, recognition & rewards metrics`
            }), (0, L.jsxs)(`div`, {
                style: {
                    display: `flex`,
                    gap: 8
                },
                children: [(0, L.jsx)(`div`, {
                    className: `pxp-feed-tabs`,
                    style: {
                        margin: 0
                    },
                    children: [7, 30, 90].map(e => (0, L.jsxs)(`button`, {
                        type: `button`,
                        className: `pxp-ftab${t===e?` active`:``}`,
                        onClick: () => n(e),
                        children: [e, `d`]
                    }, e))
                }), (0, L.jsx)(`button`, {
                    type: `button`,
                    className: `btn bs bsm`,
                    disabled: !g,
                    onClick: () => {
                        let e = [`PeopleXP analytics,last ${t} days`, ``, `Metric,Value`, `Total posts,${g?.posts_in_period??0}`, `Recognitions,${g?.recognitions_in_period??0}`, `Active users,${g?.active_users_in_period??0} of ${g?.total_members??0}`, `Points distributed,${g?.points_distributed_in_period??0}`, ``, `Top recognized (all-time),Points`, ...v.map(e => [_i(e.name), e.n].join(`,`)), ``, `Top recognizers (all-time),Given`, ...(m.data ? ? []).map(e => [_i(e.name), e.recognitions_given].join(`,`))],
                            n = URL.createObjectURL(new Blob([e.join(`
`)], {
                                type: `text/csv;charset=utf-8`
                            })),
                            r = document.createElement(`a`);
                        r.href = n, r.download = `peoplexp-analytics-${t}d.csv`, r.click(), URL.revokeObjectURL(n), h({
                            variant: `success`,
                            title: `Analytics exported`
                        })
                    },
                    children: `⬇ Export CSV`
                })]
            })]
        }), (0, L.jsxs)(`div`, {
            className: `pxp-kpi-row k4`,
            children: [(0, L.jsx)($, {
                icon: `📝`,
                label: `Total Posts`,
                value: String(g ? .posts_in_period ? ? `—`),
                sub: `last ${g?.period_days??30}d`,
                color: `var(--accent)`,
                iconBg: Q.accent
            }), (0, L.jsx)($, {
                icon: `🏅`,
                label: `Recognitions`,
                value: String(g ? .recognitions_in_period ? ? `—`),
                sub: `${g?.total_recognitions_all_time??0} all-time`,
                color: `var(--warning)`,
                iconBg: Q.warning
            }), (0, L.jsx)($, {
                icon: `👥`,
                label: `Active Users`,
                value: String(g ? .active_users_in_period ? ? `—`),
                sub: `of ${g?.total_members??0} members`,
                color: `var(--success)`,
                iconBg: Q.success
            }), (0, L.jsx)($, {
                icon: `★`,
                label: `Points Distributed`,
                value: (g ? .points_distributed_in_period ? ? 0).toLocaleString(`en-IN`),
                sub: `last ${g?.period_days??30}d`,
                color: `var(--accent-2)`,
                iconBg: Q.accent2
            })]
        }), (g ? .ai_activity ? .nudges ? ? 0) > 0 && (0, L.jsxs)(`div`, {
            className: `pxp-ai`,
            children: [(0, L.jsx)(`div`, {
                className: `pxp-ai-icon`,
                children: `✦`
            }), (0, L.jsxs)(`div`, {
                className: `pxp-ai-body`,
                children: [(0, L.jsxs)(`div`, {
                    className: `pxp-ai-label`,
                    children: [`AI activity · last `, g ? .ai_activity ? .days ? ? t, ` days`]
                }), (0, L.jsxs)(`div`, {
                    className: `pxp-ai-text`,
                    children: [(0, L.jsx)(`b`, {
                        children: g ? .ai_activity ? .nudges ? ? 0
                    }), ` smart nudge`, (g ? .ai_activity ? .nudges ? ? 0) === 1 ? `` : `s`, ` generated`, (g ? .ai_activity ? .nudges_acted ? ? 0) > 0 ? (0, L.jsxs)(L.Fragment, {
                        children: [` · `, (0, L.jsx)(`b`, {
                            children: g ? .ai_activity ? .nudges_acted
                        }), ` acted on`]
                    }) : null, ` to prompt timely recognition.`]
                })]
            })]
        }), (0, L.jsxs)(`div`, {
            className: `pxp-card`,
            children: [(0, L.jsxs)(`div`, {
                className: `pxp-card-title`,
                children: [`💗 Pulse · Team Vibe`, (0, L.jsxs)(`span`, {
                    className: `pxp-feed-tabs`,
                    style: {
                        marginLeft: 12
                    },
                    children: [(0, L.jsx)(`button`, {
                        type: `button`,
                        className: `pxp-ftab${u===`company`?` active`:``}`,
                        onClick: () => f(`company`),
                        children: `Company`
                    }), (0, L.jsx)(`button`, {
                        type: `button`,
                        className: `pxp-ftab${u===`department`?` active`:``}`,
                        onClick: () => f(`department`),
                        children: `By Department`
                    })]
                }), (0, L.jsx)(`button`, {
                    type: `button`,
                    className: `btn bs bxs`,
                    style: {
                        marginLeft: `auto`
                    },
                    disabled: c.isPending,
                    onClick: () => c.mutate(),
                    children: c.isPending ? `✦ Summarising…` : `✦ AI Summary`
                })]
            }), l.data && (0, L.jsxs)(`div`, {
                style: {
                    fontSize: `11.5px`,
                    color: `var(--ink-muted)`,
                    marginBottom: 10
                },
                children: [`7-day · `, l.data.positive_pct_7d, `% positive · `, l.data.participants, ` of `, l.data.members, ` participating ·`, ` `, (0, L.jsx)(`span`, {
                    style: {
                        color: (Si[l.data.trend] ? ? [``, `var(--success)`])[1],
                        fontWeight: 700
                    },
                    children: (Si[l.data.trend] ? ? [l.data.trend])[0]
                })]
            }), c.data && (0, L.jsxs)(`div`, {
                className: `pxp-ai`,
                style: {
                    margin: `4px 0 12px`
                },
                children: [(0, L.jsx)(`div`, {
                    className: `pxp-ai-icon`,
                    children: `✦`
                }), (0, L.jsxs)(`div`, {
                    className: `pxp-ai-body`,
                    children: [(0, L.jsxs)(`div`, {
                        className: `pxp-ai-label`,
                        children: [`AI · Team sentiment `, c.data.trend ? `· ${c.data.trend}` : ``]
                    }), (0, L.jsxs)(`div`, {
                        className: `pxp-ai-text`,
                        children: [c.data.summary, c.data.action_recommended ? ` Tip: ${c.data.action_recommended}` : ``]
                    })]
                })]
            }), u === `company` ? (0, L.jsxs)(L.Fragment, {
                children: [(() => {
                    let e = o.data ? ? [];
                    if (e.length < 2 || !e.some(e => e.total > 0)) return null;
                    let t = e.map(e => e.positive_pct),
                        n = Math.min(...t) - 6,
                        r = Math.max(...t) + 6,
                        i = t.map((e, i) => [i / (t.length - 1) * 520, 64 - (e - n) / (r - n) * 64]),
                        a = i.map((e, t) => `${t?`L`:`M`}${e[0].toFixed(1)} ${e[1].toFixed(1)}`).join(` `);
                    return (0, L.jsxs)(L.Fragment, {
                        children: [(0, L.jsx)(`div`, {
                            style: {
                                fontSize: `10.5px`,
                                fontWeight: 800,
                                color: `var(--ink-subtle)`,
                                textTransform: `uppercase`,
                                letterSpacing: `.06em`,
                                marginBottom: 4
                            },
                            children: `% positive · 7-day trend`
                        }), (0, L.jsxs)(`svg`, {
                            viewBox: `0 0 520 64`,
                            preserveAspectRatio: `none`,
                            style: {
                                width: `100%`,
                                height: 60,
                                marginBottom: 14
                            },
                            children: [(0, L.jsx)(`path`, {
                                d: `${a} L520 64 L0 64 Z`,
                                fill: `rgba(91,91,255,.10)`
                            }), (0, L.jsx)(`path`, {
                                d: a,
                                fill: `none`,
                                stroke: `var(--accent)`,
                                strokeWidth: `2.5`,
                                strokeLinecap: `round`
                            }), i.map((e, t) => (0, L.jsx)(`circle`, {
                                cx: e[0].toFixed(1),
                                cy: e[1].toFixed(1),
                                r: 3,
                                fill: `var(--accent)`
                            }, t))]
                        })]
                    })
                })(), (0, L.jsx)(`div`, {
                    style: {
                        display: `flex`,
                        alignItems: `flex-end`,
                        gap: 10,
                        height: 120,
                        padding: `8px 0`
                    },
                    children: (o.data ? ? []).map(e => {
                        let t = [
                                [e.great, `#16a34a`],
                                [e.good, `#5b5bff`],
                                [e.okay, `#f59e0b`],
                                [e.stressed, `#f97316`],
                                [e.burnt_out, `#ef4444`]
                            ],
                            n = Math.max(1, e.total);
                        return (0, L.jsxs)(`div`, {
                            style: {
                                flex: 1,
                                display: `flex`,
                                flexDirection: `column`,
                                alignItems: `center`,
                                gap: 4
                            },
                            children: [(0, L.jsx)(`div`, {
                                style: {
                                    width: `70%`,
                                    height: 88,
                                    display: `flex`,
                                    flexDirection: `column-reverse`,
                                    borderRadius: 6,
                                    overflow: `hidden`,
                                    background: `var(--glass)`
                                },
                                children: t.map(([e, t], r) => e > 0 && (0, L.jsx)(`div`, {
                                    style: {
                                        height: `${e/n*100}%`,
                                        background: t
                                    }
                                }, r))
                            }), (0, L.jsx)(`span`, {
                                style: {
                                    fontSize: `10px`,
                                    color: `var(--ink-subtle)`
                                },
                                children: e.label
                            })]
                        }, e.label)
                    })
                }), (0, L.jsx)(`div`, {
                    style: {
                        display: `flex`,
                        gap: 12,
                        flexWrap: `wrap`,
                        fontSize: `10.5px`,
                        color: `var(--ink-muted)`
                    },
                    children: [
                        [`Great`, `#16a34a`],
                        [`Good`, `#5b5bff`],
                        [`Okay`, `#f59e0b`],
                        [`Stressed`, `#f97316`],
                        [`Burnt`, `#ef4444`]
                    ].map(([e, t]) => (0, L.jsxs)(`span`, {
                        style: {
                            display: `inline-flex`,
                            alignItems: `center`,
                            gap: 4
                        },
                        children: [(0, L.jsx)(`i`, {
                            style: {
                                width: 8,
                                height: 8,
                                borderRadius: 2,
                                background: t,
                                display: `inline-block`
                            }
                        }), e]
                    }, e))
                })]
            }) : (0, L.jsxs)(`div`, {
                style: {
                    padding: `4px 0`
                },
                children: [s.isLoading && (0, L.jsx)(`p`, {
                    className: `pxp-kpi-sub`,
                    children: `Loading…`
                }), s.data && s.data.length === 0 && (0, L.jsx)(`p`, {
                    className: `pxp-kpi-sub`,
                    children: `No vibe data by department yet.`
                }), (s.data ? ? []).map(e => (0, L.jsxs)(`div`, {
                    className: `pxp-bar-row`,
                    children: [(0, L.jsx)(`span`, {
                        className: `pxp-bar-lbl`,
                        children: e.department
                    }), (0, L.jsx)(`span`, {
                        className: `pxp-bar-track`,
                        children: (0, L.jsx)(`span`, {
                            className: `pxp-bar-fill`,
                            style: {
                                width: `${e.positive_pct}%`,
                                background: e.positive_pct >= 60 ? `#16a34a` : e.positive_pct >= 40 ? `#f59e0b` : `#ef4444`
                            }
                        })
                    }), (0, L.jsxs)(`span`, {
                        className: `pxp-bar-val`,
                        children: [e.positive_pct, `% positive`]
                    })]
                }, e.department))]
            })]
        }), (0, L.jsxs)(`div`, {
            className: `pxp-hub`,
            children: [(0, L.jsxs)(`div`, {
                className: `pxp-hub-main`,
                children: [(0, L.jsx)(`div`, {
                    className: `pxp-card`,
                    children: (() => {
                        let e = (g ? .engagement_trend ? ? []).map(e => e.score),
                            t = e.length ? e[e.length - 1] : 0,
                            n = e.length >= 2 && e.some(e => e > 0),
                            r = Math.min(...e) - 3,
                            i = Math.max(...e) + 2,
                            a = e.map((t, n) => [n / (e.length - 1) * 520, 90 - (t - r) / (i - r) * 90]).map((e, t) => `${t?`L`:`M`}${e[0].toFixed(1)} ${e[1].toFixed(1)}`).join(` `),
                            o = `${a} L520 90 L0 90 Z`;
                        return (0, L.jsxs)(L.Fragment, {
                            children: [(0, L.jsxs)(`div`, {
                                className: `pxp-card-title`,
                                children: [`📈 Engagement Trend `, (0, L.jsxs)(`span`, {
                                    className: `pxp-kpi-sub`,
                                    style: {
                                        marginLeft: 6
                                    },
                                    children: [e.length, ` month`, e.length === 1 ? `` : `s`, ` · now `, t]
                                })]
                            }), n ? (0, L.jsxs)(`svg`, {
                                viewBox: `0 0 520 90`,
                                preserveAspectRatio: `none`,
                                style: {
                                    width: `100%`,
                                    height: 90
                                },
                                children: [(0, L.jsx)(`path`, {
                                    d: o,
                                    fill: `rgba(91,91,255,.10)`
                                }), (0, L.jsx)(`path`, {
                                    d: a,
                                    fill: `none`,
                                    stroke: `var(--accent)`,
                                    strokeWidth: `2.5`,
                                    strokeLinecap: `round`
                                })]
                            }) : (0, L.jsx)(`p`, {
                                className: `pxp-kpi-sub`,
                                children: `Not enough activity yet to chart a trend.`
                            })]
                        })
                    })()
                }), (0, L.jsxs)(`div`, {
                    className: `pxp-card`,
                    children: [(0, L.jsx)(`div`, {
                        className: `pxp-card-title`,
                        children: `🏅 Badge Distribution`
                    }), x.length === 0 && (0, L.jsx)(`p`, {
                        className: `pxp-kpi-sub`,
                        children: `No badge awards yet.`
                    }), x.map(({
                        b: e,
                        n: t
                    }) => (0, L.jsxs)(`div`, {
                        className: `pxp-bar-row`,
                        children: [(0, L.jsxs)(`span`, {
                            className: `pxp-bar-lbl`,
                            children: [e.icon, ` `, e.name]
                        }), (0, L.jsx)(`span`, {
                            className: `pxp-bar-track`,
                            children: (0, L.jsx)(`span`, {
                                className: `pxp-bar-fill`,
                                style: {
                                    width: `${t/S*100}%`
                                }
                            })
                        }), (0, L.jsx)(`span`, {
                            className: `pxp-bar-val`,
                            children: t
                        })]
                    }, e.id))]
                })]
            }), (0, L.jsxs)(`div`, {
                className: `pxp-hub-side`,
                children: [(0, L.jsx)(Rr, {
                    title: `🏆 Top Recognized`,
                    head: `Points`,
                    rows: v
                }), (0, L.jsxs)(`div`, {
                    className: `pxp-card`,
                    children: [(0, L.jsx)(`div`, {
                        className: `pxp-card-title`,
                        children: `🎖️ Top Recognizers`
                    }), (m.data ? ? []).length === 0 && (0, L.jsx)(`p`, {
                        className: `pxp-kpi-sub`,
                        children: `No recognitions given yet.`
                    }), (m.data ? ? []).slice(0, 5).map((e, t, n) => (0, L.jsxs)(`div`, {
                        className: `pxp-bar-row`,
                        children: [(0, L.jsx)(`span`, {
                            className: `pxp-bar-lbl`,
                            children: e.name
                        }), (0, L.jsx)(`span`, {
                            className: `pxp-bar-track`,
                            children: (0, L.jsx)(`span`, {
                                className: `pxp-bar-fill`,
                                style: {
                                    width: `${Math.round(e.recognitions_given/Math.max(1,n[0].recognitions_given)*100)}%`
                                }
                            })
                        }), (0, L.jsx)(`span`, {
                            className: `pxp-bar-val`,
                            children: e.recognitions_given
                        })]
                    }, `${e.name}-${t}`))]
                })]
            })]
        })]
    })
}

function wi({
    pct: e,
    size: t,
    val: n,
    sub: r,
    color: i
}) {
    let a = t / 2 - 6,
        o = 2 * Math.PI * a,
        s = o * (1 - e / 100);
    return (0, L.jsxs)(`div`, {
        style: {
            position: `relative`,
            width: t,
            height: t
        },
        children: [(0, L.jsxs)(`svg`, {
            width: t,
            height: t,
            viewBox: `0 0 ${t} ${t}`,
            style: {
                flexShrink: 0
            },
            children: [(0, L.jsx)(`circle`, {
                cx: t / 2,
                cy: t / 2,
                r: a,
                fill: `none`,
                stroke: `rgba(127,127,160,.18)`,
                strokeWidth: 6
            }), (0, L.jsx)(`circle`, {
                cx: t / 2,
                cy: t / 2,
                r: a,
                fill: `none`,
                stroke: i,
                strokeWidth: 6,
                strokeLinecap: `round`,
                strokeDasharray: o.toFixed(1),
                strokeDashoffset: s.toFixed(1),
                transform: `rotate(-90 ${t/2} ${t/2})`
            })]
        }), (0, L.jsxs)(`div`, {
            style: {
                position: `absolute`,
                inset: 0,
                display: `flex`,
                flexDirection: `column`,
                alignItems: `center`,
                justifyContent: `center`
            },
            children: [(0, L.jsx)(`div`, {
                style: {
                    fontSize: t > 90 ? 22 : 15,
                    fontWeight: 800,
                    lineHeight: 1,
                    color: i
                },
                children: n
            }), r && (0, L.jsx)(`div`, {
                style: {
                    fontSize: 9,
                    color: `var(--ink-muted)`,
                    fontWeight: 600
                },
                children: r
            })]
        })]
    })
}
var Ti = e => e === `HIGH` ? `ca` : e === `MEDIUM` ? `cl` : `ci`;

function Ei({
    role: e
}) {
    let t = nt(),
        n = Ze(),
        r = (t.data ? .posts ? ? []).filter(e => e.type === `recognition`),
        i = n.data ? .id,
        a = r.filter(e => e.recipient_id === i).length,
        o = r.filter(e => e.user_id === i).length,
        s = Ct().data ? ? [],
        c = s.filter(e => e.action_label);
    return (0, L.jsxs)(Mn, {
        id: `peo-${e}-insights`,
        children: [(0, L.jsxs)(`div`, {
            className: `pxp-card`,
            children: [(0, L.jsx)(`div`, {
                className: `pxp-card-title`,
                children: `📊 My Culture Insights`
            }), (0, L.jsxs)(`div`, {
                style: {
                    display: `flex`,
                    alignItems: `center`,
                    gap: 20,
                    flexWrap: `wrap`
                },
                children: [(0, L.jsxs)(`div`, {
                    style: {
                        display: `flex`,
                        flexDirection: `column`,
                        alignItems: `center`,
                        gap: 6
                    },
                    children: [(0, L.jsx)(wi, {
                        pct: 73,
                        size: 108,
                        val: `73`,
                        sub: `/100`,
                        color: `var(--success)`
                    }), (0, L.jsx)(`div`, {
                        style: {
                            fontSize: 11.5,
                            fontWeight: 700,
                            color: `var(--success)`
                        },
                        children: `🟢 Great engagement`
                    })]
                }), (0, L.jsxs)(`div`, {
                    style: {
                        flex: 1,
                        minWidth: 200,
                        display: `grid`,
                        gridTemplateColumns: `1fr 1fr`,
                        gap: 10
                    },
                    children: [(0, L.jsxs)(`div`, {
                        className: `pxp-mini-tile`,
                        children: [(0, L.jsx)(`div`, {
                            className: `pxp-mini-val`,
                            children: o
                        }), (0, L.jsx)(`div`, {
                            className: `pxp-mini-lbl`,
                            children: `Recognitions Sent`
                        })]
                    }), (0, L.jsxs)(`div`, {
                        className: `pxp-mini-tile`,
                        children: [(0, L.jsx)(`div`, {
                            className: `pxp-mini-val`,
                            children: a
                        }), (0, L.jsx)(`div`, {
                            className: `pxp-mini-lbl`,
                            children: `Received`
                        })]
                    }), (0, L.jsxs)(`div`, {
                        className: `pxp-mini-tile`,
                        children: [(0, L.jsx)(`div`, {
                            className: `pxp-mini-val`,
                            style: {
                                fontSize: 14,
                                color: `var(--accent)`
                            },
                            children: `🎯 Ownership`
                        }), (0, L.jsx)(`div`, {
                            className: `pxp-mini-lbl`,
                            children: `Most Recognized`
                        })]
                    }), (0, L.jsxs)(`div`, {
                        className: `pxp-mini-tile`,
                        children: [(0, L.jsx)(`div`, {
                            className: `pxp-mini-val`,
                            style: {
                                fontSize: 14,
                                color: `var(--warning)`
                            },
                            children: `💎 Excellence`
                        }), (0, L.jsx)(`div`, {
                            className: `pxp-mini-lbl`,
                            children: `Needs Attention`
                        })]
                    })]
                })]
            })]
        }), (0, L.jsxs)(`div`, {
            className: `pxp-ai`,
            children: [(0, L.jsx)(`div`, {
                className: `pxp-ai-icon`,
                children: `✦`
            }), (0, L.jsxs)(`div`, {
                className: `pxp-ai-body`,
                children: [(0, L.jsx)(`div`, {
                    className: `pxp-ai-label`,
                    children: `AI · Your culture impact`
                }), (0, L.jsxs)(`div`, {
                    className: `pxp-ai-text`,
                    children: [`You're a `, (0, L.jsx)(`b`, {
                        children: `net giver`
                    }), ` — `, o, ` sent vs `, a, ` received, mostly tagged `, (0, L.jsx)(`b`, {
                        children: `Ownership`
                    }), `. Tip: recognising someone for `, (0, L.jsx)(`b`, {
                        children: `Excellence`
                    }), ` would round out your impact.`]
                })]
            })]
        }), (0, L.jsxs)(`div`, {
            className: `pxp-hub`,
            children: [(0, L.jsx)(`div`, {
                className: `pxp-hub-main`,
                children: (0, L.jsxs)(`div`, {
                    className: `pxp-card`,
                    children: [(0, L.jsxs)(`div`, {
                        className: `pxp-card-title`,
                        children: [`✦ AI Coaching Tips `, (0, L.jsx)(`span`, {
                            style: {
                                fontSize: 11,
                                color: `var(--ink-muted)`
                            },
                            children: `this week`
                        })]
                    }), s.length === 0 && (0, L.jsx)(`p`, {
                        className: `pxp-kpi-sub`,
                        children: `No coaching tips right now — you're on track 🎉`
                    }), s.map((e, t) => {
                        let n = (e.priority ? ? `low`).toUpperCase();
                        return (0, L.jsxs)(`div`, {
                            className: `pxp-set-row`,
                            children: [(0, L.jsxs)(`div`, {
                                style: {
                                    flex: 1
                                },
                                children: [(0, L.jsx)(`div`, {
                                    className: `pxp-set-lbl`,
                                    children: e.title
                                }), (0, L.jsx)(`div`, {
                                    className: `pxp-set-hint`,
                                    children: e.body
                                })]
                            }), (0, L.jsx)(`span`, {
                                className: `chip ${Ti(n)}`,
                                children: n
                            })]
                        }, e.title ? ? t)
                    })]
                })
            }), (0, L.jsx)(`div`, {
                className: `pxp-hub-side`,
                children: (0, L.jsxs)(`div`, {
                    className: `pxp-card`,
                    children: [(0, L.jsxs)(`div`, {
                        className: `pxp-card-title`,
                        children: [`⚡ Action Suggestions `, (0, L.jsx)(`span`, {
                            className: `chip cl`,
                            children: c.length
                        })]
                    }), c.length === 0 && (0, L.jsx)(`p`, {
                        className: `pxp-kpi-sub`,
                        children: `No actions pending.`
                    }), c.map((e, t) => {
                        let n = (e.priority ? ? `low`).toUpperCase();
                        return (0, L.jsxs)(`div`, {
                            className: `pxp-set-row`,
                            children: [(0, L.jsxs)(`div`, {
                                style: {
                                    flex: 1
                                },
                                children: [(0, L.jsx)(`div`, {
                                    className: `pxp-set-lbl`,
                                    children: e.action_label
                                }), (0, L.jsx)(`div`, {
                                    className: `pxp-set-hint`,
                                    children: e.body
                                })]
                            }), (0, L.jsx)(`span`, {
                                className: `chip ${Ti(n)}`,
                                children: n
                            })]
                        }, e.title ? ? t)
                    })]
                })
            })]
        })]
    })
}
var Di = [
    [`wallet`, `💳 My Wallet`],
    [`profile`, `🙋 My Profile`],
    [`badges`, `🏅 My Badges`]
];

function Oi({
    role: e
}) {
    let t = Ze(),
        n = rt(),
        r = Y(),
        i = It(),
        a = tn(),
        o = nn(),
        s = nt(),
        c = n.data ? .balance ? ? 0,
        [l, u] = (0, I.useState)(`wallet`),
        [d, f] = (0, I.useState)(null),
        p = t.data ? .id,
        m = s.data ? .posts ? ? [],
        h = m.filter(e => e.type === `recognition` && e.user_id === p).length,
        g = m.filter(e => e.recipient_id === p).length,
        _ = m.filter(e => e.user_id === p).length;
    return (0, L.jsxs)(Mn, {
        id: `peo-${e}-me`,
        children: [(0, L.jsx)(`div`, {
            className: `pxp-subrow`,
            children: Di.map(([e, t]) => (0, L.jsx)(`button`, {
                type: `button`,
                className: `pxp-stab${l===e?` active`:``}`,
                onClick: () => u(e),
                children: t
            }, e))
        }), (0, L.jsxs)(`div`, {
            className: `pxp-pane`,
            children: [l === `wallet` && (0, L.jsxs)(L.Fragment, {
                children: [(0, L.jsxs)(`div`, {
                    className: `pxp-kpi-row k4`,
                    children: [(0, L.jsx)($, {
                        icon: `★`,
                        label: `Current Balance`,
                        value: c.toLocaleString(`en-IN`),
                        sub: `pts`,
                        color: `var(--warning)`,
                        iconBg: Q.warning
                    }), (0, L.jsx)($, {
                        icon: `📈`,
                        label: `Lifetime Earned`,
                        value: (n.data ? .lifetime_earned ? ? 0).toLocaleString(`en-IN`),
                        sub: `pts`,
                        color: `var(--success)`,
                        iconBg: Q.success
                    }), (0, L.jsx)($, {
                        icon: `🎁`,
                        label: `Redeemed`,
                        value: (n.data ? .lifetime_redeemed ? ? 0).toLocaleString(`en-IN`),
                        sub: `pts`,
                        color: `var(--accent-2)`,
                        iconBg: Q.accent2
                    }), (0, L.jsx)($, {
                        icon: `⏳`,
                        label: `Expired`,
                        value: (n.data ? .lifetime_expired ? ? 0).toLocaleString(`en-IN`),
                        sub: `pts`,
                        iconBg: Q.neutral
                    })]
                }), (0, L.jsx)(Vr, {
                    style: {
                        marginTop: 12
                    }
                }), (0, L.jsxs)(`div`, {
                    style: {
                        display: `grid`,
                        gridTemplateColumns: `repeat(auto-fit, minmax(320px, 1fr))`,
                        gap: 12,
                        marginTop: 12
                    },
                    children: [(0, L.jsxs)(`div`, {
                        className: `pxp-card`,
                        children: [(0, L.jsx)(`div`, {
                            className: `pxp-card-title`,
                            children: `🧾 Purchase History`
                        }), (0, L.jsxs)(`div`, {
                            style: {
                                maxHeight: 260,
                                overflowY: `auto`
                            },
                            children: [a.isLoading && (0, L.jsx)(`p`, {
                                className: `pxp-kpi-sub`,
                                children: `Loading…`
                            }), a.data && a.data.length === 0 && (0, L.jsx)(`p`, {
                                className: `pxp-kpi-sub`,
                                children: `No point purchases yet.`
                            }), (a.data ? ? []).map(e => (0, L.jsxs)(`div`, {
                                className: `pxp-set-row`,
                                children: [(0, L.jsxs)(`span`, {
                                    style: {
                                        flex: 1
                                    },
                                    className: `pxp-set-lbl`,
                                    children: [`₹`, e.amount_inr.toLocaleString(`en-IN`), ` `, (0, L.jsx)(`span`, {
                                        className: `pxp-tier`,
                                        children: e.status
                                    }), ` `, (0, L.jsx)(`span`, {
                                        className: `pxp-kpi-sub`,
                                        children: Fr(e.created_at)
                                    })]
                                }), (0, L.jsxs)(`b`, {
                                    children: [`+`, e.points_credited.toLocaleString(`en-IN`), ` pts`]
                                })]
                            }, e.id))]
                        })]
                    }), (0, L.jsxs)(`div`, {
                        className: `pxp-card`,
                        children: [(0, L.jsx)(`div`, {
                            className: `pxp-card-title`,
                            children: `🕐 Transaction History`
                        }), (0, L.jsxs)(`div`, {
                            style: {
                                maxHeight: 260,
                                overflowY: `auto`
                            },
                            children: [o.isLoading && (0, L.jsx)(`p`, {
                                className: `pxp-kpi-sub`,
                                children: `Loading…`
                            }), o.data && o.data.length === 0 && (0, L.jsx)(`p`, {
                                className: `pxp-kpi-sub`,
                                children: `No wallet activity yet.`
                            }), (o.data ? ? []).map(e => (0, L.jsxs)(`div`, {
                                className: `pxp-set-row`,
                                children: [(0, L.jsxs)(`span`, {
                                    style: {
                                        flex: 1
                                    },
                                    className: `pxp-set-lbl`,
                                    children: [e.description || e.type, ` `, (0, L.jsx)(`span`, {
                                        className: `pxp-kpi-sub`,
                                        children: Fr(e.created_at)
                                    })]
                                }), (0, L.jsxs)(`span`, {
                                    style: {
                                        textAlign: `right`
                                    },
                                    children: [(0, L.jsxs)(`b`, {
                                        style: {
                                            color: e.amount >= 0 ? `var(--success)` : `var(--danger)`
                                        },
                                        children: [e.amount >= 0 ? `+` : `−`, Math.abs(e.amount).toLocaleString(`en-IN`), ` pts`]
                                    }), e.running_balance != null && (0, L.jsxs)(`span`, {
                                        className: `pxp-kpi-sub`,
                                        style: {
                                            display: `block`
                                        },
                                        children: [`bal `, e.running_balance.toLocaleString(`en-IN`)]
                                    })]
                                })]
                            }, e.id))]
                        })]
                    })]
                }), (0, L.jsxs)(`div`, {
                    className: `pxp-card`,
                    style: {
                        marginTop: 12
                    },
                    children: [(0, L.jsx)(`div`, {
                        className: `pxp-card-title`,
                        children: `🎁 Redemption History`
                    }), (0, L.jsxs)(`div`, {
                        style: {
                            maxHeight: 260,
                            overflowY: `auto`
                        },
                        children: [i.isLoading && (0, L.jsx)(`p`, {
                            className: `pxp-kpi-sub`,
                            children: `Loading…`
                        }), i.data && i.data.length === 0 && (0, L.jsx)(`p`, {
                            className: `pxp-kpi-sub`,
                            children: `No redemptions yet.`
                        }), (0, L.jsx)(`style`, {
                            children: ti
                        }), (i.data ? ? []).map(e => (0, L.jsx)(ii, {
                            order: e,
                            onOpen: f
                        }, e.id))]
                    })]
                })]
            }), l === `profile` && (0, L.jsxs)(`div`, {
                className: `pxp-card`,
                children: [(0, L.jsx)(`div`, {
                    className: `pxp-card-title`,
                    children: `🙋 My Profile`
                }), (0, L.jsxs)(`div`, {
                    style: {
                        display: `flex`,
                        alignItems: `center`,
                        gap: 14,
                        marginBottom: 12
                    },
                    children: [(0, L.jsx)(`div`, {
                        className: `pxp-av`,
                        children: Pr(t.data ? .name ? ? `?`)
                    }), (0, L.jsxs)(`div`, {
                        children: [(0, L.jsx)(`div`, {
                            style: {
                                fontSize: 15,
                                fontWeight: 800
                            },
                            children: t.data ? .name ? ? `—`
                        }), (0, L.jsx)(`div`, {
                            style: {
                                fontSize: 12,
                                color: `var(--ink-muted)`
                            },
                            children: t.data ? .email
                        }), (0, L.jsx)(`span`, {
                            className: `pxp-tier`,
                            style: {
                                marginTop: 4,
                                display: `inline-block`
                            },
                            children: t.data ? .role
                        })]
                    })]
                }), (0, L.jsxs)(`div`, {
                    className: `pxp-kpi-row k4`,
                    children: [(0, L.jsxs)(`div`, {
                        className: `pxp-mini-tile`,
                        children: [(0, L.jsx)(`div`, {
                            className: `pxp-mini-val`,
                            style: {
                                color: `var(--warning)`
                            },
                            children: c.toLocaleString(`en-IN`)
                        }), (0, L.jsx)(`div`, {
                            className: `pxp-mini-lbl`,
                            children: `My Points`
                        })]
                    }), (0, L.jsxs)(`div`, {
                        className: `pxp-mini-tile`,
                        children: [(0, L.jsx)(`div`, {
                            className: `pxp-mini-val`,
                            children: g
                        }), (0, L.jsx)(`div`, {
                            className: `pxp-mini-lbl`,
                            children: `Received`
                        })]
                    }), (0, L.jsxs)(`div`, {
                        className: `pxp-mini-tile`,
                        children: [(0, L.jsx)(`div`, {
                            className: `pxp-mini-val`,
                            children: h
                        }), (0, L.jsx)(`div`, {
                            className: `pxp-mini-lbl`,
                            children: `Given`
                        })]
                    }), (0, L.jsxs)(`div`, {
                        className: `pxp-mini-tile`,
                        children: [(0, L.jsx)(`div`, {
                            className: `pxp-mini-val`,
                            children: _
                        }), (0, L.jsx)(`div`, {
                            className: `pxp-mini-lbl`,
                            children: `Posts`
                        })]
                    })]
                })]
            }), l === `badges` && (0, L.jsxs)(`div`, {
                className: `pxp-card`,
                children: [(0, L.jsxs)(`div`, {
                    className: `pxp-card-title`,
                    children: [`🏅 My Badges `, (0, L.jsxs)(`span`, {
                        className: `pxp-kpi-sub`,
                        style: {
                            marginLeft: 6
                        },
                        children: [r.data ? .length ? ? 0, ` available`]
                    })]
                }), (0, L.jsx)(`div`, {
                    className: `pxp-grid`,
                    children: r.data ? .map(e => (0, L.jsxs)(`div`, {
                        className: `pxp-bcard`,
                        children: [(0, L.jsx)(`div`, {
                            className: `pxp-bcard-emo`,
                            children: e.icon || `🏅`
                        }), (0, L.jsx)(`div`, {
                            className: `pxp-bcard-name`,
                            children: e.name
                        }), e.description && (0, L.jsx)(`div`, {
                            className: `pxp-bcard-desc`,
                            children: e.description
                        }), (0, L.jsxs)(`div`, {
                            className: `pxp-bcard-foot`,
                            children: [(0, L.jsxs)(`span`, {
                                className: `pxp-pts`,
                                children: [e.points, ` pts`]
                            }), (0, L.jsx)(`span`, {
                                className: `pxp-tier`,
                                children: e.category
                            })]
                        })]
                    }, e.id))
                })]
            })]
        }), (0, L.jsx)(or, {
            orderId: d,
            onClose: () => f(null)
        })]
    })
}

function ki({
    role: e
}) {
    let t = kt();
    return (0, L.jsx)(Mn, {
        id: `peo-${e}-directory`,
        children: (0, L.jsxs)(`div`, {
            className: `pxp-card`,
            children: [(0, L.jsxs)(`div`, {
                className: `pxp-card-title`,
                children: [`👥 Team Directory `, (0, L.jsxs)(`span`, {
                    className: `pxp-kpi-sub`,
                    style: {
                        marginLeft: 6
                    },
                    children: [t.data ? .length ? ? 0, ` members`]
                })]
            }), t.isLoading && (0, L.jsx)(`p`, {
                className: `pxp-kpi-sub`,
                children: `Loading…`
            }), (0, L.jsxs)(`table`, {
                className: `pxp-tbl`,
                children: [(0, L.jsx)(`thead`, {
                    children: (0, L.jsxs)(`tr`, {
                        children: [(0, L.jsx)(`th`, {
                            children: `Employee`
                        }), (0, L.jsx)(`th`, {
                            children: `Email`
                        }), (0, L.jsx)(`th`, {
                            children: `Role`
                        })]
                    })
                }), (0, L.jsx)(`tbody`, {
                    children: t.data ? .map(e => (0, L.jsxs)(`tr`, {
                        children: [(0, L.jsx)(`td`, {
                            children: (0, L.jsxs)(`div`, {
                                style: {
                                    display: `flex`,
                                    alignItems: `center`,
                                    gap: 8
                                },
                                children: [(0, L.jsx)(`div`, {
                                    className: `pxp-av sm`,
                                    children: Pr(e.name)
                                }), e.name]
                            })
                        }), (0, L.jsx)(`td`, {
                            children: e.email
                        }), (0, L.jsx)(`td`, {
                            children: (0, L.jsx)(`span`, {
                                className: `pxp-tier`,
                                children: e.role
                            })
                        })]
                    }, e.id))
                })]
            }), t.data && t.data.length === 0 && (0, L.jsx)(`p`, {
                className: `pxp-kpi-sub`,
                children: `No team members found.`
            })]
        })
    })
}

function Ai({
    title: e,
    icon: t,
    items: n,
    empty: r,
    accent: i
}) {
    return (0, L.jsxs)(`div`, {
        className: `pxp-card`,
        children: [(0, L.jsxs)(`div`, {
            className: `pxp-card-title`,
            children: [t, ` `, e]
        }), n.length === 0 ? (0, L.jsx)(`p`, {
            className: `pxp-kpi-sub`,
            children: r
        }) : n.map((e, t) => (0, L.jsxs)(`div`, {
            className: `pxp-set-row`,
            children: [(0, L.jsxs)(`div`, {
                style: {
                    display: `flex`,
                    alignItems: `center`,
                    gap: 8,
                    flex: 1,
                    minWidth: 0
                },
                children: [(0, L.jsx)(`div`, {
                    style: {
                        width: 28,
                        height: 28,
                        borderRadius: `50%`,
                        flexShrink: 0,
                        background: i,
                        color: `#fff`,
                        fontSize: 12,
                        fontWeight: 700,
                        display: `flex`,
                        alignItems: `center`,
                        justifyContent: `center`
                    },
                    children: (e.name.charAt(0) || `?`).toUpperCase()
                }), (0, L.jsxs)(`div`, {
                    style: {
                        minWidth: 0
                    },
                    children: [(0, L.jsx)(`div`, {
                        className: `pxp-set-lbl`,
                        style: {
                            whiteSpace: `nowrap`,
                            overflow: `hidden`,
                            textOverflow: `ellipsis`
                        },
                        children: e.name
                    }), (0, L.jsx)(`div`, {
                        className: `pxp-set-hint`,
                        children: e.detail
                    })]
                })]
            }), (0, L.jsx)(`span`, {
                className: `pxp-tier`,
                children: e.days_away === 0 ? `Today!` : `${e.days_away}d`
            })]
        }, `${e.user_id??e.name}-${t}`))]
    })
}

function ji({
    label: e,
    hint: t,
    control: n
}) {
    return (0, L.jsxs)(`div`, {
        className: `pxp-set-row`,
        children: [(0, L.jsxs)(`div`, {
            style: {
                flex: 1
            },
            children: [(0, L.jsx)(`div`, {
                className: `pxp-set-lbl`,
                children: e
            }), (0, L.jsx)(`div`, {
                className: `pxp-set-hint`,
                children: t
            })]
        }), n]
    })
}
var Mi = [
        [`recognition`, `⚙️ Recognition`],
        [`badges`, `🏅 Badge Store`],
        [`notifications`, `🔔 Notifications`],
        [`audit`, `📋 Audit`]
    ],
    Ni = {
        width: 96,
        padding: `6px 10px`,
        borderRadius: `var(--r-sm, 8px)`,
        border: `1px solid var(--edge-soft)`,
        background: `var(--glass)`,
        color: `var(--ink)`,
        fontWeight: 700,
        textAlign: `right`
    };

function Pi({
    role: e
}) {
    let t = Y(),
        n = cn(),
        r = ln(),
        [i, a] = (0, I.useState)(0),
        o = tt(i),
        s = o.data ? .items ? ? [],
        c = Math.max(1, Math.ceil((o.data ? .total ? ? 0) / (o.data ? .limit || 20))),
        l = et(),
        [u, f] = (0, I.useState)({
            open: !1,
            badge: null
        }),
        {
            toast: p
        } = d(),
        m = e => {
            window.confirm(`Delete the "${e.name}" badge? It will stop appearing in the store.`) && l.mutate(e.id, {
                onSuccess: () => p({
                    variant: `success`,
                    title: `Badge deleted`
                }),
                onError: e => p({
                    variant: `error`,
                    title: `Could not delete`,
                    description: String(e)
                })
            })
        },
        [h, g] = (0, I.useState)(`recognition`),
        [_, v] = (0, I.useState)(null),
        [y, b] = (0, I.useState)(``),
        [x, S] = (0, I.useState)(`all`),
        C = e === `admin`,
        w = e => e >= 100 ? `Elite` : e >= 60 ? `Premium` : e >= 30 ? `Standard` : `Starter`,
        T = [
            [`all`, `All`],
            [`Elite`, `🏆 Elite (100+)`],
            [`Premium`, `💎 Premium (60-99)`],
            [`Standard`, `⭐ Standard (30-59)`],
            [`Starter`, `🌱 Starter (<30)`]
        ],
        E = t.data ? ? [],
        D = y.trim().toLowerCase(),
        O = E.filter(e => (x === `all` || w(e.points || 0) === x) && (!D || e.name.toLowerCase().includes(D) || (e.description ? ? ``).toLowerCase().includes(D))),
        ee = Array.from(O.reduce((e, t) => {
            let n = t.category || `Other`;
            return (e.get(n) ? ? e.set(n, []).get(n)).push(t), e
        }, new Map)),
        k = E.length ? Math.round(E.reduce((e, t) => e + (t.points || 0), 0) / E.length) : 0;
    (0, I.useEffect)(() => {
        n.data && v({
            daily_recognition_limit: n.data.daily_recognition_limit,
            daily_points_limit: n.data.daily_points_limit,
            high_value_threshold: n.data.high_value_threshold,
            require_high_value_approval: n.data.require_high_value_approval,
            points_enabled: n.data.points_enabled,
            notify_birthdays: n.data.notify_birthdays,
            notify_work_anniversaries: n.data.notify_work_anniversaries,
            notify_recognition: n.data.notify_recognition,
            recognition_channels: n.data.recognition_channels
        })
    }, [n.data]);
    let A = (e, t) => v(n => n && { ...n,
            [e]: t
        }),
        te = () => {
            _ && r.mutate(_, {
                onSuccess: () => p({
                    variant: `success`,
                    title: `Settings saved`
                }),
                onError: e => p({
                    variant: `error`,
                    title: `Could not save`,
                    description: String(e)
                })
            })
        },
        j = ({
            on: e,
            onClick: t,
            label: n
        }) => (0, L.jsx)(`button`, {
            type: `button`,
            className: `pxp-sw2 ${e?`on`:``}`,
            role: `switch`,
            "aria-checked": e,
            "aria-label": n,
            disabled: !C,
            onClick: C ? t : void 0,
            children: (0, L.jsx)(`span`, {
                className: `pxp-sw2-k`
            })
        }),
        ne = e => (_ ? .recognition_channels.split(`,`) ? ? []).includes(e),
        M = e => {
            if (!_) return;
            let t = _.recognition_channels.split(`,`).filter(Boolean);
            A(`recognition_channels`, (t.includes(e) ? t.filter(t => t !== e) : [...t, e]).join(`,`))
        };
    return (0, L.jsxs)(Mn, {
        id: `peo-${e}-settings`,
        children: [(0, L.jsxs)(`div`, {
            style: {
                display: `flex`,
                alignItems: `flex-start`,
                gap: 12
            },
            children: [(0, L.jsxs)(`div`, {
                style: {
                    flex: 1
                },
                children: [(0, L.jsx)(`div`, {
                    style: {
                        fontSize: 16,
                        fontWeight: 800,
                        color: `var(--ink)`
                    },
                    children: `PeopleXP Settings`
                }), (0, L.jsx)(`div`, {
                    className: `pxp-kpi-sub`,
                    children: `Recognition rules, notifications & audit — company profile, branding & directory sync are managed in Kredily.`
                })]
            }), C && (h === `recognition` || h === `notifications`) && (0, L.jsx)(`button`, {
                type: `button`,
                className: `btn bp bsm`,
                disabled: !_ || r.isPending,
                onClick: te,
                children: r.isPending ? `Saving…` : `💾 Save Changes`
            })]
        }), (0, L.jsx)(`div`, {
            className: `pxp-subrow`,
            style: {
                margin: `12px 0`
            },
            children: Mi.map(([e, t]) => (0, L.jsx)(`button`, {
                type: `button`,
                className: `pxp-stab${h===e?` active`:``}`,
                onClick: () => g(e),
                children: t
            }, e))
        }), (0, L.jsx)(Or, {
            open: u.open,
            onOpenChange: e => f(t => ({ ...t,
                open: e
            })),
            badge: u.badge
        }), (0, L.jsxs)(`div`, {
            className: `pxp-pane`,
            children: [h === `recognition` && (0, L.jsxs)(`div`, {
                className: `pxp-card`,
                children: [(0, L.jsx)(`div`, {
                    className: `pxp-card-title`,
                    children: `⚙️ Recognition Settings`
                }), (0, L.jsx)(`div`, {
                    className: `pxp-kpi-sub`,
                    style: {
                        marginTop: -4,
                        marginBottom: 4
                    },
                    children: `Control daily recognition limits and governance.`
                }), !_ && (0, L.jsx)(`p`, {
                    className: `pxp-kpi-sub`,
                    children: `Loading…`
                }), _ && (0, L.jsxs)(L.Fragment, {
                    children: [(0, L.jsxs)(`div`, {
                        className: `pxp-field`,
                        children: [(0, L.jsx)(`label`, {
                            className: `pxp-field-lbl`,
                            children: `Daily Recognition Limit (per user)`
                        }), (0, L.jsx)(`div`, {
                            className: `pxp-field-hint`,
                            children: `Max recognitions a user can give per day`
                        }), (0, L.jsx)(`input`, {
                            type: `number`,
                            min: 0,
                            style: Ni,
                            disabled: !C,
                            value: _.daily_recognition_limit,
                            onChange: e => A(`daily_recognition_limit`, Number(e.target.value))
                        })]
                    }), (0, L.jsxs)(`div`, {
                        className: `pxp-field`,
                        children: [(0, L.jsx)(`label`, {
                            className: `pxp-field-lbl`,
                            children: `Daily Points Limit (per user)`
                        }), (0, L.jsx)(`div`, {
                            className: `pxp-field-hint`,
                            children: `Max points a user can give per day`
                        }), (0, L.jsx)(`input`, {
                            type: `number`,
                            min: 0,
                            style: Ni,
                            disabled: !C,
                            value: _.daily_points_limit,
                            onChange: e => A(`daily_points_limit`, Number(e.target.value))
                        })]
                    }), (0, L.jsxs)(`div`, {
                        className: `pxp-field`,
                        children: [(0, L.jsx)(`label`, {
                            className: `pxp-field-lbl`,
                            children: `High-Value Threshold`
                        }), (0, L.jsx)(`div`, {
                            className: `pxp-field-hint`,
                            children: `Badges above this many points need approval`
                        }), (0, L.jsx)(`input`, {
                            type: `number`,
                            min: 0,
                            style: Ni,
                            disabled: !C,
                            value: _.high_value_threshold,
                            onChange: e => A(`high_value_threshold`, Number(e.target.value))
                        })]
                    }), (0, L.jsx)(`div`, {
                        className: `pxp-field`,
                        children: (0, L.jsxs)(`div`, {
                            className: `pxp-field-row`,
                            children: [(0, L.jsxs)(`div`, {
                                style: {
                                    flex: 1
                                },
                                children: [(0, L.jsx)(`div`, {
                                    className: `pxp-set-lbl`,
                                    children: `Require Approval for High-Value Badges`
                                }), (0, L.jsx)(`div`, {
                                    className: `pxp-set-hint`,
                                    children: `High-value badges must be approved by an admin before they're awarded.`
                                })]
                            }), (0, L.jsx)(`button`, {
                                type: `button`,
                                className: `pxp-sw2 ${_.require_high_value_approval?`on`:``}`,
                                role: `switch`,
                                "aria-checked": _.require_high_value_approval,
                                "aria-label": `Require approval for high-value badges`,
                                disabled: !C,
                                onClick: C ? () => A(`require_high_value_approval`, !_.require_high_value_approval) : void 0,
                                children: (0, L.jsx)(`span`, {
                                    className: `pxp-sw2-k`
                                })
                            })]
                        })
                    }), (0, L.jsx)(`div`, {
                        className: `pxp-field`,
                        children: (0, L.jsxs)(`div`, {
                            className: `pxp-field-row`,
                            children: [(0, L.jsxs)(`div`, {
                                style: {
                                    flex: 1
                                },
                                children: [(0, L.jsx)(`div`, {
                                    className: `pxp-set-lbl`,
                                    children: `Points & Rewards`
                                }), (0, L.jsx)(`div`, {
                                    className: `pxp-set-hint`,
                                    children: `Off: recognition (badge + message) still posts, but no points are credited; the leaderboard counts recognitions.`
                                })]
                            }), (0, L.jsx)(`button`, {
                                type: `button`,
                                className: `pxp-sw2 ${_.points_enabled?`on`:``}`,
                                role: `switch`,
                                "aria-checked": _.points_enabled,
                                "aria-label": `Points and rewards`,
                                "data-testid": `pxp-points-enabled`,
                                disabled: !C,
                                onClick: C ? () => A(`points_enabled`, !_.points_enabled) : void 0,
                                children: (0, L.jsx)(`span`, {
                                    className: `pxp-sw2-k`
                                })
                            })]
                        })
                    })]
                })]
            }), h === `badges` && (0, L.jsxs)(`div`, {
                className: `pxp-card`,
                children: [(0, L.jsxs)(`div`, {
                    className: `pxp-card-title`,
                    children: [`🏅 Badge Store `, (0, L.jsxs)(`span`, {
                        className: `pxp-kpi-sub`,
                        style: {
                            marginLeft: 6
                        },
                        children: [E.length, ` badges · `, E.filter(e => e.is_active).length, ` active · avg `, k, ` pts`]
                    }), C && (0, L.jsx)(`button`, {
                        type: `button`,
                        className: `btn bp bsm`,
                        style: {
                            marginLeft: `auto`
                        },
                        onClick: () => f({
                            open: !0,
                            badge: null
                        }),
                        children: `＋ New Badge`
                    })]
                }), (0, L.jsxs)(`div`, {
                    className: `pxp-bstore-bar`,
                    children: [(0, L.jsx)(`input`, {
                        className: `form-input`,
                        style: {
                            flex: 1,
                            minWidth: 200
                        },
                        placeholder: `🔍 Search badges…`,
                        value: y,
                        onChange: e => b(e.target.value)
                    }), (0, L.jsx)(`div`, {
                        className: `pxp-feed-tabs`,
                        style: {
                            margin: 0
                        },
                        children: T.map(([e, t]) => (0, L.jsx)(`button`, {
                            type: `button`,
                            className: `pxp-ftab${x===e?` active`:``}`,
                            onClick: () => S(e),
                            children: t
                        }, e))
                    })]
                }), t.isLoading && (0, L.jsx)(`p`, {
                    className: `pxp-kpi-sub`,
                    children: `Loading badges…`
                }), !t.isLoading && O.length === 0 && (0, L.jsx)(`p`, {
                    className: `pxp-kpi-sub`,
                    children: `No badges match your search.`
                }), ee.map(([e, t]) => (0, L.jsxs)(`div`, {
                    className: `pxp-bgroup`,
                    children: [(0, L.jsxs)(`div`, {
                        className: `pxp-bgroup-h`,
                        children: [(0, L.jsx)(`span`, {
                            children: e
                        }), (0, L.jsx)(`span`, {
                            className: `pxp-bgroup-n`,
                            children: t.length
                        })]
                    }), (0, L.jsx)(`div`, {
                        className: `pxp-grid`,
                        children: t.map(e => (0, L.jsxs)(`div`, {
                            className: `pxp-bstore-card`,
                            children: [(0, L.jsx)(`div`, {
                                className: `pxp-bstore-emo`,
                                style: {
                                    background: `${e.color||`#5B5BFF`}1f`
                                },
                                children: e.icon || `🏅`
                            }), (0, L.jsxs)(`div`, {
                                className: `pxp-bstore-body`,
                                children: [(0, L.jsx)(`div`, {
                                    className: `pxp-bstore-name`,
                                    children: e.name
                                }), e.description && (0, L.jsx)(`div`, {
                                    className: `pxp-bstore-desc`,
                                    children: e.description
                                }), (0, L.jsxs)(`div`, {
                                    className: `pxp-bstore-foot`,
                                    children: [(0, L.jsxs)(`span`, {
                                        className: `pxp-pts`,
                                        style: {
                                            color: e.color || `var(--warning)`
                                        },
                                        children: [`☆ `, e.points, ` `, (0, L.jsx)(`span`, {
                                            style: {
                                                color: `var(--ink-subtle)`,
                                                fontWeight: 600
                                            },
                                            children: `pts`
                                        })]
                                    }), (0, L.jsx)(`span`, {
                                        className: `pxp-tier`,
                                        children: w(e.points || 0)
                                    }), e.requires_approval && (0, L.jsx)(`span`, {
                                        className: `pxp-tier`,
                                        style: {
                                            background: `rgba(245,158,11,.16)`,
                                            color: `var(--warning)`
                                        },
                                        children: `Approval`
                                    })]
                                })]
                            }), C && (0, L.jsxs)(`div`, {
                                className: `pxp-bstore-acts`,
                                children: [(0, L.jsx)(`button`, {
                                    type: `button`,
                                    className: `pxp-ic-btn2`,
                                    title: `Edit badge`,
                                    onClick: () => f({
                                        open: !0,
                                        badge: e
                                    }),
                                    children: `✎`
                                }), (0, L.jsx)(`button`, {
                                    type: `button`,
                                    className: `pxp-ic-btn2`,
                                    title: `Delete badge`,
                                    onClick: () => m(e),
                                    children: `🗑`
                                })]
                            })]
                        }, e.id))
                    })]
                }, e))]
            }), h === `notifications` && (0, L.jsxs)(`div`, {
                className: `pxp-card`,
                children: [(0, L.jsx)(`div`, {
                    className: `pxp-card-title`,
                    children: `🔔 Notification Preferences`
                }), !_ && (0, L.jsx)(`p`, {
                    className: `pxp-kpi-sub`,
                    children: `Loading…`
                }), _ && (0, L.jsxs)(L.Fragment, {
                    children: [(0, L.jsx)(ji, {
                        label: `Birthday Reminders`,
                        hint: `Notify team about upcoming birthdays`,
                        control: (0, L.jsx)(j, {
                            on: _.notify_birthdays,
                            label: `Birthday reminders`,
                            onClick: () => A(`notify_birthdays`, !_.notify_birthdays)
                        })
                    }), (0, L.jsx)(ji, {
                        label: `Work Anniversary Reminders`,
                        hint: `Notify team about work anniversaries`,
                        control: (0, L.jsx)(j, {
                            on: _.notify_work_anniversaries,
                            label: `Work anniversary reminders`,
                            onClick: () => A(`notify_work_anniversaries`, !_.notify_work_anniversaries)
                        })
                    }), (0, L.jsx)(ji, {
                        label: `Recognition Notifications`,
                        hint: `Send notifications when someone is recognized`,
                        control: (0, L.jsx)(j, {
                            on: _.notify_recognition,
                            label: `Recognition notifications`,
                            onClick: () => A(`notify_recognition`, !_.notify_recognition)
                        })
                    }), (0, L.jsx)(ji, {
                        label: `Email Channel`,
                        hint: `Deliver notifications via email`,
                        control: (0, L.jsx)(j, {
                            on: ne(`email`),
                            label: `Email channel`,
                            onClick: () => M(`email`)
                        })
                    }), (0, L.jsx)(ji, {
                        label: `WhatsApp Channel`,
                        hint: `Deliver notifications via WhatsApp`,
                        control: (0, L.jsx)(j, {
                            on: ne(`whatsapp`),
                            label: `WhatsApp channel`,
                            onClick: () => M(`whatsapp`)
                        })
                    })]
                })]
            }), h === `audit` && (0, L.jsxs)(`div`, {
                className: `pxp-card`,
                children: [(0, L.jsxs)(`div`, {
                    className: `pxp-card-title`,
                    children: [`🛡️ Audit Log `, (0, L.jsx)(`span`, {
                        className: `pxp-kpi-sub`,
                        style: {
                            marginLeft: `auto`,
                            fontWeight: 600
                        },
                        children: `recent activity`
                    })]
                }), o.isLoading && (0, L.jsx)(`p`, {
                    className: `pxp-kpi-sub`,
                    children: `Loading…`
                }), o.isError && (0, L.jsx)(`p`, {
                    className: `pxp-kpi-sub`,
                    children: `Couldn't load the audit log.`
                }), !o.isLoading && !o.isError && s.length === 0 && (0, L.jsx)(`p`, {
                    className: `pxp-kpi-sub`,
                    children: `No activity recorded yet. Recognitions, redemptions, OKRs and settings changes will appear here.`
                }), s.map(e => (0, L.jsxs)(`div`, {
                    className: `pxp-set-row`,
                    style: {
                        gap: 12
                    },
                    children: [(0, L.jsx)(`div`, {
                        className: `pxp-av sm`,
                        children: Pr(e.actor_name || `—`)
                    }), (0, L.jsxs)(`div`, {
                        style: {
                            flex: 1,
                            minWidth: 0
                        },
                        children: [(0, L.jsx)(`span`, {
                            style: {
                                fontWeight: 700
                            },
                            children: e.actor_name || `Someone`
                        }), ` `, (0, L.jsx)(`span`, {
                            className: `pxp-kpi-sub`,
                            children: e.summary
                        })]
                    }), (0, L.jsx)(`span`, {
                        className: `pxp-kpi-sub`,
                        style: {
                            whiteSpace: `nowrap`
                        },
                        children: Fr(e.created_at)
                    })]
                }, e.id)), c > 1 && (0, L.jsxs)(`div`, {
                    style: {
                        marginTop: 14,
                        display: `flex`,
                        alignItems: `center`,
                        justifyContent: `center`,
                        gap: 6,
                        flexWrap: `wrap`
                    },
                    children: [(0, L.jsx)(`button`, {
                        type: `button`,
                        className: `btn bs bsm`,
                        disabled: i === 0 || o.isFetching,
                        onClick: () => a(e => Math.max(0, e - 1)),
                        children: `‹ Prev`
                    }), Array.from({
                        length: c
                    }).map((e, t) => (0, L.jsx)(`button`, {
                        type: `button`,
                        className: `btn ${t===i?`bp`:`bs`} bsm`,
                        style: {
                            minWidth: 34
                        },
                        disabled: o.isFetching && t !== i,
                        onClick: () => a(t),
                        children: t + 1
                    }, t)), (0, L.jsx)(`button`, {
                        type: `button`,
                        className: `btn bs bsm`,
                        disabled: i >= c - 1 || o.isFetching,
                        onClick: () => a(e => Math.min(c - 1, e + 1)),
                        children: `Next ›`
                    })]
                })]
            })]
        })]
    })
}
var Fi = [{
    key: `feed`,
    label: `Feed`,
    star: !0
}, {
    key: `recognition`,
    label: `Recognition`
}, {
    key: `culture`,
    label: `Culture OS`
}, {
    key: `okrs`,
    label: `Culture OKRs`
}, {
    key: `rewards`,
    label: `Gift Vouchers`
}, {
    key: `analytics`,
    label: `Analytics`
}, {
    key: `insights`,
    label: `My Insights`
}, {
    key: `me`,
    label: `Me`
}, {
    key: `settings`,
    label: `Settings`
}];

function Ii() {
    let [e, t] = (0, I.useState)(`feed`);
    return (0, L.jsxs)(jn, {
        role: `admin`,
        title: `People Experience`,
        subtitle: `· Culture · Recognition · Rewards · Feedback`,
        tabs: Fi,
        active: e,
        onSelect: t,
        children: [e === `feed` && (0, L.jsx)(Lr, {
            role: `admin`
        }), e === `recognition` && (0, L.jsx)(zr, {
            role: `admin`
        }), e === `culture` && (0, L.jsx)(vi, {
            role: `admin`
        }), e === `okrs` && (0, L.jsx)(xi, {
            role: `admin`
        }), e === `rewards` && (0, L.jsx)(ai, {
            role: `admin`
        }), e === `analytics` && (0, L.jsx)(Ci, {
            role: `admin`
        }), e === `insights` && (0, L.jsx)(Ei, {
            role: `admin`
        }), e === `me` && (0, L.jsx)(Oi, {
            role: `admin`
        }), e === `settings` && (0, L.jsx)(Pi, {
            role: `admin`
        })]
    })
}
var Li = [{
    key: `feed`,
    label: `Feed`,
    star: !0
}, {
    key: `recognition`,
    label: `Recognition`
}, {
    key: `culture`,
    label: `Culture OS`
}, {
    key: `rewards`,
    label: `Gift Vouchers`
}, {
    key: `insights`,
    label: `My Insights`
}, {
    key: `me`,
    label: `Me`
}, {
    key: `directory`,
    label: `Directory`
}];

function Ri() {
    let [e, t] = (0, I.useState)(`feed`);
    return (0, L.jsxs)(jn, {
        role: `manager`,
        title: `People Experience`,
        subtitle: `· Culture · Recognition · Rewards · Feedback`,
        tabs: Li,
        active: e,
        onSelect: t,
        children: [e === `feed` && (0, L.jsx)(Lr, {
            role: `manager`
        }), e === `recognition` && (0, L.jsx)(zr, {
            role: `manager`
        }), e === `culture` && (0, L.jsx)(vi, {
            role: `manager`
        }), e === `rewards` && (0, L.jsx)(ai, {
            role: `manager`
        }), e === `insights` && (0, L.jsx)(Ei, {
            role: `manager`
        }), e === `me` && (0, L.jsx)(Oi, {
            role: `manager`
        }), e === `directory` && (0, L.jsx)(ki, {
            role: `manager`
        })]
    })
}
var zi = [{
    key: `feed`,
    label: `Feed`,
    star: !0
}, {
    key: `recognition`,
    label: `Recognition`
}, {
    key: `rewards`,
    label: `Gift Vouchers`
}, {
    key: `insights`,
    label: `My Insights`
}, {
    key: `me`,
    label: `Me`
}];

function Bi() {
    let [e, t] = (0, I.useState)(`feed`);
    return (0, L.jsxs)(jn, {
        role: `employee`,
        title: `People Experience`,
        subtitle: `· Culture · Recognition · Rewards · Feedback`,
        tabs: zi,
        active: e,
        onSelect: t,
        children: [e === `feed` && (0, L.jsx)(Lr, {
            role: `employee`
        }), e === `recognition` && (0, L.jsx)(zr, {
            role: `employee`
        }), e === `rewards` && (0, L.jsx)(ai, {
            role: `employee`
        }), e === `insights` && (0, L.jsx)(Ei, {
            role: `employee`
        }), e === `me` && (0, L.jsx)(Oi, {
            role: `employee`
        })]
    })
}
var Vi = `pxp-stale-reload`;

function Hi(e) {
    return e.code === `BAD_RESPONSE` ? !0 : /dynamically imported module|Importing a module script failed|Loading chunk|ChunkLoadError/i.test(e.message)
}
var Ui = class extends I.Component {
    state = {
        error: null
    };
    static getDerivedStateFromError(e) {
        return {
            error: e
        }
    }
    componentDidCatch(e) {
        Hi(e) && !sessionStorage.getItem(Vi) && (sessionStorage.setItem(Vi, String(Date.now())), window.location.reload())
    }
    render() {
        if (this.state.error) {
            let e = Hi(this.state.error);
            return (0, L.jsxs)(`div`, {
                className: `pxp-card`,
                style: {
                    margin: 24,
                    textAlign: `center`,
                    padding: 32
                },
                children: [(0, L.jsx)(`div`, {
                    style: {
                        fontSize: 28,
                        marginBottom: 8
                    },
                    children: `⚠️`
                }), (0, L.jsx)(`div`, {
                    style: {
                        fontSize: 15,
                        fontWeight: 800
                    },
                    children: `PeopleXP hit a snag`
                }), (0, L.jsx)(`p`, {
                    className: `pxp-kpi-sub`,
                    style: {
                        marginTop: 6
                    },
                    children: e ? `A new version of the app was deployed. Reload to pick it up.` : `Something went wrong loading this view. Try reloading.`
                }), (0, L.jsx)(`button`, {
                    type: `button`,
                    className: `btn bp bsm`,
                    style: {
                        marginTop: 12
                    },
                    onClick: () => {
                        e ? (sessionStorage.removeItem(Vi), window.location.reload()) : this.setState({
                            error: null
                        })
                    },
                    children: `Retry`
                })]
            })
        }
        return sessionStorage.removeItem(Vi), this.props.children
    }
};

function Wi() {
    let {
        role: e
    } = u(), t;
    switch (e) {
        case `admin`:
        case `ceo`:
            t = (0, L.jsx)(Ii, {});
            break;
        case `manager`:
            t = (0, L.jsx)(Ri, {});
            break;
        case `employee`:
            t = (0, L.jsx)(Bi, {});
            break
    }
    return (0, L.jsx)(`div`, {
        id: `view-peoplexp2`,
        className: `view active`,
        children: (0, L.jsx)(T, {
            feature: `rewards`,
            preview: (0, L.jsx)(R, {}),
            children: (0, L.jsx)(Ui, {
                children: t
            })
        })
    })
}
export {
    Wi as component
};