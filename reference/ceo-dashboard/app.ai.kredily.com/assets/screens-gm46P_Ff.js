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
    n as r
} from "./useNavigate-BdPvFcYt.js";
import {
    n as i
} from "./Toast-3fL0CG5X.js";
import "./ui-DNbO7hJK.js";
import {
    n as a
} from "./flags-cTElMGO7.js";
import "./flags-NQsAO1qb.js";
import {
    Fa as o,
    Ia as s,
    Ma as c,
    Na as l,
    Pa as u,
    Ra as d,
    Ua as f,
    Wa as p,
    ja as m,
    za as h
} from "./index-BxvwRR6o.js";
import {
    c as g,
    d as _,
    i as v,
    l as ee,
    n as y,
    o as b,
    r as x,
    s as te,
    t as S,
    u as C
} from "./ShareDialog-BL-taYVv.js";
var w = n();

function T() {
    return (0, w.jsxs)(`div`, {
        className: `ref-empty`,
        children: [(0, w.jsx)(`div`, {
            className: `ref-empty-ic`,
            children: `🌙`
        }), (0, w.jsx)(`h3`, {
            children: `Referrals isn't switched on for your company yet`
        }), (0, w.jsx)(`p`, {
            children: `Kredily Circle is rolling out gradually. Nothing is wrong with your account — this module simply isn't enabled here yet.`
        })]
    })
}

function E({
    retry: e
}) {
    return (0, w.jsxs)(`div`, {
        className: `ref-empty`,
        children: [(0, w.jsx)(`div`, {
            className: `ref-empty-ic`,
            children: `⚠️`
        }), (0, w.jsx)(`h3`, {
            children: `Couldn't load Referrals`
        }), (0, w.jsx)(`p`, {
            children: `Something went wrong on our side. Your referrals and rewards are safe — try again in a moment.`
        }), (0, w.jsx)(`button`, {
            type: `button`,
            className: `btn bp bsm`,
            style: {
                marginTop: 14
            },
            onClick: e,
            children: `Retry`
        })]
    })
}
var D = e(t(), 1),
    O = (e, t) => t ? `≥${e}` : String(e),
    k = (e, t) => e.reduce((e, n) => n.referral_uu === t && n.currency === `cash` && n.state !== `clawed` ? e + n.amount : e, 0),
    A = new Set([`activated`, `converted`, `renewed`, `churned`]),
    j = new Set([`converted`, `renewed`, `churned`]),
    M = e => e.filter(e => A.has(e.display_state)).length,
    N = e => e.filter(e => [`clicked`, `signed_up`, `verified`, `under_review`].includes(e.display_state)).length;

function P(e) {
    let t = 0;
    for (let n of e) A.has(n.display_state) && t++, j.has(n.display_state) && t++, j.has(n.display_state) && n.slab === `large` && t++, j.has(n.display_state) && n.slab === `enterprise` && (t += 2), n.display_state === `sales_assisted` && t++;
    return t
}

function F() {
    let e = [1, 2, 3, 5];
    for (let t = 7; t <= 15; t += 2) e.push(t);
    return e
}

function I(e) {
    let t = P(e),
        n = F(),
        r = n.find(e => e > t) ? ? t + 2,
        i = [...n].reverse().find(e => e <= t) ? ? 0;
    return {
        credits: t,
        next: r,
        prev: i,
        need: r - t,
        span: r - i,
        into: t - i
    }
}
var L = {
    standard: .2,
    large: .25,
    enterprise: .25,
    enterpriseBonus: 1e4,
    creditMultiplier: 1.5,
    largeY1Threshold: 5e4,
    enterpriseY1Threshold: 1e5,
    largeEmployeeThreshold: 100
};

function R(e, t, n) {
    let r = t === `elite` ? 199 * e : t === `pro` ? 1749 + Math.max(0, e - 25) * 70 : 1249 + Math.max(0, e - 25) * 50,
        i = Math.round(r * 12),
        a = i >= L.enterpriseY1Threshold,
        o = !a && (i >= L.largeY1Threshold || e >= L.largeEmployeeThreshold),
        s = a || o ? L.large : L.standard,
        c = a ? L.enterpriseBonus : 0,
        l = Math.round(s * i) + c,
        u = Math.round(s * i * L.creditMultiplier) + c;
    return {
        y1: i,
        slab: a ? `enterprise` : o ? `large` : `standard`,
        slabLabel: a ? `Enterprise — 25% + ₹10,000 bonus` : o ? `Large — 25% rate` : `Standard — 20% rate`,
        cash: l,
        credit: u,
        unlockDelta: a ? `+4` : o ? `+3` : `+2`
    }
}

function z(e) {
    return `${e<0?`−`:``}₹${Math.abs(e).toLocaleString(`en-IN`)}`
}
var B = {
    clicked: {
        label: `Link clicked`,
        chip: `ci`
    },
    signed_up: {
        label: `Signed up`,
        chip: `cl`
    },
    verified: {
        label: `Verified`,
        chip: `cl`
    },
    activated: {
        label: `Activated ✓`,
        chip: `cp`
    },
    converted: {
        label: `Converted 💰`,
        chip: `cp`
    },
    renewed: {
        label: `Renewed`,
        chip: `cp`
    },
    churned: {
        label: `Churned`,
        chip: `ca`
    },
    under_review: {
        label: `Under review`,
        chip: `cl`
    },
    rejected: {
        label: `Rejected`,
        chip: `ca`
    },
    sales_assisted: {
        label: `Sales-owned`,
        chip: `ci`
    }
};

function V({
    state: e
}) {
    let t = B[e] ? ? {
        label: `Under review`,
        chip: `ci`
    };
    return (0, w.jsx)(`span`, {
        className: `chip ${t.chip}`,
        children: t.label
    })
}
var H = {
        standard: `Standard`,
        large: `Large 🐟`,
        enterprise: `Enterprise 🐋`
    },
    U = {
        code: `Code at signup`,
        link: `Referral link`,
        sales: `Sales-assisted`
    },
    W = {
        code: `Code entered at signup`,
        link: `Referral link click`,
        sales: `Superseded → Sales-assisted`
    },
    G = {
        accrued: {
            label: `In hold`,
            chip: `cl`
        },
        released: {
            label: `Ready to pay`,
            chip: `cp`
        },
        settled: {
            label: `Paid`,
            chip: `ci`
        },
        granted: {
            label: `Granted`,
            chip: `cp`
        },
        clawed: {
            label: `Clawed back`,
            chip: `ca`
        }
    },
    K = {
        collection: `Collection`,
        bonus: `Bonus`,
        activation: `Activation`,
        goodwill: `Goodwill`,
        clawback: `Clawback`
    },
    q = `+1 toward your next unlock`,
    J = [`Jan`, `Feb`, `Mar`, `Apr`, `May`, `Jun`, `Jul`, `Aug`, `Sep`, `Oct`, `Nov`, `Dec`];

function Y(e) {
    if (!e) return `—`;
    let t = e.match(/^(\d{4})-(\d{2})-(\d{2})/);
    return t ? `${Number(t[3]).toString().padStart(2,`0`)} ${J[Number(t[2])-1]} ${t[1]}` : e
}

function X(e) {
    let t = e.match(/^(\d{4})-(\d{2})-(\d{2})T(\d{2}):(\d{2})/);
    return t ? `${t[3]} ${J[Number(t[2])-1]} ${t[1]} · ${t[4]}:${t[5]}` : Y(e)
}

function Z(e, t) {
    return {
        background: e.logo_hue,
        ...t ? {
            width: t,
            height: t
        } : {}
    }
}

function ne(e) {
    return e === 1 ? `a premium module free for 3 months` : e === 2 ? `your next upgrade step free for 90 days` : e === 3 ? `Elite free for 6 months` : e === 5 ? `Elite free for a full year` : `6 more months of Elite`
}

function Q({
    label: e,
    value: t,
    cls: n,
    sub: r
}) {
    return (0, w.jsxs)(`div`, {
        className: `p2-kpi-tile`,
        children: [(0, w.jsx)(`div`, {
            className: `p2-kpi-lbl`,
            children: e
        }), (0, w.jsx)(`div`, {
            className: `p2-kpi-val ${n??``}`.trim(),
            children: t
        }), (0, w.jsx)(`div`, {
            className: `p2-kpi-sub`,
            children: r
        })]
    })
}

function re() {
    let [e, t] = (0, D.useState)(40), [n, r] = (0, D.useState)(`elite`), [i, a] = (0, D.useState)(`annual`), o = R(e, n, i);
    return (0, w.jsxs)(`div`, {
        className: `p2-card`,
        children: [(0, w.jsxs)(`div`, {
            className: `p2-card-title`,
            children: [(0, w.jsx)(`span`, {
                children: `What would you earn?`
            }), (0, w.jsx)(`span`, {
                style: {
                    fontSize: 11,
                    fontWeight: 600,
                    color: `var(--ink-subtle)`
                },
                children: `launch rates · estimates`
            })]
        }), (0, w.jsxs)(`div`, {
            className: `ref-est-grid`,
            children: [(0, w.jsxs)(`div`, {
                children: [(0, w.jsxs)(`label`, {
                    className: `ref-lbl`,
                    htmlFor: `ref-est-emp`,
                    children: [`Company size — `, (0, w.jsx)(`span`, {
                        children: e
                    }), ` employees`]
                }), (0, w.jsx)(`input`, {
                    type: `range`,
                    className: `ref-range`,
                    id: `ref-est-emp`,
                    min: 5,
                    max: 300,
                    value: e,
                    onChange: e => t(Number(e.target.value))
                })]
            }), (0, w.jsxs)(`div`, {
                children: [(0, w.jsx)(`label`, {
                    className: `ref-lbl`,
                    htmlFor: `ref-est-plan`,
                    children: `Likely plan`
                }), (0, w.jsxs)(`select`, {
                    className: `ref-sel`,
                    id: `ref-est-plan`,
                    value: n,
                    onChange: e => r(e.target.value),
                    children: [(0, w.jsx)(`option`, {
                        value: `pos`,
                        children: `Payroll OS`
                    }), (0, w.jsx)(`option`, {
                        value: `pro`,
                        children: `Professional`
                    }), (0, w.jsx)(`option`, {
                        value: `elite`,
                        children: `Elite`
                    })]
                })]
            }), (0, w.jsxs)(`div`, {
                children: [(0, w.jsx)(`label`, {
                    className: `ref-lbl`,
                    htmlFor: `ref-est-bill`,
                    children: `Billing`
                }), (0, w.jsxs)(`select`, {
                    className: `ref-sel`,
                    id: `ref-est-bill`,
                    value: i,
                    onChange: e => a(e.target.value),
                    children: [(0, w.jsx)(`option`, {
                        value: `annual`,
                        children: `Annual prepay`
                    }), (0, w.jsx)(`option`, {
                        value: `monthly`,
                        children: `Monthly`
                    })]
                })]
            })]
        }), (0, w.jsxs)(`div`, {
            className: `ref-est-out`,
            children: [(0, w.jsxs)(`div`, {
                className: `ref-est-tile`,
                children: [(0, w.jsx)(`div`, {
                    className: `p2-kpi-lbl`,
                    children: `They pay (year 1)`
                }), (0, w.jsx)(`div`, {
                    className: `p2-kpi-val`,
                    style: {
                        fontSize: 17
                    },
                    children: z(o.y1)
                }), (0, w.jsx)(`div`, {
                    className: `p2-kpi-sub`,
                    children: o.slabLabel
                })]
            }), (0, w.jsxs)(`div`, {
                className: `ref-est-tile`,
                children: [(0, w.jsx)(`div`, {
                    className: `p2-kpi-lbl`,
                    children: `You earn — cash`
                }), (0, w.jsx)(`div`, {
                    className: `p2-kpi-val`,
                    style: {
                        fontSize: 17
                    },
                    children: z(o.cash)
                }), (0, w.jsx)(`div`, {
                    className: `p2-kpi-sub`,
                    children: `paid monthly as they pay`
                })]
            }), (0, w.jsxs)(`div`, {
                className: `ref-est-tile hi`,
                children: [(0, w.jsx)(`div`, {
                    className: `p2-kpi-lbl`,
                    children: `or Kredily credit`
                }), (0, w.jsx)(`div`, {
                    className: `p2-kpi-val v-green`,
                    style: {
                        fontSize: 17
                    },
                    children: z(o.credit)
                }), (0, w.jsx)(`div`, {
                    className: `p2-kpi-sub`,
                    children: `1.5× — auto-applies to invoices`
                })]
            }), (0, w.jsxs)(`div`, {
                className: `ref-est-tile`,
                children: [(0, w.jsx)(`div`, {
                    className: `p2-kpi-lbl`,
                    children: `Plus unlocks`
                }), (0, w.jsx)(`div`, {
                    className: `p2-kpi-val`,
                    style: {
                        fontSize: 17
                    },
                    children: o.unlockDelta
                }), (0, w.jsx)(`div`, {
                    className: `p2-kpi-sub`,
                    children: `toward Elite for your own team`
                })]
            })]
        }), (0, w.jsxs)(`div`, {
            className: `ref-note`,
            children: [`💡 `, (0, w.jsxs)(`span`, {
                children: [`Percentage rewards `, (0, w.jsx)(`b`, {
                    children: `self-scale`
                }), ` — a 120-employee Elite referral earns `, (0, w.jsx)(`b`, {
                    children: `₹71,640`
                }), ` cash at the 25% Enterprise rate, plus a ₹10,000 bonus. Big referrals are worth hunting for.`]
            })]
        })]
    })
}

function ie({
    row: e,
    onOpen: t
}) {
    return (0, w.jsxs)(`div`, {
        className: `ref-prow`,
        onClick: t,
        children: [(0, w.jsx)(`span`, {
            className: `ref-logo`,
            style: Z(e),
            children: e.company.name.charAt(0)
        }), (0, w.jsxs)(`div`, {
            style: {
                flex: 1,
                minWidth: 0
            },
            children: [(0, w.jsx)(`div`, {
                className: `ref-prow-n`,
                children: e.company.name
            }), (0, w.jsx)(`div`, {
                className: `ref-prow-s`,
                children: e.note
            })]
        }), (0, w.jsx)(V, {
            state: e.display_state
        })]
    })
}

function ae({
    me: e
}) {
    let t = r(),
        {
            toast: n
        } = i(),
        o = a(`referrals.rewards`),
        [s, c] = (0, D.useState)(null),
        l = te(),
        u = ee(o);
    if (l.isError || u.isError) return (0, w.jsx)(E, {
        retry: () => {
            l.refetch(), u.isError && u.refetch()
        }
    });
    if (l.data === null) return (0, w.jsx)(T, {});
    if (l.data === void 0) return null;
    let d = l.data.rows,
        p = l.data.total,
        m = l.data.truncated,
        h = I(d),
        g = u.data ? .totals ? ? null,
        _ = g ? g.available : null,
        C = g ? g.pending : null,
        k = () => v(e, n);
    return (0, w.jsxs)(w.Fragment, {
        children: [(0, w.jsxs)(`div`, {
            className: `ref-hero`,
            children: [(0, w.jsx)(`div`, {
                className: `ref-hero-kick`,
                children: `Kredily Circle · your next unlock`
            }), m ? (0, w.jsxs)(w.Fragment, {
                children: [(0, w.jsxs)(`div`, {
                    className: `ref-hero-h`,
                    children: [`You have `, (0, w.jsxs)(`b`, {
                        children: [p, ` referrals`]
                    }), ` — more than this page can total`]
                }), (0, w.jsxs)(`div`, {
                    className: `ref-hero-sub`,
                    children: [`The counts below cover your `, d.length, ` most recent referrals. Your rewards are unaffected — they come from the ledger, not this page.`]
                })]
            }) : (0, w.jsxs)(w.Fragment, {
                children: [(0, w.jsxs)(`div`, {
                    className: `ref-hero-h`,
                    children: [`Refer `, (0, w.jsxs)(`b`, {
                        children: [h.need, ` more `, h.need === 1 ? `company` : `companies`]
                    }), ` → `, ne(h.next)]
                }), (0, w.jsxs)(`div`, {
                    className: `ref-hero-sub`,
                    children: [M(d), ` successful referrals so far · rewards land automatically, computed from the ledger`]
                }), (0, w.jsxs)(`div`, {
                    className: `ref-dots`,
                    children: [Array.from({
                        length: h.span
                    }, (e, t) => (0, w.jsx)(`span`, {
                        className: `ref-dot${t<h.into?` on`:``}`
                    }, t)), (0, w.jsxs)(`span`, {
                        className: `ref-dots-lbl`,
                        children: [h.into, ` of `, h.span, ` — almost there`]
                    }), (0, w.jsx)(`span`, {
                        className: `ref-dots-lbl`,
                        style: {
                            opacity: .7
                        },
                        title: `Bigger companies count extra`,
                        children: `ⓘ bigger companies count extra`
                    })]
                })]
            }), (0, w.jsxs)(`div`, {
                className: `ref-share-row`,
                children: [(0, w.jsx)(`button`, {
                    type: `button`,
                    className: `btn ref-wa`,
                    onClick: () => c(`share`),
                    children: `🟢 Share on WhatsApp`
                }), (0, w.jsx)(`button`, {
                    type: `button`,
                    className: `btn bs`,
                    onClick: k,
                    children: `🔗 Copy link`
                }), (0, w.jsx)(`button`, {
                    type: `button`,
                    className: `btn bs`,
                    onClick: () => c(`qr`),
                    children: `▦ QR code`
                }), (0, w.jsx)(`button`, {
                    type: `button`,
                    className: `btn bs`,
                    onClick: () => c(`share`),
                    children: `✉ Email`
                })]
            }), (0, w.jsxs)(`div`, {
                className: `ref-code`,
                children: [e.link, (0, w.jsx)(`button`, {
                    type: `button`,
                    onClick: k,
                    children: `copy`
                })]
            })]
        }), (0, w.jsxs)(`div`, {
            className: `p2-kpi`,
            children: [(0, w.jsx)(Q, {
                label: `Successful referrals`,
                value: O(M(d), m),
                cls: `v-brand`,
                sub: `of ${p} total`
            }), (0, w.jsx)(Q, {
                label: `In progress`,
                value: O(N(d), m),
                sub: `on their 60-day Elite gift`
            }), (0, w.jsx)(Q, {
                label: `Available to pay out`,
                value: _ === null ? `—` : f(Math.round(_ / 100) * 100),
                cls: `v-green`,
                sub: `choose cash or 1.5× credit`
            }), (0, w.jsx)(Q, {
                label: `Pending release`,
                value: C === null ? `—` : f(Math.round(C / 100) * 100),
                cls: `v-amber`,
                sub: `30-day hold after collection`
            }), (0, w.jsx)(Q, {
                label: `Elite unlocked`,
                value: h.credits >= 3 ? `Free` : `—`,
                cls: `v-brand`,
                sub: m && h.credits < 3 ? `more referrals than we can total here` : `earned, not bought`
            })]
        }), (0, w.jsxs)(`div`, {
            className: `ref-2col`,
            children: [(0, w.jsxs)(`div`, {
                children: [(0, w.jsxs)(`div`, {
                    className: `p2-card`,
                    children: [(0, w.jsxs)(`div`, {
                        className: `p2-card-title`,
                        children: [(0, w.jsx)(`span`, {
                            children: `How it works`
                        }), (0, w.jsx)(`button`, {
                            type: `button`,
                            className: `btn bs bxs`,
                            onClick: () => c(`program`),
                            children: `Full details`
                        })]
                    }), (0, w.jsxs)(`div`, {
                        className: `ref-rew`,
                        children: [(0, w.jsxs)(`div`, {
                            className: `ref-rew-step`,
                            children: [(0, w.jsx)(`div`, {
                                className: `ref-rew-ic`,
                                children: `📤`
                            }), (0, w.jsxs)(`div`, {
                                children: [(0, w.jsx)(`div`, {
                                    className: `ref-rew-t`,
                                    children: `Refer`
                                }), (0, w.jsxs)(`div`, {
                                    className: `ref-rew-s`,
                                    children: [`Share your link. They get `, (0, w.jsx)(`b`, {
                                        children: `60 days of Kredily Elite free`
                                    }), ` — a gift from you, not a sales pitch.`]
                                })]
                            })]
                        }), (0, w.jsxs)(`div`, {
                            className: `ref-rew-step`,
                            children: [(0, w.jsx)(`div`, {
                                className: `ref-rew-ic`,
                                children: `💰`
                            }), (0, w.jsxs)(`div`, {
                                children: [(0, w.jsx)(`div`, {
                                    className: `ref-rew-t`,
                                    children: `Earn`
                                }), (0, w.jsxs)(`div`, {
                                    className: `ref-rew-s`,
                                    children: [(0, w.jsx)(`b`, {
                                        children: `20–25% of everything they pay in year 1`
                                    }), ` — as cash, or 1.5× as Kredily credit. Uncapped.`]
                                })]
                            })]
                        }), (0, w.jsxs)(`div`, {
                            className: `ref-rew-step`,
                            children: [(0, w.jsx)(`div`, {
                                className: `ref-rew-ic`,
                                children: `🔓`
                            }), (0, w.jsxs)(`div`, {
                                children: [(0, w.jsx)(`div`, {
                                    className: `ref-rew-t`,
                                    children: `Unlock`
                                }), (0, w.jsxs)(`div`, {
                                    className: `ref-rew-s`,
                                    children: [`Each successful referral unlocks Kredily features for your own team — up to `, (0, w.jsx)(`b`, {
                                        children: `Elite, free`
                                    }), `.`]
                                })]
                            })]
                        })]
                    })]
                }), (0, w.jsx)(re, {})]
            }), (0, w.jsxs)(`div`, {
                children: [(0, w.jsxs)(`div`, {
                    className: `p2-card`,
                    children: [(0, w.jsxs)(`div`, {
                        className: `p2-card-title`,
                        children: [(0, w.jsx)(`span`, {
                            children: `Your pipeline`
                        }), (0, w.jsxs)(`button`, {
                            type: `button`,
                            className: `btn bs bxs`,
                            onClick: () => t({
                                to: `/referrals/list`,
                                search: b
                            }),
                            children: [`View all `, p]
                        })]
                    }), d.slice(0, 5).map(e => (0, w.jsx)(ie, {
                        row: e,
                        onOpen: () => t({
                            to: `/referrals/list/$id`,
                            params: {
                                id: e.uu
                            }
                        })
                    }, e.uu))]
                }), (0, w.jsxs)(`div`, {
                    className: `p2-card`,
                    children: [(0, w.jsx)(`div`, {
                        className: `p2-card-title`,
                        children: `Good to know`
                    }), (0, w.jsxs)(`div`, {
                        className: `ref-fact`,
                        children: [(0, w.jsx)(`div`, {
                            className: `ref-fact-ic`,
                            children: `🏢`
                        }), (0, w.jsxs)(`div`, {
                            children: [(0, w.jsx)(`div`, {
                                className: `ref-fact-l`,
                                children: `Who gets paid`
                            }), (0, w.jsxs)(`div`, {
                                className: `ref-fact-v`,
                                children: [e.company_name, ` — rewards accrue to your company`]
                            })]
                        })]
                    }), (0, w.jsxs)(`div`, {
                        className: `ref-fact`,
                        children: [(0, w.jsx)(`div`, {
                            className: `ref-fact-ic`,
                            children: `🏦`
                        }), (0, w.jsxs)(`div`, {
                            children: [(0, w.jsx)(`div`, {
                                className: `ref-fact-l`,
                                children: `Verified payout account`
                            }), (0, w.jsx)(`div`, {
                                className: `ref-fact-v`,
                                children: e.payout_profile.bank_masked ? (0, w.jsxs)(w.Fragment, {
                                    children: [e.payout_profile.bank_masked, e.payout_profile.penny_drop_verified ? ` · penny-drop ✓` : ``]
                                }) : `—`
                            })]
                        })]
                    }), (0, w.jsxs)(`div`, {
                        className: `ref-fact`,
                        children: [(0, w.jsx)(`div`, {
                            className: `ref-fact-ic`,
                            children: `🧮`
                        }), (0, w.jsxs)(`div`, {
                            children: [(0, w.jsx)(`div`, {
                                className: `ref-fact-l`,
                                children: `Every amount is explainable`
                            }), (0, w.jsx)(`div`, {
                                className: `ref-fact-v`,
                                children: `Tap any ledger row for the full computation`
                            })]
                        })]
                    }), (0, w.jsxs)(`div`, {
                        className: `ref-fact`,
                        children: [(0, w.jsx)(`div`, {
                            className: `ref-fact-ic`,
                            children: `🛡`
                        }), (0, w.jsxs)(`div`, {
                            children: [(0, w.jsx)(`div`, {
                                className: `ref-fact-l`,
                                children: `Fair play`
                            }), (0, w.jsx)(`div`, {
                                className: `ref-fact-v`,
                                children: `Rewards pay on real usage & collected revenue only`
                            })]
                        })]
                    })]
                })]
            })]
        }), (0, w.jsx)(S, {
            open: s === `share`,
            me: e,
            onClose: () => c(null),
            onQr: () => c(`qr`)
        }), (0, w.jsx)(x, {
            open: s === `qr`,
            me: e,
            onClose: () => c(null)
        }), (0, w.jsx)(y, {
            open: s === `program`,
            onClose: () => c(null),
            onShare: () => c(`share`)
        })]
    })
}

function oe(e) {
    let t = String(e ? ? ``).replace(/[\t\r]+/g, ` `);
    return /^[\s\u0000-\u001f\u00a0]*[=+\-@]/.test(t) && (t = `'${t}`), /[",\n]/.test(t) ? `"${t.replace(/"/g,`""`)}"` : t
}

function se(e, t) {
    return [
        [`Company`, `Sector`, `Employees`, `Status`, `Size band`, `Y1 collected`, `Your cash rewards`, `Since`, `Attribution`], ...e.map(e => [e.company.name, e.company.sector, e.company.employees || ``, B[e.display_state].label, H[e.slab], p(e.y1_collected), t === null ? `` : p(k(t, e.uu)), Y(e.bound_at), U[e.attribution_method]])
    ].map(e => e.map(oe).join(`,`)).join(`
`)
}

function ce(e, t) {
    let n = new Blob([se(e, t)], {
            type: `text/csv`
        }),
        r = document.createElement(`a`);
    r.href = URL.createObjectURL(n), r.download = `referrals.csv`, document.body.appendChild(r), r.click(), r.remove(), URL.revokeObjectURL(r.href)
}

function $({
    label: e,
    value: t,
    cls: n,
    sub: r
}) {
    return (0, w.jsxs)(`div`, {
        className: `p2-kpi-tile`,
        children: [(0, w.jsx)(`div`, {
            className: `p2-kpi-lbl`,
            children: e
        }), (0, w.jsx)(`div`, {
            className: `p2-kpi-val ${n??``}`.trim(),
            children: t
        }), (0, w.jsx)(`div`, {
            className: `p2-kpi-sub`,
            children: r
        })]
    })
}

function le({
    search: e,
    onSearchChange: t
}) {
    let n = r(),
        {
            toast: c
        } = i(),
        l = a(`referrals.rewards`),
        p = _(),
        [g, v] = (0, D.useState)(null),
        y = te(),
        b = y.data ? .rows ? ? [],
        A = C({
            state: e.state,
            slab: e.slab,
            q: e.q,
            page: e.page,
            pageSize: e.pageSize
        }),
        j = A.data ? .rows ? ? [],
        M = A.data ? .total ? ? 0,
        N = ee(l),
        P = N.data ? .rows ? ? null,
        F = P ? ? [],
        [I, L] = (0, D.useState)({
            col: null,
            dir: 1
        }),
        [R, z] = (0, D.useState)(null),
        [W, G] = (0, D.useState)(null),
        K = y.data ? .truncated ? ? !1,
        q = e => O(b.filter(t => e.includes(t.display_state)).length, K),
        J = (0, D.useMemo)(() => {
            if (!I.col) return j;
            let e = e => {
                switch (I.col) {
                    case `co`:
                        return e.company.name;
                    case `state`:
                        return B[e.display_state].label;
                    case `slab`:
                        return H[e.slab];
                    case `y1`:
                        return e.y1_collected;
                    case `earn`:
                        return k(F, e.uu);
                    case `bound`:
                        return e.bound_at ? ? ``;
                    default:
                        return ``
                }
            };
            return [...j].sort((t, n) => {
                let r = e(t),
                    i = e(n);
                return (typeof r == `number` && typeof i == `number` ? r - i : String(r).localeCompare(String(i), void 0, {
                    numeric: !0
                })) * I.dir
            })
        }, [j, I, F]),
        X = e => {
            L(t => t.col === e ? {
                col: e,
                dir: t.dir === 1 ? -1 : 1
            } : {
                col: e,
                dir: 1
            })
        },
        ne = e.q.trim() !== `` || e.state !== `all` || e.slab !== `all`,
        Q = (e, t) => {
            z({
                col: e,
                anchor: s(t)
            })
        };
    return y.isError || A.isError || N.isError || p.isError ? (0, w.jsx)(E, {
        retry: () => {
            y.refetch(), A.refetch(), N.isError && N.refetch(), p.isError && p.refetch()
        }
    }) : y.data === null || A.data === null ? (0, w.jsx)(T, {}) : y.data === void 0 || A.data === void 0 ? null : (0, w.jsxs)(w.Fragment, {
        children: [(0, w.jsx)(`div`, {
            id: `ref-pipe-kpi`,
            children: (0, w.jsxs)(`div`, {
                className: `p2-kpi`,
                children: [(0, w.jsx)($, {
                    label: `Total referrals`,
                    value: y.data.total,
                    cls: `v-brand`,
                    sub: `all time`
                }), (0, w.jsx)($, {
                    label: `In progress`,
                    value: q([`clicked`, `signed_up`, `verified`]),
                    sub: `gift running`
                }), (0, w.jsx)($, {
                    label: `Activated`,
                    value: q([`activated`]),
                    cls: `v-green`,
                    sub: `real usage verified`
                }), (0, w.jsx)($, {
                    label: `Converted`,
                    value: q([`converted`, `renewed`, `churned`]),
                    cls: `v-green`,
                    sub: `paying customers`
                }), (0, w.jsx)($, {
                    label: `Needs attention`,
                    value: O(b.filter(e => e.stuck || e.display_state === `under_review`).length, K),
                    cls: `v-amber`,
                    sub: `stuck or under review`
                })]
            })
        }), (0, w.jsxs)(`div`, {
            className: `p2-card`,
            children: [(0, w.jsxs)(`div`, {
                className: `p2-card-title`,
                children: [(0, w.jsx)(`span`, {
                    children: `Your referrals`
                }), (0, w.jsxs)(`span`, {
                    style: {
                        display: `flex`,
                        gap: 8,
                        flexWrap: `wrap`
                    },
                    children: [(0, w.jsx)(`button`, {
                        type: `button`,
                        className: `btn bs bsm`,
                        onClick: () => {
                            ce(b, P);
                            let e = [];
                            y.data ? .truncated && e.push(`first ${b.length} of ${y.data.total} referrals`), l && P === null && e.push(`rewards not included`), c({
                                variant: `success`,
                                title: e.length ? `referrals.csv downloaded — ${e.join(` · `)}` : `referrals.csv downloaded`
                            })
                        },
                        children: `⬇ Export`
                    }), (0, w.jsx)(`button`, {
                        type: `button`,
                        className: `btn bp bsm`,
                        onClick: () => p.data ? v(`share`) : c({
                            variant: `info`,
                            title: `Your referral code is still loading`
                        }),
                        children: `📤 Refer another company`
                    })]
                })]
            }), (0, w.jsxs)(`div`, {
                className: `tbl-toolbar`,
                children: [(0, w.jsxs)(`div`, {
                    className: `srch`,
                    children: [(0, w.jsxs)(`svg`, {
                        viewBox: `0 0 16 16`,
                        fill: `none`,
                        stroke: `currentColor`,
                        strokeWidth: `2`,
                        children: [(0, w.jsx)(`circle`, {
                            cx: `6.5`,
                            cy: `6.5`,
                            r: `5`
                        }), (0, w.jsx)(`path`, {
                            d: `M11 11l3 3`
                        })]
                    }), (0, w.jsx)(`input`, {
                        type: `text`,
                        placeholder: `Search company…`,
                        value: e.q,
                        onChange: e => t({
                            q: e.target.value,
                            page: 1
                        })
                    })]
                }), (0, w.jsx)(`button`, {
                    type: `button`,
                    className: `btn bs bsm`,
                    style: {
                        flexShrink: 0
                    },
                    onClick: e => G({
                        anchor: s(e)
                    }),
                    children: `⨁ Filter`
                }), (0, w.jsx)(`span`, {
                    style: {
                        marginLeft: `auto`,
                        fontSize: 11.5,
                        color: `var(--ink-subtle)`,
                        fontWeight: 600
                    },
                    children: K ? `Every state shown honestly — counts cover your ${b.length} most recent referrals` : (0, w.jsx)(w.Fragment, {
                        children: `Every state shown honestly — including rejected & under review`
                    })
                })]
            }), (0, w.jsx)(`div`, {
                className: `p2-tbl`,
                children: (0, w.jsx)(`div`, {
                    className: `ref-tbl-scroll`,
                    children: (0, w.jsxs)(`table`, {
                        className: `tbl-std no-std`,
                        children: [(0, w.jsx)(`thead`, {
                            children: (0, w.jsxs)(`tr`, {
                                children: [(0, w.jsx)(o, {
                                    label: `Company`,
                                    col: `co`,
                                    state: I,
                                    onSort: X
                                }), (0, w.jsx)(o, {
                                    label: `Status`,
                                    col: `state`,
                                    state: I,
                                    onSort: X,
                                    onFunnel: Q,
                                    filtered: e.state !== `all`
                                }), (0, w.jsx)(o, {
                                    label: `Where it stands`,
                                    col: `note`,
                                    state: I,
                                    sortable: !1
                                }), (0, w.jsx)(o, {
                                    label: `Size band`,
                                    col: `slab`,
                                    state: I,
                                    onSort: X,
                                    onFunnel: Q,
                                    filtered: e.slab !== `all`
                                }), (0, w.jsx)(o, {
                                    label: `They paid (Y1)`,
                                    col: `y1`,
                                    state: I,
                                    onSort: X
                                }), (0, w.jsx)(o, {
                                    label: `Your rewards`,
                                    col: `earn`,
                                    state: I,
                                    onSort: X
                                }), (0, w.jsx)(o, {
                                    label: `Since`,
                                    col: `bound`,
                                    state: I,
                                    onSort: X
                                }), (0, w.jsx)(o, {
                                    label: ``,
                                    col: `_act`,
                                    state: I,
                                    sortable: !1
                                })]
                            })
                        }), (0, w.jsx)(`tbody`, {
                            children: J.length === 0 ? (0, w.jsx)(`tr`, {
                                children: (0, w.jsxs)(`td`, {
                                    colSpan: 8,
                                    style: {
                                        padding: 16,
                                        textAlign: `center`,
                                        color: `var(--ink-subtle)`
                                    },
                                    children: [M > 0 ? `That page is past the end of your pipeline` : ne ? `No referrals match these filters — clear them to see your full pipeline` : `No referrals yet — share your link to start`, M > 0 ? (0, w.jsxs)(w.Fragment, {
                                        children: [` — `, (0, w.jsx)(`button`, {
                                            type: `button`,
                                            className: `btn bs bxs`,
                                            onClick: () => t({
                                                page: 1
                                            }),
                                            children: `back to page 1`
                                        })]
                                    }) : null]
                                })
                            }) : J.map(e => {
                                let t = k(F, e.uu);
                                return (0, w.jsxs)(`tr`, {
                                    style: {
                                        cursor: `pointer`
                                    },
                                    onClick: () => n({
                                        to: `/referrals/list/$id`,
                                        params: {
                                            id: e.uu
                                        }
                                    }),
                                    children: [(0, w.jsx)(`td`, {
                                        style: {
                                            padding: `10px 12px`
                                        },
                                        children: (0, w.jsxs)(`div`, {
                                            style: {
                                                display: `flex`,
                                                alignItems: `center`,
                                                gap: 10
                                            },
                                            children: [(0, w.jsx)(`span`, {
                                                className: `ref-logo`,
                                                style: Z(e),
                                                children: e.company.name.charAt(0)
                                            }), (0, w.jsxs)(`div`, {
                                                children: [(0, w.jsx)(`div`, {
                                                    style: {
                                                        fontWeight: 700,
                                                        fontSize: 12.5
                                                    },
                                                    children: e.company.name
                                                }), (0, w.jsxs)(`div`, {
                                                    style: {
                                                        fontSize: 11,
                                                        color: `var(--ink-muted)`
                                                    },
                                                    children: [e.company.sector, e.company.employees ? ` · ${e.company.employees} employees` : ``]
                                                })]
                                            })]
                                        })
                                    }), (0, w.jsx)(`td`, {
                                        style: {
                                            padding: `10px 12px`
                                        },
                                        children: (0, w.jsx)(V, {
                                            state: e.display_state
                                        })
                                    }), (0, w.jsxs)(`td`, {
                                        style: {
                                            padding: `10px 12px`,
                                            fontSize: 12,
                                            color: `var(--ink-muted)`,
                                            maxWidth: 270
                                        },
                                        children: [e.stuck ? `⚠️ ` : ``, e.note]
                                    }), (0, w.jsx)(`td`, {
                                        style: {
                                            padding: `10px 12px`,
                                            fontSize: 12,
                                            fontWeight: 600
                                        },
                                        children: H[e.slab]
                                    }), (0, w.jsx)(`td`, {
                                        style: {
                                            padding: `10px 12px`,
                                            fontWeight: 700,
                                            fontVariantNumeric: `tabular-nums`
                                        },
                                        children: e.y1_collected ? f(e.y1_collected) : `—`
                                    }), (0, w.jsx)(`td`, {
                                        style: {
                                            padding: `10px 12px`,
                                            fontWeight: 700,
                                            fontVariantNumeric: `tabular-nums`
                                        },
                                        className: t ? `v-green` : ``,
                                        children: t ? f(Math.round(t / 100) * 100) : `—`
                                    }), (0, w.jsxs)(`td`, {
                                        style: {
                                            padding: `10px 12px`,
                                            fontSize: 12,
                                            color: `var(--ink-muted)`,
                                            whiteSpace: `nowrap`
                                        },
                                        children: [Y(e.bound_at), (0, w.jsx)(`div`, {
                                            style: {
                                                fontSize: 10.5
                                            },
                                            children: U[e.attribution_method]
                                        })]
                                    }), (0, w.jsx)(`td`, {
                                        style: {
                                            padding: `10px 12px`,
                                            textAlign: `right`
                                        },
                                        children: (0, w.jsx)(`button`, {
                                            type: `button`,
                                            className: `btn bs bxs`,
                                            onClick: t => {
                                                t.stopPropagation(), n({
                                                    to: `/referrals/list/$id`,
                                                    params: {
                                                        id: e.uu
                                                    }
                                                })
                                            },
                                            children: `View →`
                                        })
                                    })]
                                }, e.uu)
                            })
                        })]
                    })
                })
            }), (0, w.jsx)(`div`, {
                className: `pgr-wrap`,
                children: (0, w.jsx)(u, {
                    count: M,
                    page: e.page,
                    pageSize: e.pageSize,
                    onPageChange: e => t({
                        page: e
                    }),
                    onPageSizeChange: e => t({
                        pageSize: e,
                        page: 1
                    })
                })
            })]
        }), R ? (0, w.jsx)(m, {
            anchor: R.anchor,
            values: R.col === `state` ? [...h] : [...d],
            current: R.col === `state` ? e.state === `all` ? [] : [e.state] : e.slab === `all` ? [] : [e.slab],
            labelOf: e => R.col === `state` ? B[e].label : H[e],
            onApply: e => {
                R.col === `state` ? t({
                    state: e[e.length - 1] ? ? `all`,
                    page: 1
                }) : t({
                    slab: e[e.length - 1] ? ? `all`,
                    page: 1
                })
            },
            onClose: () => z(null)
        }) : null, W ? (0, w.jsx)(m, {
            anchor: W.anchor,
            values: [`state`, `slab`],
            current: [],
            labelOf: e => e === `state` ? `Status` : `Size band`,
            onApply: e => {
                let t = e[e.length - 1] ? ? `state`;
                G(null), z({
                    col: t,
                    anchor: W.anchor
                })
            },
            onClose: () => G(null)
        }) : null, p.data ? (0, w.jsxs)(w.Fragment, {
            children: [(0, w.jsx)(S, {
                open: g === `share`,
                me: p.data,
                onClose: () => v(null),
                onQr: () => v(`qr`)
            }), (0, w.jsx)(x, {
                open: g === `qr`,
                me: p.data,
                onClose: () => v(null)
            })]
        }) : null]
    })
}

function ue({
    open: e,
    row: t,
    referral: n,
    onClose: r
}) {
    if (!t || !n) return null;
    let i = t.currency === `cash`,
        a = t.state === `clawed`,
        o = n.company.name,
        s = n.slab === `enterprise` ? `Enterprise 25% + bonus` : n.slab === `large` ? `Large 25%` : `Standard 20%`,
        l = t.state === `settled` ? `Paid in run ${t.batch_uu??``} — see payout history for TDS and the amount received.` : t.state === `released` ? `Queued for the next monthly run once finance approves it — maker-checker, no exceptions.` : t.state === `accrued` ? `Nothing to settle yet — releases automatically on ${Y(t.hold_until)} if no refund occurs.` : a ? `Never settled — clawed back before release.` : `Granted instantly to your account — feature unlocks don’t wait for payout runs.`;
    return (0, w.jsxs)(c, {
        open: e,
        onClose: r,
        children: [(0, w.jsxs)(`div`, {
            className: `ex2cl-head`,
            children: [(0, w.jsx)(`div`, {
                className: `ex2cl-head-ic`,
                children: `🧮`
            }), (0, w.jsxs)(`div`, {
                className: `ex2cl-head-tx`,
                children: [(0, w.jsxs)(`div`, {
                    className: `ex2cl-head-t`,
                    children: [`Why `, i ? f(a ? -t.amount : t.amount) : `this unlock`, `?`]
                }), (0, w.jsxs)(`div`, {
                    className: `ex2cl-head-s`,
                    children: [o, ` · `, Y(t.date), ` · every reward is a computation, not an apology`]
                })]
            }), (0, w.jsx)(`button`, {
                type: `button`,
                className: `ex2cl-x`,
                onClick: r,
                children: `✕`
            })]
        }), (0, w.jsxs)(`div`, {
            className: `refm-chain`,
            children: [(0, w.jsxs)(`div`, {
                className: `refm-chain-card`,
                children: [(0, w.jsx)(`div`, {
                    className: `refm-chain-k`,
                    children: `1 · What happened`
                }), (0, w.jsxs)(`div`, {
                    className: `refm-chain-t`,
                    children: [K[t.event], ` event · `, t.event_ref]
                }), (0, w.jsxs)(`div`, {
                    className: `refm-chain-s`,
                    children: [Y(t.date), ` · `, o, ` · recorded on the append-only event ledger.`]
                })]
            }), (0, w.jsx)(`div`, {
                className: `refm-chain-arrow`,
                children: `↓ derives — never mutates`
            }), (0, w.jsxs)(`div`, {
                className: `refm-chain-card`,
                children: [(0, w.jsx)(`div`, {
                    className: `refm-chain-k`,
                    children: `2 · What you earned`
                }), (0, w.jsx)(`div`, {
                    className: `refm-chain-t`,
                    children: i ? `${f(t.amount)} earned` : q
                }), (0, w.jsxs)(`div`, {
                    className: `refm-chain-s`,
                    children: [`Your plan: `, s, ` of collections, months 1–12.`]
                }), i ? (0, w.jsxs)(`div`, {
                    className: `refm-math`,
                    children: [t.basis, ` = `, f(t.amount), a ? `` : ` · as credit: × 1.5 = ${f(Math.round(t.amount*1.5))}`]
                }) : null, i ? (0, w.jsxs)(`div`, {
                    className: `refm-chain-s`,
                    style: {
                        marginTop: 6
                    },
                    children: [`Hold until `, (0, w.jsx)(`b`, {
                        children: Y(t.hold_until)
                    }), ` (30 days after collection — inside the refund window). Status: `, (0, w.jsx)(`b`, {
                        children: G[t.state].label
                    }), `.`]
                }) : null]
            }), (0, w.jsx)(`div`, {
                className: `refm-chain-arrow`,
                children: `↓ derives — never mutates`
            }), (0, w.jsxs)(`div`, {
                className: `refm-chain-card`,
                children: [(0, w.jsx)(`div`, {
                    className: `refm-chain-k`,
                    children: `3 · What was delivered`
                }), (0, w.jsx)(`div`, {
                    className: `refm-chain-t`,
                    children: t.state === `settled` ? `Settled · ${t.batch_uu??``}` : t.state === `granted` ? `Feature unlock granted` : a ? `Nothing — clawed back` : `Not settled yet`
                }), (0, w.jsx)(`div`, {
                    className: `refm-chain-s`,
                    children: l
                })]
            })]
        }), (0, w.jsx)(`div`, {
            className: `refm-foot`,
            children: (0, w.jsx)(`button`, {
                type: `button`,
                className: `btn bs`,
                onClick: r,
                children: `Close`
            })
        })]
    })
}

function de({
    open: e,
    me: t,
    referral: n,
    onClose: r
}) {
    let {
        toast: a
    } = i();
    return (0, w.jsxs)(c, {
        open: e,
        onClose: r,
        children: [(0, w.jsx)(l, {
            icon: `👁`,
            title: `What ${n?.company.name??`their company`} saw`,
            sub: `${t.link??``} — warmth and specificity, not a sales page`,
            onClose: r
        }), (0, w.jsxs)(`div`, {
            className: `refm-land`,
            children: [(0, w.jsxs)(`div`, {
                className: `refm-land-top`,
                children: [(0, w.jsx)(`div`, {
                    className: `refm-land-gift`,
                    children: `🎁`
                }), (0, w.jsxs)(`div`, {
                    className: `refm-land-h`,
                    children: [t.admin_name, ` at `, t.company_name, ` gifted you`, (0, w.jsx)(`br`, {}), `2 months of Kredily Elite`]
                }), (0, w.jsx)(`div`, {
                    className: `refm-land-s`,
                    children: `Full payroll, attendance & compliance — free for 60 days, no card needed`
                })]
            }), (0, w.jsxs)(`div`, {
                className: `refm-land-body`,
                children: [(0, w.jsxs)(`div`, {
                    className: `refm-proof`,
                    children: [(0, w.jsx)(`i`, {
                        children: `⚡`
                    }), (0, w.jsxs)(`span`, {
                        children: [(0, w.jsx)(`b`, {
                            children: `First payroll in under a week`
                        }), ` — guided setup imports your people and salary structures`]
                    })]
                }), (0, w.jsxs)(`div`, {
                    className: `refm-proof`,
                    children: [(0, w.jsx)(`i`, {
                        children: `🧾`
                    }), (0, w.jsxs)(`span`, {
                        children: [(0, w.jsx)(`b`, {
                            children: `PF, ESI, PT & TDS handled`
                        }), ` — challans and filings generated for you`]
                    })]
                }), (0, w.jsxs)(`div`, {
                    className: `refm-proof`,
                    children: [(0, w.jsx)(`i`, {
                        children: `🤝`
                    }), (0, w.jsxs)(`span`, {
                        children: [(0, w.jsx)(`b`, {
                            children: `A real human onboarding`
                        }), ` — referred companies get priority setup help`]
                    })]
                }), (0, w.jsx)(`button`, {
                    type: `button`,
                    className: `refm-cta`,
                    onClick: () => a({
                        variant: `info`,
                        title: `Preview only — this is the referred company’s signup`
                    }),
                    children: `Claim your 60 days of Elite`
                }), (0, w.jsxs)(`div`, {
                    className: `refm-meta`,
                    style: {
                        textAlign: `center`
                    },
                    children: [`Signing up here pre-binds the referral to `, t.admin_name, ` — attribution is deterministic and recorded.`]
                })]
            })]
        }), (0, w.jsx)(`div`, {
            className: `refm-foot`,
            children: (0, w.jsx)(`button`, {
                type: `button`,
                className: `btn bs`,
                onClick: r,
                children: `Close`
            })
        })]
    })
}
var fe = [`Link clicked`, `Signed up`, `Verified`, `Activated`, `Converted`, `Renewed`],
    pe = {
        clicked: 0,
        signed_up: 1,
        verified: 2,
        activated: 3,
        converted: 4,
        churned: 4,
        renewed: 5,
        under_review: 1,
        rejected: 1,
        sales_assisted: 0
    };

function me({
    r: e
}) {
    return e.display_state === `rejected` ? (0, w.jsxs)(`div`, {
        className: `ref-note red`,
        children: [`🚫 `, (0, w.jsxs)(`span`, {
            children: [(0, w.jsx)(`b`, {
                children: `Rejected.`
            }), ` `, e.note, ` Related businesses (shared CA, group companies) are fine — only exact identity matches are rejected automatically.`]
        })]
    }) : e.display_state === `under_review` ? (0, w.jsxs)(`div`, {
        className: `ref-note amber`,
        children: [`🔎 `, (0, w.jsxs)(`span`, {
            children: [(0, w.jsx)(`b`, {
                children: `Under review.`
            }), ` `, e.note]
        })]
    }) : e.display_state === `sales_assisted` ? (0, w.jsxs)(`div`, {
        className: `ref-note`,
        children: [`🤝 `, (0, w.jsxs)(`span`, {
            children: [(0, w.jsx)(`b`, {
                children: `Sales-assisted.`
            }), ` `, e.note, ` Overrides only ever go in `, (0, w.jsx)(`b`, {
                children: `your`
            }), ` favour — there is no manual way for sales to claim a referral.`]
        })]
    }) : e.display_state === `churned` ? (0, w.jsxs)(`div`, {
        className: `ref-note amber`,
        children: [`📉 `, (0, w.jsxs)(`span`, {
            children: [(0, w.jsx)(`b`, {
                children: `Churned.`
            }), ` Rewards accrue only while they pay — accruals stopped with their last collection. Anything already released stays yours.`]
        })]
    }) : e.stuck ? (0, w.jsxs)(`div`, {
        className: `ref-note amber`,
        children: [`⚠️ `, (0, w.jsxs)(`span`, {
            children: [(0, w.jsx)(`b`, {
                children: `Stuck at setup.`
            }), ` A referral succeeds at `, (0, w.jsx)(`b`, {
                children: `activation`
            }), `, not signup — help them over the line and your reward progress fires automatically.`]
        })]
    }) : null
}

function he({
    r: e,
    me: t
}) {
    let n = r(),
        {
            toast: o
        } = i(),
        s = a(`referrals.rewards`),
        [c, l] = (0, D.useState)(null),
        [u, d] = (0, D.useState)(null),
        p = pe[e.display_state] ? ? 1,
        m = e.display_state === `rejected`,
        h = s ? e.rewards : [];
    return (0, w.jsxs)(w.Fragment, {
        children: [(0, w.jsx)(`button`, {
            type: `button`,
            className: `ref-back`,
            onClick: () => n({
                to: `/referrals/list`,
                search: b
            }),
            children: `← All referrals`
        }), (0, w.jsxs)(`div`, {
            className: `p2-card`,
            children: [(0, w.jsxs)(`div`, {
                style: {
                    display: `flex`,
                    alignItems: `center`,
                    gap: 13,
                    flexWrap: `wrap`
                },
                children: [(0, w.jsx)(`span`, {
                    className: `ref-logo`,
                    style: Z(e, 46),
                    children: e.company.name.charAt(0)
                }), (0, w.jsxs)(`div`, {
                    style: {
                        flex: 1,
                        minWidth: 200
                    },
                    children: [(0, w.jsx)(`div`, {
                        style: {
                            fontSize: 17,
                            fontWeight: 800,
                            letterSpacing: `-.01em`
                        },
                        children: e.company.name
                    }), (0, w.jsxs)(`div`, {
                        style: {
                            fontSize: 12,
                            color: `var(--ink-muted)`
                        },
                        children: [e.company.sector, e.company.employees ? ` · ${e.company.employees} employees` : ``, e.plan_label ? ` · ${e.plan_label}` : ``]
                    })]
                }), (0, w.jsx)(V, {
                    state: e.display_state
                }), (0, w.jsxs)(`span`, {
                    style: {
                        display: `flex`,
                        gap: 7,
                        flexWrap: `wrap`
                    },
                    children: [e.stuck ? (0, w.jsx)(`button`, {
                        type: `button`,
                        className: `btn bp bsm`,
                        onClick: () => o({
                            variant: `info`,
                            title: `Nudges aren’t live yet`,
                            description: `A WhatsApp or call from you moves this along faster.`
                        }),
                        children: `👋 Nudge them`
                    }) : null, (0, w.jsx)(`button`, {
                        type: `button`,
                        className: `btn bs bsm`,
                        onClick: () => l(`landing`),
                        children: `👁 Their landing page`
                    }), (0, w.jsx)(`button`, {
                        type: `button`,
                        className: `btn bs bsm`,
                        onClick: () => l(`share`),
                        children: `📤 Refer another`
                    })]
                })]
            }), (0, w.jsx)(`div`, {
                className: `ref-lc`,
                style: {
                    marginTop: 16
                },
                children: fe.map((e, t) => (0, w.jsxs)(`span`, {
                    style: {
                        display: `contents`
                    },
                    children: [(0, w.jsxs)(`div`, {
                        className: `ref-lc-step ${t<p?`dn`:t===p?m?`bad`:`on`:``}`.trim(),
                        children: [(0, w.jsx)(`div`, {
                            className: `ref-lc-d`,
                            children: t < p ? `✓` : t === p && m ? `✕` : t + 1
                        }), (0, w.jsx)(`div`, {
                            className: `ref-lc-l`,
                            children: e
                        })]
                    }), t < fe.length - 1 ? (0, w.jsx)(`div`, {
                        className: `ref-lc-line ${t<p?`dn`:``}`.trim()
                    }) : null]
                }, e))
            }), (0, w.jsx)(me, {
                r: e
            })]
        }), (0, w.jsxs)(`div`, {
            className: `ref-det-grid`,
            children: [(0, w.jsxs)(`div`, {
                children: [e.blockers.length ? (0, w.jsxs)(`div`, {
                    className: `p2-card`,
                    children: [(0, w.jsx)(`div`, {
                        className: `p2-card-title`,
                        children: `What's blocking activation`
                    }), e.blockers.map(e => (0, w.jsxs)(`div`, {
                        className: `ref-blk`,
                        children: [`⛔ `, (0, w.jsx)(`span`, {
                            children: e
                        })]
                    }, e)), (0, w.jsxs)(`div`, {
                        className: `ref-note`,
                        children: [`💡 `, (0, w.jsx)(`span`, {
                            children: `You can see exactly where they're stuck — a friendly WhatsApp from you moves this faster than any email from us.`
                        })]
                    })]
                }) : null, (0, w.jsxs)(`div`, {
                    className: `p2-card`,
                    children: [(0, w.jsxs)(`div`, {
                        className: `p2-card-title`,
                        children: [`Their onboarding journey`, ` `, (0, w.jsxs)(`span`, {
                            style: {
                                fontWeight: 600,
                                fontSize: 11,
                                color: `var(--ink-subtle)`
                            },
                            children: [`Invited by `, t.admin_name, ` · 60-day Elite gift`]
                        })]
                    }), e.journey.map(e => (0, w.jsxs)(`div`, {
                        className: `ref-jt-row`,
                        children: [(0, w.jsxs)(`div`, {
                            className: `ref-jt-d`,
                            children: [`Day `, e.day]
                        }), (0, w.jsxs)(`div`, {
                            style: {
                                flex: 1
                            },
                            children: [(0, w.jsxs)(`div`, {
                                className: `ref-jt-t`,
                                children: [e.title, ` `, e.status === `done` ? (0, w.jsx)(`span`, {
                                    className: `chip cp`,
                                    style: {
                                        marginLeft: 5
                                    },
                                    children: `done`
                                }) : e.status === `now` ? (0, w.jsx)(`span`, {
                                    className: `chip cl`,
                                    style: {
                                        marginLeft: 5
                                    },
                                    children: `now`
                                }) : null]
                            }), e.subtitle ? (0, w.jsx)(`div`, {
                                className: `ref-jt-s`,
                                children: e.subtitle
                            }) : null]
                        })]
                    }, `${e.day}-${e.title}`))]
                }), h.length ? (0, w.jsxs)(`div`, {
                    className: `p2-card`,
                    children: [(0, w.jsx)(`div`, {
                        className: `p2-card-title`,
                        children: `Rewards from this referral`
                    }), h.map(e => (0, w.jsxs)(`div`, {
                        className: `refm-row`,
                        style: {
                            cursor: `pointer`
                        },
                        onClick: () => d(e),
                        children: [(0, w.jsxs)(`span`, {
                            children: [Y(e.date), ` · `, K[e.event], ` `, (0, w.jsxs)(`span`, {
                                style: {
                                    color: `var(--ink-subtle)`
                                },
                                children: [`· `, e.basis]
                            })]
                        }), (0, w.jsx)(`b`, {
                            className: e.state === `clawed` ? `v-red` : e.currency === `cash` ? `v-green` : `v-brand`,
                            children: e.currency === `cash` ? f(e.state === `clawed` ? -e.amount : e.amount) : q
                        })]
                    }, e.uu)), (0, w.jsxs)(`div`, {
                        className: `ref-note`,
                        children: [`🧮 `, (0, w.jsx)(`span`, {
                            children: `Tap any line for the full event → reward → payout chain.`
                        })]
                    })]
                }) : null]
            }), (0, w.jsxs)(`div`, {
                children: [(0, w.jsxs)(`div`, {
                    className: `p2-card`,
                    children: [(0, w.jsx)(`div`, {
                        className: `p2-card-title`,
                        children: `Details`
                    }), (0, w.jsxs)(`div`, {
                        className: `ref-fact`,
                        children: [(0, w.jsx)(`div`, {
                            className: `ref-fact-ic`,
                            children: `👤`
                        }), (0, w.jsxs)(`div`, {
                            children: [(0, w.jsx)(`div`, {
                                className: `ref-fact-l`,
                                children: `Contact`
                            }), (0, w.jsx)(`div`, {
                                className: `ref-fact-v`,
                                children: e.contact_name ? ? `—`
                            })]
                        })]
                    }), (0, w.jsxs)(`div`, {
                        className: `ref-fact`,
                        children: [(0, w.jsx)(`div`, {
                            className: `ref-fact-ic`,
                            children: `🔗`
                        }), (0, w.jsxs)(`div`, {
                            children: [(0, w.jsx)(`div`, {
                                className: `ref-fact-l`,
                                children: `How it was attributed`
                            }), (0, w.jsx)(`div`, {
                                className: `ref-fact-v`,
                                children: U[e.attribution_method]
                            })]
                        })]
                    }), (0, w.jsxs)(`div`, {
                        className: `ref-fact`,
                        children: [(0, w.jsx)(`div`, {
                            className: `ref-fact-ic`,
                            children: `📅`
                        }), (0, w.jsxs)(`div`, {
                            children: [(0, w.jsx)(`div`, {
                                className: `ref-fact-l`,
                                children: `Referred`
                            }), (0, w.jsx)(`div`, {
                                className: `ref-fact-v`,
                                children: Y(e.bound_at)
                            })]
                        })]
                    }), (0, w.jsxs)(`div`, {
                        className: `ref-fact`,
                        children: [(0, w.jsx)(`div`, {
                            className: `ref-fact-ic`,
                            children: `📏`
                        }), (0, w.jsxs)(`div`, {
                            children: [(0, w.jsx)(`div`, {
                                className: `ref-fact-l`,
                                children: `Size band`
                            }), (0, w.jsxs)(`div`, {
                                className: `ref-fact-v`,
                                children: [H[e.slab], e.slab === `standard` ? `` : ` — higher rate applies`]
                            })]
                        })]
                    }), (0, w.jsxs)(`div`, {
                        className: `ref-fact`,
                        children: [(0, w.jsx)(`div`, {
                            className: `ref-fact-ic`,
                            children: `💰`
                        }), (0, w.jsxs)(`div`, {
                            children: [(0, w.jsx)(`div`, {
                                className: `ref-fact-l`,
                                children: `They paid (year 1)`
                            }), (0, w.jsx)(`div`, {
                                className: `ref-fact-v`,
                                children: e.y1_collected ? f(e.y1_collected) : `Nothing yet`
                            })]
                        })]
                    })]
                }), (0, w.jsxs)(`div`, {
                    className: `p2-card`,
                    children: [(0, w.jsxs)(`div`, {
                        className: `p2-card-title`,
                        children: [`Attribution record `, (0, w.jsx)(`span`, {
                            style: {
                                fontWeight: 600,
                                fontSize: 11,
                                color: `var(--ink-subtle)`
                            },
                            children: `append-only`
                        })]
                    }), (0, w.jsx)(`div`, {
                        className: `ref-attr`,
                        children: e.attribution.map(e => (0, w.jsxs)(`div`, {
                            className: `ref-attr-rec${e.superseded?` old`:``}`,
                            children: [(0, w.jsxs)(`div`, {
                                className: `ref-attr-m`,
                                children: [W[e.method], e.superseded ? (0, w.jsx)(`span`, {
                                    className: `chip ci`,
                                    style: {
                                        marginLeft: 4
                                    },
                                    children: `superseded`
                                }) : (0, w.jsx)(`span`, {
                                    className: `chip cp`,
                                    style: {
                                        marginLeft: 4
                                    },
                                    children: `effective`
                                })]
                            }), (0, w.jsxs)(`div`, {
                                className: `ref-attr-e`,
                                children: [X(e.ts), ` · `, e.actor, (0, w.jsx)(`br`, {}), e.evidence]
                            })]
                        }, e.ts))
                    }), (0, w.jsxs)(`div`, {
                        className: `ref-note`,
                        children: [`🔒 `, (0, w.jsx)(`span`, {
                            children: `Records are never overwritten — corrections append a superseding record with evidence. Disputes are settled by reading the chain.`
                        })]
                    })]
                })]
            })]
        }), (0, w.jsx)(de, {
            open: c === `landing`,
            me: t,
            referral: e,
            onClose: () => l(null)
        }), (0, w.jsx)(S, {
            open: c === `share`,
            me: t,
            onClose: () => l(null),
            onQr: () => l(`qr`)
        }), (0, w.jsx)(x, {
            open: c === `qr`,
            me: t,
            onClose: () => l(null)
        }), (0, w.jsx)(ue, {
            open: u !== null,
            row: u,
            referral: e,
            onClose: () => d(null)
        })]
    })
}

function ge({
    children: e
}) {
    let t = _();
    return t.isError ? (0, w.jsx)(E, {
        retry: () => {
            t.refetch()
        }
    }) : t.data === void 0 ? null : t.data === null ? (0, w.jsx)(T, {}) : (0, w.jsx)(w.Fragment, {
        children: e(t.data)
    })
}

function _e() {
    return (0, w.jsx)(`div`, {
        className: `screen active`,
        id: `ref-admin-home`,
        children: (0, w.jsx)(`div`, {
            id: `ref-home-wrap`,
            children: (0, w.jsx)(ge, {
                children: e => (0, w.jsx)(ae, {
                    me: e
                })
            })
        })
    })
}

function ve({
    search: e,
    onSearchChange: t
}) {
    return (0, w.jsx)(`div`, {
        className: `screen active`,
        id: `ref-admin-pipe`,
        children: (0, w.jsx)(le, {
            search: e,
            onSearchChange: t
        })
    })
}

function ye({
    id: e
}) {
    let t = r(),
        n = _(),
        i = g(e),
        a = null;
    return a = n.isError || i.isError ? (0, w.jsx)(E, {
        retry: () => {
            n.refetch(), i.refetch()
        }
    }) : n.data === void 0 || i.data === void 0 ? null : n.data === null ? (0, w.jsx)(T, {}) : i.data === null ? (0, w.jsxs)(`div`, {
        className: `ref-empty`,
        children: [(0, w.jsx)(`div`, {
            className: `ref-empty-ic`,
            children: `🔍`
        }), (0, w.jsx)(`h3`, {
            children: `Referral not found`
        }), (0, w.jsx)(`p`, {
            children: `This referral doesn't exist or isn't yours to see.`
        }), (0, w.jsx)(`button`, {
            type: `button`,
            className: `btn bp bsm`,
            style: {
                marginTop: 14
            },
            onClick: () => t({
                to: `/referrals/list`,
                search: b
            }),
            children: `← All referrals`
        })]
    }) : (0, w.jsx)(he, {
        r: i.data,
        me: n.data
    }), (0, w.jsx)(`div`, {
        className: `screen active`,
        id: `ref-admin-det`,
        children: (0, w.jsx)(`div`, {
            id: `ref-det-wrap`,
            children: a
        })
    })
}
export {
    ve as n, _e as r, ye as t
};