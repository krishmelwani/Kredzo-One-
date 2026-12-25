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
} from "./useAuth-DkEkuI-s.js";
import {
    t as i
} from "./kredily-logo-BeC7yeG8.js";
var a = e(t(), 1),
    o = n(),
    s = ``;

function c() {
    return (0, o.jsxs)(`div`, {
        style: {
            position: `fixed`,
            inset: 0,
            display: `flex`,
            flexDirection: `row`,
            alignItems: `center`,
            justifyContent: `center`,
            gap: 16,
            background: `var(--bg, #f5f5f7)`
        },
        children: [(0, o.jsx)(`img`, {
            src: i,
            alt: `Kredily`,
            style: {
                height: 36,
                opacity: .9
            }
        }), (0, o.jsx)(`div`, {
            style: {
                width: 40,
                height: 40,
                border: `3px solid var(--accent-50)`,
                borderTopColor: `var(--accent)`,
                borderRadius: `50%`,
                animation: `spin 0.7s linear infinite`
            }
        }), (0, o.jsx)(`style`, {
            children: `@keyframes spin { to { transform: rotate(360deg); } }`
        })]
    })
}

function l() {
    return (0, o.jsxs)(`div`, {
        style: {
            position: `fixed`,
            inset: 0,
            display: `flex`,
            flexDirection: `column`,
            alignItems: `center`,
            justifyContent: `center`,
            gap: 12,
            background: `var(--bg, #f5f5f7)`,
            textAlign: `center`,
            padding: 24
        },
        children: [(0, o.jsx)(`img`, {
            src: i,
            alt: `Kredily`,
            style: {
                height: 36,
                opacity: .9
            }
        }), (0, o.jsx)(`h1`, {
            style: {
                fontSize: 20,
                fontWeight: 600,
                margin: 0
            },
            children: `This page isn't available for your account`
        }), (0, o.jsx)(`p`, {
            style: {
                color: `#666`,
                margin: 0
            },
            children: `Your account type doesn't have access to Kredily 3.0 yet.`
        }), (0, o.jsx)(`a`, {
            href: `${s}/company/dashboard/`,
            style: {
                color: `var(--accent)`
            },
            children: `Go to the classic dashboard`
        }), (0, o.jsx)(`a`, {
            href: `${s}/accounts/logout/`,
            style: {
                color: `#666`,
                fontSize: 14
            },
            children: `Log out and sign in as a different user`
        })]
    })
}

function u({
    children: e
}) {
    let {
        isLoading: t,
        isAuthenticated: n,
        isForbidden: i
    } = r();
    return (0, a.useEffect)(() => {
        !t && !n && !i && (window.location.href = `/login`)
    }, [t, n, i]), t ? (0, o.jsx)(c, {}) : i ? (0, o.jsx)(l, {}) : n ? (0, o.jsx)(o.Fragment, {
        children: e
    }) : null
}
export {
    u as t
};