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
} from "./useRouterState-BgxL1LA3.js";
import {
    n as o
} from "./Toast-3fL0CG5X.js";
import "./ui-DNbO7hJK.js";
import {
    t as s
} from "./Modal-C3p2NS52.js";
import {
    t as c
} from "./ModuleRoleGate-TmLHWIsH.js";
import {
    i as l
} from "./bits-AUt4oddJ.js";
import {
    G as u,
    K as d,
    S as f,
    ct as p,
    x as m
} from "./use-learn-CLzHll5K.js";
var h = e(t(), 1),
    g = r(),
    _ = [`Source`, `Outline`, `Review`];

function v({
    onClose: e
}) {
    let {
        toast: t
    } = o(), n = f(), [r, i] = (0, h.useState)(0), [a, c] = (0, h.useState)(``), [l, u] = (0, h.useState)(`Compliance`), [d, m] = (0, h.useState)([]);
    return (0, g.jsxs)(s, {
        open: !0,
        onOpenChange: t => !t && e(),
        icon: `✦`,
        title: `Generate with Kai`,
        subtitle: `Prompt → structured course draft`,
        footer: (0, g.jsxs)(g.Fragment, {
            children: [r > 0 ? (0, g.jsx)(`button`, {
                type: `button`,
                className: `btn bs`,
                onClick: () => i(r - 1),
                children: `‹ Back`
            }) : (0, g.jsx)(`button`, {
                type: `button`,
                className: `btn bs`,
                onClick: e,
                children: `Cancel`
            }), (0, g.jsx)(`button`, {
                type: `button`,
                className: `btn bp`,
                disabled: n.isPending,
                onClick: r === 0 ? () => {
                    if (!a.trim()) {
                        t({
                            variant: `error`,
                            title: `Describe the course first`
                        });
                        return
                    }
                    m([`What ${a.slice(0,40)} covers (video · 12m)`, `Key scenarios & walkthroughs (video · 14m)`, `Reference material (doc)`, `Knowledge check (quiz)`]), i(1)
                } : r === 1 ? () => i(2) : () => n.mutate({
                    prompt: a.trim(),
                    category: l,
                    lessons_hint: d
                }, {
                    onSuccess: n => {
                        t({
                            variant: `success`,
                            title: `✦ “${n.title}” drafted — Author: Kai (AI-assisted), awaiting review ✅`
                        }), e()
                    },
                    onError: e => {
                        t({
                            variant: `error`,
                            title: e instanceof p ? e.code === `CREDITS_EXHAUSTED` ? `Kai credits exhausted — top up in Kai Hub` : e.message : `Draft failed — please retry`
                        })
                    }
                }),
                children: r === 0 ? `✦ Generate outline` : r === 1 ? `✦ Draft lessons & quiz` : `Send to review`
            })]
        }),
        children: [(0, g.jsx)(`div`, {
            className: `lrn-flow`,
            children: _.map((e, t) => (0, g.jsxs)(`span`, {
                style: {
                    display: `contents`
                },
                children: [(0, g.jsxs)(`span`, {
                    className: `lrn-fstep ${t<=r?`on`:``}`,
                    children: [(0, g.jsx)(`b`, {
                        children: t < r ? `✓` : t + 1
                    }), ` `, e]
                }), t < _.length - 1 && (0, g.jsx)(`span`, {
                    style: {
                        color: `var(--ink-subtle)`
                    },
                    children: `→`
                })]
            }, e))
        }), r === 0 && (0, g.jsxs)(g.Fragment, {
            children: [(0, g.jsxs)(`div`, {
                className: `form-group`,
                children: [(0, g.jsx)(`label`, {
                    className: `form-label`,
                    children: `Describe the course`
                }), (0, g.jsx)(`input`, {
                    className: `form-input`,
                    value: a,
                    placeholder: `e.g. 45-min course on our new expense policy, with a quiz`,
                    onChange: e => c(e.target.value)
                })]
            }), (0, g.jsxs)(`div`, {
                className: `form-group`,
                children: [(0, g.jsx)(`label`, {
                    className: `form-label`,
                    children: `Category`
                }), (0, g.jsx)(`select`, {
                    className: `form-input`,
                    value: l,
                    onChange: e => u(e.target.value),
                    children: [`Compliance`, `Onboarding`, `Sales`, `Tools`, `Soft Skills`, `Management`, `Product`, `Support`, `HR Ops`].map(e => (0, g.jsx)(`option`, {
                        children: e
                    }, e))
                })]
            })]
        }), r === 1 && (0, g.jsxs)(g.Fragment, {
            children: [(0, g.jsxs)(`div`, {
                style: {
                    fontSize: 12.5,
                    color: `var(--ink-muted)`,
                    marginBottom: 10
                },
                children: [`Kai proposed this outline from `, (0, g.jsx)(`b`, {
                    children: `your prompt`
                }), ` — edit before drafting lessons.`]
            }), d.map((e, t) => (0, g.jsxs)(`div`, {
                className: `lrn-row`,
                children: [(0, g.jsx)(`span`, {
                    style: {
                        fontWeight: 800,
                        color: `var(--ink-subtle)`
                    },
                    children: t + 1
                }), (0, g.jsx)(`div`, {
                    style: {
                        flex: 1,
                        minWidth: 0
                    },
                    children: (0, g.jsx)(`input`, {
                        className: `form-input`,
                        style: {
                            fontSize: 12,
                            fontWeight: 600
                        },
                        value: e,
                        onChange: e => m(d.map((n, r) => r === t ? e.target.value : n))
                    })
                }), (0, g.jsx)(`button`, {
                    type: `button`,
                    className: `btn bs bxs`,
                    onClick: () => m(d.filter((e, n) => n !== t)),
                    children: `✕`
                })]
            }, t)), (0, g.jsx)(`button`, {
                type: `button`,
                className: `btn bs bsm`,
                style: {
                    marginTop: 8
                },
                onClick: () => m([...d, `New outline item`]),
                children: `＋ Add item`
            })]
        }), r === 2 && (0, g.jsxs)(`div`, {
            style: {
                textAlign: `center`,
                padding: `6px 0 2px`
            },
            children: [(0, g.jsx)(`div`, {
                style: {
                    fontSize: 34
                },
                children: `✦`
            }), (0, g.jsxs)(`b`, {
                style: {
                    fontSize: 14
                },
                children: [`Draft ready — `, d.length, ` lessons proposed`]
            }), (0, g.jsxs)(`div`, {
                style: {
                    fontSize: 12,
                    color: `var(--ink-muted)`,
                    margin: `6px 0 12px`
                },
                children: [`Enters the library as `, (0, g.jsx)(`b`, {
                    children: `Author: Kai (AI-assisted)`
                }), `, status in-review. A human must review & publish.`]
            }), (0, g.jsxs)(`div`, {
                style: {
                    display: `flex`,
                    gap: 8,
                    justifyContent: `center`,
                    flexWrap: `wrap`
                },
                children: [(0, g.jsx)(`span`, {
                    className: `chip ci`,
                    children: `✦ AI-assisted label`
                }), (0, g.jsx)(`span`, {
                    className: `chip ci`,
                    children: l
                })]
            })]
        })]
    })
}

function y({
    onClose: e
}) {
    let {
        toast: t
    } = o(), n = u(), r = d(), i = n.data ? .items ? ? [], a = i.filter(e => !e.imported), c = e => r.mutate(e, {
        onSuccess: e => t({
            variant: `success`,
            title: `${e.imported} course${e.imported===1?``:`s`} imported 📚${e.skipped_existing?` · ${e.skipped_existing} already present`:``}`
        }),
        onError: () => t({
            variant: `error`,
            title: `Import failed — please retry`
        })
    });
    return (0, g.jsxs)(s, {
        open: !0,
        onOpenChange: t => !t && e(),
        icon: `📚`,
        title: `Kredily starter library`,
        subtitle: `Ready-made courses — import in one click; they land as drafts`,
        footer: (0, g.jsxs)(g.Fragment, {
            children: [(0, g.jsx)(`button`, {
                type: `button`,
                className: `btn bs`,
                onClick: e,
                children: `Close`
            }), (0, g.jsx)(`button`, {
                type: `button`,
                className: `btn bp`,
                disabled: !a.length || r.isPending,
                onClick: () => c(a.map(e => e.key)),
                children: `Import all remaining`
            })]
        }),
        children: [n.isError && (0, g.jsx)(`div`, {
            style: {
                fontSize: 12.5
            },
            children: `Couldn’t load the catalog. Please retry.`
        }), i.map(e => (0, g.jsxs)(`div`, {
            className: `lrn-row`,
            children: [(0, g.jsx)(l, {
                g: null,
                children: `📚`
            }), (0, g.jsxs)(`div`, {
                style: {
                    flex: 1,
                    minWidth: 0
                },
                children: [(0, g.jsx)(`div`, {
                    className: `lrn-row-t`,
                    children: e.title
                }), (0, g.jsxs)(`div`, {
                    className: `lrn-row-s`,
                    children: [e.category, ` · `, e.lessons_count, ` lessons`]
                })]
            }), e.imported ? (0, g.jsx)(`span`, {
                className: `chip cp`,
                children: `Imported`
            }) : (0, g.jsx)(`button`, {
                type: `button`,
                className: `btn bp bxs`,
                disabled: r.isPending,
                onClick: () => c([e.key]),
                children: `Import`
            })]
        }, e.key)), !n.isError && !i.length && (0, g.jsx)(`div`, {
            style: {
                fontSize: 12,
                color: `var(--ink-muted)`
            },
            children: n.isLoading ? `Loading…` : `Catalog is empty.`
        })]
    })
}
var b = [{
    key: `overview`,
    label: `Overview`,
    to: `/learn/admin/overview`
}, {
    key: `journeys`,
    label: `Journeys`,
    to: `/learn/admin/journeys`
}, {
    key: `courses`,
    label: `Courses & Content`,
    to: `/learn/admin/courses`
}, {
    key: `banks`,
    label: `Question Banks`
}, {
    key: `skills`,
    label: `Skills`,
    to: `/learn/admin/skills`
}, {
    key: `assignments`,
    label: `Assignments`,
    to: `/learn/admin/assignments`
}, {
    key: `learners`,
    label: `Learners`,
    to: `/learn/admin/learners`
}, {
    key: `analytics`,
    label: `Analytics`,
    to: `/learn/admin/analytics`
}, {
    key: `settings`,
    label: `Settings`,
    to: `/learn/admin/settings`
}];

function x() {
    let e = i(),
        {
            toast: t
        } = o(),
        r = a({
            select: e => e.location.pathname
        }).replace(/\/$/, ``).split(`/`)[3] ? ? `overview`,
        {
            data: s
        } = m(),
        [c, l] = (0, h.useState)(!1),
        [u, d] = (0, h.useState)(!1);
    return (0, h.useEffect)(() => {
        let e = () => d(!0);
        return window.addEventListener(`lrn:kai-wizard`, e), () => window.removeEventListener(`lrn:kai-wizard`, e)
    }, []), (0, g.jsxs)(`div`, {
        className: `role-panel active`,
        id: `lrn-admin`,
        children: [(0, g.jsxs)(`div`, {
            className: `p2-hdr`,
            children: [(0, g.jsxs)(`div`, {
                className: `p2-hdr-top`,
                children: [(0, g.jsxs)(`div`, {
                    className: `p2-title`,
                    children: [(0, g.jsx)(`h2`, {
                        children: `Learn · L&D Cockpit`
                    }), (0, g.jsx)(`div`, {
                        style: {
                            marginLeft: 12
                        },
                        children: (0, g.jsx)(`p`, {
                            children: `Journeys, AI authoring, skills & analytics`
                        })
                    })]
                }), (0, g.jsxs)(`span`, {
                    style: {
                        display: `flex`,
                        gap: 8,
                        flexWrap: `wrap`
                    },
                    children: [(0, g.jsx)(`button`, {
                        type: `button`,
                        className: `btn bs bsm`,
                        onClick: () => l(!0),
                        children: `📚 Starter library`
                    }), (0, g.jsx)(`button`, {
                        type: `button`,
                        className: `btn bp bsm`,
                        onClick: () => d(!0),
                        children: `✦ Generate with Kai`
                    })]
                })]
            }), (0, g.jsx)(`div`, {
                className: `p2-subtabs`,
                children: b.map(n => {
                    let i = !(`to` in n && n.to);
                    return (0, g.jsxs)(`button`, {
                        type: `button`,
                        className: `p2-stab${n.key===r?` active`:``}`,
                        "aria-disabled": i || void 0,
                        title: i ? `${n.label} is not available yet` : void 0,
                        style: i ? {
                            opacity: .5,
                            cursor: `default`
                        } : void 0,
                        onClick: () => i ? t({
                            variant: `info`,
                            title: `${n.label} — coming soon`
                        }) : e({
                            to: n.to
                        }),
                        children: [n.label, i && (0, g.jsx)(`span`, {
                            className: `p2-stab-n`,
                            children: `Soon`
                        }), n.key === `journeys` && (s ? .total ? ? 0) > 0 && (0, g.jsx)(`span`, {
                            className: `p2-stab-n`,
                            children: s ? .total
                        })]
                    }, n.key)
                })
            })]
        }), (0, g.jsx)(`div`, {
            className: `screen active`,
            children: (0, g.jsx)(n, {})
        }), c && (0, g.jsx)(y, {
            onClose: () => l(!1)
        }), u && (0, g.jsx)(v, {
            onClose: () => d(!1)
        })]
    })
}

function S() {
    return (0, g.jsx)(c, {
        allow: [`admin`, `ceo`],
        to: `/learn`,
        children: (0, g.jsx)(x, {})
    })
}
export {
    S as component
};