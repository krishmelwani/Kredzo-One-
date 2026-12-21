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
} from "./OrgLocaleProvider-DNA7X0rP.js";
import {
    n as a
} from "./Toast-3fL0CG5X.js";
import {
    n as o
} from "./ui-DNbO7hJK.js";
import {
    r as s
} from "./client-DjNKjmhe.js";
import {
    F as c,
    T as l,
    g as u,
    h as d
} from "./constants-DGegSzAF.js";
import {
    g as f,
    u as p
} from "./atoms-DRm8jihV.js";
import {
    j as m,
    k as h
} from "./mutations-BU570E9L.js";
import {
    t as g
} from "./format-Di0JtVRW.js";
import {
    r as _
} from "./salaryBand-Dqb7QKww.js";
import {
    t as v
} from "./AtsModal-CWYd4rLs.js";
import {
    n as y,
    t as ee
} from "./clipboard-_frHMv_h.js";
var b = e(t(), 1),
    x = n();

function S(e, t = 150) {
    if (!e) return ``;
    let n = e.replace(/^#{1,6}\s+/gm, ``).replace(/\*\*(.+?)\*\*/g, `$1`).replace(/\*(.+?)\*/g, `$1`).replace(/__(.+?)__/g, `$1`).replace(/_(.+?)_/g, `$1`).replace(/~~(.+?)~~/g, `$1`).replace(/`(.+?)`/g, `$1`).replace(/^\s*[-*+]\s+/gm, ``).replace(/^\s*\d+\.\s+/gm, ``).replace(/^>\s+/gm, ``).replace(/^\s*---+\s*$/gm, ``).replace(/\[([^\]]+)\]\([^)]+\)/g, `$1`).replace(/!\[([^\]]*)\]\([^)]+\)/g, ``).replace(/\n{2,}/g, ` `).replace(/\n/g, ` `).replace(/\s{2,}/g, ` `).trim();
    return n.length > t ? `${n.slice(0,t)}…` : n
}

function C({
    open: e,
    onClose: t,
    careersUrl: n,
    onCopyLink: r
}) {
    let {
        toast: i
    } = a(), [o, s] = (0, b.useState)(``), [l, u] = (0, b.useState)(``), {
        data: d,
        isLoading: f,
        isError: p
    } = c(e), m = d ? .jobs ? ? [], h = d ? .departments ? ? [], g = d ? .companyName ? ? ``, _ = d ? .companyInitial ? ? ``, v = (0, b.useMemo)(() => {
        let e = o.trim().toLowerCase();
        return m.filter(t => (!l || t.dept === l) && (!e || `${t.title} ${t.dept??``} ${t.loc??``}`.toLowerCase().includes(e)))
    }, [m, o, l]);
    return e ? (0, x.jsxs)(`div`, {
        className: `carx open`,
        role: `dialog`,
        "aria-modal": `true`,
        "aria-label": `Careers page preview`,
        children: [(0, x.jsxs)(`div`, {
            className: `carx-bar`,
            children: [(0, x.jsx)(`button`, {
                type: `button`,
                className: `btn bs bsm`,
                onClick: t,
                children: `← Back to Hiring OS`
            }), (0, x.jsxs)(`span`, {
                className: `carx-url`,
                children: [`🌐 `, n]
            }), (0, x.jsx)(`span`, {
                className: `carx-badge`,
                children: `Public page · candidate view`
            }), (0, x.jsx)(`span`, {
                style: {
                    marginLeft: `auto`,
                    display: `flex`,
                    gap: 8
                },
                children: (0, x.jsx)(`button`, {
                    type: `button`,
                    className: `btn bs bsm`,
                    onClick: r,
                    children: `🔗 Copy link`
                })
            })]
        }), (0, x.jsxs)(`div`, {
            className: `carx-body`,
            children: [(0, x.jsxs)(`div`, {
                className: `carx-hero`,
                children: [_ ? (0, x.jsx)(`div`, {
                    className: `carx-logo`,
                    children: _
                }) : null, (0, x.jsx)(`h1`, {
                    className: `carx-h1`,
                    children: `Join our amazing team`
                }), (0, x.jsx)(`p`, {
                    className: `carx-sub`,
                    children: g ? `Explore open positions at ${g} and find your next career opportunity.` : `Explore open positions and find your next career opportunity.`
                }), (0, x.jsxs)(`div`, {
                    className: `carx-ctrl`,
                    children: [(0, x.jsxs)(`div`, {
                        className: `srch`,
                        children: [(0, x.jsxs)(`svg`, {
                            viewBox: `0 0 16 16`,
                            fill: `none`,
                            stroke: `currentColor`,
                            strokeWidth: `2`,
                            children: [(0, x.jsx)(`circle`, {
                                cx: `6.5`,
                                cy: `6.5`,
                                r: `5`
                            }), (0, x.jsx)(`path`, {
                                d: `M11 11l3 3`
                            })]
                        }), (0, x.jsx)(`input`, {
                            type: `text`,
                            placeholder: `Search roles…`,
                            value: o,
                            onChange: e => s(e.target.value)
                        })]
                    }), (0, x.jsxs)(`select`, {
                        className: `atsx-sel`,
                        "aria-label": `Department`,
                        value: l,
                        onChange: e => u(e.target.value),
                        children: [(0, x.jsx)(`option`, {
                            value: ``,
                            children: `All Departments`
                        }), h.map(e => (0, x.jsx)(`option`, {
                            value: e,
                            children: e
                        }, e))]
                    })]
                })]
            }), (0, x.jsx)(`div`, {
                className: `carx-grid`,
                children: f ? (0, x.jsx)(`div`, {
                    className: `atsx-empty`,
                    style: {
                        gridColumn: `1/-1`
                    },
                    children: `Loading your careers page…`
                }) : p ? (0, x.jsx)(`div`, {
                    className: `atsx-empty`,
                    style: {
                        gridColumn: `1/-1`
                    },
                    children: `Could not load your careers page. Close the preview and try again.`
                }) : v.length === 0 ? (0, x.jsx)(`div`, {
                    className: `atsx-empty`,
                    style: {
                        gridColumn: `1/-1`
                    },
                    children: m.length === 0 ? `No open roles are published yet — set a job to Active to list it here.` : `No open roles match your search.`
                }) : v.map(e => (0, x.jsx)(w, {
                    job: e,
                    onApply: () => i({
                        variant: `info`,
                        title: `Preview only — candidates apply on your live careers page`
                    })
                }, e.id))
            }), (0, x.jsxs)(`div`, {
                className: `carx-foot`,
                children: [`Powered by `, (0, x.jsx)(`b`, {
                    children: `Kredily Hiring OS`
                }), ` · applications flow straight into your pipeline`]
            })]
        })]
    }) : null
}

function w({
    job: e,
    onApply: t
}) {
    let {
        atsL: n
    } = g(), r = [e.dept, e.loc, e.type].filter(Boolean).join(` · `), i = e.experienceMin != null || e.experienceMax != null, a = !!(e.salaryMin && e.salaryMax);
    return (0, x.jsxs)(`div`, {
        className: `atsx-job`,
        children: [(0, x.jsxs)(`div`, {
            className: `atsx-job-h`,
            children: [(0, x.jsx)(`div`, {
                className: `atsx-job-t`,
                children: e.title
            }), (0, x.jsx)(f, {
                cls: `ok`,
                children: `live`
            })]
        }), (0, x.jsx)(`div`, {
            className: `atsx-job-d`,
            children: r
        }), e.description ? (0, x.jsx)(`div`, {
            className: `atsx-job-desc`,
            style: {
                fontSize: 13,
                color: `var(--ink-muted)`,
                marginTop: 6,
                lineHeight: 1.5,
                display: `-webkit-box`,
                WebkitLineClamp: 3,
                WebkitBoxOrient: `vertical`,
                overflow: `hidden`
            },
            children: S(e.description, 150)
        }) : null, (0, x.jsxs)(`div`, {
            className: `atsx-job-meta`,
            children: [i ? (0, x.jsxs)(`span`, {
                children: [`🧭 `, e.experienceMin ? ? 0, `–`, e.experienceMax ? ? `·`, ` yrs`]
            }) : null, a ? (0, x.jsxs)(`span`, {
                children: [`💰`, ` `, (0, x.jsxs)(`b`, {
                    children: [n(e.salaryMin), `–`, n(e.salaryMax)]
                })]
            }) : null]
        }), (0, x.jsx)(`button`, {
            type: `button`,
            className: `btn bp bsm`,
            style: {
                marginTop: 10
            },
            onClick: t,
            children: `Apply Now`
        })]
    })
}

function T() {
    let {
        formatDateTime: e
    } = i(), {
        atsL: t
    } = g(), {
        toast: n
    } = a(), {
        data: c
    } = l({
        status: `active`,
        pageSize: 100
    }), S = (0, b.useMemo)(() => s(c), [c]), {
        data: w,
        refetch: T
    } = u(), E = w ? ? [], D = m(), O = h(), k = E.filter(e => e.enabled).length, {
        data: A,
        refetch: j
    } = d(), M = A, N = r(), [P, F] = (0, b.useState)(!1), [I, L] = (0, b.useState)(``), [R, z] = (0, b.useState)(``), [B, V] = (0, b.useState)(!1), H = (0, b.useMemo)(() => [...new Set(S.map(e => e.dept).filter(Boolean))].sort(), [S]), U = (0, b.useMemo)(() => {
        let e = I.trim().toLowerCase();
        return S.filter(t => (!R || t.dept === R) && (!e || `${t.title} ${t.dept??``} ${t.loc??``}`.toLowerCase().includes(e)))
    }, [S, I, R]), W = (0, b.useMemo)(() => {
        let e = e => E.find(t => t.channel === e);
        return [{
            label: `Branded careers page`,
            on: !0,
            ch: void 0
        }, ...[`naukri`, `linkedin`, `indeed`].map(t => ({
            label: e(t) ? .label ? ? t[0].toUpperCase() + t.slice(1),
            on: !!e(t) ? .enabled,
            ch: e(t)
        })), {
            label: `Website embed`,
            on: !1,
            ch: void 0
        }]
    }, [E]), [G, K] = (0, b.useState)(null), q = G ? E.find(e => e.channel === G) : void 0, [J, Y] = (0, b.useState)(!1), X = () => F(!0), Z = async () => {
        V(!0);
        try {
            (await Promise.all([T(), j()])).some(e => e.isError) ? n({
                variant: `error`,
                title: `Could not refresh feed status`
            }) : n({
                variant: `success`,
                title: `Feed status refreshed`
            })
        } catch {
            n({
                variant: `error`,
                title: `Could not refresh feed status`
            })
        } finally {
            V(!1)
        }
    }, Q = ee(), $ = (e, t) => y(e, t, n), te = (e, t) => {
        D.mutate({
            channel: e.channel,
            enabled: t
        }, {
            onSuccess: () => n({
                variant: `success`,
                title: t ? `${e.label} distribution on` : `${e.label} distribution off`
            }),
            onError: () => n({
                variant: `error`,
                title: `Could not update ${e.label}`
            })
        })
    }, ne = e => {
        window.confirm(`Rotate the ${e.label} feed URL? The current URL stops working until you re-register the new one in ${e.label}.`) && O.mutate(e.channel, {
            onSuccess: () => n({
                variant: `success`,
                title: `${e.label} feed URL rotated`
            }),
            onError: () => n({
                variant: `error`,
                title: `Could not rotate ${e.label}`
            })
        })
    };
    return (0, x.jsxs)(`div`, {
        className: `atsx-body`,
        children: [(0, x.jsxs)(`div`, {
            className: `atsx-kpis`,
            style: {
                gridTemplateColumns: `repeat(4,1fr)`
            },
            children: [(0, x.jsx)(p, {
                ic: `🌐`,
                val: S.length,
                lbl: `Live on careers`,
                tone: `green`
            }), (0, x.jsx)(p, {
                ic: `👁️`,
                val: M ? .totalViews ? ? 0,
                lbl: `Page views`,
                tone: `accent`,
                onClick: () => Y(!0),
                title: `View careers analytics`
            }), (0, x.jsx)(p, {
                ic: `📝`,
                val: M ? .careersApplies ? ? 0,
                lbl: `Applies`,
                tone: `blue`
            }), (0, x.jsx)(p, {
                ic: `🔗`,
                val: k,
                lbl: `Channels connected`,
                tone: `accent`
            })]
        }), (0, x.jsxs)(`div`, {
            className: `atsx-card`,
            children: [(0, x.jsxs)(`div`, {
                className: `atsx-card-h`,
                children: [(0, x.jsxs)(`div`, {
                    className: `atsx-card-t`,
                    children: [`Careers page & distribution `, (0, x.jsx)(`small`, {
                        children: Q
                    })]
                }), (0, x.jsxs)(`span`, {
                    style: {
                        marginLeft: `auto`,
                        display: `flex`,
                        gap: 6,
                        flexWrap: `wrap`
                    },
                    children: [(0, x.jsx)(`button`, {
                        type: `button`,
                        className: `btn bs bsm`,
                        onClick: () => $(Q, `Careers link copied`),
                        children: `🔗 Copy link`
                    }), (0, x.jsx)(`button`, {
                        type: `button`,
                        className: `btn bs bsm`,
                        onClick: X,
                        children: `↗ Preview`
                    }), (0, x.jsx)(`button`, {
                        type: `button`,
                        className: `btn bp bsm`,
                        onClick: Z,
                        disabled: B,
                        children: `↻ Refresh feeds`
                    })]
                })]
            }), (0, x.jsx)(`div`, {
                style: {
                    display: `flex`,
                    gap: 6,
                    flexWrap: `wrap`
                },
                children: W.map(e => {
                    let t = (0, x.jsxs)(x.Fragment, {
                        children: [(0, x.jsx)(`span`, {
                            style: {
                                width: 7,
                                height: 7,
                                borderRadius: `50%`,
                                background: e.on ? `#0d8a63` : `#94a3b8`
                            }
                        }), e.label, e.on ? `` : ` · off`]
                    });
                    return e.ch ? (0, x.jsx)(`button`, {
                        type: `button`,
                        className: `atsx-chip`,
                        onClick: () => K(e.ch.channel),
                        title: `Manage ${e.label} distribution`,
                        style: {
                            display: `inline-flex`,
                            alignItems: `center`,
                            gap: 5,
                            cursor: `pointer`,
                            fontFamily: `inherit`,
                            border: `none`
                        },
                        children: t
                    }, e.label) : (0, x.jsx)(`span`, {
                        className: `atsx-chip`,
                        style: {
                            display: `inline-flex`,
                            alignItems: `center`,
                            gap: 5
                        },
                        children: t
                    }, e.label)
                })
            })]
        }), (0, x.jsxs)(`div`, {
            className: `atsx-card`,
            style: {
                background: `linear-gradient(180deg,var(--accent-50),transparent)`
            },
            children: [(0, x.jsxs)(`div`, {
                style: {
                    textAlign: `center`,
                    padding: `4px 0 14px`
                },
                children: [(0, x.jsx)(`div`, {
                    style: {
                        fontSize: 11,
                        fontWeight: 800,
                        letterSpacing: `.08em`,
                        textTransform: `uppercase`,
                        color: `var(--accent)`
                    },
                    children: `Careers`
                }), (0, x.jsx)(`h2`, {
                    style: {
                        fontSize: 22,
                        fontWeight: 800,
                        margin: `6px 0 4px`,
                        letterSpacing: `-.02em`
                    },
                    children: `Join our amazing team`
                }), (0, x.jsx)(`div`, {
                    style: {
                        fontSize: 12.5,
                        color: `var(--ink-muted)`
                    },
                    children: `Explore open roles and find your next opportunity. Public preview of your branded careers page.`
                }), (0, x.jsxs)(`div`, {
                    style: {
                        display: `flex`,
                        gap: 8,
                        justifyContent: `center`,
                        flexWrap: `wrap`,
                        marginTop: 10
                    },
                    children: [(0, x.jsx)(`input`, {
                        className: `atsx-srch`,
                        placeholder: `Search roles…`,
                        style: {
                            minWidth: 220
                        },
                        value: I,
                        onChange: e => L(e.target.value)
                    }), (0, x.jsxs)(`select`, {
                        className: `atsx-sel`,
                        "aria-label": `Department`,
                        value: R,
                        onChange: e => z(e.target.value),
                        children: [(0, x.jsx)(`option`, {
                            value: ``,
                            children: `All Departments`
                        }), H.map(e => (0, x.jsx)(`option`, {
                            value: e,
                            children: e
                        }, e))]
                    })]
                })]
            }), U.length === 0 ? (0, x.jsx)(`div`, {
                style: {
                    color: `var(--ink-muted)`,
                    padding: `20px 4px`,
                    textAlign: `center`
                },
                children: S.length === 0 ? `No active roles yet — publish a job (set it to Active) to list it here.` : `No roles match this search.`
            }) : (0, x.jsx)(`div`, {
                className: `atsx-jobs`,
                children: U.map(e => (0, x.jsxs)(`div`, {
                    className: `atsx-job`,
                    children: [(0, x.jsxs)(`div`, {
                        className: `atsx-job-h`,
                        children: [(0, x.jsx)(`div`, {
                            className: `atsx-job-t`,
                            children: e.title
                        }), (0, x.jsx)(f, {
                            cls: `ok`,
                            children: `live`
                        })]
                    }), (0, x.jsxs)(`div`, {
                        className: `atsx-job-d`,
                        children: [e.dept, ` · `, e.loc]
                    }), (0, x.jsxs)(`div`, {
                        className: `atsx-job-meta`,
                        children: [e.expMin != null || e.expMax != null ? (0, x.jsxs)(`span`, {
                            children: [`🧭 `, e.expMin ? ? 0, `–`, e.expMax ? ? `·`, ` yrs`]
                        }) : null, _(e.salMin, e.salMax, t) === `—` ? null : (0, x.jsxs)(`span`, {
                            children: [`💰`, ` `, (0, x.jsx)(`b`, {
                                children: _(e.salMin, e.salMax, t)
                            })]
                        })]
                    }), (0, x.jsxs)(`div`, {
                        style: {
                            marginTop: 10,
                            display: `flex`,
                            gap: 6
                        },
                        children: [(0, x.jsx)(`button`, {
                            type: `button`,
                            className: `btn bp bsm`,
                            onClick: () => n({
                                variant: `info`,
                                title: `This is how candidates see it — Apply is live on your careers page`
                            }),
                            children: `Apply Now`
                        }), (0, x.jsx)(`button`, {
                            type: `button`,
                            className: `btn bs bsm`,
                            onClick: () => N({
                                to: `/hiring/admin/jobs`
                            }),
                            children: `Manage`
                        })]
                    })]
                }, e.id))
            })]
        }), (0, x.jsx)(v, {
            open: !!q,
            onClose: () => K(null),
            icon: `🔗`,
            title: q ? `Manage ${q.label}` : ``,
            sub: `Publish your active roles as a feed, then register its URL in this board's employer console — the board crawls new roles automatically. Applicants arriving from it are tagged by source in Insights › Source effectiveness.`,
            foot: (0, x.jsx)(`button`, {
                type: `button`,
                className: `btn bp`,
                onClick: () => K(null),
                children: `Done`
            }),
            children: q ? (0, x.jsxs)(x.Fragment, {
                children: [(0, x.jsxs)(`div`, {
                    className: `form-group`,
                    children: [(0, x.jsx)(`label`, {
                        className: `form-label`,
                        children: `Distribution`
                    }), (0, x.jsxs)(`div`, {
                        style: {
                            display: `flex`,
                            alignItems: `center`,
                            gap: 10,
                            flexWrap: `wrap`
                        },
                        children: [(0, x.jsx)(o, {
                            checked: q.enabled,
                            onCheckedChange: e => te(q, e),
                            disabled: D.isPending,
                            tone: `success`,
                            label: q.label
                        }), (0, x.jsx)(`span`, {
                            style: {
                                marginLeft: `auto`,
                                fontSize: 11.5,
                                color: `var(--ink-muted)`
                            },
                            children: q.enabled ? q.lastFetchedAt ? `Last crawled ${e(q.lastFetchedAt)}` : `Awaiting first crawl` : `Disabled`
                        })]
                    })]
                }), q.enabled && q.feedUrl ? (0, x.jsxs)(`div`, {
                    className: `form-group`,
                    children: [(0, x.jsx)(`label`, {
                        className: `form-label`,
                        children: `Feed URL`
                    }), (0, x.jsxs)(`div`, {
                        style: {
                            display: `flex`,
                            alignItems: `center`,
                            gap: 8,
                            flexWrap: `wrap`
                        },
                        children: [(0, x.jsx)(`code`, {
                            style: {
                                flex: `1 1 240px`,
                                minWidth: 0,
                                overflow: `hidden`,
                                textOverflow: `ellipsis`,
                                whiteSpace: `nowrap`,
                                fontSize: 11.5,
                                background: `var(--surface-2, rgba(15,18,30,.05))`,
                                padding: `5px 8px`,
                                borderRadius: 6
                            },
                            title: q.feedUrl,
                            children: q.feedUrl
                        }), (0, x.jsx)(`button`, {
                            type: `button`,
                            className: `btn bs bsm`,
                            onClick: () => $(q.feedUrl, `${q.label} feed URL copied`),
                            children: `🔗 Copy feed URL`
                        }), (0, x.jsx)(`button`, {
                            type: `button`,
                            className: `btn bs bsm`,
                            onClick: () => ne(q),
                            disabled: O.isPending,
                            children: `♻ Rotate`
                        })]
                    })]
                }) : (0, x.jsx)(`div`, {
                    style: {
                        fontSize: 12.5,
                        color: `var(--ink-muted)`
                    },
                    children: `Turn distribution on to get this board's feed URL.`
                })]
            }) : null
        }), (0, x.jsx)(v, {
            open: J,
            onClose: () => Y(!1),
            icon: `👁️`,
            title: `Careers analytics`,
            sub: `Page views and view→apply conversion on your branded careers page.`,
            foot: (0, x.jsx)(`button`, {
                type: `button`,
                className: `btn bp`,
                onClick: () => Y(!1),
                children: `Done`
            }),
            children: !M || M.totalViews === 0 ? (0, x.jsx)(`div`, {
                style: {
                    color: `var(--ink-muted)`,
                    padding: `16px 4px`,
                    fontSize: 12.5
                },
                children: `No careers page views yet — views are counted as candidates open your careers page and roles (tagged by the board they arrived from).`
            }) : (0, x.jsxs)(`div`, {
                style: {
                    display: `grid`,
                    gridTemplateColumns: `repeat(3,1fr)`,
                    gap: 12
                },
                children: [(0, x.jsxs)(`div`, {
                    children: [(0, x.jsx)(`div`, {
                        style: {
                            fontSize: 22,
                            fontWeight: 800
                        },
                        children: M.totalViews
                    }), (0, x.jsxs)(`div`, {
                        style: {
                            fontSize: 11.5,
                            color: `var(--ink-muted)`
                        },
                        children: [`Total views · `, M.landingViews, ` landing`]
                    })]
                }), (0, x.jsxs)(`div`, {
                    children: [(0, x.jsxs)(`div`, {
                        style: {
                            fontSize: 22,
                            fontWeight: 800
                        },
                        children: [M.viewToApplyRate, `%`]
                    }), (0, x.jsxs)(`div`, {
                        style: {
                            fontSize: 11.5,
                            color: `var(--ink-muted)`
                        },
                        children: [`View→apply (`, M.careersApplies, ` applied)`]
                    })]
                }), (0, x.jsxs)(`div`, {
                    children: [(0, x.jsx)(`div`, {
                        style: {
                            fontSize: 11.5,
                            color: `var(--ink-muted)`,
                            marginBottom: 4
                        },
                        children: `By source`
                    }), M.viewsBySource.slice(0, 4).map(e => (0, x.jsxs)(`div`, {
                        style: {
                            fontSize: 12,
                            display: `flex`,
                            justifyContent: `space-between`
                        },
                        children: [(0, x.jsx)(`span`, {
                            style: {
                                textTransform: `capitalize`
                            },
                            children: e.source
                        }), (0, x.jsx)(`b`, {
                            children: e.views
                        })]
                    }, e.source))]
                }), M.viewsByJob.length > 0 ? (0, x.jsxs)(`div`, {
                    style: {
                        gridColumn: `1/-1`
                    },
                    children: [(0, x.jsx)(`div`, {
                        style: {
                            fontSize: 11.5,
                            color: `var(--ink-muted)`,
                            margin: `4px 0`
                        },
                        children: `Most-viewed roles`
                    }), M.viewsByJob.slice(0, 5).map(e => (0, x.jsxs)(`div`, {
                        style: {
                            fontSize: 12,
                            display: `flex`,
                            justifyContent: `space-between`,
                            padding: `2px 0`
                        },
                        children: [(0, x.jsx)(`span`, {
                            children: e.title
                        }), (0, x.jsxs)(`b`, {
                            children: [e.views, ` views`]
                        })]
                    }, e.jobId))]
                }) : null]
            })
        }), (0, x.jsx)(C, {
            open: P,
            onClose: () => F(!1),
            careersUrl: Q,
            onCopyLink: () => $(Q, `Careers link copied`)
        })]
    })
}
var E = () => (0, x.jsx)(T, {});
export {
    E as component
};