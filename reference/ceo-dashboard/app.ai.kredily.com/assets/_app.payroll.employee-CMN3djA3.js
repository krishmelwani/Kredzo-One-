import {
    i as e
} from "./chunk-aKtaBQYM.js";
import {
    t
} from "./react-DxZHKUKd.js";
import {
    n
} from "./Match-dddoHV7C.js";
import {
    t as r
} from "./jsx-runtime-BqYSgJeI.js";
import {
    n as i
} from "./useNavigate-BdPvFcYt.js";
import {
    t as a
} from "./useAuth-DkEkuI-s.js";
import {
    n as o
} from "./Toast-3fL0CG5X.js";
import {
    Jo as s,
    _a as c
} from "./index-BxvwRR6o.js";
var l = e(t()),
    u = r(),
    d = [{
        id: `hub`,
        label: `✦ Hub`
    }, {
        id: `slips`,
        label: `Payslips`
    }, {
        id: `tax`,
        label: `Tax Center`,
        badge: `!`,
        amber: !0
    }, {
        id: `struct`,
        label: `Salary Structure`
    }, {
        id: `reimb`,
        label: `Reimbursements`
    }, {
        id: `bank`,
        label: `Bank & Account`
    }];

function f() {
    let e = i(),
        t = s(),
        r = d.find(e => t({
            to: `/payroll/employee/${e.id}`
        })) ? .id ? ? `hub`,
        {
            user: f
        } = a(),
        {
            data: p
        } = c(f ? .id ? ? ``),
        m = p ? .latestPayslip,
        {
            toast: h
        } = o(),
        [g, _] = (0, l.useState)(!1);
    async function v() {
        if (!(!m || !f ? .id || g)) {
            _(!0);
            try {
                let e = await fetch(`/kapi/v1/payroll/core/payslip/${f.id}/${m.month}/${m.year}/download/`, {
                    credentials: `include`
                });
                if (!e.ok) {
                    h({
                        variant: `error`,
                        title: `Download failed`,
                        description: `Payslip PDF not available.`
                    });
                    return
                }
                let t = await e.blob(),
                    n = URL.createObjectURL(t),
                    r = document.createElement(`a`);
                r.href = n, r.download = `Payslip-${m.month}-${m.year}.pdf`, document.body.appendChild(r), r.click(), document.body.removeChild(r), setTimeout(() => URL.revokeObjectURL(n), 5e3), h({
                    variant: `success`,
                    title: `Payslip downloaded`
                })
            } catch {
                h({
                    variant: `error`,
                    title: `Download failed`,
                    description: `Network error.`
                })
            } finally {
                _(!1)
            }
        }
    }
    return (0, u.jsxs)(`div`, {
        id: `p2-employee`,
        className: `role-panel`,
        style: {
            display: `flex`,
            flexDirection: `column`,
            height: `100%`
        },
        children: [(0, u.jsxs)(`div`, {
            className: `p2-hdr`,
            children: [(0, u.jsxs)(`div`, {
                className: `p2-hdr-top`,
                children: [(0, u.jsxs)(`div`, {
                    className: `p2-title`,
                    children: [(0, u.jsx)(`h2`, {
                        children: `My Pay`
                    }), (0, u.jsx)(`div`, {
                        style: {
                            marginLeft: 14
                        },
                        children: (0, u.jsx)(`p`, {
                            children: `Salary · payslips · tax — all in one place`
                        })
                    })]
                }), (0, u.jsxs)(`div`, {
                    style: {
                        display: `flex`,
                        gap: 8
                    },
                    children: [p ? .form16Url && (0, u.jsx)(`button`, {
                        type: `button`,
                        className: `btn bs bsm`,
                        onClick: () => window.open(p.form16Url, `_blank`),
                        children: `⬇ Form 16`
                    }), (0, u.jsx)(`button`, {
                        type: `button`,
                        className: `btn bp bsm`,
                        onClick: v,
                        disabled: g || !m,
                        style: {
                            display: `flex`,
                            alignItems: `center`,
                            gap: 6
                        },
                        children: g ? (0, u.jsxs)(u.Fragment, {
                            children: [(0, u.jsx)(`span`, {
                                style: {
                                    width: 14,
                                    height: 14,
                                    border: `2px solid rgba(255,255,255,.4)`,
                                    borderTopColor: `#fff`,
                                    borderRadius: `50%`,
                                    display: `inline-block`,
                                    animation: `spin 0.7s linear infinite`
                                }
                            }), `Downloading…`]
                        }) : `⬇ Download Payslip`
                    }), (0, u.jsx)(`style`, {
                        children: `@keyframes spin{to{transform:rotate(360deg)}}`
                    })]
                })]
            }), (0, u.jsx)(`div`, {
                className: `p2-subtabs`,
                children: d.map(t => (0, u.jsxs)(`button`, {
                    type: `button`,
                    className: `p2-stab${r===t.id?` active`:``}`,
                    onClick: () => e({
                        to: `/payroll/employee/${t.id}`
                    }),
                    children: [t.label, t.badge && (0, u.jsx)(`span`, {
                        className: `p2-stab-n${t.amber?` p2-stab-amber`:``}`,
                        children: t.badge
                    })]
                }, t.id))
            })]
        }), (0, u.jsx)(`div`, {
            className: `screen active`,
            style: {
                flex: 1,
                overflowY: `auto`,
                padding: `0 24px 24px`,
                display: `flex`,
                flexDirection: `column`
            },
            children: (0, u.jsx)(n, {})
        })]
    })
}
export {
    f as component
};