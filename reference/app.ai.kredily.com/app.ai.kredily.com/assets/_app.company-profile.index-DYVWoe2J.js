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
} from "./react-dom-rMUovVdx.js";
import {
    T as i,
    p as a,
    t as o
} from "./useQuery-DNYBQ5CA.js";
import {
    t as s
} from "./useMutation-BkznPyBG.js";
import {
    n as c,
    t as l
} from "./useAuth-DkEkuI-s.js";
import {
    n as u
} from "./OrgLocaleProvider-DNA7X0rP.js";
import {
    n as d
} from "./Toast-3fL0CG5X.js";
import {
    n as f
} from "./ui-DNbO7hJK.js";
import {
    t as p
} from "./ConfirmDialog-DgihC2Up.js";
import {
    t as m
} from "./Modal-C3p2NS52.js";
import {
    f as h,
    h as g,
    r as _,
    s as v
} from "./schemas-0EXweDvc.js";
import {
    A as y,
    Ko as b,
    _n as x,
    an as S,
    bn as C,
    cn as w,
    fn as T,
    ga as E,
    gn as D,
    hn as O,
    ln as k,
    on as A,
    pn as j,
    un as M,
    vn as N,
    xn as P,
    yn as F
} from "./index-BxvwRR6o.js";
import {
    C as ee,
    S as I,
    _ as L,
    a as R,
    b as z,
    c as B,
    d as te,
    f as ne,
    g as V,
    h as H,
    i as U,
    l as W,
    m as re,
    n as ie,
    o as ae,
    p as oe,
    r as G,
    s as K,
    t as se,
    u as q,
    v as ce,
    x as le,
    y as ue
} from "./proto-BD_StoX0.js";
import {
    i as de,
    n as fe,
    r as pe,
    t as me
} from "./use-admins-Cq3C_y9O.js";
import {
    t as he
} from "./use-logo-upload-ChEQBFap.js";
import {
    n as ge,
    r as _e
} from "./address-form-2bZzZrFx.js";
import {
    t as ve
} from "./AddressFormFields-CJi0ZdkW.js";
import {
    t as ye
} from "./use-designations-CwO0MpXJ.js";
var J = e(t(), 1);

function be() {
    let e = a(),
        t = () => e.invalidateQueries({
            queryKey: [`company-profile`, `overview`]
        });
    return {
        saveDetails: s({
            mutationFn: e => P(`PUT`, `/overview/`, e),
            onSuccess: t
        }),
        saveSocial: s({
            mutationFn: e => P(`PUT`, `/overview/`, {
                section: `social`,
                ...e
            }),
            onSuccess: t
        })
    }
}
var xe = h({
    available: v(),
    normalized: g(),
    reason: _([`format`, `reserved`, `taken`, `same`]).nullable(),
    url: g().nullable().optional()
});

function Se(e) {
    return F(`/domain/check/?domain=${encodeURIComponent(e)}`, xe)
}

function Ce(e) {
    try {
        let t = new URL(e);
        return t.protocol === `https:` && t.hostname.endsWith(`.kredily.com`)
    } catch {
        return !1
    }
}
var we = [`company-profile`, `domain-change`];

function Te() {
    let {
        toast: e
    } = d();
    return s({
        mutationKey: we,
        mutationFn: e => P(`PUT`, `/domain/`, {
            domain_name: e,
            confirm: !0
        }),
        onSuccess: t => {
            Ce(t.redirect_url) ? window.location.assign(t.redirect_url) : e({
                variant: `info`,
                title: `Domain changed`,
                description: `Please sign in at your new company URL.`
            })
        },
        onError: t => e({
            variant: `error`,
            title: `Could not change domain`,
            description: t instanceof Error ? t.message : void 0
        })
    })
}
var Y = n(),
    Ee = {
        format: `Invalid: use letters and numbers only (1-63).`,
        reserved: `Reserved: please choose another name.`,
        taken: `Not available: this domain is already taken.`,
        same: `Unchanged: this is your current domain.`
    };

function De(e) {
    return /^[a-z0-9]{1,63}$/.test(e.trim().toLowerCase())
}

function Oe({
    currentDomain: e,
    idle: t = `input`
}) {
    let n = Te(),
        r = b({
            mutationKey: we
        }) > 0 || n.isPending,
        [i, a] = (0, J.useState)(!1),
        [o, s] = (0, J.useState)(``),
        [c, l] = (0, J.useState)(null),
        [u, d] = (0, J.useState)(!1),
        f = i && o !== `` && !De(o);
    (0, J.useEffect)(() => {
        if (!i || !o || !De(o)) return;
        let e = !0,
            t = setTimeout(() => {
                Se(o.trim()).then(t => {
                    e && l({
                        name: o,
                        res: t
                    })
                }).catch(() => {
                    e && l({
                        name: o,
                        res: `error`
                    })
                })
            }, 400);
        return () => {
            e = !1, clearTimeout(t)
        }
    }, [i, o]);
    let m = !i || !o || f ? null : c ? .name === o ? c.res : `checking`,
        h = typeof m == `object` && !!m && m.available,
        g = typeof m == `object` && m ? m.url ? ? `` : ``,
        _ = () => {
            a(!1), s(``), l(null), d(!1)
        },
        v = () => {
            s(e), a(!0)
        },
        y = () => {
            d(!1), n.mutate(o.trim())
        },
        x = f ? {
            text: Ee.format,
            color: `var(--danger)`
        } : m === `checking` ? {
            text: `Checking…`,
            color: `var(--ink-muted)`
        } : m === `error` ? {
            text: `Could not check availability. Try again.`,
            color: `var(--danger)`
        } : m && typeof m == `object` ? m.available ? {
            text: `Available`,
            color: `var(--success)`
        } : {
            text: Ee[m.reason ? ? `format`],
            color: `var(--danger)`
        } : null;
    return (0, Y.jsxs)(Y.Fragment, {
        children: [t === `text` && !i ? (0, Y.jsx)(`div`, {
            className: `cp-f-val`,
            children: e || `—`
        }) : (0, Y.jsx)(`input`, {
            className: `form-input`,
            "aria-label": `Domain Name`,
            value: i ? o : e,
            disabled: !i || r,
            onChange: e => s(e.target.value.toLowerCase())
        }), i ? (0, Y.jsxs)(`div`, {
            style: {
                marginTop: 6
            },
            children: [x && (0, Y.jsx)(`div`, {
                role: `status`,
                style: {
                    fontSize: 12,
                    color: x.color
                },
                children: x.text
            }), (0, Y.jsxs)(`div`, {
                style: {
                    display: `flex`,
                    gap: 8,
                    marginTop: 6
                },
                children: [(0, Y.jsx)(`button`, {
                    className: `btn bs bsm`,
                    type: `button`,
                    disabled: r,
                    onClick: _,
                    children: `Cancel`
                }), (0, Y.jsx)(`button`, {
                    className: `btn bp bsm`,
                    type: `button`,
                    disabled: !h || r,
                    onClick: () => d(!0),
                    children: r ? `Changing…` : `Save domain`
                })]
            })]
        }) : (0, Y.jsx)(`button`, {
            className: `cp-link`,
            type: `button`,
            style: {
                marginTop: 6
            },
            disabled: r,
            onClick: v,
            children: r ? `Changing…` : `Change Domain name`
        }), (0, Y.jsx)(p, {
            open: u,
            title: `Change domain name?`,
            variant: `danger`,
            confirmLabel: `Change domain`,
            message: (0, Y.jsxs)(Y.Fragment, {
                children: [`Your company URL will change to `, (0, Y.jsx)(`b`, {
                    style: {
                        overflowWrap: `anywhere`,
                        wordBreak: `break-word`
                    },
                    children: g
                }), `. You will be signed out and must sign in again at the new URL. Share the new URL with your employees.`]
            }),
            onConfirm: y,
            onCancel: () => d(!1)
        })]
    })
}
var ke = [`Automobile`, `Telecommunications`, `Textiles and Garments`, `Pharmaceuticals`, `Banking and Finance`, `Real Estate`, `Tourism`, `Agriculture`, `Energy`, `Healthcare`, `Education`, `Entertainment and Media`, `Fast-Moving Consumer Goods (FMCG)`, `Steel and Manufacturing`, `Retail`, `Space and Aerospace`, `Information Technology (IT)`, `Others`];

function Ae() {
    let {
        data: e,
        isLoading: t,
        error: n
    } = de(), {
        saveDetails: r,
        saveSocial: i
    } = be(), a = he(), {
        toast: o
    } = d(), [s, c] = (0, J.useState)(!1), [l, u] = (0, J.useState)(!1), [f, p] = (0, J.useState)(null), m = (0, J.useRef)(null), [h, g] = (0, J.useState)({
        legal_name: ``,
        brand_name: ``,
        official_email: ``,
        official_contact: ``,
        website: ``,
        industry_type_label: ``
    }), [_, v] = (0, J.useState)({
        linkedin: ``,
        facebook: ``,
        twitter: ``
    });
    if ((0, J.useEffect)(() => {
            if (s && e) {
                let t = e.company;
                g({
                    legal_name: t.legal_name,
                    brand_name: t.brand_name,
                    official_email: t.official_email,
                    official_contact: t.official_contact,
                    website: t.website,
                    industry_type_label: t.industry_type_label || `Automobile`
                })
            }
        }, [s, e]), (0, J.useEffect)(() => {
            l && e && v({ ...e.social
            })
        }, [l, e]), t) return (0, Y.jsx)(L, {});
    if (n || !e) return (0, Y.jsxs)(`div`, {
        className: `cpx-empty`,
        children: [(0, Y.jsx)(`div`, {
            className: `cpx-empty-ic`,
            children: `⚠️`
        }), `Failed to load company overview.`]
    });
    let {
        company: b,
        social: x,
        completeness: S,
        stats: C
    } = e, w = (b.brand_name || b.legal_name || `Co`).slice(0, 1).toUpperCase(), T = b.logo_type === `rect`, E = x.linkedin || x.facebook || x.twitter, D = () => {
        r.mutate(h, {
            onSuccess: () => {
                c(!1), o({
                    variant: `success`,
                    title: `Company details saved`
                })
            },
            onError: e => o({
                variant: `error`,
                title: `Could not save`,
                description: e instanceof Error ? e.message : void 0
            })
        })
    }, O = () => {
        i.mutate(_, {
            onSuccess: () => {
                u(!1), o({
                    variant: `success`,
                    title: `Social profile saved`
                })
            },
            onError: e => o({
                variant: `error`,
                title: `Could not save`,
                description: e instanceof Error ? e.message : void 0
            })
        })
    }, k = [
        [`Registered Company Name`, b.legal_name],
        [`Brand Name`, b.brand_name],
        [`Company Official Email`, b.official_email],
        [`Company Official Contact`, b.official_contact],
        [`Website`, b.website],
        [`Domain Name`, b.domain_name],
        [`Industry Type`, b.industry_type_label]
    ], A = [
        [`👥`, C.employees, `Employees`],
        [`🏢`, C.departments, `Departments`],
        [`💼`, C.designations, `Designations`],
        [`📍`, C.locations, `Locations`],
        [`📅`, C.active_since || `—`, `Active since`]
    ];
    return (0, Y.jsxs)(`div`, {
        children: [(0, Y.jsxs)(`div`, {
            className: `cpx-hero`,
            children: [(0, Y.jsxs)(`div`, {
                className: `cpx-hero-logo-wrap`,
                onClick: () => m.current ? .click(),
                title: `Click to upload logo`,
                style: {
                    borderRadius: T ? 14 : 18,
                    ...T ? {
                        width: 192,
                        height: 72
                    } : {}
                },
                children: [b.logo ? (0, Y.jsx)(`div`, {
                    className: `cpx-hero-logo`,
                    style: {
                        backgroundImage: `url(${b.logo})`,
                        backgroundSize: T ? `contain` : `cover`,
                        backgroundPosition: `center`,
                        backgroundRepeat: `no-repeat`,
                        color: `transparent`,
                        ...T ? {
                            width: 192,
                            height: 72,
                            borderRadius: 14
                        } : {}
                    },
                    children: w
                }) : (0, Y.jsx)(`div`, {
                    className: `cpx-hero-logo`,
                    children: w
                }), (0, Y.jsx)(`div`, {
                    className: `cpx-hero-cam`,
                    children: `📷`
                }), (0, Y.jsx)(`input`, {
                    ref: m,
                    type: `file`,
                    accept: `image/png,image/jpeg,image/jpg`,
                    style: {
                        display: `none`
                    },
                    onChange: e => {
                        let t = e.target.files ? .[0];
                        if (!t) return;
                        if (t.size > 999e3) {
                            o({
                                variant: `error`,
                                title: `Image must be under 1 MB`
                            });
                            return
                        }
                        let n = t.name.split(`.`).pop() ? .toLowerCase();
                        if (!n || ![`png`, `jpg`, `jpeg`].includes(n)) {
                            o({
                                variant: `error`,
                                title: `Only PNG/JPG images`
                            });
                            return
                        }
                        p(t), e.target.value = ``
                    }
                })]
            }), (0, Y.jsxs)(`div`, {
                className: `cpx-hero-id`,
                children: [(0, Y.jsx)(`div`, {
                    className: `cpx-hero-name`,
                    children: b.legal_name || b.brand_name || `Company`
                }), (0, Y.jsxs)(`div`, {
                    className: `cpx-hero-sub`,
                    children: [b.industry_type_label && (0, Y.jsxs)(`span`, {
                        children: [`🏭 `, b.industry_type_label]
                    }), b.industry_type_label && b.domain_name && (0, Y.jsx)(`span`, {
                        children: `·`
                    }), b.domain_name && (0, Y.jsx)(`span`, {
                        children: b.domain_name
                    })]
                }), (0, Y.jsxs)(`div`, {
                    className: `cpx-hero-tags`,
                    children: [(0, Y.jsx)(`span`, {
                        className: `cpx-tag ok`,
                        children: b.plan_label ? /plan$/i.test(b.plan_label) ? b.plan_label : `${b.plan_label} Plan` : `Active`
                    }), C.active_since && (0, Y.jsxs)(`span`, {
                        className: `cpx-tag`,
                        children: [`Active since `, C.active_since]
                    }), (0, Y.jsx)(`span`, {
                        className: `cpx-tag`,
                        children: `India`
                    })]
                })]
            }), (0, Y.jsx)(`div`, {
                className: `cpx-hero-actions`,
                children: (0, Y.jsx)(`button`, {
                    className: `btn bp bsm`,
                    type: `button`,
                    onClick: () => c(!0),
                    children: `✎ Edit profile`
                })
            }), (0, Y.jsx)(K, {
                pct: S.percent,
                size: 74,
                label: `Profile complete`
            })]
        }), (0, Y.jsx)(`div`, {
            className: `cpx-stats`,
            children: A.map(([e, t, n]) => (0, Y.jsxs)(`div`, {
                className: `cpx-stat`,
                children: [(0, Y.jsx)(`div`, {
                    className: `cpx-stat-ic`,
                    children: e
                }), (0, Y.jsx)(`div`, {
                    className: `cpx-stat-v`,
                    children: t
                }), (0, Y.jsx)(`div`, {
                    className: `cpx-stat-l`,
                    children: n
                })]
            }, n))
        }), (0, Y.jsxs)(`div`, {
            className: `cpx-grid2`,
            children: [(0, Y.jsxs)(`div`, {
                className: `p2-card`,
                children: [(0, Y.jsxs)(`div`, {
                    className: `p2-card-title`,
                    children: [`COMPANY DETAILS `, !s && (0, Y.jsx)(`button`, {
                        className: `cp-edit-btn`,
                        type: `button`,
                        onClick: () => c(!0),
                        title: `Edit`,
                        style: {
                            marginLeft: `auto`
                        },
                        children: `✎`
                    })]
                }), s ? (0, Y.jsxs)(`div`, {
                    children: [(0, Y.jsxs)(`div`, {
                        className: `form-row`,
                        children: [(0, Y.jsxs)(`div`, {
                            className: `form-group`,
                            children: [(0, Y.jsx)(`label`, {
                                className: `form-label`,
                                children: `Registered Company Name`
                            }), (0, Y.jsx)(`input`, {
                                className: `form-input`,
                                value: h.legal_name,
                                onChange: e => g(t => ({ ...t,
                                    legal_name: e.target.value
                                }))
                            })]
                        }), (0, Y.jsxs)(`div`, {
                            className: `form-group`,
                            children: [(0, Y.jsx)(`label`, {
                                className: `form-label`,
                                children: `Brand Name`
                            }), (0, Y.jsx)(`input`, {
                                className: `form-input`,
                                value: h.brand_name,
                                onChange: e => g(t => ({ ...t,
                                    brand_name: e.target.value
                                }))
                            })]
                        }), (0, Y.jsxs)(`div`, {
                            className: `form-group`,
                            children: [(0, Y.jsx)(`label`, {
                                className: `form-label`,
                                children: `Company Official Email`
                            }), (0, Y.jsx)(`input`, {
                                className: `form-input`,
                                value: h.official_email,
                                onChange: e => g(t => ({ ...t,
                                    official_email: e.target.value
                                }))
                            })]
                        }), (0, Y.jsxs)(`div`, {
                            className: `form-group`,
                            children: [(0, Y.jsx)(`label`, {
                                className: `form-label`,
                                children: `Company Official Contact`
                            }), (0, Y.jsx)(`input`, {
                                className: `form-input`,
                                value: h.official_contact,
                                onChange: e => g(t => ({ ...t,
                                    official_contact: e.target.value
                                }))
                            })]
                        }), (0, Y.jsxs)(`div`, {
                            className: `form-group`,
                            children: [(0, Y.jsx)(`label`, {
                                className: `form-label`,
                                children: `Website`
                            }), (0, Y.jsx)(`input`, {
                                className: `form-input`,
                                value: h.website,
                                onChange: e => g(t => ({ ...t,
                                    website: e.target.value
                                })),
                                placeholder: `https://`
                            })]
                        }), (0, Y.jsxs)(`div`, {
                            className: `form-group`,
                            children: [(0, Y.jsx)(`label`, {
                                className: `form-label`,
                                children: `Domain Name`
                            }), (0, Y.jsx)(Oe, {
                                currentDomain: b.domain_name
                            })]
                        }), (0, Y.jsxs)(`div`, {
                            className: `form-group`,
                            children: [(0, Y.jsx)(`label`, {
                                className: `form-label`,
                                children: `Industry Type`
                            }), (0, Y.jsx)(`select`, {
                                className: `form-input`,
                                value: h.industry_type_label,
                                onChange: e => g(t => ({ ...t,
                                    industry_type_label: e.target.value
                                })),
                                children: ke.map(e => (0, Y.jsx)(`option`, {
                                    children: e
                                }, e))
                            })]
                        })]
                    }), (0, Y.jsxs)(`div`, {
                        className: `modal-footer`,
                        style: {
                            border: `none`,
                            marginTop: 4
                        },
                        children: [(0, Y.jsx)(`button`, {
                            className: `btn bs`,
                            type: `button`,
                            onClick: () => c(!1),
                            children: `✕ Cancel`
                        }), (0, Y.jsx)(`button`, {
                            className: `btn bp`,
                            type: `button`,
                            onClick: D,
                            disabled: r.isPending,
                            children: r.isPending ? `Saving…` : `✓ Save`
                        })]
                    })]
                }) : (0, Y.jsx)(`div`, {
                    className: `cp-fields`,
                    children: k.map(([e, t]) => (0, Y.jsxs)(`div`, {
                        children: [(0, Y.jsx)(`div`, {
                            className: `cp-f-lbl`,
                            children: e
                        }), (0, Y.jsx)(`div`, {
                            className: `cp-f-val`,
                            children: t || `—`
                        })]
                    }, e))
                })]
            }), (0, Y.jsxs)(`div`, {
                children: [(0, Y.jsxs)(`div`, {
                    className: `p2-card`,
                    style: {
                        marginBottom: 14
                    },
                    children: [(0, Y.jsx)(`div`, {
                        className: `p2-card-title`,
                        children: `PROFILE COMPLETENESS`
                    }), (0, Y.jsxs)(`div`, {
                        style: {
                            display: `flex`,
                            alignItems: `center`,
                            gap: 12,
                            marginBottom: 12
                        },
                        children: [(0, Y.jsx)(K, {
                            pct: S.percent,
                            size: 72
                        }), (0, Y.jsxs)(`div`, {
                            style: {
                                fontSize: 12.5,
                                color: `var(--ink-muted)`
                            },
                            children: [S.items_left.length, ` item`, S.items_left.length === 1 ? `` : `s`, ` left to reach a `, (0, Y.jsx)(`b`, {
                                children: `100%`
                            }), ` verified profile.`]
                        })]
                    }), S.items_left.map(e => (0, Y.jsxs)(`div`, {
                        className: `cpx-miss`,
                        children: [(0, Y.jsxs)(`span`, {
                            className: `cpx-miss-l`,
                            children: [`⚠ `, e.replace(/_/g, ` `)]
                        }), (0, Y.jsx)(`button`, {
                            className: `cp-link`,
                            type: `button`,
                            onClick: () => c(!0),
                            children: `Fix →`
                        })]
                    }, e))]
                }), (0, Y.jsxs)(`div`, {
                    className: `p2-card`,
                    children: [(0, Y.jsxs)(`div`, {
                        className: `p2-card-title`,
                        children: [`SOCIAL PROFILE `, !l && (0, Y.jsx)(`button`, {
                            className: `cp-edit-btn`,
                            type: `button`,
                            onClick: () => u(!0),
                            title: `Edit`,
                            style: {
                                marginLeft: `auto`
                            },
                            children: `✎`
                        })]
                    }), l ? (0, Y.jsxs)(`div`, {
                        children: [(0, Y.jsxs)(`div`, {
                            className: `form-group`,
                            style: {
                                display: `flex`,
                                alignItems: `center`,
                                gap: 10
                            },
                            children: [(0, Y.jsx)(`span`, {
                                className: `cp-soc`,
                                children: (0, Y.jsx)(`a`, {
                                    className: `li`,
                                    children: `in`
                                })
                            }), (0, Y.jsx)(`input`, {
                                className: `form-input`,
                                value: _.linkedin,
                                onChange: e => v(t => ({ ...t,
                                    linkedin: e.target.value
                                })),
                                placeholder: `https://linkedin.com/company/…`
                            })]
                        }), (0, Y.jsxs)(`div`, {
                            className: `form-group`,
                            style: {
                                display: `flex`,
                                alignItems: `center`,
                                gap: 10
                            },
                            children: [(0, Y.jsx)(`span`, {
                                className: `cp-soc`,
                                children: (0, Y.jsx)(`a`, {
                                    className: `fb`,
                                    children: `f`
                                })
                            }), (0, Y.jsx)(`input`, {
                                className: `form-input`,
                                value: _.facebook,
                                onChange: e => v(t => ({ ...t,
                                    facebook: e.target.value
                                })),
                                placeholder: `https://facebook.com/…`
                            })]
                        }), (0, Y.jsxs)(`div`, {
                            className: `form-group`,
                            style: {
                                display: `flex`,
                                alignItems: `center`,
                                gap: 10
                            },
                            children: [(0, Y.jsx)(`span`, {
                                className: `cp-soc`,
                                children: (0, Y.jsx)(`a`, {
                                    className: `tw`,
                                    children: `t`
                                })
                            }), (0, Y.jsx)(`input`, {
                                className: `form-input`,
                                value: _.twitter,
                                onChange: e => v(t => ({ ...t,
                                    twitter: e.target.value
                                })),
                                placeholder: `https://x.com/…`
                            })]
                        }), (0, Y.jsxs)(`div`, {
                            className: `modal-footer`,
                            style: {
                                border: `none`,
                                marginTop: 4
                            },
                            children: [(0, Y.jsx)(`button`, {
                                className: `btn bs`,
                                type: `button`,
                                onClick: () => u(!1),
                                children: `✕ Cancel`
                            }), (0, Y.jsx)(`button`, {
                                className: `btn bp`,
                                type: `button`,
                                onClick: O,
                                disabled: i.isPending,
                                children: i.isPending ? `Saving…` : `✓ Save`
                            })]
                        })]
                    }) : E ? (0, Y.jsxs)(`div`, {
                        className: `cp-soc`,
                        style: {
                            justifyContent: `flex-start`
                        },
                        children: [x.linkedin && (0, Y.jsx)(`a`, {
                            className: `li`,
                            href: x.linkedin,
                            target: `_blank`,
                            rel: `noreferrer`,
                            children: `in`
                        }), x.facebook && (0, Y.jsx)(`a`, {
                            className: `fb`,
                            href: x.facebook,
                            target: `_blank`,
                            rel: `noreferrer`,
                            children: `f`
                        }), x.twitter && (0, Y.jsx)(`a`, {
                            className: `tw`,
                            href: x.twitter,
                            target: `_blank`,
                            rel: `noreferrer`,
                            children: `t`
                        })]
                    }) : (0, Y.jsx)(`div`, {
                        style: {
                            color: `var(--ink-subtle)`,
                            fontSize: 12.5,
                            padding: `6px 0`
                        },
                        children: `No social profiles linked`
                    })]
                })]
            })]
        }), f && (0, Y.jsx)(y, {
            file: f,
            uploading: a.isPending,
            onClose: () => p(null),
            onUpload: (e, t) => {
                a.mutate({
                    blob: e,
                    imageType: t
                }, {
                    onSuccess: () => {
                        p(null), o({
                            variant: `success`,
                            title: `Logo updated`
                        })
                    },
                    onError: e => o({
                        variant: `error`,
                        title: `Upload failed`,
                        description: e instanceof Error ? e.message : void 0
                    })
                })
            }
        })]
    })
}

function je() {
    let e = a(),
        t = () => {
            e.invalidateQueries({
                queryKey: [`company-profile`, `addresses`]
            }), e.invalidateQueries({
                queryKey: [`company-profile`, `overview`]
            })
        };
    return {
        create: s({
            mutationFn: e => P(`POST`, `/addresses/`, e),
            onSuccess: t
        }),
        update: s({
            mutationFn: e => P(`PUT`, `/addresses/`, e),
            onSuccess: t
        }),
        remove: s({
            mutationFn: e => P(`DELETE`, `/addresses/`, {
                id: e
            }),
            onSuccess: t
        })
    }
}
var Me = `/kapi/v1/company/profile`;

function Ne() {
    let e = document.cookie.match(/(?:^|;\s*)csrftoken=([^;]+)/);
    return e ? decodeURIComponent(e[1]) : ``
}
async function Pe() {
    let e = await fetch(`${Me}/addresses/template/`, {
        credentials: `include`,
        headers: {
            "X-CSRFToken": Ne()
        }
    });
    if (!e.ok) throw Error(`Failed to download the template.`);
    let t = await e.blob(),
        n = (e.headers.get(`Content-Disposition`) || ``).match(/filename="?([^"]+)"?/),
        r = URL.createObjectURL(t),
        i = document.createElement(`a`);
    i.href = r, i.download = n ? n[1] : `company_address_template.xlsx`, document.body.appendChild(i), i.click(), i.remove(), URL.revokeObjectURL(r)
}

function Fe() {
    let e = a();
    return {
        download: s({
            mutationFn: Pe
        }),
        upload: s({
            mutationFn: e => {
                let t = new FormData;
                return t.append(`file`, e), t.append(`file_name`, e.name), C(`POST`, `/addresses/import/`, t)
            },
            onSuccess: () => {
                e.invalidateQueries({
                    queryKey: [`company-profile`, `addresses`]
                }), e.invalidateQueries({
                    queryKey: [`company-profile`, `overview`]
                })
            }
        })
    }
}

function Ie() {
    let {
        data: e,
        isLoading: t,
        error: n
    } = S(), {
        toast: r
    } = d(), {
        create: i,
        update: a,
        remove: o
    } = je(), {
        download: s,
        upload: c
    } = Fe(), [l, u] = (0, J.useState)(void 0), [f, p] = (0, J.useState)(ge), [h, g] = (0, J.useState)(!1), _ = (0, J.useRef)(null);
    (0, J.useEffect)(() => {
        l !== void 0 && p(l.id ? {
            title: l.title ? ? ``,
            address_line_1: l.address_line_1 ? ? ``,
            address_line_2: l.address_line_2 ? ? ``,
            city: l.city ? ? ``,
            state: l.state || `Karnataka`,
            country: l.country || `India`,
            pin: l.pin ? String(l.pin) : ``
        } : { ...ge,
            title: l.title ? ? ``
        })
    }, [l]);
    let v = () => u({
            is_reg_office: !1,
            is_corp_office: !1,
            is_branch: !0
        }),
        y = () => u({
            title: `Registered Office`,
            is_reg_office: !0,
            is_corp_office: !1,
            is_branch: !1
        }),
        b = () => u({
            title: `Corporate Office`,
            is_reg_office: !1,
            is_corp_office: !0,
            is_branch: !1
        }),
        x = e => t => p(n => ({ ...n,
            [e]: t.target.value
        })),
        C = () => {
            if (!l) return;
            let e = _e(f, l.is_reg_office || l.is_corp_office);
            if (e) {
                r({
                    variant: `error`,
                    title: e
                });
                return
            }
            let t = { ...f,
                    is_reg_office: l.is_reg_office,
                    is_corp_office: l.is_corp_office,
                    is_branch: l.is_branch
                },
                n = {
                    onSuccess: () => {
                        u(void 0), r({
                            variant: `success`,
                            title: `Address saved`
                        })
                    },
                    onError: e => r({
                        variant: `error`,
                        title: e instanceof Error ? e.message : `Save failed`
                    })
                };
            l.id ? a.mutate({
                id: l.id,
                ...t
            }, n) : i.mutate(t, n)
        },
        w = e => {
            o.mutate(e.id, {
                onSuccess: () => r({
                    variant: `success`,
                    title: `Address removed`
                }),
                onError: e => r({
                    variant: `error`,
                    title: e instanceof Error ? e.message : `Delete failed`
                })
            })
        },
        T = () => {
            g(!1), s.mutate(void 0, {
                onError: e => r({
                    variant: `error`,
                    title: e instanceof Error ? e.message : `Download failed`
                })
            })
        },
        E = () => {
            g(!1), _.current ? .click()
        },
        D = e => {
            let t = e.target.files ? .[0];
            if (e.target.value = ``, t) {
                if (!t.name.toLowerCase().endsWith(`.xlsx`)) {
                    r({
                        variant: `error`,
                        title: `Please select a valid .xlsx file`
                    });
                    return
                }
                c.mutate(t, {
                    onSuccess: e => {
                        let t = [...e.missing_field || [], ...e.invalid_pin || [], ...e.duplicate_field || []];
                        t.length ? r({
                            variant: `error`,
                            title: `Imported with issues`,
                            description: `Check rows: ${t.join(`, `)}`
                        }) : r({
                            variant: `success`,
                            title: `Addresses imported`
                        })
                    },
                    onError: e => r({
                        variant: `error`,
                        title: e instanceof Error ? e.message : `Import failed`
                    })
                })
            }
        };
    if (t) return (0, Y.jsx)(q, {});
    if (n || !e) return (0, Y.jsxs)(`div`, {
        className: `cpx-empty`,
        children: [(0, Y.jsx)(`div`, {
            className: `cpx-empty-ic`,
            children: `⚠️`
        }), `Failed to load addresses.`]
    });
    let O = e.addresses,
        k = l !== void 0,
        A = O.find(e => e.is_reg_office) || null,
        j = O.find(e => e.is_corp_office) || null,
        M = O.filter(e => !e.is_reg_office && !e.is_corp_office),
        N = e => [e.address_line_1, e.address_line_2, [e.city, e.state, e.country, e.pin].filter(Boolean).join(`, `)].filter(Boolean),
        P = (e, t, n, r = !1) => (0, Y.jsxs)(`div`, {
            className: `cp-addr-card`,
            children: [(0, Y.jsxs)(`div`, {
                className: `cp-addr-title`,
                children: [e, (0, Y.jsxs)(`span`, {
                    style: {
                        display: `flex`,
                        gap: 8,
                        alignItems: `center`
                    },
                    children: [r && t && (0, Y.jsx)(`span`, {
                        className: `cpx-badge`,
                        children: `Primary`
                    }), t && (0, Y.jsx)(`button`, {
                        className: `cp-edit-btn`,
                        type: `button`,
                        onClick: () => u({ ...t
                        }),
                        title: `Edit`,
                        children: `✎`
                    })]
                })]
            }), (0, Y.jsx)(`div`, {
                className: `cp-addr-body`,
                children: t ? N(t).map((e, t) => (0, Y.jsx)(`div`, {
                    children: e
                }, t)) : (0, Y.jsx)(`button`, {
                    className: `cp-link`,
                    type: `button`,
                    onClick: n,
                    style: {
                        display: `inline-flex`,
                        alignItems: `center`,
                        gap: 4
                    },
                    children: `⊕ Add`
                })
            })]
        });
    return (0, Y.jsxs)(`div`, {
        children: [(0, Y.jsxs)(`div`, {
            className: `p2-card`,
            children: [(0, Y.jsxs)(`div`, {
                className: `p2-card-title`,
                children: [`COMPANY OFFICES`, (0, Y.jsxs)(`div`, {
                    style: {
                        position: `relative`
                    },
                    children: [(0, Y.jsx)(`button`, {
                        className: `btn bs bsm`,
                        type: `button`,
                        onClick: () => g(e => !e),
                        disabled: c.isPending,
                        children: c.isPending ? `Importing…` : `⬆ Import`
                    }), h && (0, Y.jsxs)(Y.Fragment, {
                        children: [(0, Y.jsx)(`div`, {
                            style: {
                                position: `fixed`,
                                inset: 0,
                                zIndex: 40
                            },
                            onClick: () => g(!1)
                        }), (0, Y.jsxs)(`div`, {
                            className: `cp-import-menu`,
                            children: [(0, Y.jsx)(`button`, {
                                type: `button`,
                                className: `cp-import-item`,
                                onClick: T,
                                children: `⬇ Download Format`
                            }), (0, Y.jsx)(`button`, {
                                type: `button`,
                                className: `cp-import-item`,
                                onClick: E,
                                children: `⬆ Upload Excel`
                            })]
                        })]
                    })]
                })]
            }), (0, Y.jsx)(`input`, {
                ref: _,
                type: `file`,
                accept: `.xlsx`,
                style: {
                    display: `none`
                },
                onChange: D
            }), P(`Registered Office`, A, y, !0), P(`Corporate Office`, j, b)]
        }), (0, Y.jsxs)(`div`, {
            className: `p2-card`,
            style: {
                marginTop: 14
            },
            children: [(0, Y.jsxs)(`div`, {
                className: `p2-card-title`,
                children: [`CUSTOM ADDRESSES`, (0, Y.jsx)(`button`, {
                    className: `btn bp bsm`,
                    type: `button`,
                    onClick: v,
                    children: `＋ Add address`
                })]
            }), M.length === 0 ? (0, Y.jsxs)(`div`, {
                className: `cpx-empty`,
                style: {
                    padding: `18px 0`
                },
                children: [(0, Y.jsx)(`div`, {
                    className: `cpx-empty-ic`,
                    children: `📍`
                }), `No custom addresses yet`]
            }) : M.map(e => (0, Y.jsxs)(`div`, {
                className: `cp-addr-card`,
                children: [(0, Y.jsxs)(`div`, {
                    className: `cp-addr-title`,
                    children: [e.title || `Address`, (0, Y.jsxs)(`span`, {
                        style: {
                            display: `flex`,
                            gap: 8,
                            alignItems: `center`
                        },
                        children: [(0, Y.jsx)(`button`, {
                            className: `cp-edit-btn`,
                            type: `button`,
                            onClick: () => u({ ...e
                            }),
                            title: `Edit`,
                            children: `✎`
                        }), (0, Y.jsx)(`button`, {
                            className: `cp-edit-btn`,
                            type: `button`,
                            onClick: () => w(e),
                            title: `Remove`,
                            children: `🗑`
                        })]
                    })]
                }), (0, Y.jsx)(`div`, {
                    className: `cp-addr-body`,
                    children: N(e).length ? N(e).map((e, t) => (0, Y.jsx)(`div`, {
                        children: e
                    }, t)) : `No address details yet`
                })]
            }, e.id))]
        }), (0, Y.jsx)(m, {
            open: k,
            onOpenChange: e => !e && u(void 0),
            title: l ? .id ? `Edit ${l.title||`Address`}` : `Add ${l?.title||`Address`}`,
            footer: (0, Y.jsxs)(Y.Fragment, {
                children: [(0, Y.jsx)(`button`, {
                    className: `btn bs`,
                    type: `button`,
                    onClick: () => u(void 0),
                    children: `✕ Cancel`
                }), (0, Y.jsx)(`button`, {
                    className: `btn bp`,
                    type: `button`,
                    disabled: i.isPending || a.isPending,
                    onClick: C,
                    children: i.isPending || a.isPending ? `Saving…` : `✓ Save`
                })]
            }),
            children: (0, Y.jsx)(ve, {
                form: f,
                set: x,
                showTitle: !l ? .is_reg_office && !l ? .is_corp_office
            })
        })]
    })
}

function Le() {
    return o({
        queryKey: [`company-profile`, `custom-fields`],
        queryFn: () => F(`/custom-fields/`, M),
        staleTime: 300 * 1e3
    })
}

function Re() {
    let e = a(),
        t = () => e.invalidateQueries({
            queryKey: [`company-profile`, `custom-fields`]
        });
    return {
        create: s({
            mutationFn: e => P(`POST`, `/custom-fields/`, e),
            onSuccess: t
        }),
        update: s({
            mutationFn: e => P(`PUT`, `/custom-fields/`, e),
            onSuccess: t
        }),
        remove: s({
            mutationFn: e => P(`DELETE`, `/custom-fields/`, {
                key: e
            }),
            onSuccess: t
        })
    }
}
var ze = e => e ? e.charAt(0).toUpperCase() + e.slice(1) : ``,
    Be = e => {
        let t = ze(e);
        return [`Text`, `Number`, `Date`, `Dropdown`].includes(t) ? t : `Text`
    };

function Ve() {
    let {
        data: e,
        isLoading: t,
        error: n
    } = Le(), {
        toast: r
    } = d(), {
        create: i,
        update: a,
        remove: o
    } = Re(), [s, c] = (0, J.useState)(!1), [l, u] = (0, J.useState)(null), [f, p] = (0, J.useState)(``), [h, g] = (0, J.useState)(`Text`), [_, v] = (0, J.useState)(!1), [y, b] = (0, J.useState)([]), [x, S] = (0, J.useState)(``);
    if (t) return (0, Y.jsx)(oe, {});
    if (n || !e) return (0, Y.jsxs)(`div`, {
        className: `cpx-empty`,
        children: [(0, Y.jsx)(`div`, {
            className: `cpx-empty-ic`,
            children: `⚠️`
        }), `Failed to load custom fields.`]
    });
    let C = e.custom_fields,
        w = () => {
            u(null), p(``), g(`Text`), v(!1), b([]), S(``), c(!0)
        },
        T = e => {
            u(e.key), p(e.name), g(Be(e.type)), v(e.required), b(e.options ? ? []), S(``), c(!0)
        },
        E = e => {
            if (e.key !== `Enter`) return;
            e.preventDefault();
            let t = x.trim();
            t && (b(e => [...e, t]), S(``))
        },
        D = () => {
            if (!f.trim()) {
                r({
                    variant: `error`,
                    title: `Enter a field name`
                });
                return
            }
            if (h === `Dropdown` && y.length === 0) {
                r({
                    variant: `error`,
                    title: `Add at least one dropdown option`
                });
                return
            }
            let e = {
                    onSuccess: () => {
                        c(!1), r({
                            variant: `success`,
                            title: l ? `Field saved` : `Field created`
                        })
                    },
                    onError: e => r({
                        variant: `error`,
                        title: e instanceof Error ? e.message : `Save failed`
                    })
                },
                t = {
                    name: f.trim(),
                    type: h,
                    required: _,
                    options: h === `Dropdown` ? y : []
                };
            l ? a.mutate({
                key: l,
                ...t
            }, e) : i.mutate(t, e)
        },
        O = e => o.mutate(e.key, {
            onSuccess: () => r({
                variant: `success`,
                title: `Field removed`
            }),
            onError: e => r({
                variant: `error`,
                title: e instanceof Error ? e.message : `Delete failed`
            })
        });
    return (0, Y.jsxs)(`div`, {
        className: `p2-card`,
        children: [(0, Y.jsxs)(`div`, {
            className: `p2-card-title`,
            children: [`CUSTOM EMPLOYEE FIELDS`, (0, Y.jsx)(`button`, {
                className: `btn bp bsm`,
                type: `button`,
                style: {
                    marginLeft: `auto`
                },
                onClick: w,
                children: `Create Field`
            })]
        }), C.length === 0 ? (0, Y.jsx)(`div`, {
            style: {
                padding: 18,
                textAlign: `center`,
                color: `var(--ink-subtle)`
            },
            children: `No Custom Fields Available`
        }) : C.map(e => (0, Y.jsxs)(`div`, {
            style: {
                display: `flex`,
                alignItems: `center`,
                justifyContent: `space-between`,
                padding: `10px 0`,
                borderBottom: `1px solid rgba(15,18,30,.06)`
            },
            children: [(0, Y.jsxs)(`div`, {
                children: [(0, Y.jsxs)(`div`, {
                    style: {
                        fontWeight: 700,
                        fontSize: 13
                    },
                    children: [e.name, ` `, e.required && (0, Y.jsx)(`span`, {
                        style: {
                            color: `#ef4444`
                        },
                        children: `*`
                    })]
                }), (0, Y.jsxs)(`span`, {
                    className: `cpx-badge`,
                    style: {
                        marginTop: 4,
                        display: `inline-block`
                    },
                    children: [ze(e.type), e.options && e.options.length ? ` · ${e.options.length} options` : ``]
                })]
            }), (0, Y.jsxs)(`div`, {
                style: {
                    display: `flex`,
                    gap: 10
                },
                children: [(0, Y.jsx)(`button`, {
                    className: `cp-edit-btn`,
                    type: `button`,
                    onClick: () => T(e),
                    title: `Edit`,
                    children: `✎`
                }), (0, Y.jsx)(`button`, {
                    className: `cp-edit-btn`,
                    type: `button`,
                    onClick: () => O(e),
                    title: `Delete`,
                    children: `🗑`
                })]
            })]
        }, e.key)), (0, Y.jsxs)(m, {
            open: s,
            onOpenChange: c,
            title: l ? `Edit Custom Field` : `Create Custom Field`,
            footer: (0, Y.jsxs)(Y.Fragment, {
                children: [(0, Y.jsx)(`button`, {
                    className: `btn bs`,
                    type: `button`,
                    onClick: () => c(!1),
                    children: `✕ Cancel`
                }), (0, Y.jsx)(`button`, {
                    className: `btn bp`,
                    type: `button`,
                    disabled: i.isPending || a.isPending,
                    onClick: D,
                    children: i.isPending || a.isPending ? `Saving…` : `✓ Save`
                })]
            }),
            children: [(0, Y.jsxs)(`div`, {
                className: `form-group`,
                children: [(0, Y.jsxs)(`label`, {
                    className: `form-label`,
                    children: [`Field Name `, (0, Y.jsx)(`span`, {
                        style: {
                            color: `#ef4444`
                        },
                        children: `*`
                    })]
                }), (0, Y.jsx)(`input`, {
                    className: `form-input`,
                    value: f,
                    onChange: e => p(e.target.value),
                    placeholder: `Enter field name`
                })]
            }), (0, Y.jsxs)(`div`, {
                className: `form-group`,
                children: [(0, Y.jsxs)(`label`, {
                    className: `form-label`,
                    children: [`Field Type `, (0, Y.jsx)(`span`, {
                        style: {
                            color: `#ef4444`
                        },
                        children: `*`
                    })]
                }), (0, Y.jsxs)(`select`, {
                    className: `form-input`,
                    value: h,
                    onChange: e => g(e.target.value),
                    disabled: l !== null,
                    children: [(0, Y.jsx)(`option`, {
                        children: `Text`
                    }), (0, Y.jsx)(`option`, {
                        children: `Number`
                    }), (0, Y.jsx)(`option`, {
                        children: `Date`
                    }), (0, Y.jsx)(`option`, {
                        children: `Dropdown`
                    })]
                })]
            }), h === `Dropdown` && (0, Y.jsxs)(`div`, {
                className: `form-group`,
                children: [(0, Y.jsx)(`label`, {
                    className: `form-label`,
                    children: `Dropdown Options`
                }), (0, Y.jsx)(`div`, {
                    style: {
                        display: `flex`,
                        flexWrap: `wrap`,
                        gap: 6,
                        marginBottom: 6
                    },
                    children: y.map((e, t) => (0, Y.jsxs)(`span`, {
                        className: `cpx-tag`,
                        style: {
                            display: `inline-flex`,
                            alignItems: `center`,
                            gap: 5
                        },
                        children: [e, (0, Y.jsx)(`span`, {
                            style: {
                                cursor: `pointer`,
                                fontWeight: 800
                            },
                            onClick: () => b(e => e.filter((e, n) => n !== t)),
                            children: `×`
                        })]
                    }, t))
                }), (0, Y.jsx)(`input`, {
                    className: `form-input`,
                    value: x,
                    onChange: e => S(e.target.value),
                    onKeyDown: E,
                    placeholder: `Type and press Enter`
                })]
            }), (0, Y.jsxs)(`label`, {
                style: {
                    display: `flex`,
                    alignItems: `center`,
                    gap: 8,
                    fontSize: 13,
                    cursor: `pointer`
                },
                children: [(0, Y.jsx)(`input`, {
                    type: `checkbox`,
                    checked: _,
                    onChange: e => v(e.target.checked)
                }), ` Is Required`]
            })]
        })]
    })
}
var He = e(r(), 1);

function Ue() {
    let e = a(),
        t = () => {
            e.invalidateQueries({
                queryKey: [`company-profile`, `departments`]
            }), e.invalidateQueries({
                queryKey: [`company-profile`, `overview`]
            })
        };
    return {
        create: s({
            mutationFn: e => P(`POST`, `/departments/`, e),
            onSuccess: t
        }),
        update: s({
            mutationFn: e => P(`PUT`, `/departments/`, e),
            onSuccess: t
        }),
        remove: s({
            mutationFn: e => P(`DELETE`, `/departments/`, {
                id: e
            }),
            onSuccess: t
        })
    }
}
var We = [{
    key: `name`,
    label: `Department`,
    funnel: !1
}, {
    key: `head`,
    label: `Department Head`,
    funnel: !0
}, {
    key: `n`,
    label: `Headcount`,
    funnel: !1
}];

function Ge() {
    let {
        data: e,
        isLoading: t,
        error: n
    } = A(), {
        toast: r
    } = d(), {
        create: i,
        update: a,
        remove: o
    } = Ue(), [s, c] = (0, J.useState)(``), [l, u] = (0, J.useState)({
        col: `name`,
        dir: 1
    }), [f, p] = (0, J.useState)(void 0), [h, g] = (0, J.useState)(``), [_, v] = (0, J.useState)(``), [y, b] = (0, J.useState)(``), [x, S] = (0, J.useState)([]), [C, w] = (0, J.useState)(!1), T = (0, J.useRef)(0), [E, D] = (0, J.useState)({}), [O, k] = (0, J.useState)(new Set), [j, M] = (0, J.useState)(null), N = (0, J.useRef)(null), P = (0, J.useRef)(null);
    (0, J.useEffect)(() => {
        f !== void 0 && (g(f ? .name ? ? ``), v(f ? .head_uu ? ? ``), b(f ? .head_name ? ? ``), S((f ? .subs ? ? []).map(e => ({
            key: `e${e.id}`,
            uu: e.uu,
            name: e.name
        }))), w(!1))
    }, [f]);
    let F = () => S(e => [...e, {
            key: `n${T.current++}`,
            name: ``
        }]),
        ee = e => S(t => t.filter(t => t.key !== e)),
        I = (e, t) => S(n => n.map(n => n.key === e ? { ...n,
            name: t
        } : n)),
        L = () => {
            let e = h.trim();
            if (!e) {
                r({
                    variant: `error`,
                    title: `Department name is required`
                });
                return
            }
            let t = {
                onSuccess: () => {
                    p(void 0), r({
                        variant: `success`,
                        title: `Department saved`
                    })
                },
                onError: e => r({
                    variant: `error`,
                    title: e instanceof Error ? e.message : `Save failed`
                })
            };
            if (f) {
                let n = f.subs,
                    r = x.filter(e => e.uu),
                    i = new Set(r.map(e => e.uu));
                a.mutate({
                    id: f.id,
                    name: e,
                    head_uu: _,
                    new_sub_departments: x.filter(e => !e.uu && e.name.trim()).map(e => ({
                        sub_dept_name: e.name.trim()
                    })),
                    existing_sub_departments: r.filter(e => e.name.trim()).map(e => ({
                        sub_dept_uuid: e.uu,
                        sub_dept_name: e.name.trim()
                    })),
                    deleted_sub_departments: n.filter(e => !i.has(e.uu)).map(e => ({
                        sub_dept_uuid: e.uu
                    }))
                }, t)
            } else i.mutate({
                name: e,
                head_uu: _,
                sub_departments: x.map(e => e.name.trim()).filter(Boolean)
            }, t)
        },
        R = e => {
            o.mutate(e.id, {
                onSuccess: () => r({
                    variant: `success`,
                    title: `Department removed`
                }),
                onError: e => r({
                    variant: `error`,
                    title: e instanceof Error ? e.message : `Delete failed`
                })
            })
        },
        z = (0, J.useMemo)(() => {
            if (!e) return [];
            let t = new Map;
            for (let n of e.sub_departments) {
                let e = t.get(n.department_id) ? ? [];
                e.push({
                    id: n.id,
                    uu: n.uu,
                    name: n.name,
                    headcount: n.headcount
                }), t.set(n.department_id, e)
            }
            let n = e.departments.map(e => ({
                id: e.id,
                name: e.name,
                head_id: e.head_id,
                head_name: e.head_name,
                head_uu: e.head_uu,
                headcount: e.headcount,
                subs: t.get(e.id) ? ? []
            }));
            if (s.trim()) {
                let e = s.toLowerCase();
                n = n.filter(t => t.name.toLowerCase().includes(e) || t.subs.some(t => t.name.toLowerCase().includes(e)))
            }
            for (let [e, t] of Object.entries(E)) t.length && (n = n.filter(n => {
                let r = e === `head` ? n.head_name || `—` : e === `n` ? String(n.headcount) : n.name;
                return t.includes(r)
            }));
            return n.sort((e, t) => {
                let n = l.col === `n` ? e.headcount : e.name.toLowerCase(),
                    r = l.col === `n` ? t.headcount : t.name.toLowerCase();
                return (n < r ? -1 : +(n > r)) * l.dir
            }), n
        }, [e, s, l, E]);
    if (t) return (0, Y.jsx)(re, {});
    if (n || !e) return (0, Y.jsxs)(`div`, {
        className: `cpx-empty`,
        children: [(0, Y.jsx)(`div`, {
            className: `cpx-empty-ic`,
            children: `⚠️`
        }), `Failed to load departments.`]
    });
    let B = e.departments.reduce((e, t) => e + t.headcount, 0),
        te = Math.max(...e.departments.map(e => e.headcount), 1),
        ne = e => u(t => t.col === e ? {
            col: e,
            dir: t.dir === 1 ? -1 : 1
        } : {
            col: e,
            dir: 1
        }),
        V = t => {
            let n = new Set;
            for (let r of e.departments) t === `head` ? n.add(r.head_name || `—`) : t === `n` ? n.add(String(r.headcount)) : n.add(r.name);
            return [...n].sort()
        },
        H = We.filter(e => !O.has(e.key)),
        U = {
            padding: `11px 12px`
        },
        W = (e, t) => t === `name` ? (0, Y.jsxs)(`div`, {
            style: {
                fontWeight: 700
            },
            children: [e.name, e.subs.map(e => (0, Y.jsxs)(`div`, {
                style: {
                    fontSize: 11,
                    color: `var(--ink-muted)`,
                    fontWeight: 500
                },
                children: [`↳ `, e.name]
            }, e.id))]
        }) : t === `head` ? e.head_name ? (0, Y.jsxs)(`span`, {
            style: {
                display: `inline-flex`,
                alignItems: `center`,
                gap: 7
            },
            children: [(0, Y.jsx)(se, {
                name: e.head_name,
                idx: e.id
            }), (0, Y.jsx)(`span`, {
                style: {
                    fontSize: 12.5
                },
                children: e.head_name
            })]
        }) : (0, Y.jsx)(`button`, {
            className: `cp-link`,
            type: `button`,
            onClick: () => p(e),
            children: `＋ Assign head`
        }) : (0, Y.jsxs)(`div`, {
            style: {
                display: `flex`,
                alignItems: `center`,
                gap: 10
            },
            children: [(0, Y.jsx)(ie, {
                pct: e.headcount / te * 100,
                w: 90
            }), (0, Y.jsx)(`span`, {
                className: `cpx-count`,
                children: e.headcount
            })]
        }),
        oe = [...e.departments].sort((e, t) => t.headcount - e.headcount),
        K = oe.slice(0, 5),
        q = oe.slice(5).reduce((e, t) => e + t.headcount, 0),
        ce = K.map((e, t) => ({
            v: e.headcount,
            color: G[t % G.length]
        }));
    q > 0 && ce.push({
        v: q,
        color: `#cbd5e1`
    });
    let le = e.departments.filter(e => e.head_id).length;
    return (0, Y.jsxs)(`div`, {
        className: `cpx-2col`,
        children: [(0, Y.jsxs)(`div`, {
            className: `p2-card`,
            children: [(0, Y.jsxs)(`div`, {
                className: `p2-card-title`,
                children: [`DEPARTMENTS`, (0, Y.jsxs)(`span`, {
                    style: {
                        marginLeft: `auto`,
                        display: `flex`,
                        gap: 8,
                        alignItems: `center`
                    },
                    children: [(0, Y.jsxs)(`span`, {
                        style: {
                            fontSize: 11,
                            fontWeight: 600,
                            color: `var(--ink-subtle)`
                        },
                        children: [e.departments.length, ` departments · `, B, ` people`]
                    }), (0, Y.jsx)(`button`, {
                        className: `btn bp bsm`,
                        type: `button`,
                        onClick: () => p(null),
                        children: `＋ Add Department`
                    })]
                })]
            }), (0, Y.jsxs)(`div`, {
                className: `uni-bar`,
                style: {
                    marginBottom: 12
                },
                children: [(0, Y.jsx)(`div`, {
                    className: `uni-ic`,
                    children: `✦`
                }), (0, Y.jsx)(`input`, {
                    className: `uni-search`,
                    type: `text`,
                    placeholder: `Search department…`,
                    value: s,
                    onChange: e => c(e.target.value)
                }), (0, Y.jsx)(`span`, {
                    className: `uni-mid`
                }), (0, Y.jsx)(`button`, {
                    ref: N,
                    className: `btn bs bsm`,
                    style: {
                        flexShrink: 0
                    },
                    type: `button`,
                    onClick: () => M(e => e === `filter-menu` ? null : `filter-menu`),
                    children: `⨁ Filter`
                }), (0, Y.jsx)(`button`, {
                    ref: P,
                    className: `btn bs bsm uni-ico`,
                    style: {
                        flexShrink: 0
                    },
                    type: `button`,
                    title: `Columns`,
                    onClick: () => M(e => e === `cols` ? null : `cols`),
                    children: `⊞`
                })]
            }), j === `filter-menu` && (0, Y.jsxs)(Ke, {
                anchorRef: N,
                align: `left`,
                onClose: () => M(null),
                children: [(0, Y.jsx)(`div`, {
                    className: `a2sv-hd`,
                    children: `Filter by`
                }), We.filter(e => e.funnel).map(e => (0, Y.jsxs)(`button`, {
                    type: `button`,
                    className: `a2sv-opt`,
                    onClick: () => M(`funnel:${e.key}`),
                    children: [(0, Y.jsx)(`span`, {
                        className: `a2sv-tx`,
                        children: (0, Y.jsx)(`b`, {
                            children: e.label
                        })
                    }), (0, Y.jsx)(`span`, {
                        style: {
                            color: `var(--ink-subtle)`
                        },
                        children: `▾`
                    })]
                }, e.key))]
            }), We.filter(e => e.funnel).map(e => j === `funnel:${e.key}` && (0, Y.jsx)(qe, {
                anchorRef: N,
                values: V(e.key),
                current: E[e.key] || [],
                onClose: () => M(null),
                onApply: t => {
                    D(n => ({ ...n,
                        [e.key]: t
                    })), M(null)
                }
            }, e.key)), j === `cols` && (0, Y.jsxs)(Ke, {
                anchorRef: P,
                align: `right`,
                onClose: () => M(null),
                children: [We.map(e => (0, Y.jsxs)(`label`, {
                    className: `std-funpop-item`,
                    children: [(0, Y.jsx)(`input`, {
                        type: `checkbox`,
                        checked: !O.has(e.key),
                        onChange: t => k(n => {
                            let r = new Set(n);
                            return t.target.checked ? r.delete(e.key) : r.add(e.key), r
                        })
                    }), e.label]
                }, e.key)), (0, Y.jsxs)(`div`, {
                    className: `std-funpop-foot`,
                    children: [(0, Y.jsx)(`span`, {
                        style: {
                            fontSize: 11,
                            color: `var(--ink-muted)`
                        },
                        children: `Columns`
                    }), (0, Y.jsx)(`button`, {
                        className: `btn bp bxs`,
                        type: `button`,
                        onClick: () => M(null),
                        children: `Done`
                    })]
                })]
            }), (0, Y.jsx)(`div`, {
                className: `p2-tbl`,
                style: {
                    overflowX: `auto`
                },
                children: (0, Y.jsxs)(`table`, {
                    className: `tbl-std`,
                    style: {
                        minWidth: 640,
                        width: `100%`,
                        borderCollapse: `collapse`,
                        fontSize: 13
                    },
                    children: [(0, Y.jsx)(`thead`, {
                        children: (0, Y.jsxs)(`tr`, {
                            children: [H.map(e => {
                                let t = l.col === e.key,
                                    n = !!(E[e.key] && E[e.key].length);
                                return (0, Y.jsx)(`th`, {
                                    className: `std-sort ${t?`on`:``}`,
                                    children: (0, Y.jsxs)(`span`, {
                                        className: `std-th-inner`,
                                        children: [(0, Y.jsxs)(`span`, {
                                            className: `std-th-lbl`,
                                            onClick: () => ne(e.key),
                                            children: [e.label, (0, Y.jsx)(`span`, {
                                                className: `std-sind`,
                                                children: t ? l.dir === 1 ? `↑` : `↓` : `↕`
                                            })]
                                        }), e.funnel && (0, Y.jsx)(`button`, {
                                            className: `std-funnel ${n?`on`:``}`,
                                            type: `button`,
                                            title: `Filter ${e.label}`,
                                            onClick: t => {
                                                t.stopPropagation(), M(`funnel:${e.key}`)
                                            },
                                            children: `▾`
                                        })]
                                    })
                                }, e.key)
                            }), (0, Y.jsx)(`th`, {
                                className: `cp-act-col`,
                                style: {
                                    textAlign: `right`
                                }
                            })]
                        })
                    }), (0, Y.jsx)(`tbody`, {
                        children: z.length === 0 ? (0, Y.jsx)(`tr`, {
                            children: (0, Y.jsx)(`td`, {
                                colSpan: H.length + 1,
                                style: {
                                    padding: 16,
                                    textAlign: `center`,
                                    color: `var(--ink-subtle)`
                                },
                                children: `No departments`
                            })
                        }) : z.map(e => (0, Y.jsxs)(`tr`, {
                            children: [H.map(t => (0, Y.jsx)(`td`, {
                                style: U,
                                children: W(e, t.key)
                            }, t.key)), (0, Y.jsxs)(`td`, {
                                className: `cp-act-col`,
                                style: { ...U,
                                    textAlign: `right`,
                                    whiteSpace: `nowrap`
                                },
                                children: [(0, Y.jsx)(`button`, {
                                    className: `cp-edit-btn`,
                                    type: `button`,
                                    onClick: () => p(e),
                                    title: `Edit`,
                                    children: `✎`
                                }), ` `, (0, Y.jsx)(`button`, {
                                    className: `cp-edit-btn`,
                                    type: `button`,
                                    onClick: () => e.headcount > 0 ? r({
                                        variant: `warning`,
                                        title: `Reassign employees first`,
                                        description: `Some employee(s) are assigned to this department.`
                                    }) : R(e),
                                    title: `Delete`,
                                    children: `🗑`
                                })]
                            })]
                        }, e.id))
                    })]
                })
            })]
        }), (0, Y.jsxs)(`div`, {
            className: `p2-card`,
            children: [(0, Y.jsx)(`div`, {
                style: {
                    display: `flex`,
                    justifyContent: `center`,
                    marginBottom: 6
                },
                children: (0, Y.jsx)(ae, {
                    segs: ce,
                    size: 140,
                    big: String(B),
                    sub: `people`
                })
            }), (0, Y.jsxs)(`div`, {
                className: `cpx-legend`,
                style: {
                    marginBottom: 14
                },
                children: [K.map((e, t) => (0, Y.jsxs)(`span`, {
                    children: [(0, Y.jsx)(`i`, {
                        style: {
                            background: G[t % G.length]
                        }
                    }), e.name, ` · `, (0, Y.jsx)(`b`, {
                        children: e.headcount
                    }), ` · `, B ? Math.round(e.headcount / B * 100) : 0, `%`]
                }, e.id)), q > 0 && (0, Y.jsxs)(`span`, {
                    children: [(0, Y.jsx)(`i`, {
                        style: {
                            background: `#cbd5e1`
                        }
                    }), `Other · `, (0, Y.jsx)(`b`, {
                        children: q
                    })]
                })]
            }), (0, Y.jsx)(`div`, {
                className: `cpx-railttl`,
                children: `Coverage`
            }), (0, Y.jsxs)(`div`, {
                className: `cpx-fact`,
                children: [(0, Y.jsx)(`div`, {
                    className: `cpx-fact-ic`,
                    children: `👤`
                }), (0, Y.jsxs)(`div`, {
                    style: {
                        flex: 1
                    },
                    children: [(0, Y.jsx)(`div`, {
                        className: `cpx-fact-l`,
                        children: `Heads assigned`
                    }), (0, Y.jsxs)(`div`, {
                        className: `cpx-fact-v`,
                        children: [le, ` of `, e.departments.length]
                    })]
                })]
            }), (0, Y.jsxs)(`div`, {
                className: `cpx-fact`,
                children: [(0, Y.jsx)(`div`, {
                    className: `cpx-fact-ic`,
                    children: `🏆`
                }), (0, Y.jsxs)(`div`, {
                    style: {
                        flex: 1
                    },
                    children: [(0, Y.jsx)(`div`, {
                        className: `cpx-fact-l`,
                        children: `Largest team`
                    }), (0, Y.jsx)(`div`, {
                        className: `cpx-fact-v`,
                        children: K[0] ? `${K[0].name} (${K[0].headcount})` : `—`
                    })]
                })]
            })]
        }), (0, Y.jsxs)(m, {
            className: `cp-dept-modal`,
            open: f !== void 0,
            onOpenChange: e => !e && p(void 0),
            title: f ? `Edit Department` : `Add Department`,
            footer: (0, Y.jsxs)(Y.Fragment, {
                children: [(0, Y.jsx)(`button`, {
                    className: `btn bs`,
                    type: `button`,
                    onClick: () => p(void 0),
                    children: `✕ Cancel`
                }), (0, Y.jsx)(`button`, {
                    className: `btn bp`,
                    type: `button`,
                    disabled: i.isPending || a.isPending,
                    onClick: L,
                    children: i.isPending || a.isPending ? `Saving…` : `✓ Save`
                })]
            }),
            children: [(0, Y.jsxs)(`div`, {
                className: `form-group`,
                children: [(0, Y.jsxs)(`label`, {
                    className: `form-label`,
                    children: [`Department name `, (0, Y.jsx)(`span`, {
                        style: {
                            color: `#ef4444`
                        },
                        children: `*`
                    })]
                }), (0, Y.jsx)(`input`, {
                    className: `form-input`,
                    value: h,
                    onChange: e => g(e.target.value)
                })]
            }), (0, Y.jsx)(`div`, {
                className: `form-group`,
                children: (0, Y.jsxs)(`div`, {
                    className: `cp-accordion`,
                    children: [(0, Y.jsxs)(`button`, {
                        type: `button`,
                        className: `cp-accordion-hd`,
                        "aria-expanded": C,
                        onClick: () => w(e => !e),
                        children: [(0, Y.jsxs)(`span`, {
                            children: [`Sub departments `, x.length > 0 && (0, Y.jsx)(`span`, {
                                className: `cpx-badge`,
                                style: {
                                    marginLeft: 8
                                },
                                children: x.length
                            })]
                        }), (0, Y.jsx)(`svg`, {
                            className: `cp-accordion-chev`,
                            width: `16`,
                            height: `16`,
                            viewBox: `0 0 24 24`,
                            fill: `none`,
                            stroke: `currentColor`,
                            strokeWidth: `1.5`,
                            strokeLinecap: `round`,
                            strokeLinejoin: `round`,
                            children: (0, Y.jsx)(`polyline`, {
                                points: `6 9 12 15 18 9`
                            })
                        })]
                    }), (0, Y.jsx)(`div`, {
                        className: `cp-accordion-body ${C?`open`:``}`,
                        children: (0, Y.jsxs)(`div`, {
                            className: `cp-accordion-inner`,
                            children: [(0, Y.jsxs)(`div`, {
                                style: {
                                    maxHeight: 200,
                                    overflowY: `auto`,
                                    overflowX: `hidden`,
                                    display: `flex`,
                                    flexDirection: `column`,
                                    gap: 10,
                                    padding: `6px`
                                },
                                children: [x.length === 0 && (0, Y.jsx)(`div`, {
                                    style: {
                                        fontSize: 12.5,
                                        color: `var(--ink-subtle)`,
                                        padding: `4px 0`
                                    },
                                    children: `No sub departments yet.`
                                }), x.map(e => (0, Y.jsxs)(`div`, {
                                    style: {
                                        display: `flex`,
                                        alignItems: `center`,
                                        gap: 10
                                    },
                                    children: [(0, Y.jsx)(`input`, {
                                        className: `form-input`,
                                        style: {
                                            flex: 1
                                        },
                                        value: e.name,
                                        placeholder: `Sub department name`,
                                        onChange: t => I(e.key, t.target.value)
                                    }), (0, Y.jsx)(`button`, {
                                        type: `button`,
                                        className: `cp-edit-btn`,
                                        title: `Remove`,
                                        onClick: () => ee(e.key),
                                        children: `🗑`
                                    })]
                                }, e.key))]
                            }), (0, Y.jsx)(`button`, {
                                type: `button`,
                                className: `cp-link`,
                                style: {
                                    marginTop: 12,
                                    fontSize: 12.5
                                },
                                onClick: F,
                                children: `＋ Add sub department`
                            })]
                        })
                    })]
                })
            }), (0, Y.jsxs)(`div`, {
                className: `form-group`,
                children: [(0, Y.jsx)(`label`, {
                    className: `form-label`,
                    children: `Department head`
                }), (0, Y.jsxs)(`div`, {
                    style: {
                        display: `flex`,
                        alignItems: `center`,
                        gap: 8
                    },
                    children: [(0, Y.jsx)(`div`, {
                        style: {
                            flex: 1
                        },
                        children: (0, Y.jsx)(Je, {
                            valueUu: _,
                            valueName: y,
                            onSelect: (e, t) => {
                                v(e), b(t)
                            }
                        })
                    }), _ && (0, Y.jsx)(`button`, {
                        type: `button`,
                        className: `btn bs bsm`,
                        title: `Clear department head`,
                        onClick: () => {
                            v(``), b(``)
                        },
                        children: `✕ Clear`
                    })]
                })]
            })]
        })]
    })
}

function Ke({
    anchorRef: e,
    align: t,
    onClose: n,
    children: r
}) {
    let i = e.current ? .getBoundingClientRect();
    if (!i) return null;
    let a = i.bottom + 6,
        o = t === `right` ? Math.max(12, Math.min(i.right - 220, window.innerWidth - 220 - 12)) : Math.max(12, Math.min(i.left, window.innerWidth - 220 - 12));
    return (0, He.createPortal)((0, Y.jsxs)(Y.Fragment, {
        children: [(0, Y.jsx)(`div`, {
            style: {
                position: `fixed`,
                inset: 0,
                zIndex: 9998
            },
            onClick: n
        }), (0, Y.jsx)(`div`, {
            className: `std-funpop`,
            style: {
                position: `fixed`,
                top: a,
                left: o,
                minWidth: 220,
                zIndex: 9999
            },
            onClick: e => e.stopPropagation(),
            children: r
        })]
    }), document.body)
}

function qe({
    anchorRef: e,
    values: t,
    current: n,
    onApply: r,
    onClose: i
}) {
    let [a, o] = (0, J.useState)(new Set(n)), s = e => o(t => {
        let n = new Set(t);
        return n.has(e) ? n.delete(e) : n.add(e), n
    });
    return (0, Y.jsxs)(Ke, {
        anchorRef: e,
        align: `left`,
        onClose: i,
        children: [t.map(e => (0, Y.jsxs)(`label`, {
            className: `std-funpop-item`,
            children: [(0, Y.jsx)(`input`, {
                type: `checkbox`,
                checked: a.has(e),
                onChange: () => s(e)
            }), e]
        }, e)), (0, Y.jsxs)(`div`, {
            className: `std-funpop-foot`,
            children: [(0, Y.jsx)(`button`, {
                className: `btn bs bxs`,
                type: `button`,
                onClick: () => o(new Set),
                children: `Clear`
            }), (0, Y.jsx)(`button`, {
                className: `btn bp bxs`,
                type: `button`,
                onClick: () => r([...a]),
                children: `Apply`
            })]
        })]
    })
}

function Je({
    valueUu: e,
    valueName: t,
    onSelect: n
}) {
    let [r, i] = (0, J.useState)(!1), [a, o] = (0, J.useState)(``), {
        employees: s,
        searching: c,
        capped: l
    } = pe(r, a);
    return (0, Y.jsxs)(`div`, {
        style: {
            position: `relative`
        },
        children: [(0, Y.jsx)(`input`, {
            className: `form-input`,
            type: `text`,
            value: r ? a : t,
            placeholder: `Search employee by name…`,
            onFocus: () => {
                o(``), i(!0)
            },
            onChange: e => {
                o(e.target.value), i(!0)
            },
            onBlur: () => setTimeout(() => i(!1), 150)
        }), r && (0, Y.jsxs)(`div`, {
            className: `std-funpop cp-head-menu`,
            style: {
                position: `absolute`,
                bottom: `calc(100% + 4px)`,
                left: 0,
                right: 0,
                minWidth: 0,
                maxHeight: 172,
                overflowY: `auto`
            },
            children: [l && !a.trim() && (0, Y.jsx)(`div`, {
                style: {
                    padding: `8px 12px 4px`,
                    fontSize: 11.5,
                    color: `var(--ink-subtle)`
                },
                children: `Showing the first 200 employees. Type a name to search everyone.`
            }), c ? (0, Y.jsx)(`div`, {
                style: {
                    padding: `10px 12px`,
                    fontSize: 12.5,
                    color: `var(--ink-muted)`
                },
                children: `Loading employees…`
            }) : s.length === 0 ? (0, Y.jsx)(`div`, {
                style: {
                    padding: `10px 12px`,
                    fontSize: 12.5,
                    color: `var(--ink-muted)`
                },
                children: `No matches`
            }) : s.map(t => (0, Y.jsxs)(`div`, {
                role: `option`,
                onMouseDown: () => {
                    n(t.uu, t.name), i(!1)
                },
                style: {
                    padding: `8px 12px`,
                    fontSize: 13,
                    cursor: `pointer`,
                    borderRadius: 8,
                    background: t.uu === e ? `rgba(91,91,255,.1)` : void 0
                },
                children: [(0, Y.jsx)(`div`, {
                    style: {
                        fontWeight: 600
                    },
                    children: t.name
                }), t.sub && (0, Y.jsx)(`div`, {
                    style: {
                        fontSize: 11,
                        color: `var(--ink-muted)`
                    },
                    children: t.sub
                })]
            }, t.uu))]
        })]
    })
}

function Ye() {
    return o({
        queryKey: [`company-profile`, `grades`],
        queryFn: () => F(`/grades/`, j),
        staleTime: 300 * 1e3
    })
}

function Xe() {
    let e = a(),
        t = () => e.invalidateQueries({
            queryKey: [`company-profile`, `overview`]
        }),
        n = () => {
            e.invalidateQueries({
                queryKey: [`company-profile`, `designations`]
            }), t()
        },
        r = () => {
            e.invalidateQueries({
                queryKey: [`company-profile`, `grades`]
            }), t()
        };
    return {
        desigCreate: s({
            mutationFn: e => P(`POST`, `/designations/`, e),
            onSuccess: n
        }),
        desigUpdate: s({
            mutationFn: e => P(`PUT`, `/designations/`, e),
            onSuccess: n
        }),
        desigRemove: s({
            mutationFn: e => P(`DELETE`, `/designations/`, {
                id: e
            }),
            onSuccess: n
        }),
        gradeCreate: s({
            mutationFn: e => P(`POST`, `/grades/`, e),
            onSuccess: r
        }),
        gradeUpdate: s({
            mutationFn: e => P(`PUT`, `/grades/`, e),
            onSuccess: r
        }),
        gradeRemove: s({
            mutationFn: e => P(`DELETE`, `/grades/`, {
                id: e
            }),
            onSuccess: r
        }),
        gradeToggle: s({
            mutationFn: e => P(`PUT`, `/grades/enabled/`, {
                enabled: e
            }),
            onSuccess: (n, r) => {
                let i = n ? .enabled ? ? r;
                e.setQueryData([`company-profile`, `grades`], e => e && { ...e,
                    enabled: i
                }), e.setQueryData([`company-profile`, `grades`, `enabled`], {
                    enabled: i
                }), e.invalidateQueries({
                    queryKey: [`company-profile`, `grades`]
                }), t()
            }
        })
    }
}

function Ze({
    placeholder: e,
    value: t,
    onChange: n
}) {
    return (0, Y.jsxs)(`div`, {
        className: `uni-bar`,
        style: {
            marginBottom: 12
        },
        children: [(0, Y.jsx)(`div`, {
            className: `uni-ic`,
            children: `✦`
        }), (0, Y.jsx)(`input`, {
            className: `uni-search`,
            type: `text`,
            placeholder: e,
            value: t,
            onChange: e => n(e.target.value)
        })]
    })
}

function Qe() {
    let e = ye(),
        t = Ye(),
        {
            toast: n
        } = d(),
        r = Xe(),
        [i, a] = (0, J.useState)(`desig`),
        [o, s] = (0, J.useState)(``),
        [c, l] = (0, J.useState)({
            col: `name`,
            dir: 1
        }),
        [u, p] = (0, J.useState)(void 0),
        [h, g] = (0, J.useState)(``),
        _ = i === `desig` ? `Designation` : `Grade`;
    (0, J.useEffect)(() => {
        u !== void 0 && g(u ? .name ? ? ``)
    }, [u]);
    let v = () => {
            let e = h.trim();
            if (!e) {
                n({
                    variant: `error`,
                    title: `${_} name is required`
                });
                return
            }
            let t = {
                    onSuccess: () => {
                        p(void 0), n({
                            variant: `success`,
                            title: `${_} saved`
                        })
                    },
                    onError: e => n({
                        variant: `error`,
                        title: e instanceof Error ? e.message : `Save failed`
                    })
                },
                a = !!u;
            i === `desig` ? a ? r.desigUpdate.mutate({
                id: u.id,
                name: e
            }, t) : r.desigCreate.mutate({
                name: e
            }, t) : a ? r.gradeUpdate.mutate({
                id: u.id,
                name: e
            }, t) : r.gradeCreate.mutate({
                name: e
            }, t)
        },
        y = e => {
            let t = {
                onSuccess: () => n({
                    variant: `success`,
                    title: `${_} removed`
                }),
                onError: e => n({
                    variant: `error`,
                    title: e instanceof Error ? e.message : `Delete failed`
                })
            };
            i === `desig` ? r.desigRemove.mutate(e.id, t) : r.gradeRemove.mutate(e.id, t)
        },
        b = r.desigCreate.isPending || r.desigUpdate.isPending || r.gradeCreate.isPending || r.gradeUpdate.isPending,
        x = (0, J.useMemo)(() => {
            let n = ((i === `desig` ? e.data ? .designations : t.data ? .grades) ? ? []).map(e => ({
                id: e.id,
                name: e.name,
                headcount: e.headcount
            }));
            return o.trim() && (n = n.filter(e => e.name.toLowerCase().includes(o.toLowerCase()))), n.sort((e, t) => {
                let n = c.col === `n` ? e.headcount : e.name.toLowerCase(),
                    r = c.col === `n` ? t.headcount : t.name.toLowerCase();
                return (n < r ? -1 : +(n > r)) * c.dir
            }), n
        }, [i, e.data, t.data, o, c]);
    if (i === `desig` ? e.isLoading : t.isLoading) return (0, Y.jsx)(H, {
        variant: i
    });
    if (e.isError) return (0, Y.jsxs)(`div`, {
        className: `cpx-empty`,
        children: [(0, Y.jsx)(`div`, {
            className: `cpx-empty-ic`,
            children: `⚠️`
        }), `Failed to load designations.`]
    });
    let S = e => l(t => t.col === e ? {
            col: e,
            dir: t.dir === 1 ? -1 : 1
        } : {
            col: e,
            dir: 1
        }),
        C = e.data ? .designations ? ? [],
        w = C.reduce((e, t) => e + t.headcount, 0),
        T = Math.max(...x.map(e => e.headcount), 1),
        E = {
            key: `_act`,
            label: ``,
            sortable: !1,
            align: `right`,
            render: e => (0, Y.jsxs)(Y.Fragment, {
                children: [(0, Y.jsx)(`button`, {
                    className: `cp-edit-btn`,
                    type: `button`,
                    onClick: () => p(e),
                    title: `Edit`,
                    children: `✎`
                }), ` `, (0, Y.jsx)(`button`, {
                    className: `cp-edit-btn`,
                    type: `button`,
                    onClick: () => e.headcount > 0 ? n({
                        variant: `warning`,
                        title: `Reassign employees first`,
                        description: `${e.headcount} assigned to this ${_.toLowerCase()}.`
                    }) : y(e),
                    title: `Delete`,
                    children: `🗑`
                })]
            })
        },
        D = i === `desig` ? [{
            key: `name`,
            label: `Designation`,
            render: e => (0, Y.jsx)(`span`, {
                style: {
                    fontWeight: 700
                },
                children: e.name
            })
        }, {
            key: `n`,
            label: `Headcount`,
            render: e => (0, Y.jsxs)(`div`, {
                style: {
                    display: `flex`,
                    alignItems: `center`,
                    gap: 10
                },
                children: [(0, Y.jsx)(ie, {
                    pct: e.headcount / T * 100,
                    w: 110
                }), (0, Y.jsx)(`span`, {
                    className: `cpx-count`,
                    children: e.headcount
                })]
            })
        }, E] : [{
            key: `name`,
            label: `Grade`,
            render: e => (0, Y.jsx)(`span`, {
                style: {
                    fontWeight: 600
                },
                children: e.name
            })
        }, {
            key: `n`,
            label: `Employees`,
            render: e => (0, Y.jsx)(`span`, {
                children: e.headcount
            })
        }, E],
        O = [...C].sort((e, t) => t.headcount - e.headcount),
        k = O.slice(0, 5),
        A = O.slice(5).reduce((e, t) => e + t.headcount, 0),
        j = k.map((e, t) => ({
            v: e.headcount,
            color: G[t % G.length]
        }));
    return A > 0 && j.push({
        v: A,
        color: `#cbd5e1`
    }), (0, Y.jsxs)(`div`, {
        children: [(0, Y.jsxs)(`div`, {
            className: `p2-itabs`,
            style: {
                marginBottom: 14
            },
            children: [(0, Y.jsx)(`button`, {
                className: `p2-itab ${i===`desig`?`active`:``}`,
                type: `button`,
                onClick: () => {
                    a(`desig`), s(``)
                },
                children: `Designations`
            }), (0, Y.jsx)(`button`, {
                className: `p2-itab ${i===`grades`?`active`:``}`,
                type: `button`,
                onClick: () => {
                    a(`grades`), s(``)
                },
                children: `Grades`
            })]
        }), i === `desig` ? (0, Y.jsxs)(`div`, {
            className: `cpx-2col`,
            children: [(0, Y.jsxs)(`div`, {
                className: `p2-card`,
                children: [(0, Y.jsxs)(`div`, {
                    className: `p2-card-title`,
                    children: [`DESIGNATIONS`, (0, Y.jsxs)(`span`, {
                        style: {
                            marginLeft: `auto`,
                            display: `flex`,
                            gap: 8,
                            alignItems: `center`
                        },
                        children: [(0, Y.jsxs)(`span`, {
                            style: {
                                fontSize: 11,
                                fontWeight: 600,
                                color: `var(--ink-subtle)`
                            },
                            children: [C.length, ` roles · `, w, ` people`]
                        }), (0, Y.jsx)(`button`, {
                            className: `btn bp bsm`,
                            type: `button`,
                            onClick: () => p(null),
                            children: `＋ Add Designation`
                        })]
                    })]
                }), (0, Y.jsx)(Ze, {
                    placeholder: `Search designation…`,
                    value: o,
                    onChange: s
                }), (0, Y.jsx)(U, {
                    cols: D,
                    rows: x,
                    empty: `No designations`,
                    sort: c,
                    onSort: S
                })]
            }), (0, Y.jsxs)(`div`, {
                className: `p2-card`,
                children: [(0, Y.jsx)(`div`, {
                    style: {
                        display: `flex`,
                        justifyContent: `center`,
                        marginBottom: 6
                    },
                    children: (0, Y.jsx)(ae, {
                        segs: j,
                        size: 140,
                        big: String(C.length),
                        sub: `roles`
                    })
                }), (0, Y.jsxs)(`div`, {
                    className: `cpx-legend`,
                    children: [k.map((e, t) => (0, Y.jsxs)(`span`, {
                        children: [(0, Y.jsx)(`i`, {
                            style: {
                                background: G[t % G.length]
                            }
                        }), e.name, ` · `, (0, Y.jsx)(`b`, {
                            children: e.headcount
                        })]
                    }, e.id)), A > 0 && (0, Y.jsxs)(`span`, {
                        children: [(0, Y.jsx)(`i`, {
                            style: {
                                background: `#cbd5e1`
                            }
                        }), `Other · `, (0, Y.jsx)(`b`, {
                            children: A
                        })]
                    })]
                })]
            })]
        }) : (0, Y.jsxs)(`div`, {
            className: `p2-card`,
            children: [(0, Y.jsxs)(`div`, {
                className: `p2-card-title`,
                children: [`GRADES`, (0, Y.jsxs)(`span`, {
                    style: {
                        marginLeft: `auto`,
                        display: `flex`,
                        gap: 12,
                        alignItems: `center`
                    },
                    children: [(0, Y.jsx)(f, {
                        checked: !!t.data ? .enabled,
                        disabled: r.gradeToggle.isPending,
                        label: `Grades enabled`,
                        onCheckedChange: e => r.gradeToggle.mutate(e, {
                            onSuccess: () => n({
                                variant: `success`,
                                title: e ? `Grades enabled` : `Grades disabled`
                            }),
                            onError: e => n({
                                variant: `error`,
                                title: e instanceof Error ? e.message : `Failed to update`
                            })
                        })
                    }), t.data ? .enabled && (0, Y.jsx)(`button`, {
                        className: `btn bp bsm`,
                        type: `button`,
                        onClick: () => p(null),
                        children: `＋ Add Grade`
                    })]
                })]
            }), t.data ? .enabled ? (0, Y.jsxs)(Y.Fragment, {
                children: [(0, Y.jsx)(Ze, {
                    placeholder: `Search grade…`,
                    value: o,
                    onChange: s
                }), (0, Y.jsx)(U, {
                    cols: D,
                    rows: x,
                    empty: `No grades created`,
                    sort: c,
                    onSort: S
                })]
            }) : (0, Y.jsxs)(`div`, {
                className: `cpx-empty`,
                style: {
                    padding: `32px 0`
                },
                children: [(0, Y.jsx)(`div`, {
                    className: `cpx-empty-ic`,
                    children: `🎚️`
                }), `Grades are not enabled. Turn on the toggle above to create grades.`]
            })]
        }), (0, Y.jsx)(m, {
            open: u !== void 0,
            onOpenChange: e => !e && p(void 0),
            title: `${u?`Edit`:`Add`} ${_}`,
            footer: (0, Y.jsxs)(Y.Fragment, {
                children: [(0, Y.jsx)(`button`, {
                    className: `btn bs`,
                    type: `button`,
                    onClick: () => p(void 0),
                    children: `✕ Cancel`
                }), (0, Y.jsx)(`button`, {
                    className: `btn bp`,
                    type: `button`,
                    disabled: b,
                    onClick: v,
                    children: b ? `Saving…` : `✓ Save`
                })]
            }),
            children: (0, Y.jsxs)(`div`, {
                className: `form-group`,
                children: [(0, Y.jsxs)(`label`, {
                    className: `form-label`,
                    children: [i === `desig` ? `Designation title` : `Grade name`, ` `, (0, Y.jsx)(`span`, {
                        style: {
                            color: `#ef4444`
                        },
                        children: `*`
                    })]
                }), (0, Y.jsx)(`input`, {
                    className: `form-input`,
                    value: h,
                    onChange: e => g(e.target.value)
                })]
            })
        })]
    })
}

function $e() {
    return o({
        queryKey: [`company-profile`, `announcements`],
        queryFn: () => F(`/announcements/`, w),
        staleTime: 300 * 1e3
    })
}

function et() {
    let e = a(),
        t = () => e.invalidateQueries({
            queryKey: [`company-profile`, `announcements`]
        });
    return {
        create: s({
            mutationFn: e => P(`POST`, `/announcements/`, {
                message: e
            }),
            onSuccess: t
        }),
        update: s({
            mutationFn: e => P(`PUT`, `/announcements/`, e),
            onSuccess: t
        }),
        remove: s({
            mutationFn: e => P(`DELETE`, `/announcements/`, {
                id: e
            }),
            onSuccess: t
        })
    }
}

function tt() {
    let {
        formatDate: e
    } = u(), {
        data: t,
        isLoading: n,
        error: r
    } = $e(), {
        toast: i
    } = d(), {
        create: a,
        update: o,
        remove: s
    } = et(), [c, l] = (0, J.useState)(!1), [f, p] = (0, J.useState)(``), [h, g] = (0, J.useState)(null), [_, v] = (0, J.useState)(``), y = () => {
        if (!f.trim()) {
            i({
                variant: `error`,
                title: `Type a message`
            });
            return
        }
        a.mutate(f.trim(), {
            onSuccess: () => {
                p(``), l(!1), i({
                    variant: `success`,
                    title: `Announcement posted`
                })
            },
            onError: e => i({
                variant: `error`,
                title: e instanceof Error ? e.message : `Post failed`
            })
        })
    }, b = () => {
        if (h !== null) {
            if (!_.trim()) {
                i({
                    variant: `error`,
                    title: `Message cannot be empty`
                });
                return
            }
            o.mutate({
                id: h,
                message: _.trim()
            }, {
                onSuccess: () => {
                    g(null), i({
                        variant: `success`,
                        title: `Announcement updated`
                    })
                },
                onError: e => i({
                    variant: `error`,
                    title: e instanceof Error ? e.message : `Update failed`
                })
            })
        }
    }, x = e => s.mutate(e, {
        onSuccess: () => i({
            variant: `success`,
            title: `Announcement deleted`
        }),
        onError: e => i({
            variant: `error`,
            title: e instanceof Error ? e.message : `Delete failed`
        })
    });
    if (n) return (0, Y.jsx)(ne, {});
    if (r || !t) return (0, Y.jsxs)(`div`, {
        className: `cpx-empty`,
        children: [(0, Y.jsx)(`div`, {
            className: `cpx-empty-ic`,
            children: `⚠️`
        }), `Failed to load announcements.`]
    });
    let S = t.announcements;
    return (0, Y.jsxs)(`div`, {
        children: [(0, Y.jsxs)(`div`, {
            className: `p2-card`,
            style: {
                marginBottom: 14
            },
            children: [(0, Y.jsx)(`div`, {
                className: `p2-card-title`,
                children: `ANNOUNCEMENTS`
            }), c ? (0, Y.jsxs)(`div`, {
                children: [(0, Y.jsx)(`textarea`, {
                    className: `form-input`,
                    rows: 3,
                    maxLength: 100,
                    placeholder: `Message`,
                    value: f,
                    onChange: e => p(e.target.value)
                }), (0, Y.jsxs)(`div`, {
                    style: {
                        display: `flex`,
                        justifyContent: `space-between`,
                        alignItems: `center`,
                        marginTop: 8
                    },
                    children: [(0, Y.jsxs)(`span`, {
                        style: {
                            fontSize: 12,
                            color: `var(--ink-muted)`
                        },
                        children: [f.length, `/100 Characters`]
                    }), (0, Y.jsxs)(`span`, {
                        style: {
                            display: `flex`,
                            gap: 8
                        },
                        children: [(0, Y.jsx)(`button`, {
                            className: `btn bs bsm`,
                            type: `button`,
                            disabled: a.isPending,
                            onClick: () => {
                                p(``), l(!1)
                            },
                            children: `✕ Cancel`
                        }), (0, Y.jsx)(`button`, {
                            className: `btn bp bsm`,
                            type: `button`,
                            disabled: a.isPending,
                            onClick: y,
                            children: a.isPending ? `Posting…` : `POST`
                        })]
                    })]
                })]
            }) : (0, Y.jsx)(`button`, {
                className: `cp-link`,
                type: `button`,
                onClick: () => l(!0),
                children: `⚠ Post an Announcement`
            })]
        }), (0, Y.jsxs)(`div`, {
            className: `p2-card`,
            children: [(0, Y.jsx)(`div`, {
                className: `p2-card-title`,
                children: `LIVE ANNOUNCEMENTS`
            }), S.length === 0 ? (0, Y.jsxs)(`div`, {
                className: `cpx-empty`,
                children: [(0, Y.jsx)(`div`, {
                    className: `cpx-empty-ic`,
                    children: `📣`
                }), `No announcements yet`]
            }) : S.map((t, n) => (0, Y.jsxs)(`div`, {
                className: `cpx-feed`,
                children: [(0, Y.jsx)(se, {
                    name: t.type_label || `Co`,
                    idx: n + 2
                }), (0, Y.jsxs)(`div`, {
                    className: `cpx-feed-body`,
                    children: [(0, Y.jsx)(`div`, {
                        style: {
                            fontSize: 13,
                            lineHeight: 1.5
                        },
                        children: t.message
                    }), (0, Y.jsxs)(`div`, {
                        className: `cpx-feed-meta`,
                        children: [t.type_label && (0, Y.jsxs)(Y.Fragment, {
                            children: [(0, Y.jsx)(`span`, {
                                children: t.type_label
                            }), (0, Y.jsx)(`span`, {
                                children: `·`
                            })]
                        }), (0, Y.jsx)(`span`, {
                            children: e(t.created_at) || `—`
                        }), t.is_active && (0, Y.jsxs)(Y.Fragment, {
                            children: [(0, Y.jsx)(`span`, {
                                children: `·`
                            }), (0, Y.jsx)(`span`, {
                                children: `Active`
                            })]
                        })]
                    })]
                }), (0, Y.jsxs)(`span`, {
                    style: {
                        display: `flex`,
                        gap: 6,
                        alignItems: `flex-start`
                    },
                    children: [(0, Y.jsx)(`button`, {
                        className: `cp-edit-btn`,
                        type: `button`,
                        onClick: () => {
                            g(t.id), v(t.message)
                        },
                        title: `Edit`,
                        children: `✎`
                    }), (0, Y.jsx)(`button`, {
                        className: `cp-edit-btn`,
                        type: `button`,
                        onClick: () => x(t.id),
                        title: `Delete`,
                        children: `🗑`
                    })]
                })]
            }, t.id))]
        }), (0, Y.jsx)(m, {
            open: h !== null,
            onOpenChange: e => !e && g(null),
            title: `Edit Announcement`,
            footer: (0, Y.jsxs)(Y.Fragment, {
                children: [(0, Y.jsx)(`button`, {
                    className: `btn bs`,
                    type: `button`,
                    onClick: () => g(null),
                    children: `CANCEL`
                }), (0, Y.jsx)(`button`, {
                    className: `btn bp`,
                    type: `button`,
                    disabled: o.isPending,
                    onClick: b,
                    children: o.isPending ? `Updating…` : `UPDATE`
                })]
            }),
            children: (0, Y.jsxs)(`div`, {
                className: `form-group`,
                children: [(0, Y.jsx)(`label`, {
                    className: `form-label`,
                    children: `Message`
                }), (0, Y.jsx)(`textarea`, {
                    className: `form-input`,
                    rows: 3,
                    maxLength: 100,
                    value: _,
                    onChange: e => v(e.target.value)
                }), (0, Y.jsxs)(`div`, {
                    style: {
                        fontSize: 12,
                        color: `var(--ink-muted)`,
                        marginTop: 4
                    },
                    children: [_.length, `/100 Characters`]
                })]
            })
        })]
    })
}

function nt() {
    return o({
        queryKey: [`company-profile`, `policies`],
        queryFn: () => F(`/policies/`, O),
        staleTime: 300 * 1e3
    })
}

function rt(e) {
    let t = new FormData;
    return e.id != null && t.append(`id`, String(e.id)), t.append(`title`, e.title), t.append(`description`, e.description), e.file && t.append(`doc_file`, e.file), t
}

function it() {
    let e = a(),
        t = () => e.invalidateQueries({
            queryKey: [`company-profile`, `policies`]
        });
    return {
        create: s({
            mutationFn: e => C(`POST`, `/policies/`, rt(e)),
            onSuccess: t
        }),
        update: s({
            mutationFn: e => C(`PUT`, `/policies/`, rt(e)),
            onSuccess: t
        }),
        remove: s({
            mutationFn: e => P(`DELETE`, `/policies/`, {
                id: e
            }),
            onSuccess: t
        })
    }
}

function at(e, t = !0) {
    let {
        page: n,
        pageSize: r,
        search: a
    } = e;
    return o({
        queryKey: [`company-profile`, `policy-signatures`, n, r, a],
        enabled: t,
        queryFn: () => {
            let e = new URLSearchParams({
                page: String(n),
                page_size: String(r)
            });
            return a.trim() && e.set(`search`, a.trim()), F(`/policy-signatures/?${e.toString()}`, T)
        },
        placeholderData: i,
        staleTime: 30 * 1e3
    })
}

function ot() {
    let e = a();
    return s({
        mutationFn: e => P(`POST`, `/policy-signatures/`, e),
        onSuccess: () => e.invalidateQueries({
            queryKey: [`company-profile`, `policy-signatures`]
        })
    })
}

function st() {
    let {
        data: e,
        isLoading: t,
        error: n
    } = nt(), {
        toast: r
    } = d(), {
        create: i,
        update: a,
        remove: o
    } = it(), [s, c] = (0, J.useState)(`list`), [l, u] = (0, J.useState)(!1), [f, p] = (0, J.useState)(null), [h, g] = (0, J.useState)(``), [_, v] = (0, J.useState)(``), [y, b] = (0, J.useState)(null), x = (0, J.useRef)(null), [S, C] = (0, J.useState)(!1), [w, T] = (0, J.useState)(!1), [D, O] = (0, J.useState)(``), [k, A] = (0, J.useState)(null), [j, M] = (0, J.useState)(null), [N, P] = (0, J.useState)(``), [F, ee] = (0, J.useState)(``), [I, L] = (0, J.useState)(1);
    (0, J.useEffect)(() => {
        let e = setTimeout(() => {
            ee(N), L(1)
        }, 350);
        return () => clearTimeout(e)
    }, [N]);
    let R = at({
            page: I,
            pageSize: 25,
            search: F
        }, s === `esign`),
        z = ot(),
        [B, te] = (0, J.useState)(null),
        ne = (e, t) => z.mutate(e, {
            onSuccess: () => r({
                variant: `success`,
                title: t
            }),
            onError: e => r({
                variant: `error`,
                title: e instanceof Error ? e.message : `Notify failed`
            })
        }),
        H = e => {
            if (!e) {
                r({
                    variant: `error`,
                    title: `No document to download`
                });
                return
            }
            window.open(e, `_blank`, `noopener`)
        };
    if (t) return (0, Y.jsx)(le, {});
    if (n || !e) return (0, Y.jsxs)(`div`, {
        className: `cpx-empty`,
        children: [(0, Y.jsx)(`div`, {
            className: `cpx-empty-ic`,
            children: `⚠️`
        }), `Failed to load policies.`]
    });
    let U = e.policies,
        W = e => {
            if (!e) return ``;
            let t = e.slice(0, 10).match(/^(\d{4})-(\d{2})-(\d{2})$/);
            return t ? `${t[3]} ${t[2]} ${t[1]}` : e
        },
        re = () => {
            p(null), g(``), v(``), b(null), u(!0)
        },
        ie = e => {
            p(e.id), g(e.title), v(e.description), b(null), u(!0)
        },
        ae = () => {
            if (!h.trim()) {
                r({
                    variant: `error`,
                    title: `Enter a policy title`
                });
                return
            }
            if (f === null && !y) {
                r({
                    variant: `error`,
                    title: `Select a policy document`
                });
                return
            }
            let e = {
                onSuccess: () => {
                    u(!1), r({
                        variant: `success`,
                        title: f === null ? `Policy added` : `Policy updated`
                    })
                },
                onError: e => r({
                    variant: `error`,
                    title: e instanceof Error ? e.message : `Save failed`
                })
            };
            f === null ? i.mutate({
                title: h.trim(),
                description: _.trim(),
                file: y
            }, e) : a.mutate({
                id: f,
                title: h.trim(),
                description: _.trim(),
                file: y
            }, e)
        },
        oe = e => o.mutate(e, {
            onSuccess: () => r({
                variant: `success`,
                title: `Policy deleted`
            }),
            onError: e => r({
                variant: `error`,
                title: e instanceof Error ? e.message : `Delete failed`
            })
        }),
        G = R.data ? .data ? ? [];
    return (0, Y.jsxs)(`div`, {
        children: [(0, Y.jsxs)(`div`, {
            className: `p2-itabs`,
            style: {
                marginBottom: 14
            },
            children: [(0, Y.jsx)(`button`, {
                className: `p2-itab ${s===`list`?`active`:``}`,
                type: `button`,
                onClick: () => c(`list`),
                children: `Company Policies`
            }), (0, Y.jsx)(`button`, {
                className: `p2-itab ${s===`esign`?`active`:``}`,
                type: `button`,
                onClick: () => c(`esign`),
                children: `eSign ⎘`
            })]
        }), s === `list` ? (0, Y.jsxs)(`div`, {
            className: `p2-card`,
            children: [(0, Y.jsxs)(`div`, {
                className: `p2-card-title`,
                children: [`COMPANY POLICIES`, (0, Y.jsx)(`button`, {
                    className: `btn bp bsm`,
                    type: `button`,
                    style: {
                        marginLeft: `auto`
                    },
                    onClick: re,
                    children: `Add Policy`
                })]
            }), (0, Y.jsxs)(`div`, {
                style: {
                    display: `flex`,
                    alignItems: `center`,
                    padding: `8px 0`,
                    color: `var(--ink-subtle)`,
                    fontSize: 11,
                    textTransform: `uppercase`,
                    letterSpacing: `.04em`,
                    borderBottom: `1px solid rgba(15,18,30,.06)`
                },
                children: [(0, Y.jsx)(`span`, {
                    style: {
                        flex: 1
                    },
                    children: `Policy`
                }), (0, Y.jsx)(`span`, {
                    children: `Actions`
                })]
            }), U.length === 0 ? (0, Y.jsxs)(`div`, {
                className: `cpx-empty`,
                children: [(0, Y.jsx)(`div`, {
                    className: `cpx-empty-ic`,
                    children: `📄`
                }), `No policies defined.`]
            }) : U.map(e => {
                let t = k === e.id;
                return (0, Y.jsxs)(`div`, {
                    style: {
                        borderBottom: `1px solid rgba(15,18,30,.06)`
                    },
                    children: [(0, Y.jsxs)(`div`, {
                        style: {
                            display: `flex`,
                            alignItems: `center`,
                            padding: `11px 0`,
                            fontSize: 13
                        },
                        children: [(0, Y.jsxs)(`span`, {
                            style: {
                                flex: 1,
                                fontWeight: 600
                            },
                            children: [e.title, e.effective_date && (0, Y.jsxs)(`span`, {
                                style: {
                                    fontSize: 11,
                                    color: `var(--ink-muted)`,
                                    fontWeight: 500,
                                    marginLeft: 8
                                },
                                children: [`· effective `, W(e.effective_date)]
                            })]
                        }), (0, Y.jsxs)(`span`, {
                            style: {
                                display: `flex`,
                                gap: 14,
                                color: `var(--ink-subtle)`,
                                alignItems: `center`
                            },
                            children: [(0, Y.jsx)(`button`, {
                                className: `cp-edit-btn`,
                                type: `button`,
                                title: `View document`,
                                onClick: () => e.url ? M({
                                    url: e.url,
                                    name: `${e.title||`policy`}.pdf`
                                }) : r({
                                    variant: `error`,
                                    title: `No document available`
                                }),
                                disabled: !e.url,
                                children: `📄`
                            }), (0, Y.jsx)(`button`, {
                                className: `cp-edit-btn`,
                                type: `button`,
                                title: `Download`,
                                onClick: () => H(e.url),
                                disabled: !e.url,
                                children: `☁`
                            }), (0, Y.jsx)(`button`, {
                                className: `cp-edit-btn`,
                                type: `button`,
                                title: `Edit`,
                                onClick: () => ie(e),
                                children: `✎`
                            }), (0, Y.jsx)(`button`, {
                                className: `cp-edit-btn`,
                                type: `button`,
                                title: `Delete`,
                                onClick: () => oe(e.id),
                                children: `🗑`
                            }), (0, Y.jsx)(`button`, {
                                className: `cp-edit-btn`,
                                type: `button`,
                                title: t ? `Collapse` : `Expand`,
                                "aria-expanded": t,
                                onClick: () => A(t ? null : e.id),
                                children: (0, Y.jsx)(`svg`, {
                                    className: `cp-accordion-chev ${t?`open`:``}`,
                                    width: `15`,
                                    height: `15`,
                                    viewBox: `0 0 24 24`,
                                    fill: `none`,
                                    stroke: `currentColor`,
                                    strokeWidth: `1.6`,
                                    strokeLinecap: `round`,
                                    strokeLinejoin: `round`,
                                    children: (0, Y.jsx)(`polyline`, {
                                        points: `6 9 12 15 18 9`
                                    })
                                })
                            })]
                        })]
                    }), (0, Y.jsx)(`div`, {
                        className: `cp-accordion-body ${t?`open`:``}`,
                        children: (0, Y.jsx)(`div`, {
                            style: {
                                padding: `0 0 12px`,
                                fontSize: 12.5,
                                color: `var(--ink-muted)`,
                                lineHeight: 1.6
                            },
                            children: e.description || `No description provided for this policy.`
                        })
                    })]
                }, e.id)
            })]
        }) : (0, Y.jsxs)(`div`, {
            className: `p2-card`,
            children: [(0, Y.jsxs)(`div`, {
                className: `uni-bar`,
                style: {
                    marginBottom: 12
                },
                children: [(0, Y.jsx)(`div`, {
                    className: `uni-ic`,
                    children: `✦`
                }), (0, Y.jsx)(`input`, {
                    className: `uni-search`,
                    placeholder: `Search name or ID…`,
                    value: N,
                    onChange: e => P(e.target.value)
                }), (0, Y.jsx)(`span`, {
                    className: `uni-mid`
                }), (0, Y.jsx)(`button`, {
                    className: `btn bp bsm`,
                    type: `button`,
                    style: {
                        flexShrink: 0
                    },
                    disabled: z.isPending,
                    onClick: () => ne({
                        type: `all`
                    }, `Bulk notification sent`),
                    children: z.isPending ? `Notifying…` : `Bulk Notify`
                }), (0, Y.jsx)(`button`, {
                    className: `btn bs bsm`,
                    type: `button`,
                    style: {
                        flexShrink: 0
                    },
                    onClick: () => {
                        T(!1), O(``), C(!0)
                    },
                    children: `🔐 eSign OTP`
                })]
            }), R.isFetching ? (0, Y.jsx)(V, {}) : G.length === 0 ? (0, Y.jsxs)(`div`, {
                className: `cpx-empty`,
                children: [(0, Y.jsx)(`div`, {
                    className: `cpx-empty-ic`,
                    children: `✍️`
                }), `No employees found.`]
            }) : (0, Y.jsx)(`div`, {
                className: `p2-tbl cp-esign-scroll`,
                style: {
                    maxHeight: 380,
                    overflow: `auto`
                },
                children: (0, Y.jsxs)(`table`, {
                    className: `tbl-std`,
                    style: {
                        minWidth: 720,
                        width: `100%`,
                        borderCollapse: `collapse`,
                        fontSize: 13
                    },
                    children: [(0, Y.jsx)(`thead`, {
                        children: (0, Y.jsxs)(`tr`, {
                            children: [(0, Y.jsx)(`th`, {
                                style: {
                                    width: 32
                                }
                            }), (0, Y.jsx)(`th`, {
                                children: `ID`
                            }), (0, Y.jsx)(`th`, {
                                children: `Employee Name`
                            }), (0, Y.jsx)(`th`, {
                                children: `Department`
                            }), (0, Y.jsx)(`th`, {
                                children: `Manager`
                            }), (0, Y.jsx)(`th`, {
                                style: {
                                    textAlign: `right`
                                },
                                children: `Accepted / Pending`
                            })]
                        })
                    }), (0, Y.jsx)(`tbody`, {
                        children: G.map(e => {
                            let t = B === e.uuid;
                            return (0, Y.jsxs)(J.Fragment, {
                                children: [(0, Y.jsxs)(`tr`, {
                                    style: {
                                        cursor: `pointer`
                                    },
                                    onClick: () => te(t ? null : e.uuid),
                                    children: [(0, Y.jsx)(`td`, {
                                        style: {
                                            padding: `11px 12px`
                                        },
                                        children: (0, Y.jsx)(`svg`, {
                                            className: `cp-accordion-chev ${t?`open`:``}`,
                                            width: `14`,
                                            height: `14`,
                                            viewBox: `0 0 24 24`,
                                            fill: `none`,
                                            stroke: `currentColor`,
                                            strokeWidth: `1.6`,
                                            strokeLinecap: `round`,
                                            strokeLinejoin: `round`,
                                            children: (0, Y.jsx)(`polyline`, {
                                                points: `6 9 12 15 18 9`
                                            })
                                        })
                                    }), (0, Y.jsx)(`td`, {
                                        style: {
                                            padding: `11px 12px`,
                                            fontWeight: 600
                                        },
                                        children: e.emp_id || `—`
                                    }), (0, Y.jsx)(`td`, {
                                        style: {
                                            padding: `11px 12px`
                                        },
                                        children: e.emp_full_name
                                    }), (0, Y.jsx)(`td`, {
                                        style: {
                                            padding: `11px 12px`
                                        },
                                        children: e.department || `—`
                                    }), (0, Y.jsx)(`td`, {
                                        style: {
                                            padding: `11px 12px`
                                        },
                                        children: e.manager || `—`
                                    }), (0, Y.jsx)(`td`, {
                                        style: {
                                            padding: `11px 12px`,
                                            textAlign: `right`
                                        },
                                        children: e.acc_pen
                                    })]
                                }), t && (0, Y.jsx)(`tr`, {
                                    children: (0, Y.jsx)(`td`, {
                                        colSpan: 6,
                                        style: {
                                            padding: 0,
                                            background: `rgba(91,91,255,.03)`
                                        },
                                        children: (0, Y.jsxs)(`table`, {
                                            style: {
                                                width: `100%`,
                                                borderCollapse: `collapse`,
                                                fontSize: 12.5
                                            },
                                            children: [(0, Y.jsx)(`thead`, {
                                                children: (0, Y.jsxs)(`tr`, {
                                                    style: {
                                                        color: `var(--ink-subtle)`,
                                                        textTransform: `uppercase`,
                                                        fontSize: 10.5,
                                                        letterSpacing: `.04em`
                                                    },
                                                    children: [(0, Y.jsx)(`th`, {
                                                        style: {
                                                            textAlign: `left`,
                                                            padding: `8px 16px`
                                                        },
                                                        children: `Policy Name`
                                                    }), (0, Y.jsx)(`th`, {
                                                        style: {
                                                            textAlign: `left`,
                                                            padding: `8px 16px`
                                                        },
                                                        children: `Policy Added Date`
                                                    }), (0, Y.jsx)(`th`, {
                                                        style: {
                                                            textAlign: `left`,
                                                            padding: `8px 16px`
                                                        },
                                                        children: `Policy Accepted Date`
                                                    }), (0, Y.jsx)(`th`, {
                                                        style: {
                                                            textAlign: `left`,
                                                            padding: `8px 16px`
                                                        },
                                                        children: `Status`
                                                    }), (0, Y.jsx)(`th`, {
                                                        style: {
                                                            textAlign: `left`,
                                                            padding: `8px 16px`
                                                        },
                                                        children: `Action`
                                                    })]
                                                })
                                            }), (0, Y.jsx)(`tbody`, {
                                                children: e.docs.length === 0 ? (0, Y.jsx)(`tr`, {
                                                    children: (0, Y.jsx)(`td`, {
                                                        colSpan: 5,
                                                        style: {
                                                            padding: `12px 16px`,
                                                            color: `var(--ink-subtle)`
                                                        },
                                                        children: `No policies to sign.`
                                                    })
                                                }) : e.docs.map((t, n) => (0, Y.jsxs)(`tr`, {
                                                    children: [(0, Y.jsx)(`td`, {
                                                        style: {
                                                            padding: `10px 16px`,
                                                            fontWeight: 600
                                                        },
                                                        children: t.policy_name
                                                    }), (0, Y.jsx)(`td`, {
                                                        style: {
                                                            padding: `10px 16px`
                                                        },
                                                        children: t.policy_added_date || `—`
                                                    }), (0, Y.jsx)(`td`, {
                                                        style: {
                                                            padding: `10px 16px`
                                                        },
                                                        children: t.policy_accepted_date || `—`
                                                    }), (0, Y.jsx)(`td`, {
                                                        style: {
                                                            padding: `10px 16px`,
                                                            color: t.status ? `var(--success)` : `#d97706`,
                                                            fontWeight: 600
                                                        },
                                                        children: t.status ? `Accepted` : `Pending`
                                                    }), (0, Y.jsx)(`td`, {
                                                        style: {
                                                            padding: `10px 16px`
                                                        },
                                                        children: t.status ? t.action ? (0, Y.jsx)(`button`, {
                                                            className: `cp-link`,
                                                            type: `button`,
                                                            onClick: () => window.open(t.action, `_blank`, `noopener`),
                                                            children: `View`
                                                        }) : `—` : (0, Y.jsx)(`button`, {
                                                            className: `btn bp bxs`,
                                                            type: `button`,
                                                            disabled: z.isPending,
                                                            onClick: () => ne({
                                                                emp_uu: e.uuid
                                                            }, `Notified ${e.emp_full_name}`),
                                                            children: `Notify`
                                                        })
                                                    })]
                                                }, `${e.uuid}-${n}`))
                                            })]
                                        })
                                    })
                                })]
                            }, e.uuid)
                        })
                    })]
                })
            }), !R.isLoading && (R.data ? .total ? ? 0) > 0 && (() => {
                let e = R.data.total,
                    t = Math.max(1, Math.ceil(e / 25));
                return (0, Y.jsxs)(`div`, {
                    style: {
                        display: `flex`,
                        alignItems: `center`,
                        justifyContent: `space-between`,
                        marginTop: 14,
                        paddingTop: 12,
                        borderTop: `1px solid rgba(15,18,30,.06)`
                    },
                    children: [(0, Y.jsxs)(`span`, {
                        style: {
                            fontSize: 12,
                            color: `var(--ink-muted)`
                        },
                        children: [`Showing `, (I - 1) * 25 + 1, `–`, Math.min(I * 25, e), ` of `, e, ` employees`]
                    }), (0, Y.jsxs)(`span`, {
                        style: {
                            display: `flex`,
                            alignItems: `center`,
                            gap: 8
                        },
                        children: [(0, Y.jsx)(`button`, {
                            className: `btn bs bsm`,
                            type: `button`,
                            disabled: I <= 1 || R.isFetching,
                            onClick: () => L(e => Math.max(1, e - 1)),
                            children: `← Prev`
                        }), (0, Y.jsxs)(`span`, {
                            style: {
                                fontSize: 12,
                                fontWeight: 600,
                                color: `var(--ink)`
                            },
                            children: [`Page `, I, ` / `, t]
                        }), (0, Y.jsx)(`button`, {
                            className: `btn bs bsm`,
                            type: `button`,
                            disabled: I >= t || R.isFetching,
                            onClick: () => L(e => Math.min(t, e + 1)),
                            children: `Next →`
                        })]
                    })]
                })
            })()]
        }), (0, Y.jsxs)(m, {
            open: l,
            onOpenChange: u,
            title: f === null ? `Add Policy` : `Edit Policy`,
            footer: (0, Y.jsxs)(Y.Fragment, {
                children: [(0, Y.jsx)(`button`, {
                    className: `btn bs`,
                    type: `button`,
                    onClick: () => u(!1),
                    children: `✕ Cancel`
                }), (0, Y.jsx)(`button`, {
                    className: `btn bp`,
                    type: `button`,
                    disabled: i.isPending || a.isPending,
                    onClick: ae,
                    children: i.isPending || a.isPending ? `Saving…` : `Save`
                })]
            }),
            children: [(0, Y.jsxs)(`div`, {
                className: `form-group`,
                children: [(0, Y.jsx)(`label`, {
                    className: `form-label`,
                    children: `Title`
                }), (0, Y.jsx)(`input`, {
                    className: `form-input`,
                    value: h,
                    onChange: e => g(e.target.value)
                })]
            }), (0, Y.jsxs)(`div`, {
                className: `form-group`,
                children: [(0, Y.jsx)(`label`, {
                    className: `form-label`,
                    children: `Description`
                }), (0, Y.jsx)(`textarea`, {
                    className: `form-input`,
                    rows: 2,
                    value: _,
                    onChange: e => v(e.target.value)
                })]
            }), (0, Y.jsxs)(`div`, {
                className: `form-group`,
                children: [(0, Y.jsx)(`input`, {
                    ref: x,
                    type: `file`,
                    accept: `.pdf`,
                    style: {
                        display: `none`
                    },
                    onChange: e => b(e.target.files ? .[0] ? ? null)
                }), (0, Y.jsx)(`button`, {
                    className: `btn bp bsm`,
                    type: `button`,
                    onClick: () => x.current ? .click(),
                    children: f === null ? `SELECT FILE` : `REPLACE FILE`
                }), y ? (0, Y.jsx)(`span`, {
                    style: {
                        fontSize: 12,
                        color: `var(--ink-muted)`,
                        marginLeft: 10
                    },
                    children: y.name
                }) : f !== null && (0, Y.jsx)(`span`, {
                    style: {
                        fontSize: 12,
                        color: `var(--ink-muted)`,
                        marginLeft: 10
                    },
                    children: `Keep existing document`
                })]
            }), (0, Y.jsxs)(`div`, {
                style: {
                    fontSize: 11.5,
                    color: `#d97706`,
                    lineHeight: 1.6
                },
                children: [`*Password protected .pdf should not be uploaded.`, (0, Y.jsx)(`br`, {}), `*Please leave atleast 5cm space from the bottom for eSign.`]
            })]
        }), (0, Y.jsxs)(m, {
            open: S,
            onOpenChange: C,
            title: `eSign Authentication`,
            footer: (0, Y.jsxs)(Y.Fragment, {
                children: [(0, Y.jsx)(`button`, {
                    className: `btn bs`,
                    type: `button`,
                    onClick: () => r({
                        variant: `info`,
                        title: `OTP sent to registered contact`
                    }),
                    children: `Send OTP`
                }), (0, Y.jsx)(`button`, {
                    className: `btn bs`,
                    type: `button`,
                    onClick: () => r({
                        variant: `info`,
                        title: `OTP resent`
                    }),
                    children: `Resend OTP`
                }), (0, Y.jsx)(`button`, {
                    className: `btn bp`,
                    type: `button`,
                    onClick: () => {
                        if (!w) {
                            r({
                                variant: `error`,
                                title: `Please accept the consent first`
                            });
                            return
                        }
                        if (!D.trim()) {
                            r({
                                variant: `error`,
                                title: `Enter the OTP`
                            });
                            return
                        }
                        C(!1), r({
                            variant: `success`,
                            title: `eSign verified`
                        })
                    },
                    children: `Submit OTP`
                })]
            }),
            children: [(0, Y.jsxs)(`label`, {
                style: {
                    display: `flex`,
                    alignItems: `flex-start`,
                    gap: 9,
                    fontSize: 12.5,
                    lineHeight: 1.5,
                    cursor: `pointer`,
                    marginBottom: 12
                },
                children: [(0, Y.jsx)(`input`, {
                    type: `checkbox`,
                    checked: w,
                    onChange: e => T(e.target.checked),
                    style: {
                        marginTop: 2
                    }
                }), `I acknowledge and consent to electronically sign the company policies using OTP verification sent to my registered mobile/email.`]
            }), (0, Y.jsxs)(`div`, {
                className: `form-group`,
                children: [(0, Y.jsx)(`label`, {
                    className: `form-label`,
                    children: `Enter OTP`
                }), (0, Y.jsx)(`input`, {
                    className: `form-input`,
                    value: D,
                    onChange: e => O(e.target.value),
                    placeholder: `6-digit OTP`
                })]
            })]
        }), j && (0, Y.jsx)(E, {
            url: j.url,
            fileName: j.name,
            onClose: () => M(null)
        })]
    })
}
var ct = {
        ceo: `CEO`,
        hr_admin: `HR Admin`,
        finance_admin: `Finance Admin`,
        hr_executive: `HR Executive`,
        kredeye_admin: `Kredeye Admin`
    },
    lt = [{
        key: `ceo`,
        label: `CEO`,
        ic: `CEO`,
        scope: `All employees`,
        payroll: !0,
        desc: `Head of the organization & HR Admin.`,
        perms: [`View all employee profiles`, `View sensitive info — PAN, IDs & salary`, `Edit employee profiles`, `Edit, upload & approve attendance/leave`, `Create & manage admins`]
    }, {
        key: `hr_admin`,
        label: `HR Admin`,
        ic: `HR`,
        scope: `All employees`,
        payroll: !0,
        desc: `Full people + payroll control.`,
        perms: [`View all employee profiles`, `View sensitive info — PAN, IDs & salary`, `Edit employee profiles`, `Edit, upload & approve attendance/leave`, `Create & manage admins`]
    }, {
        key: `finance_admin`,
        label: `Finance Admin`,
        ic: `FIN`,
        scope: `All employees`,
        payroll: !0,
        desc: `Salary, bank & sensitive ID details.`,
        perms: [`View employee salary`, `View & edit bank details`, `View sensitive info — PAN & IDs`]
    }, {
        key: `hr_executive`,
        label: `HR Executive`,
        ic: `HRX`,
        scope: `All employees`,
        payroll: !1,
        desc: `People ops without payroll access.`,
        perms: [`View all profiles (non-payroll)`, `View sensitive info — PAN, IDs, DOB`, `Add & edit employee profiles`, `Edit, upload & approve attendance/leave`, `No payroll access`]
    }],
    ut = [
        [`View all employee profiles`, [1, 1, 0, 1, 0]],
        [`View sensitive info (PAN / IDs)`, [1, 1, 1, 1, 0]],
        [`Edit employee profiles`, [1, 1, 0, 1, 0]],
        [`Approve attendance & leave`, [1, 1, 0, 1, 0]],
        [`Salary & bank details`, [1, 1, 1, 0, 0]],
        [`Payroll access`, [1, 1, 1, 0, 0]],
        [`Create / manage admins`, [1, 1, 0, 0, 0]],
        [`Attendance device & face setup`, [1, 0, 0, 0, 1]]
    ];

function dt() {
    let {
        data: e,
        isLoading: t,
        error: n
    } = fe(), {
        data: r
    } = de(), {
        toast: i
    } = d(), {
        assign: a,
        remove: o
    } = me(), [s, c] = (0, J.useState)(null), [l, u] = (0, J.useState)(``), [f, h] = (0, J.useState)(null), [g, _] = (0, J.useState)(null), {
        employees: v,
        searching: y,
        capped: b
    } = pe(s !== null, l);
    if (t) return (0, Y.jsx)(te, {});
    if (n || !e) return (0, Y.jsxs)(`div`, {
        className: `cpx-empty`,
        children: [(0, Y.jsx)(`div`, {
            className: `cpx-empty-ic`,
            children: `⚠️`
        }), `Failed to load admins.`]
    });
    let x = new Map(e.roles.map(e => [e.role_key, e.holders])),
        S = t => e.roles.find(e => e.holders.some(e => e.uuid === t)) ? .role_key,
        C = e => x.get(e) ? .length ? ? 0,
        w = e.roles.filter(e => lt.some(t => t.key === e.role_key)),
        T = [
            [`●`, w.reduce((e, t) => e + t.holders.length, 0), `Admins assigned`],
            [`◆`, w.length, `Admin roles`],
            [`▲`, r ? .stats.employees ? ? `—`, `Employees governed`],
            [`✦`, ut.length, `Capabilities`]
        ],
        E = v.filter(e => {
            if (!s) return !0;
            let t = S(e.uu);
            return !((s.roleKey === `finance_admin` || s.roleKey === `hr_executive`) && (t === `ceo` || t === `hr_admin` && C(`hr_admin`) === 1))
        }),
        D = (e, t) => {
            a.mutate({
                role_key: e,
                uuid: t
            }, {
                onSuccess: () => {
                    c(null), h(null), i({
                        variant: `success`,
                        title: `${ct[e]} updated`
                    })
                },
                onError: e => i({
                    variant: `error`,
                    title: e instanceof Error ? e.message : `Assign failed`
                })
            })
        },
        O = () => {
            if (!s || !f) return;
            let e = s.roleKey,
                t = S(f.uu);
            if (e === `finance_admin` && C(`ceo`) === 0 && C(`hr_admin`) === 0) {
                i({
                    variant: `error`,
                    title: `Please assign CEO or HR admin before assigning Finance admin.`
                });
                return
            }
            if (e === `finance_admin` || e === `hr_executive`) {
                if (t === `ceo`) {
                    i({
                        variant: `error`,
                        title: `CEO cannot be ${ct[e]}, please change the CEO to proceed.`
                    });
                    return
                }
                if (t === `hr_admin` && C(`hr_admin`) === 1) {
                    i({
                        variant: `error`,
                        title: `One user cannot hold dual Admin rights. Add another HR admin before reassigning access.`
                    });
                    return
                }
            }
            if (t && t !== e) {
                _({
                    message: `This employee already holds ${ct[t]} access. By changing the role, the employee will lose previous role access. Are you sure you want to continue?`,
                    onYes: () => D(e, f.uu)
                });
                return
            }
            D(e, f.uu)
        },
        k = (e, t) => {
            _({
                message: `Are you sure you want to remove Admin access for ${t}?`,
                onYes: () => o.mutate(e, {
                    onSuccess: () => i({
                        variant: `success`,
                        title: `Role removed`
                    }),
                    onError: e => i({
                        variant: `error`,
                        title: e instanceof Error ? e.message : `Remove failed`
                    })
                })
            })
        };
    return (0, Y.jsxs)(`div`, {
        children: [(0, Y.jsx)(`div`, {
            className: `cpx-stats`,
            children: T.map(([e, t, n]) => (0, Y.jsxs)(`div`, {
                className: `cpx-stat`,
                children: [(0, Y.jsx)(`div`, {
                    className: `cpx-stat-ico`,
                    children: e
                }), (0, Y.jsx)(`div`, {
                    className: `cpx-stat-v`,
                    children: t
                }), (0, Y.jsx)(`div`, {
                    className: `cpx-stat-l`,
                    children: n
                })]
            }, n))
        }), (0, Y.jsxs)(`div`, {
            className: `p2-card`,
            style: {
                marginBottom: 14
            },
            children: [(0, Y.jsx)(`div`, {
                className: `p2-card-title`,
                children: `ADMIN ROLES`
            }), (0, Y.jsx)(`div`, {
                className: `cpx-admin-grid`,
                children: lt.map((e, t) => {
                    let n = x.get(e.key) ? ? [];
                    return (0, Y.jsxs)(`div`, {
                        className: `cpx-role`,
                        children: [(0, Y.jsxs)(`div`, {
                            className: `cpx-role-top`,
                            children: [(0, Y.jsx)(`div`, {
                                className: `cpx-role-ic`,
                                style: {
                                    fontSize: 12,
                                    fontWeight: 800,
                                    letterSpacing: `.02em`
                                },
                                children: e.ic
                            }), (0, Y.jsxs)(`div`, {
                                children: [(0, Y.jsx)(`div`, {
                                    className: `cpx-role-h`,
                                    children: e.label
                                }), (0, Y.jsxs)(`div`, {
                                    className: `cpx-role-sub`,
                                    children: [n.length, ` assigned · `, e.scope]
                                })]
                            })]
                        }), (0, Y.jsx)(`div`, {
                            className: `cpx-role-desc`,
                            style: {
                                marginBottom: 8
                            },
                            children: e.desc
                        }), (0, Y.jsxs)(`div`, {
                            style: {
                                display: `flex`,
                                gap: 6,
                                flexWrap: `wrap`,
                                marginBottom: 10
                            },
                            children: [(0, Y.jsx)(`span`, {
                                className: `cpx-tag ${e.payroll?`ok`:``}`,
                                children: e.payroll ? `Payroll access` : `No payroll`
                            }), (0, Y.jsxs)(`span`, {
                                className: `cpx-tag`,
                                children: [e.perms.filter(e => !e.startsWith(`No `)).length, ` permissions`]
                            })]
                        }), (0, Y.jsx)(`div`, {
                            className: `cpx-rperms`,
                            children: e.perms.map(e => (0, Y.jsxs)(`div`, {
                                className: `cpx-rperm`,
                                children: [e.startsWith(`No `) ? (0, Y.jsx)(`span`, {
                                    style: {
                                        color: `#cbd5e1`
                                    },
                                    children: `✕`
                                }) : (0, Y.jsx)(`span`, {
                                    style: {
                                        color: `var(--success)`
                                    },
                                    children: `✓`
                                }), (0, Y.jsx)(`span`, {
                                    children: e
                                })]
                            }, e))
                        }), (0, Y.jsxs)(`div`, {
                            style: {
                                marginTop: 11,
                                paddingTop: 11,
                                borderTop: `1px solid rgba(15,18,30,.06)`
                            },
                            children: [n.length ? (0, Y.jsx)(`div`, {
                                style: {
                                    display: `flex`,
                                    flexWrap: `wrap`,
                                    gap: 6,
                                    marginBottom: 10
                                },
                                children: n.map((e, n) => (0, Y.jsxs)(`span`, {
                                    style: {
                                        display: `inline-flex`,
                                        alignItems: `center`,
                                        gap: 6,
                                        padding: `3px 6px 3px 3px`,
                                        borderRadius: 20,
                                        background: `rgba(91,91,255,.08)`,
                                        fontSize: 11.5
                                    },
                                    children: [(0, Y.jsx)(se, {
                                        name: e.name || `?`,
                                        idx: t * 3 + n
                                    }), (0, Y.jsx)(`span`, {
                                        style: {
                                            fontWeight: 600
                                        },
                                        children: e.name || `—`
                                    }), (0, Y.jsx)(`button`, {
                                        className: `cp-edit-btn`,
                                        type: `button`,
                                        title: `Remove admin access`,
                                        style: {
                                            fontSize: 12
                                        },
                                        onClick: () => k(e.uuid, e.name || `this user`),
                                        children: `✕`
                                    })]
                                }, e.employee_id))
                            }) : (0, Y.jsx)(`div`, {
                                style: {
                                    fontSize: 11.5,
                                    color: `var(--ink-subtle)`,
                                    marginBottom: 10
                                },
                                children: `Unassigned`
                            }), (0, Y.jsx)(`button`, {
                                className: `btn bs bxs`,
                                type: `button`,
                                onClick: () => {
                                    u(``), h(null), c({
                                        roleKey: e.key,
                                        label: e.label,
                                        single: e.key === `ceo`
                                    })
                                },
                                children: e.key === `ceo` ? `Change` : n.length ? `Manage` : `Assign`
                            })]
                        })]
                    }, e.key)
                })
            })]
        }), (0, Y.jsxs)(`div`, {
            className: `p2-card`,
            children: [(0, Y.jsx)(`div`, {
                className: `p2-card-title`,
                children: `PERMISSION MATRIX`
            }), (0, Y.jsx)(`div`, {
                style: {
                    overflowX: `auto`
                },
                children: (0, Y.jsxs)(`table`, {
                    className: `cpx-matrix`,
                    children: [(0, Y.jsx)(`thead`, {
                        children: (0, Y.jsxs)(`tr`, {
                            children: [(0, Y.jsx)(`th`, {
                                children: `Capability`
                            }), lt.map(e => (0, Y.jsx)(`th`, {
                                children: e.label
                            }, e.key))]
                        })
                    }), (0, Y.jsx)(`tbody`, {
                        children: ut.map(e => (0, Y.jsxs)(`tr`, {
                            children: [(0, Y.jsx)(`td`, {
                                children: e[0]
                            }), e[1].slice(0, lt.length).map((e, t) => (0, Y.jsx)(`td`, {
                                children: e ? (0, Y.jsx)(`span`, {
                                    className: `cpx-yes`,
                                    children: `✔`
                                }) : (0, Y.jsx)(`span`, {
                                    className: `cpx-no`,
                                    children: `✕`
                                })
                            }, t))]
                        }, e[0]))
                    })]
                })
            })]
        }), (0, Y.jsxs)(m, {
            open: s !== null,
            onOpenChange: e => !e && c(null),
            title: `${s?.single?`Change`:`Assign`} ${s?.label??``}`,
            footer: (0, Y.jsxs)(Y.Fragment, {
                children: [(0, Y.jsx)(`button`, {
                    className: `btn bs`,
                    type: `button`,
                    onClick: () => c(null),
                    children: `✕ Cancel`
                }), (0, Y.jsx)(`button`, {
                    className: `btn bp`,
                    type: `button`,
                    disabled: !f || a.isPending,
                    onClick: O,
                    children: a.isPending ? `Saving…` : `✓ ${s?.single?`Change`:`Assign`}`
                })]
            }),
            children: [(0, Y.jsxs)(`div`, {
                className: `form-group`,
                children: [(0, Y.jsx)(`label`, {
                    className: `form-label`,
                    children: `Find Employee`
                }), (0, Y.jsx)(`input`, {
                    className: `form-input`,
                    value: l,
                    onChange: e => u(e.target.value),
                    placeholder: `Search employees…`
                })]
            }), (0, Y.jsxs)(`div`, {
                style: {
                    maxHeight: 240,
                    overflowY: `auto`,
                    border: `1px solid rgba(15,18,30,.1)`,
                    borderRadius: 10,
                    padding: 6
                },
                children: [b && !l.trim() && (0, Y.jsx)(`div`, {
                    style: {
                        padding: `4px 8px 8px`,
                        fontSize: 11.5,
                        color: `var(--ink-subtle)`
                    },
                    children: `Showing the first 200 employees. Type a name to search everyone.`
                }), y ? (0, Y.jsx)(`div`, {
                    style: {
                        padding: `14px 8px`,
                        textAlign: `center`,
                        color: `var(--ink-subtle)`,
                        fontSize: 12.5
                    },
                    children: `Loading employees…`
                }) : E.length === 0 ? (0, Y.jsxs)(`div`, {
                    style: {
                        padding: `14px 8px`,
                        textAlign: `center`,
                        color: `var(--ink-subtle)`,
                        fontSize: 12.5
                    },
                    children: [`No eligible employees`, l ? ` for "${l}"` : ``, `.`]
                }) : E.map(e => (0, Y.jsxs)(`div`, {
                    role: `option`,
                    onClick: () => h({
                        uu: e.uu,
                        name: e.name
                    }),
                    style: {
                        display: `flex`,
                        alignItems: `center`,
                        gap: 10,
                        padding: `8px 10px`,
                        borderRadius: 8,
                        cursor: `pointer`,
                        background: f ? .uu === e.uu ? `rgba(91,91,255,.1)` : void 0
                    },
                    children: [(0, Y.jsx)(se, {
                        name: e.name,
                        idx: 0
                    }), (0, Y.jsxs)(`div`, {
                        style: {
                            flex: 1
                        },
                        children: [(0, Y.jsx)(`div`, {
                            style: {
                                fontSize: 13,
                                fontWeight: 600
                            },
                            children: e.name
                        }), e.sub && (0, Y.jsx)(`div`, {
                            style: {
                                fontSize: 11,
                                color: `var(--ink-muted)`
                            },
                            children: e.sub
                        })]
                    }), f ? .uu === e.uu && (0, Y.jsx)(`span`, {
                        style: {
                            color: `var(--accent)`,
                            fontWeight: 700
                        },
                        children: `✓`
                    })]
                }, e.uu))]
            })]
        }), (0, Y.jsx)(p, {
            open: g !== null,
            title: `Confirm Your Action`,
            message: g ? .message,
            confirmLabel: `Yes`,
            onConfirm: () => g ? .onYes(),
            onCancel: () => _(null)
        })]
    })
}

function ft() {
    return o({
        queryKey: [`company-profile`, `statutory`],
        queryFn: () => F(`/statutory/`, D),
        staleTime: 300 * 1e3
    })
}

function pt(e) {
    return o({
        queryKey: [`company-profile`, `statutory`, e],
        queryFn: () => F(`/statutory/${e}/`, x),
        staleTime: 300 * 1e3,
        enabled: !!e
    })
}

function mt() {
    return o({
        queryKey: [`company-profile`, `bank-account`],
        queryFn: () => F(`/bank-account/`, k),
        staleTime: 300 * 1e3
    })
}

function ht(e) {
    let t = new FormData;
    return t.append(`entity_type`, e.entity_type), t.append(`date_of_inc`, e.date_of_inc), t.append(`cin`, e.cin), t.append(`pan`, e.pan), t.append(`tan`, e.tan), t.append(`gst`, e.gst), e.pan_proof && t.append(`pan_proof`, e.pan_proof), e.cin_proof && t.append(`cin_proof`, e.cin_proof), e.gst_proof && t.append(`gst_proof`, e.gst_proof), t
}

function gt() {
    let e = a(),
        t = () => e.invalidateQueries({
            queryKey: [`company-profile`, `statutory`]
        }),
        n = () => e.invalidateQueries({
            queryKey: [`company-profile`, `bank-account`]
        });
    return {
        saveStatutory: s({
            mutationFn: e => C(`PUT`, `/statutory/`, ht(e)),
            onSuccess: t
        }),
        bankCreate: s({
            mutationFn: e => P(`POST`, `/bank-account/`, e),
            onSuccess: n
        }),
        bankUpdate: s({
            mutationFn: e => P(`PUT`, `/bank-account/`, e),
            onSuccess: n
        }),
        bankRemove: s({
            mutationFn: e => P(`DELETE`, `/bank-account/`, {
                id: e
            }),
            onSuccess: n
        }),
        entityCreate: s({
            mutationFn: ({
                kind: e,
                ...t
            }) => P(`POST`, `/statutory/${e}/`, t),
            onSuccess: t
        }),
        entityUpdate: s({
            mutationFn: ({
                kind: e,
                ...t
            }) => P(`PUT`, `/statutory/${e}/`, t),
            onSuccess: t
        }),
        entityRemove: s({
            mutationFn: ({
                kind: e,
                id: t
            }) => P(`DELETE`, `/statutory/${e}/`, {
                id: t
            }),
            onSuccess: t
        })
    }
}
var _t = {
        entity_type: ``,
        date_of_inc: ``,
        cin: ``,
        pan: ``,
        tan: ``,
        gst: ``
    },
    vt = {
        account_title: ``,
        ifsc_code: ``,
        account_type: `1`,
        account_number: ``,
        corporate_id: ``
    },
    yt = {
        name: ``,
        email: ``,
        phone: ``,
        din: ``
    },
    bt = [``, `Private Limited Company`, `Public Limited Company`, `Limited Liability Partnership`, `Partnership`, `Sole Proprietorship`, `Nonprofit Organisation`, `Society`, `Trust`, `Others`],
    xt = {
        directors: `Director`,
        auditors: `Auditor`,
        secretaries: `Company Secretary`
    },
    X = ({
        label: e,
        req: t,
        error: n,
        children: r
    }) => (0, Y.jsxs)(`div`, {
        className: `form-group`,
        children: [(0, Y.jsxs)(`label`, {
            className: `form-label`,
            children: [e, t && (0, Y.jsx)(`span`, {
                style: {
                    color: `#ef4444`
                },
                children: ` *`
            })]
        }), r, n && (0, Y.jsx)(`div`, {
            style: {
                color: `#ef4444`,
                fontSize: 11.5,
                marginTop: 4
            },
            children: n
        })]
    }),
    St = e => e ? {
        borderColor: `#ef4444`,
        boxShadow: `0 0 0 3px rgba(239,68,68,.12)`
    } : void 0,
    Ct = /^[A-Za-z]{5}\d{4}[A-Za-z]{1}$/,
    wt = /^[A-Za-z]{4}[0-9]{5}[A-Za-z]{1}$/,
    Tt = /^\d{2}[A-Za-z]{5}\d{4}[A-Za-z]{1}[A-Za-z\d]{1}[Zz]{1}[A-Za-z\d]{1}$/,
    Et = /^[UuLl]\d{5}[A-Za-z]{2}\d{4}[A-Za-z]{3}\d{6}$/,
    Dt = e => e.length === 7 && /^[A-Za-z0-9]+$/.test(e) || Et.test(e);

function Ot() {
    let e = ft(),
        t = pt(`directors`),
        n = pt(`auditors`),
        r = pt(`secretaries`),
        i = mt(),
        {
            toast: a
        } = d(),
        {
            saveStatutory: o,
            bankCreate: s,
            bankUpdate: c,
            bankRemove: l,
            entityCreate: u,
            entityUpdate: f,
            entityRemove: p
        } = gt(),
        [h, g] = (0, J.useState)(`directors`),
        [_, v] = (0, J.useState)(!1),
        [y, b] = (0, J.useState)(_t),
        [x, S] = (0, J.useState)({
            pan_proof: null,
            cin_proof: null,
            gst_proof: null
        }),
        C = {
            pan_proof: (0, J.useRef)(null),
            cin_proof: (0, J.useRef)(null),
            gst_proof: (0, J.useRef)(null)
        },
        [w, T] = (0, J.useState)({}),
        [E, D] = (0, J.useState)(null),
        [O, k] = (0, J.useState)(yt),
        [A, j] = (0, J.useState)(!1),
        [M, N] = (0, J.useState)(vt),
        P = e => t => k(n => ({ ...n,
            [e]: t.target.value
        })),
        F = (e, t) => {
            k(t ? {
                name: t.name || ``,
                email: t.email || ``,
                phone: t.phone || ``,
                din: t.din || ``
            } : yt), D({
                kind: e,
                row: t
            })
        },
        ee = () => {
            if (!E) return;
            if (!O.name.trim()) {
                a({
                    variant: `error`,
                    title: `Name is required`
                });
                return
            }
            let e = {
                    kind: E.kind,
                    name: O.name.trim(),
                    email: O.email.trim(),
                    phone: O.phone.trim(),
                    din: O.din.trim()
                },
                t = {
                    onSuccess: () => {
                        D(null), a({
                            variant: `success`,
                            title: `Saved`
                        })
                    },
                    onError: e => a({
                        variant: `error`,
                        title: e instanceof Error ? e.message : `Save failed`
                    })
                };
            E.row ? f.mutate({
                id: E.row.id,
                ...e
            }, t) : u.mutate(e, t)
        },
        L = (e, t) => p.mutate({
            kind: e,
            id: t.id
        }, {
            onSuccess: () => a({
                variant: `success`,
                title: `${xt[e]} removed`
            }),
            onError: e => a({
                variant: `error`,
                title: e instanceof Error ? e.message : `Delete failed`
            })
        }),
        R = e => l.mutate(e, {
            onSuccess: () => a({
                variant: `success`,
                title: `Bank account removed`
            }),
            onError: e => a({
                variant: `error`,
                title: e instanceof Error ? e.message : `Delete failed`
            })
        }),
        z = e => t => N(n => ({ ...n,
            [e]: t.target.value
        })),
        B = e => {
            if (!e) return ``;
            if (/^\d+$/.test(e)) return e;
            let t = bt.indexOf(e);
            return t > 0 ? String(t) : ``
        },
        te = () => {
            let t = e.data ? .statutory;
            b(t ? {
                entity_type: B(t.entity_type == null ? `` : String(t.entity_type)),
                date_of_inc: t.date_of_inc || ``,
                cin: t.cin || ``,
                pan: t.pan || ``,
                tan: t.tan || ``,
                gst: t.gst || ``
            } : _t), S({
                pan_proof: null,
                cin_proof: null,
                gst_proof: null
            }), T({}), v(!0)
        },
        ne = () => {
            let e = {};
            y.entity_type || (e.entity_type = `This field is required`), y.date_of_inc || (e.date_of_inc = `This field is required`), y.pan.trim() && !Ct.test(y.pan.trim()) && (e.pan = `Please enter a valid PAN`), y.tan.trim() && !wt.test(y.tan.trim()) && (e.tan = `Please enter a valid TAN`), y.gst.trim() && !Tt.test(y.gst.trim()) && (e.gst = `Please enter a valid GST`), y.cin.trim() && !Dt(y.cin.trim()) && (e.cin = `Please enter a valid CIN`), T(e), !Object.keys(e).length && o.mutate({ ...y,
                ...x
            }, {
                onSuccess: () => {
                    v(!1), a({
                        variant: `success`,
                        title: `Company ID saved`
                    })
                },
                onError: e => a({
                    variant: `error`,
                    title: e instanceof Error ? e.message : `Save failed`
                })
            })
        },
        V = e => t => {
            b(n => ({ ...n,
                [e]: t.target.value
            })), T(t => t[e] ? { ...t,
                [e]: void 0
            } : t)
        },
        H = e => {
            let t = typeof e == `number` ? i.data ? .bank_accounts ? .[e] : void 0;
            N(t ? {
                account_title: t.account_title || ``,
                ifsc_code: t.ifsc_code || ``,
                account_type: t.account_type ? String(t.account_type) : `1`,
                account_number: ``,
                corporate_id: t.corporate_id || ``
            } : vt), j(e)
        },
        U = () => {
            let e = typeof A == `number`,
                t = e ? i.data ? .bank_accounts ? .[A] : void 0;
            if (!M.account_title.trim()) {
                a({
                    variant: `error`,
                    title: `Account title is required`
                });
                return
            }
            if (!M.ifsc_code.trim()) {
                a({
                    variant: `error`,
                    title: `IFSC code is required`
                });
                return
            }
            let n = {
                onSuccess: () => {
                    j(!1), a({
                        variant: `success`,
                        title: `Bank account saved`
                    })
                },
                onError: e => a({
                    variant: `error`,
                    title: e instanceof Error ? e.message : `Save failed`
                })
            };
            e && t ? c.mutate({
                id: t.id,
                ...M
            }, n) : s.mutate(M, n)
        };
    if (e.isLoading || i.isLoading) return (0, Y.jsx)(I, {});
    if (e.isError || i.isError) return (0, Y.jsxs)(`div`, {
        className: `cpx-empty`,
        children: [(0, Y.jsx)(`div`, {
            className: `cpx-empty-ic`,
            children: `⚠️`
        }), `Failed to load statutory information.`]
    });
    let W = e.data ? .statutory,
        re = i.data ? .bank_accounts ? ? [],
        ie = t.data ? .entities ? ? [],
        ae = n.data ? .entities ? ? [],
        oe = r.data ? .entities ? ? [],
        G = [
            [`Entity Type`, W ? .entity_type_label || W ? .entity_type, void 0],
            [`CIN`, W ? .cin, W ? .cin_proof],
            [`Date of Incorporation`, W ? .date_of_inc, void 0],
            [`Company PAN`, W ? .pan, W ? .pan_proof],
            [`Company TAN`, W ? .tan, W ? .tan_proof],
            [`GST`, W ? .gst, W ? .gst_proof]
        ],
        se = G.filter(e => e[1]).length,
        q = Math.round(se / G.length * 100),
        ce = h === `directors` ? ie : h === `auditors` ? ae : oe,
        le = h === `directors` ? `DIN` : h === `auditors` ? `Type` : null;
    return (0, Y.jsxs)(`div`, {
        children: [(0, Y.jsxs)(`div`, {
            className: `cpx-hero`,
            style: {
                marginBottom: 14
            },
            children: [(0, Y.jsx)(`div`, {
                className: `cpx-hero-logo`,
                children: `§`
            }), (0, Y.jsxs)(`div`, {
                className: `cpx-hero-id`,
                children: [(0, Y.jsx)(`div`, {
                    className: `cpx-hero-name`,
                    children: `Statutory & compliance`
                }), (0, Y.jsxs)(`div`, {
                    className: `cpx-hero-sub`,
                    children: [(0, Y.jsxs)(`span`, {
                        children: [se, ` of `, G.length, ` identifiers on file`]
                    }), (0, Y.jsx)(`span`, {
                        children: `·`
                    }), (0, Y.jsxs)(`span`, {
                        children: [ie.length, ` director(s)`]
                    }), (0, Y.jsx)(`span`, {
                        children: `·`
                    }), (0, Y.jsx)(`span`, {
                        children: re.length ? `Bank linked` : `No bank account`
                    })]
                }), (0, Y.jsxs)(`div`, {
                    className: `cpx-hero-tags`,
                    children: [(0, Y.jsxs)(`span`, {
                        className: `cpx-tag ${q===100?`ok`:``}`,
                        children: [q, `% complete`]
                    }), q === 100 ? (0, Y.jsx)(`span`, {
                        className: `cpx-tag ok`,
                        children: `Filing-ready`
                    }) : (0, Y.jsx)(`span`, {
                        className: `cpx-tag`,
                        children: `Action needed`
                    })]
                })]
            }), (0, Y.jsx)(K, {
                pct: q,
                size: 86,
                label: `Readiness`
            })]
        }), (0, Y.jsxs)(`div`, {
            className: `p2-card`,
            style: {
                marginBottom: 14
            },
            children: [(0, Y.jsxs)(`div`, {
                className: `p2-card-title`,
                children: [`COMPANY ID `, (0, Y.jsx)(`button`, {
                    className: `cp-edit-btn`,
                    type: `button`,
                    title: `Edit`,
                    onClick: te,
                    children: `✎`
                })]
            }), (0, Y.jsx)(`div`, {
                className: `cp-fields`,
                children: G.map(([e, t, n]) => (0, Y.jsxs)(`div`, {
                    className: `cp-field`,
                    children: [(0, Y.jsx)(`div`, {
                        className: `cp-f-lbl`,
                        children: e
                    }), (0, Y.jsxs)(`div`, {
                        className: `cp-f-val`,
                        style: {
                            display: `flex`,
                            alignItems: `center`,
                            gap: 8,
                            flexWrap: `wrap`
                        },
                        children: [t || `—`, t && (0, Y.jsx)(`span`, {
                            className: `cpx-badge`,
                            children: `✔ Verified`
                        }), n && (0, Y.jsx)(`span`, {
                            className: `cpx-badge`,
                            style: {
                                background: `rgba(91,91,255,.1)`,
                                color: `var(--accent)`
                            },
                            children: `📄 Doc`
                        })]
                    })]
                }, e))
            })]
        }), (0, Y.jsxs)(`div`, {
            className: `p2-card`,
            style: {
                marginBottom: 14
            },
            children: [(0, Y.jsxs)(`div`, {
                className: `p2-itabs`,
                children: [(0, Y.jsx)(`button`, {
                    className: `p2-itab ${h===`directors`?`active`:``}`,
                    type: `button`,
                    onClick: () => g(`directors`),
                    children: `Directors`
                }), (0, Y.jsx)(`button`, {
                    className: `p2-itab ${h===`auditors`?`active`:``}`,
                    type: `button`,
                    onClick: () => g(`auditors`),
                    children: `Auditors`
                }), (0, Y.jsx)(`button`, {
                    className: `p2-itab ${h===`secretaries`?`active`:``}`,
                    type: `button`,
                    onClick: () => g(`secretaries`),
                    children: `Company Secretary`
                })]
            }), (0, Y.jsxs)(`div`, {
                className: `p2-card-title`,
                children: [xt[h].toUpperCase(), h === `directors` || h === `auditors` ? `S` : ``]
            }), (0, Y.jsx)(`div`, {
                className: `p2-tbl`,
                children: (0, Y.jsxs)(`table`, {
                    style: {
                        width: `100%`,
                        borderCollapse: `collapse`,
                        fontSize: 12.5
                    },
                    children: [(0, Y.jsx)(`thead`, {
                        children: (0, Y.jsxs)(`tr`, {
                            style: {
                                textAlign: `left`,
                                color: `var(--ink-subtle)`,
                                fontSize: 11,
                                textTransform: `uppercase`
                            },
                            children: [(0, Y.jsx)(`th`, {
                                style: {
                                    padding: `9px 12px`
                                },
                                children: `Name`
                            }), (0, Y.jsx)(`th`, {
                                style: {
                                    padding: `9px 12px`
                                },
                                children: `Email ID`
                            }), le && (0, Y.jsx)(`th`, {
                                style: {
                                    padding: `9px 12px`
                                },
                                children: le
                            }), (0, Y.jsx)(`th`, {
                                style: {
                                    padding: `9px 12px`
                                },
                                children: `Phone Number`
                            }), (0, Y.jsx)(`th`, {
                                style: {
                                    padding: `9px 12px`,
                                    textAlign: `right`
                                }
                            })]
                        })
                    }), (0, Y.jsx)(`tbody`, {
                        children: ce.length === 0 ? (0, Y.jsx)(`tr`, {
                            children: (0, Y.jsxs)(`td`, {
                                colSpan: le ? 5 : 4,
                                style: {
                                    padding: 14,
                                    textAlign: `center`,
                                    color: `var(--ink-subtle)`
                                },
                                children: [`No `, xt[h].toLowerCase(), h === `secretaries` ? `` : `s`, ` added`]
                            })
                        }) : ce.map(e => (0, Y.jsxs)(`tr`, {
                            children: [(0, Y.jsx)(`td`, {
                                style: {
                                    padding: `9px 12px`
                                },
                                children: e.name || `—`
                            }), (0, Y.jsx)(`td`, {
                                style: {
                                    padding: `9px 12px`
                                },
                                children: e.email || `—`
                            }), le && (0, Y.jsx)(`td`, {
                                style: {
                                    padding: `9px 12px`
                                },
                                children: (h === `directors` ? e.din : e.entity_type) || `—`
                            }), (0, Y.jsx)(`td`, {
                                style: {
                                    padding: `9px 12px`
                                },
                                children: e.phone || `—`
                            }), (0, Y.jsxs)(`td`, {
                                style: {
                                    padding: `9px 12px`,
                                    textAlign: `right`
                                },
                                children: [(0, Y.jsx)(`button`, {
                                    className: `cp-edit-btn`,
                                    type: `button`,
                                    title: `Edit`,
                                    onClick: () => F(h, e),
                                    children: `✎`
                                }), ` `, (0, Y.jsx)(`button`, {
                                    className: `cp-edit-btn`,
                                    type: `button`,
                                    title: `Delete`,
                                    onClick: () => L(h, e),
                                    children: `🗑`
                                })]
                            })]
                        }, e.id))
                    })]
                })
            }), (0, Y.jsxs)(`button`, {
                className: `cp-link`,
                style: {
                    marginTop: 10
                },
                type: `button`,
                onClick: () => F(h, null),
                children: [`⊕ Add `, xt[h].toLowerCase()]
            })]
        }), (0, Y.jsxs)(`div`, {
            className: `p2-card`,
            children: [(0, Y.jsx)(`div`, {
                className: `p2-card-title`,
                children: `BANK ACCOUNT INFO`
            }), re.length === 0 ? (0, Y.jsx)(`button`, {
                className: `cp-link`,
                type: `button`,
                onClick: () => H(!0),
                children: `⊕ Add bank account`
            }) : re.map((e, t) => (0, Y.jsxs)(`div`, {
                style: {
                    marginTop: t ? 14 : 0,
                    paddingTop: t ? 14 : 0,
                    borderTop: t ? `1px solid rgba(15,18,30,.06)` : `none`
                },
                children: [(0, Y.jsxs)(`div`, {
                    className: `cp-fields`,
                    children: [(0, Y.jsxs)(`div`, {
                        className: `cp-field`,
                        children: [(0, Y.jsx)(`div`, {
                            className: `cp-f-lbl`,
                            children: `Bank`
                        }), (0, Y.jsxs)(`div`, {
                            className: `cp-f-val`,
                            children: [e.bank_name || `—`, e.is_primary && (0, Y.jsx)(`span`, {
                                className: `cpx-badge`,
                                style: {
                                    marginLeft: 8
                                },
                                children: `Primary`
                            })]
                        })]
                    }), (0, Y.jsxs)(`div`, {
                        className: `cp-field`,
                        children: [(0, Y.jsx)(`div`, {
                            className: `cp-f-lbl`,
                            children: `IFSC`
                        }), (0, Y.jsx)(`div`, {
                            className: `cp-f-val`,
                            children: e.ifsc_code || `—`
                        })]
                    }), (0, Y.jsxs)(`div`, {
                        className: `cp-field`,
                        children: [(0, Y.jsx)(`div`, {
                            className: `cp-f-lbl`,
                            children: `Branch`
                        }), (0, Y.jsx)(`div`, {
                            className: `cp-f-val`,
                            children: e.branch || `—`
                        })]
                    }), (0, Y.jsxs)(`div`, {
                        className: `cp-field`,
                        children: [(0, Y.jsx)(`div`, {
                            className: `cp-f-lbl`,
                            children: `Account Number`
                        }), (0, Y.jsxs)(`div`, {
                            className: `cp-f-val`,
                            children: [e.account_number ? `••••${e.account_number.slice(-4)}` : `—`, e.is_verified && (0, Y.jsx)(`span`, {
                                className: `cpx-badge`,
                                style: {
                                    marginLeft: 8
                                },
                                children: `✔ Verified`
                            })]
                        })]
                    })]
                }), (0, Y.jsxs)(`span`, {
                    style: {
                        display: `inline-flex`,
                        gap: 14,
                        marginTop: 10
                    },
                    children: [(0, Y.jsx)(`button`, {
                        className: `cp-link`,
                        type: `button`,
                        onClick: () => H(t),
                        children: `✎ Edit bank details`
                    }), (0, Y.jsx)(`button`, {
                        className: `cp-link`,
                        type: `button`,
                        style: {
                            color: `#ef4444`
                        },
                        onClick: () => R(e.id),
                        children: `🗑 Remove`
                    })]
                })]
            }, e.id))]
        }), (0, Y.jsxs)(m, {
            open: _,
            onOpenChange: v,
            title: `Edit Company ID`,
            footer: (0, Y.jsxs)(Y.Fragment, {
                children: [(0, Y.jsx)(`button`, {
                    className: `btn bs`,
                    type: `button`,
                    onClick: () => v(!1),
                    children: `✕ Cancel`
                }), (0, Y.jsx)(`button`, {
                    className: `btn bp`,
                    type: `button`,
                    disabled: o.isPending,
                    onClick: ne,
                    children: o.isPending ? `Saving…` : `✓ Save`
                })]
            }),
            children: [(0, Y.jsxs)(`div`, {
                style: {
                    display: `grid`,
                    gridTemplateColumns: `1fr 1fr`,
                    gap: 12
                },
                children: [(0, Y.jsx)(X, {
                    label: `Entity Type`,
                    req: !0,
                    error: w.entity_type,
                    children: (0, Y.jsx)(`select`, {
                        className: `form-input`,
                        style: St(w.entity_type),
                        value: y.entity_type,
                        onChange: V(`entity_type`),
                        children: bt.map((e, t) => (0, Y.jsx)(`option`, {
                            value: t === 0 ? `` : String(t),
                            children: e || `— Select —`
                        }, e))
                    })
                }), (0, Y.jsx)(X, {
                    label: `Date of Incorporation`,
                    req: !0,
                    error: w.date_of_inc,
                    children: (0, Y.jsx)(`input`, {
                        className: `form-input`,
                        style: St(w.date_of_inc),
                        type: `date`,
                        value: y.date_of_inc,
                        onChange: V(`date_of_inc`)
                    })
                }), (0, Y.jsx)(X, {
                    label: `CIN`,
                    error: w.cin,
                    children: (0, Y.jsx)(`input`, {
                        className: `form-input`,
                        style: St(w.cin),
                        value: y.cin,
                        onChange: V(`cin`)
                    })
                }), (0, Y.jsx)(X, {
                    label: `Company PAN`,
                    error: w.pan,
                    children: (0, Y.jsx)(`input`, {
                        className: `form-input`,
                        style: St(w.pan),
                        value: y.pan,
                        onChange: V(`pan`)
                    })
                }), (0, Y.jsx)(X, {
                    label: `Company TAN`,
                    error: w.tan,
                    children: (0, Y.jsx)(`input`, {
                        className: `form-input`,
                        style: St(w.tan),
                        value: y.tan,
                        onChange: V(`tan`),
                        placeholder: `ABCD12345E`
                    })
                }), (0, Y.jsx)(X, {
                    label: `GST`,
                    error: w.gst,
                    children: (0, Y.jsx)(`input`, {
                        className: `form-input`,
                        style: St(w.gst),
                        value: y.gst,
                        onChange: V(`gst`)
                    })
                })]
            }), (0, Y.jsxs)(`div`, {
                className: `form-group`,
                children: [(0, Y.jsx)(`label`, {
                    className: `form-label`,
                    children: `Supporting documents`
                }), (0, Y.jsx)(`div`, {
                    style: {
                        display: `flex`,
                        flexDirection: `column`,
                        gap: 8
                    },
                    children: [
                        [`pan_proof`, `Company PAN`, W ? .pan_proof],
                        [`cin_proof`, `CIN`, W ? .cin_proof],
                        [`gst_proof`, `GST`, W ? .gst_proof]
                    ].map(([e, t, n]) => {
                        let r = x[e];
                        return (0, Y.jsxs)(`div`, {
                            style: {
                                display: `flex`,
                                alignItems: `center`,
                                gap: 8
                            },
                            children: [(0, Y.jsx)(`input`, {
                                ref: C[e],
                                type: `file`,
                                accept: `.pdf,.png,.jpg,.jpeg`,
                                style: {
                                    display: `none`
                                },
                                onChange: t => S(n => ({ ...n,
                                    [e]: t.target.files ? .[0] ? ? null
                                }))
                            }), (0, Y.jsxs)(`button`, {
                                className: `btn bs bsm`,
                                type: `button`,
                                style: {
                                    flexShrink: 0,
                                    minWidth: 150,
                                    justifyContent: `flex-start`
                                },
                                onClick: () => C[e].current ? .click(),
                                children: [`📎 `, t, r ? ` ✓` : n ? ` ✔` : ``]
                            }), (0, Y.jsx)(`span`, {
                                style: {
                                    fontSize: 11.5,
                                    color: `var(--ink-muted)`,
                                    overflow: `hidden`,
                                    textOverflow: `ellipsis`,
                                    whiteSpace: `nowrap`
                                },
                                children: r ? r.name : n ? `Uploaded` : `No file chosen`
                            })]
                        }, e)
                    })
                })]
            })]
        }), (0, Y.jsxs)(m, {
            open: E !== null,
            onOpenChange: e => !e && D(null),
            title: `${E?.row?`Edit`:`Add`} ${E?xt[E.kind]:``}`,
            footer: (0, Y.jsxs)(Y.Fragment, {
                children: [(0, Y.jsx)(`button`, {
                    className: `btn bs`,
                    type: `button`,
                    onClick: () => D(null),
                    children: `✕ Cancel`
                }), (0, Y.jsx)(`button`, {
                    className: `btn bp`,
                    type: `button`,
                    disabled: u.isPending || f.isPending,
                    onClick: ee,
                    children: u.isPending || f.isPending ? `Saving…` : `✓ Save`
                })]
            }),
            children: [(0, Y.jsx)(X, {
                label: `Name`,
                req: !0,
                children: (0, Y.jsx)(`input`, {
                    className: `form-input`,
                    value: O.name,
                    onChange: P(`name`)
                })
            }), (0, Y.jsx)(X, {
                label: `Email ID`,
                children: (0, Y.jsx)(`input`, {
                    className: `form-input`,
                    type: `email`,
                    value: O.email,
                    onChange: P(`email`)
                })
            }), E ? .kind === `directors` && (0, Y.jsx)(X, {
                label: `DIN`,
                children: (0, Y.jsx)(`input`, {
                    className: `form-input`,
                    value: O.din,
                    onChange: P(`din`)
                })
            }), E ? .kind === `auditors` && (0, Y.jsx)(X, {
                label: `Type`,
                children: (0, Y.jsx)(`input`, {
                    className: `form-input`,
                    defaultValue: E ? .row ? .entity_type,
                    disabled: !0,
                    placeholder: `Auditor`
                })
            }), (0, Y.jsx)(X, {
                label: `Phone Number`,
                children: (0, Y.jsx)(`input`, {
                    className: `form-input`,
                    value: O.phone,
                    onChange: P(`phone`)
                })
            })]
        }), (0, Y.jsx)(m, {
            open: A !== !1,
            onOpenChange: e => !e && j(!1),
            title: typeof A == `number` ? `Edit Bank Account` : `Add Bank Account`,
            footer: (0, Y.jsxs)(Y.Fragment, {
                children: [(0, Y.jsx)(`button`, {
                    className: `btn bs`,
                    type: `button`,
                    onClick: () => j(!1),
                    children: `✕ Cancel`
                }), (0, Y.jsx)(`button`, {
                    className: `btn bp`,
                    type: `button`,
                    disabled: s.isPending || c.isPending,
                    onClick: U,
                    children: s.isPending || c.isPending ? `Saving…` : `✓ Save`
                })]
            }),
            children: (() => {
                let e = typeof A == `number` ? re[A] : void 0;
                return (0, Y.jsxs)(Y.Fragment, {
                    children: [(0, Y.jsx)(X, {
                        label: `Account Title`,
                        req: !0,
                        children: (0, Y.jsx)(`input`, {
                            className: `form-input`,
                            value: M.account_title,
                            onChange: z(`account_title`)
                        })
                    }), (0, Y.jsxs)(`div`, {
                        style: {
                            display: `grid`,
                            gridTemplateColumns: `1fr 1fr`,
                            gap: 12
                        },
                        children: [(0, Y.jsx)(X, {
                            label: `Bank Name`,
                            children: (0, Y.jsx)(`input`, {
                                className: `form-input`,
                                defaultValue: e ? .bank_name,
                                placeholder: `Auto-filled from IFSC`,
                                disabled: !0
                            })
                        }), (0, Y.jsx)(X, {
                            label: `City`,
                            children: (0, Y.jsx)(`input`, {
                                className: `form-input`,
                                defaultValue: e ? .city,
                                placeholder: `Auto-filled from IFSC`,
                                disabled: !0
                            })
                        }), (0, Y.jsx)(X, {
                            label: `Branch Name`,
                            children: (0, Y.jsx)(`input`, {
                                className: `form-input`,
                                defaultValue: e ? .branch,
                                placeholder: `Auto-filled from IFSC`,
                                disabled: !0
                            })
                        }), (0, Y.jsx)(X, {
                            label: `IFSC Code`,
                            req: !0,
                            children: (0, Y.jsx)(`input`, {
                                className: `form-input`,
                                value: M.ifsc_code,
                                onChange: z(`ifsc_code`)
                            })
                        }), (0, Y.jsx)(X, {
                            label: `Account Type`,
                            children: (0, Y.jsxs)(`select`, {
                                className: `form-input`,
                                value: M.account_type,
                                onChange: z(`account_type`),
                                children: [(0, Y.jsx)(`option`, {
                                    value: `1`,
                                    children: `Current Account`
                                }), (0, Y.jsx)(`option`, {
                                    value: `2`,
                                    children: `Fixed Deposit`
                                })]
                            })
                        }), (0, Y.jsx)(X, {
                            label: `Account Number`,
                            children: (0, Y.jsx)(`input`, {
                                className: `form-input`,
                                value: M.account_number,
                                onChange: z(`account_number`),
                                placeholder: e ? `•••• ${(e.account_number||``).slice(-4)} — leave blank to keep` : ``
                            })
                        }), (0, Y.jsx)(X, {
                            label: `Corporate ID`,
                            children: (0, Y.jsx)(`input`, {
                                className: `form-input`,
                                value: M.corporate_id,
                                onChange: z(`corporate_id`)
                            })
                        })]
                    })]
                })
            })()
        })]
    })
}

function kt() {
    return o({
        queryKey: [`company-profile`, `subscription`],
        queryFn: () => F(`/subscription/`, N),
        staleTime: 300 * 1e3
    })
}
var At = e => {
        if (!e) return ``;
        let t = e.slice(0, 10).match(/^(\d{4})-(\d{2})-(\d{2})$/);
        return t ? `${t[3]}-${t[2]}-${t[1]}` : e
    },
    jt = e => e ? /plan$/i.test(e) ? e : `${e} plan` : `Current plan`,
    Z = (0, Y.jsx)(`span`, {
        className: `cp-plan-yes`,
        children: `✔`
    }),
    Q = (0, Y.jsx)(`span`, {
        className: `cp-plan-no`,
        children: `✕`
    }),
    $ = e => (0, Y.jsxs)(`span`, {
        style: {
            color: `var(--ink-muted)`,
            fontSize: 11
        },
        children: [`✕ `, e]
    }),
    Mt = [{
        g: `HR Management`,
        rows: [
            [`Announcements`, Z, Z, Z],
            [`Reminders and Alerts`, Z, Z, Z],
            [`Automated Birthday/Anniversary Messages`, Z, Z, Z],
            [`Employee Database & KYC Upload`, Z, Z, Z],
            [`Login Using OTP`, Z, Z, Z],
            [`Data Storage`, `250 MB`, `Unlimited`, `Unlimited`],
            [`Verification Dashboard`, Q, Z, Z]
        ]
    }, {
        g: `Leave & Attendance`,
        rows: [
            [`Web Clock for Attendance`, Z, Z, Z],
            [`Customizable Leave Rules`, `1`, `Unlimited`, `Unlimited`],
            [`Customizable Attendance Rules`, `1`, `Unlimited`, `Unlimited`],
            [`Attendance Penalty Rules`, Q, Z, Z],
            [`Selfie / GPS Attendance`, Q, Z, Z],
            [`Attendance IP Restriction`, Q, $(`₹10/user/mo`), Z],
            [`Geo-Fencing`, Q, $(`₹20/user/mo`), Z]
        ]
    }, {
        g: `Payroll`,
        rows: [
            [`Customized Salary Structure`, `1`, `Unlimited`, `Unlimited`],
            [`Audit Logs`, Z, Z, Z],
            [`Salary Payout through ICICI Bank`, Z, Z, Z],
            [`Bank Transfers through NEFT`, `Unlimited`, `Unlimited`, `Unlimited`],
            [`PF, ESI, PT & TDS Statutory calculation`, Z, Z, Z],
            [`PF, ESI Challan generation`, Q, Z, Z],
            [`Form 16 & 12BB`, Q, Z, Z],
            [`Income Tax Projections for Employees`, Q, Z, Z],
            [`Income Tax Computation`, Q, $(`₹20/user/mo`), Z],
            [`Overtime Calculation`, Q, Z, Z],
            [`Daily/Weekly Wages with OT`, Q, Z, Z],
            [`Payslips Bulk Download`, Q, $(`₹10/user/mo`), Z],
            [`Mid Month Variable Payout`, Q, Z, Z],
            [`Exit Management`, Q, $(`₹20/user/mo`), Z]
        ]
    }, {
        g: `Expense Management`,
        rows: [
            [`Expense Payout`, Q, Z, Z],
            [`Expense Approval Workflow`, Q, $(`₹20/user/mo`), Z]
        ]
    }, {
        g: `Additional Features`,
        rows: [
            [`ESS Portal`, Z, Z, Z],
            [`Letter Generation`, Q, $(`₹30/user/mo`), Z],
            [`Asset Management`, Q, $(`₹10/user/mo`), Z],
            [`Kredily Prime`, Z, Z, Z],
            [`Analytics & Reports`, Q, Z, Z],
            [`Konnect (Employee Social Network)`, Q, Z, Z],
            [`Automated ID / Visiting Card`, Z, Z, Z],
            [`Multicity Calendar`, Q, Z, Z],
            [`Kredsync (ESSL biometric integration)`, Q, Z, Z],
            [`Kredsync Annual Maintenance Charges`, Q, `Rs 5000`, `Rs 5000`]
        ]
    }, {
        g: `Implementation & Support`,
        rows: [
            [`Setup Support - 2 Hours`, Z, Z, Z],
            [`Live Webinar`, Z, Z, Z],
            [`Support via Email`, Z, Z, Z],
            [`Support via Chat & Phone`, Q, Z, Z],
            [`Training for Employees`, Q, Q, Z]
        ]
    }, {
        g: `Add Ons`,
        rows: [
            [`Multicompany Support`, Q, $(`₹20/user/mo`), $(`₹20/user/mo`)],
            [`Live Tracking (Android Only)`, Q, $(`₹50/user/mo`), $(`₹50/user/mo`)],
            [`Rewards and Recognition`, Q, $(`₹30/user/mo`), $(`₹30/user/mo`)],
            [`Roster / Rotational Shift`, Q, $(`₹30/user/mo`), $(`₹30/user/mo`)],
            [`Performance Management`, Q, $(`₹40/user/mo`), $(`₹40/user/mo`)],
            [`Kredeye-AI Attendance System`, Q, $(`₹50/user/mo`), $(`₹50/user/mo`)],
            [`Selfie FRS Attendance`, Q, $(`₹50/user/mo`), $(`₹50/user/mo`)],
            [`Klocky`, Q, $(`₹50/user/mo`), $(`₹50/user/mo`)],
            [`Custom Branding`, Q, Z, Z],
            [`Timesheet`, Q, `Coming Soon`, `Coming Soon`],
            [`Background Verification`, Q, `Coming Soon`, `Coming Soon`]
        ]
    }];

function Nt() {
    let {
        data: e,
        isLoading: t,
        isError: n
    } = kt();
    if (t) return (0, Y.jsx)(z, {});
    if (n || !e) return (0, Y.jsxs)(`div`, {
        className: `cpx-empty`,
        children: [(0, Y.jsx)(`div`, {
            className: `cpx-empty-ic`,
            children: `⚠️`
        }), `Failed to load plan information.`]
    });
    let r = e && e.total_seats ? e.used_seats / e.total_seats * 100 : 0;
    return (0, Y.jsxs)(`div`, {
        children: [(0, Y.jsxs)(`div`, {
            className: `cpx-hero`,
            style: {
                marginBottom: 14
            },
            children: [(0, Y.jsx)(`div`, {
                className: `cpx-hero-logo`,
                children: `🚀`
            }), (0, Y.jsxs)(`div`, {
                className: `cpx-hero-id`,
                children: [(0, Y.jsx)(`div`, {
                    className: `cpx-hero-name`,
                    children: jt(e ? .plan_label)
                }), (0, Y.jsxs)(`div`, {
                    className: `cpx-hero-sub`,
                    children: [(0, Y.jsxs)(`span`, {
                        children: [e ? .used_seats ? ? 0, ` / `, e ? .total_seats ? ? 0, ` seats used`]
                    }), e ? .expire_on && (0, Y.jsxs)(Y.Fragment, {
                        children: [(0, Y.jsx)(`span`, {
                            children: `·`
                        }), (0, Y.jsxs)(`span`, {
                            children: [`Valid till `, At(e.expire_on)]
                        })]
                    })]
                }), (0, Y.jsxs)(`div`, {
                    className: `cpx-hero-tags`,
                    children: [(0, Y.jsx)(`span`, {
                        className: `cpx-tag ok`,
                        children: `Active`
                    }), e ? .upgraded_on && (0, Y.jsxs)(`span`, {
                        className: `cpx-tag`,
                        children: [`Since `, At(e.upgraded_on)]
                    })]
                })]
            })]
        }), (0, Y.jsxs)(`div`, {
            className: `cpx-stats`,
            style: {
                marginBottom: 16
            },
            children: [(0, Y.jsxs)(`div`, {
                className: `cpx-stat`,
                children: [(0, Y.jsxs)(`div`, {
                    className: `cpx-meter-top`,
                    children: [(0, Y.jsx)(`span`, {
                        children: `Seats used`
                    }), (0, Y.jsxs)(`b`, {
                        children: [e ? .used_seats ? ? 0, ` / `, e ? .total_seats ? ? 0]
                    })]
                }), (0, Y.jsx)(ie, {
                    pct: r,
                    w: `100%`
                })]
            }), (0, Y.jsxs)(`div`, {
                className: `cpx-stat`,
                children: [(0, Y.jsxs)(`div`, {
                    className: `cpx-meter-top`,
                    children: [(0, Y.jsx)(`span`, {
                        children: `Available seats`
                    }), (0, Y.jsx)(`b`, {
                        children: e ? .available_seats ? ? 0
                    })]
                }), (0, Y.jsx)(`div`, {
                    style: {
                        fontSize: 11,
                        color: `var(--ink-muted)`
                    },
                    children: `free to assign`
                })]
            }), (0, Y.jsxs)(`div`, {
                className: `cpx-stat`,
                children: [(0, Y.jsxs)(`div`, {
                    className: `cpx-meter-top`,
                    children: [(0, Y.jsx)(`span`, {
                        children: `Plan`
                    }), (0, Y.jsx)(`b`, {
                        children: e ? .plan_label || `—`
                    })]
                }), (0, Y.jsx)(`div`, {
                    style: {
                        fontSize: 11,
                        color: `var(--ink-muted)`
                    },
                    children: `current tier`
                })]
            }), (0, Y.jsxs)(`div`, {
                className: `cpx-stat`,
                children: [(0, Y.jsxs)(`div`, {
                    className: `cpx-meter-top`,
                    children: [(0, Y.jsx)(`span`, {
                        children: `Renews`
                    }), (0, Y.jsx)(`b`, {
                        children: At(e ? .expire_on) || `—`
                    })]
                }), (0, Y.jsx)(`div`, {
                    style: {
                        fontSize: 11,
                        color: `var(--ink-muted)`
                    },
                    children: `next cycle`
                })]
            })]
        }), (0, Y.jsxs)(`div`, {
            className: `p2-card`,
            children: [(0, Y.jsx)(`div`, {
                className: `p2-card-title`,
                children: `COMPARE PLANS`
            }), (0, Y.jsx)(`div`, {
                style: {
                    overflowX: `auto`
                },
                children: (0, Y.jsxs)(`table`, {
                    className: `cp-plan-tbl`,
                    children: [(0, Y.jsx)(`thead`, {
                        children: (0, Y.jsxs)(`tr`, {
                            children: [(0, Y.jsx)(`th`, {
                                style: {
                                    width: `38%`
                                },
                                children: `Features`
                            }), (0, Y.jsxs)(`th`, {
                                children: [`Free Forever`, (0, Y.jsx)(`div`, {
                                    style: {
                                        fontWeight: 400,
                                        fontSize: 10.5,
                                        color: `var(--ink-muted)`
                                    },
                                    children: `₹0/month`
                                })]
                            }), (0, Y.jsxs)(`th`, {
                                children: [`Professional`, (0, Y.jsx)(`div`, {
                                    style: {
                                        fontWeight: 400,
                                        fontSize: 10.5,
                                        color: `var(--ink-muted)`
                                    },
                                    children: `₹1749/mo · 25 emp`
                                })]
                            }), (0, Y.jsxs)(`th`, {
                                className: `cp-plan-cur`,
                                children: [`Enterprise`, (0, Y.jsx)(`div`, {
                                    style: {
                                        fontWeight: 400,
                                        fontSize: 10.5
                                    },
                                    children: `₹3750/mo · 25 emp`
                                })]
                            })]
                        })
                    }), (0, Y.jsx)(`tbody`, {
                        children: Mt.map(e => (0, Y.jsxs)(Y.Fragment, {
                            children: [(0, Y.jsx)(`tr`, {
                                children: (0, Y.jsx)(`td`, {
                                    className: `cp-plan-grp`,
                                    colSpan: 4,
                                    children: e.g
                                })
                            }, e.g), e.rows.map((t, n) => (0, Y.jsxs)(`tr`, {
                                children: [(0, Y.jsx)(`td`, {
                                    children: t[0]
                                }), (0, Y.jsx)(`td`, {
                                    children: t[1]
                                }), (0, Y.jsx)(`td`, {
                                    children: t[2]
                                }), (0, Y.jsx)(`td`, {
                                    className: `cp-plan-cur`,
                                    children: t[3]
                                })]
                            }, `${e.g}-${n}`))]
                        }))
                    })]
                })
            })]
        })]
    })
}
var Pt = [{
        key: `linkedin`,
        cls: `li`,
        glyph: `in`
    }, {
        key: `facebook`,
        cls: `fb`,
        glyph: `f`
    }, {
        key: `twitter`,
        cls: `tw`,
        glyph: `t`
    }],
    Ft = [{
        id: `overview`,
        label: `Overview`
    }, {
        id: `address`,
        label: `Address`
    }, {
        id: `custom`,
        label: `Employee Custom Fields`
    }, {
        id: `dept`,
        label: `Department`
    }, {
        id: `desig`,
        label: `Designation`
    }, {
        id: `announce`,
        label: `Announcements`
    }, {
        id: `policies`,
        label: `Policies`
    }, {
        id: `admin`,
        label: `Admin`
    }, {
        id: `statutory`,
        label: `Statutory`
    }, {
        id: `plan`,
        label: `My Plan`
    }];

function It() {
    let [e, t] = (0, J.useState)(`overview`), n = c(`createManageAdmins`), r = Ft.filter(e => e.id !== `admin` || n), i = e === `admin` && !n ? `overview` : e, {
        data: a
    } = de(), o = a ? .social, s = o ? Pt.filter(e => (o[e.key] ? ? ``).trim() !== ``) : [];
    return (0, Y.jsxs)(`div`, {
        className: `com-admin-page`,
        children: [(0, Y.jsxs)(`div`, {
            className: `cp-hdr`,
            children: [(0, Y.jsx)(`h2`, {
                children: `Company Profile`
            }), s.length > 0 && (0, Y.jsx)(`div`, {
                className: `cp-soc`,
                children: s.map(e => (0, Y.jsx)(`a`, {
                    className: e.cls,
                    href: o[e.key],
                    target: `_blank`,
                    rel: `noopener noreferrer`,
                    children: e.glyph
                }, e.key))
            })]
        }), (0, Y.jsx)(`div`, {
            className: `p2-subtabs`,
            children: r.map(e => (0, Y.jsx)(`button`, {
                type: `button`,
                className: `p2-stab ${i===e.id?`active`:``}`,
                onClick: () => t(e.id),
                children: e.label
            }, e.id))
        }), (0, Y.jsxs)(`div`, {
            className: `screen active`,
            children: [i === `overview` && (0, Y.jsx)(Ae, {}), i === `address` && (0, Y.jsx)(Ie, {}), i === `custom` && (0, Y.jsx)(Ve, {}), i === `dept` && (0, Y.jsx)(Ge, {}), i === `desig` && (0, Y.jsx)(Qe, {}), i === `announce` && (0, Y.jsx)(tt, {}), i === `policies` && (0, Y.jsx)(st, {}), i === `admin` && (0, Y.jsx)(dt, {}), i === `statutory` && (0, Y.jsx)(Ot, {}), i === `plan` && (0, Y.jsx)(Nt, {})]
        })]
    })
}
var Lt = [{
    id: `overview`,
    label: `Overview`
}, {
    id: `address`,
    label: `Address`
}, {
    id: `policies`,
    label: `Company Policy`
}];

function Rt() {
    let [e, t] = (0, J.useState)(`overview`), [n, r] = (0, J.useState)(null), [i, a] = (0, J.useState)(null), o = de(), s = nt(), l = S(), u = c(`changeDomain`);
    return o.isLoading ? (0, Y.jsx)(ce, {}) : (0, Y.jsxs)(`div`, {
        className: `com-limited-page`,
        children: [(0, Y.jsx)(`div`, {
            className: `p2-subtabs`,
            children: Lt.map(n => (0, Y.jsx)(`button`, {
                type: `button`,
                className: `p2-stab ${e===n.id?`active`:``}`,
                onClick: () => t(n.id),
                children: n.label
            }, n.id))
        }), (0, Y.jsxs)(`div`, {
            className: `p2-screen active`,
            children: [e === `overview` && o.data && (0, Y.jsxs)(B, {
                title: o.data.company.legal_name || o.data.company.brand_name || `Company`,
                grid: !0,
                children: [(0, Y.jsx)(R, {
                    label: `Legal Name`,
                    value: o.data.company.legal_name
                }), (0, Y.jsx)(R, {
                    label: `Brand Name`,
                    value: o.data.company.brand_name
                }), (0, Y.jsx)(R, {
                    label: `Industry`,
                    value: o.data.company.industry_type_label
                }), (0, Y.jsx)(R, {
                    label: `Website`,
                    value: o.data.company.website
                }), u ? (0, Y.jsxs)(`div`, {
                    className: `cp-field`,
                    children: [(0, Y.jsx)(`div`, {
                        className: `cp-f-lbl`,
                        children: `Domain`
                    }), (0, Y.jsx)(Oe, {
                        currentDomain: o.data.company.domain_name,
                        idle: `text`
                    })]
                }) : (0, Y.jsx)(R, {
                    label: `Domain`,
                    value: o.data.company.domain_name
                })]
            }), e === `address` && (0, Y.jsx)(B, {
                title: `Company Addresses`,
                children: l.data ? .addresses ? .length ? (0, Y.jsx)(W, {
                    headers: [`Title`, `Address`, `City`, `State`, `Pincode`],
                    children: l.data.addresses.map(e => (0, Y.jsxs)(`div`, {
                        className: `tbl-row`,
                        children: [(0, Y.jsx)(`div`, {
                            className: `tbl-td`,
                            children: e.title || (e.is_reg_office ? `Registered Office` : e.is_corp_office ? `Corporate Office` : `—`)
                        }), (0, Y.jsx)(`div`, {
                            className: `tbl-td`,
                            children: [e.address_line_1, e.address_line_2].filter(Boolean).join(`, `) || `—`
                        }), (0, Y.jsx)(`div`, {
                            className: `tbl-td`,
                            children: e.city || `—`
                        }), (0, Y.jsx)(`div`, {
                            className: `tbl-td`,
                            children: e.state || `—`
                        }), (0, Y.jsx)(`div`, {
                            className: `tbl-td`,
                            children: e.pin || `—`
                        })]
                    }, e.id))
                }) : (0, Y.jsx)(ee, {
                    message: `No addresses available.`
                })
            }), e === `policies` && (0, Y.jsx)(B, {
                title: `Company Policies`,
                children: s.data ? .policies ? .length ? (0, Y.jsx)(`div`, {
                    className: `cp-pol-list`,
                    children: s.data.policies.map(e => {
                        let t = n === e.id;
                        return (0, Y.jsxs)(`div`, {
                            className: `cp-pol-item${t?` open`:``}`,
                            children: [(0, Y.jsxs)(`div`, {
                                className: `cp-pol-row`,
                                onClick: () => r(t ? null : e.id),
                                children: [(0, Y.jsx)(`span`, {
                                    className: `cp-pol-title`,
                                    children: e.title || `—`
                                }), (0, Y.jsxs)(`span`, {
                                    className: `cp-pol-actions`,
                                    children: [e.url && (0, Y.jsx)(`button`, {
                                        type: `button`,
                                        className: `cp-pol-ic`,
                                        title: `Preview policy`,
                                        onClick: t => {
                                            t.stopPropagation(), a(e)
                                        },
                                        children: (0, Y.jsxs)(`svg`, {
                                            width: `17`,
                                            height: `17`,
                                            viewBox: `0 0 24 24`,
                                            fill: `none`,
                                            stroke: `currentColor`,
                                            strokeWidth: `1.8`,
                                            strokeLinecap: `round`,
                                            strokeLinejoin: `round`,
                                            children: [(0, Y.jsx)(`path`, {
                                                d: `M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z`
                                            }), (0, Y.jsx)(`path`, {
                                                d: `M14 2v6h6`
                                            }), (0, Y.jsx)(`path`, {
                                                d: `M9 13h6M9 17h4`
                                            })]
                                        })
                                    }), (0, Y.jsx)(`button`, {
                                        type: `button`,
                                        className: `cp-pol-chev`,
                                        "aria-label": `Toggle details`,
                                        onClick: n => {
                                            n.stopPropagation(), r(t ? null : e.id)
                                        },
                                        children: (0, Y.jsx)(`svg`, {
                                            width: `16`,
                                            height: `16`,
                                            viewBox: `0 0 24 24`,
                                            fill: `none`,
                                            stroke: `currentColor`,
                                            strokeWidth: `2`,
                                            strokeLinecap: `round`,
                                            strokeLinejoin: `round`,
                                            children: (0, Y.jsx)(`path`, {
                                                d: `M6 9l6 6 6-6`
                                            })
                                        })
                                    })]
                                })]
                            }), t && (0, Y.jsx)(`div`, {
                                className: `cp-pol-desc`,
                                children: e.description || `No description provided.`
                            })]
                        }, e.id)
                    })
                }) : (0, Y.jsx)(ee, {
                    message: `No policies available.`
                })
            })]
        }), i && (0, Y.jsx)(E, {
            url: i.url,
            fileName: `${i.title||`policy`}.pdf`,
            onClose: () => a(null)
        })]
    })
}

function zt() {
    return (0, Y.jsx)(Rt, {})
}

function Bt() {
    let {
        user: e,
        isLoading: t
    } = l();
    return t ? (0, Y.jsx)(ue, {}) : (0, Y.jsx)(`div`, {
        id: `view-company2`,
        className: `view active`,
        children: e ? .capabilities ? .editProfiles ? (0, Y.jsx)(It, {}) : (0, Y.jsx)(zt, {})
    })
}
export {
    Bt as component
};