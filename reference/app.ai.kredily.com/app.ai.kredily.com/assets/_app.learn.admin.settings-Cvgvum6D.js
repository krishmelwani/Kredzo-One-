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
} from "./Toast-3fL0CG5X.js";
import "./ui-DNbO7hJK.js";
import {
    C as i,
    M as a,
    U as o,
    it as s
} from "./use-learn-CLzHll5K.js";
import {
    a as c,
    n as l,
    o as u,
    t as d
} from "./upload-CiMUgjz_.js";
import {
    t as f
} from "./CertModal-BZApSCmr.js";
var p = e(t(), 1),
    m = n();

function h({
    label: e,
    hint: t,
    fileKey: n,
    onChange: i,
    onBusy: s
}) {
    let {
        toast: f
    } = r(), h = a(), g = (0, p.useRef)(null), [_, v] = (0, p.useState)(!1), y = o(n || null), b = async e => {
        if (!d.includes(e.type)) {
            f({
                variant: `error`,
                title: `Use a PNG, JPG or WebP image`
            });
            return
        }
        if (e.size > l.cert.bytes) {
            f({
                variant: `error`,
                title: `Image exceeds the ${l.cert.label} limit`
            });
            return
        }
        v(!0), s(!0);
        let t;
        try {
            t = await h.mutateAsync({
                kind: `cert`,
                filename: e.name,
                content_type: e.type,
                size_bytes: e.size
            })
        } catch (e) {
            f({
                variant: `error`,
                title: u(e)
            }), v(!1), s(!1), g.current && (g.current.value = ``);
            return
        }
        try {
            i(await c(t, e))
        } catch (e) {
            f({
                variant: `error`,
                title: e instanceof Error ? e.message : `The transfer to storage failed — please retry`
            })
        } finally {
            v(!1), s(!1), g.current && (g.current.value = ``)
        }
    };
    return (0, m.jsxs)(`div`, {
        className: `form-group`,
        children: [(0, m.jsx)(`label`, {
            className: `form-label`,
            children: e
        }), (0, m.jsxs)(`div`, {
            style: {
                display: `flex`,
                alignItems: `center`,
                gap: 10
            },
            children: [(0, m.jsx)(`div`, {
                style: {
                    width: 64,
                    height: 44,
                    flexShrink: 0,
                    borderRadius: 8,
                    border: `1px dashed var(--edge)`,
                    background: `var(--glass-soft)`,
                    display: `flex`,
                    alignItems: `center`,
                    justifyContent: `center`,
                    overflow: `hidden`,
                    fontSize: 16,
                    color: `var(--ink-subtle)`
                },
                children: n && y.data ? .url ? (0, m.jsx)(`img`, {
                    src: y.data.url,
                    alt: e,
                    style: {
                        maxWidth: `100%`,
                        maxHeight: `100%`
                    }
                }) : (0, m.jsx)(`span`, {
                    children: `🖼`
                })
            }), (0, m.jsxs)(`div`, {
                style: {
                    minWidth: 0
                },
                children: [(0, m.jsx)(`input`, {
                    ref: g,
                    type: `file`,
                    accept: d.join(`,`),
                    style: {
                        display: `none`
                    },
                    onChange: e => {
                        let t = e.target.files ? .[0];
                        t && b(t)
                    }
                }), (0, m.jsxs)(`div`, {
                    style: {
                        display: `flex`,
                        gap: 6,
                        flexWrap: `wrap`
                    },
                    children: [(0, m.jsx)(`button`, {
                        type: `button`,
                        className: `btn bs bxs`,
                        disabled: _,
                        onClick: () => g.current ? .click(),
                        children: _ ? `Uploading…` : n ? `Replace` : `Upload`
                    }), n && (0, m.jsx)(`button`, {
                        type: `button`,
                        className: `btn bs bxs`,
                        disabled: _,
                        onClick: () => i(``),
                        children: `Remove`
                    })]
                }), (0, m.jsx)(`div`, {
                    style: {
                        fontSize: 11,
                        color: `var(--ink-subtle)`,
                        marginTop: 4
                    },
                    children: t
                })]
            })]
        })]
    })
}
var g = [
    [`notify_assignment`, `Assignment & due-date reminders`, `On new enrollment`],
    [`notify_due_soon`, `Due-soon nudges`, `Ahead of the due date`],
    [`notify_overdue`, `Overdue alerts`, `When an item slips past due`],
    [`notify_digest`, `Weekly learner digest`, `Progress summary each week`]
];

function _() {
    let {
        toast: e
    } = r(), t = i(), n = s(), [a, o] = (0, p.useState)(null), [c, l] = (0, p.useState)(!1), [u, d] = (0, p.useState)({}), _ = Object.values(u).some(Boolean);
    return (0, p.useEffect)(() => {
        t.data && !a && o(t.data)
    }, [t.data, a]), t.isError ? (0, m.jsx)(`div`, {
        className: `p2-card`,
        children: `Couldn’t load settings. Please retry.`
    }) : a ? (0, m.jsxs)(m.Fragment, {
        children: [(0, m.jsxs)(`div`, {
            className: `lrn-two`,
            children: [(0, m.jsxs)(`div`, {
                children: [(0, m.jsxs)(`div`, {
                    className: `p2-card`,
                    children: [(0, m.jsx)(`div`, {
                        className: `p2-card-title`,
                        children: (0, m.jsx)(`span`, {
                            children: `🎮 Gamification`
                        })
                    }), (0, m.jsx)(`div`, {
                        style: {
                            fontSize: 11.5,
                            color: `var(--ink-muted)`,
                            marginBottom: 8
                        },
                        children: `Points awarded on completion · delivered to the PeopleXP wallet`
                    }), (0, m.jsxs)(`div`, {
                        className: `p2-set-row`,
                        children: [(0, m.jsxs)(`div`, {
                            className: `p2-set-lbl`,
                            children: [`Course complete`, (0, m.jsx)(`span`, {
                                className: `p2-set-hint`,
                                children: `Lands in the PeopleXP wallet`
                            })]
                        }), (0, m.jsx)(`input`, {
                            className: `form-input`,
                            style: {
                                width: 80
                            },
                            value: a.points_course,
                            onChange: e => o({ ...a,
                                points_course: parseInt(e.target.value, 10) || 0
                            })
                        })]
                    }), (0, m.jsxs)(`div`, {
                        className: `p2-set-row`,
                        children: [(0, m.jsx)(`div`, {
                            className: `p2-set-lbl`,
                            children: `Journey complete`
                        }), (0, m.jsx)(`input`, {
                            className: `form-input`,
                            style: {
                                width: 80
                            },
                            value: a.points_journey,
                            onChange: e => o({ ...a,
                                points_journey: parseInt(e.target.value, 10) || 0
                            })
                        })]
                    })]
                }), (0, m.jsxs)(`div`, {
                    className: `p2-card`,
                    style: {
                        marginBottom: 0
                    },
                    children: [(0, m.jsx)(`div`, {
                        className: `p2-card-title`,
                        children: (0, m.jsx)(`span`, {
                            children: `🔔 Notification defaults`
                        })
                    }), g.map(([e, t, n]) => (0, m.jsxs)(`div`, {
                        className: `p2-set-row`,
                        children: [(0, m.jsxs)(`div`, {
                            className: `p2-set-lbl`,
                            children: [t, (0, m.jsx)(`span`, {
                                className: `p2-set-hint`,
                                children: n
                            })]
                        }), (0, m.jsx)(`span`, {
                            className: `p2-sw ${a[e]?`on`:``}`,
                            onClick: () => o({ ...a,
                                [e]: !a[e]
                            })
                        })]
                    }, e))]
                })]
            }), (0, m.jsxs)(`div`, {
                children: [(0, m.jsxs)(`div`, {
                    className: `p2-card`,
                    children: [(0, m.jsx)(`div`, {
                        className: `p2-card-title`,
                        children: (0, m.jsx)(`span`, {
                            children: `🎓 Certificate template`
                        })
                    }), (0, m.jsx)(`div`, {
                        style: {
                            fontSize: 12,
                            color: `var(--ink-muted)`,
                            marginBottom: 8
                        },
                        children: `Org-branded · verifiable IDs at kredily.in/verify`
                    }), (0, m.jsxs)(`div`, {
                        className: `form-row`,
                        children: [(0, m.jsxs)(`div`, {
                            className: `form-group`,
                            children: [(0, m.jsx)(`label`, {
                                className: `form-label`,
                                children: `Accent color`
                            }), (0, m.jsx)(`input`, {
                                className: `form-input`,
                                value: a.cert_template.accent,
                                onChange: e => o({ ...a,
                                    cert_template: { ...a.cert_template,
                                        accent: e.target.value
                                    }
                                })
                            })]
                        }), (0, m.jsxs)(`div`, {
                            className: `form-group`,
                            children: [(0, m.jsx)(`label`, {
                                className: `form-label`,
                                children: `Signature name`
                            }), (0, m.jsx)(`input`, {
                                className: `form-input`,
                                value: a.cert_template.signature_name,
                                placeholder: `e.g. Priya Sharma`,
                                onChange: e => o({ ...a,
                                    cert_template: { ...a.cert_template,
                                        signature_name: e.target.value
                                    }
                                })
                            })]
                        }), (0, m.jsxs)(`div`, {
                            className: `form-group`,
                            children: [(0, m.jsx)(`label`, {
                                className: `form-label`,
                                children: `Signature title`
                            }), (0, m.jsx)(`input`, {
                                className: `form-input`,
                                value: a.cert_template.signature_title,
                                placeholder: `e.g. Head of L&D`,
                                onChange: e => o({ ...a,
                                    cert_template: { ...a.cert_template,
                                        signature_title: e.target.value
                                    }
                                })
                            })]
                        })]
                    }), (0, m.jsxs)(`div`, {
                        className: `form-row`,
                        children: [(0, m.jsx)(h, {
                            label: `Organisation logo`,
                            hint: `PNG, JPG or WebP · up to 2 MB`,
                            fileKey: a.cert_template.logo_file_key,
                            onBusy: e => d(t => ({ ...t,
                                logo: e
                            })),
                            onChange: e => o(t => t && { ...t,
                                cert_template: { ...t.cert_template,
                                    logo_file_key: e
                                }
                            })
                        }), (0, m.jsx)(h, {
                            label: `Signature image`,
                            hint: `A signature scan, transparent PNG works best`,
                            fileKey: a.cert_template.signature_file_key,
                            onBusy: e => d(t => ({ ...t,
                                signature: e
                            })),
                            onChange: e => o(t => t && { ...t,
                                cert_template: { ...t.cert_template,
                                    signature_file_key: e
                                }
                            })
                        })]
                    }), (0, m.jsx)(`div`, {
                        style: {
                            display: `flex`,
                            gap: 8,
                            flexWrap: `wrap`
                        },
                        children: (0, m.jsx)(`button`, {
                            type: `button`,
                            className: `btn bs bsm`,
                            onClick: () => l(!0),
                            children: `Preview`
                        })
                    })]
                }), (0, m.jsx)(`div`, {
                    style: {
                        display: `flex`,
                        justifyContent: `flex-end`
                    },
                    children: (0, m.jsx)(`button`, {
                        type: `button`,
                        className: `btn bp`,
                        disabled: n.isPending || _,
                        onClick: () => n.mutate(a, {
                            onSuccess: () => e({
                                variant: `success`,
                                title: `Learn settings saved ✅`
                            }),
                            onError: () => e({
                                variant: `error`,
                                title: `Save failed — please retry`
                            })
                        }),
                        children: _ ? `Uploading…` : `Save settings`
                    })
                })]
            })]
        }), c && (0, m.jsx)(f, {
            cert: {
                title: `— Template preview —`,
                display_id: `KRD-CERT-00000`,
                issued_at: null
            },
            holder: `Employee Name`,
            template: a.cert_template,
            onClose: () => l(!1)
        })]
    }) : (0, m.jsx)(`div`, {
        className: `p2-card`,
        style: {
            color: `var(--ink-muted)`
        },
        children: `Loading…`
    })
}
var v = _;
export {
    v as component
};