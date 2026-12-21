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
    t as i
} from "./useQuery-DNYBQ5CA.js";
import {
    n as a
} from "./Toast-3fL0CG5X.js";
import "./ui-DNbO7hJK.js";
import {
    Ba as o,
    Ha as s,
    La as c,
    Ma as l,
    Na as u,
    Va as d,
    ct as f
} from "./index-BxvwRR6o.js";
var p = `/kapi/v1/referrals`,
    m = class extends Error {
        status;
        code;
        body;
        constructor(e, t, n, r) {
            super(e), this.name = `ReferralsApiError`, this.status = t, this.code = n, this.body = r
        }
        get isFlagOff() {
            return this.status === 404
        }
    };
async function h(e, t, n) {
    let r = await fetch(`${p}${e}`, {
            credentials: `include`,
            ...t,
            headers: {
                Accept: `application/json`,
                ...t.headers ? ? {}
            }
        }),
        i = null;
    try {
        i = await r.json()
    } catch {}
    if (!r.ok) throw new m(i ? .error ? .message || `${n} → ${r.status}`, r.status, i ? .error ? .code || `HTTP_ERROR`, i);
    return i ? .data
}
async function g(e, t, n) {
    return t.parse(await h(e, {
        method: `GET`,
        signal: n
    }, `GET ${e}`))
}
var _ = {
    all: [`referrals`],
    me: () => [`referrals`, `me`],
    list: e => [`referrals`, `list`, e],
    allRows: () => [`referrals`, `all-rows`],
    detail: e => [`referrals`, `detail`, e],
    ledger: () => [`referrals`, `ledger`],
    batches: () => [`referrals`, `batches`]
};
async function v(e) {
    try {
        return await e()
    } catch (e) {
        if (e instanceof m && e.isFlagOff) return null;
        throw e
    }
}

function y(e = !0) {
    return i({
        queryKey: _.me(),
        queryFn: () => v(() => g(`/me/`, d)),
        enabled: e,
        staleTime: 6e4
    })
}

function b(e) {
    let t = new URLSearchParams;
    return e.state !== `all` && t.set(`state`, e.state), e.slab !== `all` && t.set(`slab`, e.slab), e.q && t.set(`q`, e.q), t.set(`page`, String(Math.max(1, e.page))), t.set(`page_size`, String(e.pageSize ? ? 10)), `?${t}`
}

function x(e, t = !0) {
    return i({
        queryKey: _.list(e),
        queryFn: () => v(() => g(`/${b(e)}`, s)),
        placeholderData: r,
        enabled: t,
        staleTime: 3e4
    })
}
var S = {
        state: `all`,
        slab: `all`,
        q: ``,
        page: 1,
        pageSize: 100
    },
    C = (e, t) => g(`/${b({...S,page:e})}`, s, t);

function w() {
    return i({
        queryKey: _.allRows(),
        queryFn: async ({
            signal: e
        }) => {
            let t = await v(() => C(1, e));
            if (t === null) return null;
            let n = t.page_size || S.pageSize || 10,
                r = Math.min(50, Math.max(1, Math.ceil(t.total / Math.max(1, n)))),
                i = [t],
                a = 2;
            r > 1 && await Promise.all(Array.from({
                length: Math.min(6, r - 1)
            }, async () => {
                for (let t = a++; t <= r; t = a++) i.push(await C(t, e))
            }));
            let o = [],
                s = new Set;
            for (let e of i.sort((e, t) => e.page - t.page))
                for (let t of e.rows) s.has(t.uu) || (s.add(t.uu), o.push(t));
            let c = Math.max(...i.map(e => e.total));
            return {
                rows: o,
                total: c,
                truncated: o.length < c
            }
        },
        retry: 1,
        staleTime: 3e4
    })
}

function T(e) {
    return i({
        queryKey: _.detail(e),
        queryFn: () => v(() => g(`/${encodeURIComponent(e)}/`, o)),
        enabled: !!e,
        staleTime: 3e4
    })
}

function E(e = !0) {
    return i({
        queryKey: _.ledger(),
        queryFn: () => v(() => g(`/ledger/`, c)),
        enabled: e,
        staleTime: 3e4
    })
}
var D = {
        state: `all`,
        slab: `all`,
        q: ``,
        page: 1,
        pageSize: 1
    },
    O = {
        state: `all`,
        slab: `all`,
        q: ``,
        page: 1,
        pageSize: 10
    },
    k = e(t(), 1),
    A = e(f(), 1);

function j(e) {
    return `We run our payroll + attendance on Kredily — took us from spreadsheets to one app. This link gets you 2 months of their full Elite plan free: ${e.link}. Worth a look before your next payroll cycle.`
}

function M(e) {
    let t = e.link ? ? ``;
    return t.startsWith(`http`) ? t : `https://${t}`
}
async function N(e) {
    try {
        if (navigator.clipboard ? .writeText) return await navigator.clipboard.writeText(e), !0
    } catch {}
    return !1
}
async function P(e, t) {
    if (!e.link) {
        t({
            variant: `info`,
            title: `Your referral link isn’t ready yet`,
            description: `It appears here as soon as your referral code is created.`
        });
        return
    }
    if (await N(M(e))) {
        t({
            variant: `success`,
            title: `Link copied — ${e.link}`
        });
        return
    }
    t({
        variant: `error`,
        title: `Couldn’t copy the link`,
        description: `Copy it manually: ${e.link}`
    })
}
async function F(e, t, n) {
    await N(e) ? t({
        variant: `success`,
        title: `${n} copied`
    }) : t({
        variant: `error`,
        title: `Couldn’t copy the ${n.toLowerCase()}`
    })
}
async function I(e, t) {
    if (typeof navigator.share == `function`) try {
        await navigator.share({
            text: t,
            url: M(e)
        });
        return
    } catch {}
    window.open(`https://wa.me/?text=${encodeURIComponent(t)}`, `_blank`, `noopener`)
}
var L = n();

function R({
    open: e,
    me: t,
    onClose: n
}) {
    let {
        toast: r
    } = a(), [i, o] = (0, k.useState)(``);
    (0, k.useEffect)(() => {
        if (!e) return;
        let n = !0;
        return A.toString(M(t), {
            type: `svg`,
            width: 200,
            margin: 2,
            color: {
                dark: `#0f121e`,
                light: `#ffffff`
            }
        }).then(e => {
            n && o(e)
        }).catch(() => {
            n && o(``)
        }), () => {
            n = !1
        }
    }, [e, t]);
    let s = async () => {
        try {
            let e = await A.toDataURL(M(t), {
                    width: 640,
                    margin: 2
                }),
                n = document.createElement(`a`);
            n.href = e, n.download = `kredily-referral-${t.code}.png`, document.body.appendChild(n), n.click(), n.remove(), r({
                variant: `success`,
                title: `QR downloaded as PNG`
            })
        } catch {
            r({
                variant: `warning`,
                title: `Could not generate the QR image`
            })
        }
    };
    return !t.code || !t.link ? (0, L.jsxs)(l, {
        open: e,
        onClose: n,
        children: [(0, L.jsx)(u, {
            icon: `▦`,
            title: `Your referral QR`,
            sub: `Your referral code isn't ready yet`,
            onClose: n
        }), (0, L.jsx)(`div`, {
            className: `refm-meta`,
            children: `Your company doesn't have a referral code yet — it's created automatically. Check back shortly.`
        }), (0, L.jsx)(`div`, {
            className: `refm-foot`,
            children: (0, L.jsx)(`button`, {
                type: `button`,
                className: `btn bs`,
                onClick: n,
                children: `Close`
            })
        })]
    }) : (0, L.jsxs)(l, {
        open: e,
        onClose: n,
        children: [(0, L.jsx)(u, {
            icon: `▦`,
            title: `Your referral QR`,
            sub: `Print it, stick it at the front desk, flash it at events`,
            onClose: n
        }), (0, L.jsxs)(`div`, {
            className: `refm-qr`,
            children: [(0, L.jsx)(`span`, {
                style: {
                    display: `contents`
                },
                dangerouslySetInnerHTML: {
                    __html: i
                }
            }), (0, L.jsx)(`div`, {
                style: {
                    fontSize: 13,
                    fontWeight: 800
                },
                children: t.link
            })]
        }), (0, L.jsxs)(`div`, {
            className: `refm-foot`,
            children: [(0, L.jsx)(`button`, {
                type: `button`,
                className: `btn bs`,
                onClick: n,
                children: `Close`
            }), (0, L.jsx)(`button`, {
                type: `button`,
                className: `btn bp`,
                onClick: () => {
                    s(), n()
                },
                children: `⬇ Download`
            })]
        })]
    })
}

function z({
    open: e,
    onClose: t,
    onShare: n
}) {
    return (0, L.jsxs)(l, {
        open: e,
        onClose: t,
        children: [(0, L.jsx)(u, {
            icon: `📜`,
            title: `How Kredily Circle works`,
            sub: `The whole deal, in plain words`,
            onClose: t
        }), [
            [`They get`, (0, L.jsx)(`b`, {
                children: `60 days of Elite free + guided onboarding — a gift, not a discount`
            }, `v`)],
            [`You earn cash`, (0, L.jsx)(`b`, {
                children: `20% of everything they pay in year 1 (25% for Large/Enterprise)`
            }, `v`)],
            [`…or credit`, (0, L.jsx)(`b`, {
                children: `1.5× the cash value, auto-applied to your invoices (default)`
            }, `v`)],
            [`You unlock`, (0, L.jsx)(`b`, {
                children: `Kredily features for your own team, up to full Elite free`
            }, `v`)],
            [`Rewards fire on`, (0, L.jsx)(`b`, {
                children: `Real usage (activation) and collected payments — never on signups`
            }, `v`)],
            [`Paid to`, (0, L.jsx)(`b`, {
                children: `Your company's verified bank account · monthly, after a 30-day hold`
            }, `v`)],
            [`Caps`, (0, L.jsxs)(`b`, {
                children: [`Cash is uncapped · feature unlocks cap at the Elite set (minus BGV/ATS/Live`, `\xA0`, `Tracking)`]
            }, `v`)],
            [`Fair-play rules`, (0, L.jsx)(`b`, {
                children: `Refunds claw back proportionally · fraud voids unreleased rewards · adverse changes need 30-day notice and never touch what you've earned`
            }, `v`)]
        ].map(([e, t]) => (0, L.jsxs)(`div`, {
            className: `refm-row`,
            children: [(0, L.jsx)(`span`, {
                children: e
            }), t]
        }, e)), (0, L.jsxs)(`div`, {
            className: `refm-foot`,
            children: [(0, L.jsx)(`button`, {
                type: `button`,
                className: `btn bs`,
                onClick: t,
                children: `Close`
            }), (0, L.jsx)(`button`, {
                type: `button`,
                className: `btn bp`,
                onClick: () => {
                    t(), n()
                },
                children: `📤 Start referring`
            })]
        })]
    })
}

function B({
    open: e,
    me: t,
    onClose: n,
    onQr: r
}) {
    let {
        toast: i
    } = a(), [o, s] = (0, k.useState)(``);
    return (0, k.useEffect)(() => {
        e && s(j(t))
    }, [e, t]), !t.code || !t.link ? (0, L.jsxs)(l, {
        open: e,
        onClose: n,
        children: [(0, L.jsx)(u, {
            icon: `📤`,
            title: `Share your referral`,
            sub: `Your referral code isn't ready yet`,
            onClose: n
        }), (0, L.jsx)(`div`, {
            className: `refm-meta`,
            children: `Your company doesn't have a referral code yet — it's created automatically. Check back shortly.`
        }), (0, L.jsx)(`div`, {
            className: `refm-foot`,
            children: (0, L.jsx)(`button`, {
                type: `button`,
                className: `btn bs`,
                onClick: n,
                children: `Close`
            })
        })]
    }) : (0, L.jsxs)(l, {
        open: e,
        onClose: n,
        children: [(0, L.jsx)(u, {
            icon: `📤`,
            title: `Share your referral`,
            sub: `Gift-framed and personal — edit before you send`,
            onClose: n
        }), (0, L.jsx)(`textarea`, {
            className: `refm-wa-box`,
            value: o,
            onChange: e => s(e.target.value),
            "aria-label": `Share message`
        }), (0, L.jsx)(`div`, {
            className: `refm-meta`,
            children: `Your name and company appear on their landing page — names humanise, discounts commoditise.`
        }), (0, L.jsxs)(`div`, {
            className: `refm-foot`,
            children: [(0, L.jsx)(`button`, {
                type: `button`,
                className: `btn bs`,
                onClick: r,
                children: `▦ QR`
            }), (0, L.jsx)(`button`, {
                type: `button`,
                className: `btn bs`,
                onClick: () => P(t, i),
                children: `🔗 Copy link`
            }), (0, L.jsx)(`button`, {
                type: `button`,
                className: `btn bs`,
                onClick: () => {
                    F(o, i, `Message`)
                },
                children: `📋 Copy message`
            }), (0, L.jsx)(`button`, {
                type: `button`,
                className: `btn bp`,
                style: {
                    background: `linear-gradient(135deg,#25d366,#128c7e)`
                },
                onClick: () => {
                    I(t, o), n()
                },
                children: `🟢 Send on WhatsApp`
            })]
        })]
    })
}
export {
    D as a, T as c, y as d, P as i, E as l, z as n, O as o, R as r, w as s, B as t, x as u
};