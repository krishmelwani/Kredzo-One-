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
    t as i
} from "./react-dom-rMUovVdx.js";
import {
    p as a,
    t as o
} from "./useQuery-DNYBQ5CA.js";
import {
    t as s
} from "./useMutation-BkznPyBG.js";
import {
    t as c
} from "./useAuth-DkEkuI-s.js";
import {
    t as l
} from "./Modal-C3p2NS52.js";
import {
    _ as u,
    d,
    f,
    g as p,
    h as m,
    i as h,
    l as g,
    m as _,
    o as v,
    r as y,
    s as b
} from "./schemas-0EXweDvc.js";
import {
    t as x
} from "./useDebounce-DbuPVcLN.js";
import "./currency-BLViWuUd.js";
var S = e(t(), 1),
    C = n();

function w({
    message: e = `No records found.`
}) {
    return (0, C.jsxs)(`div`, {
        className: `p2-empty`,
        "data-component": `table-empty`,
        children: [(0, C.jsx)(`div`, {
            className: `p2-empty-icon`,
            children: (0, C.jsxs)(`svg`, {
                fill: `none`,
                stroke: `currentColor`,
                strokeWidth: `1.5`,
                viewBox: `0 0 24 24`,
                width: `40`,
                height: `40`,
                children: [(0, C.jsx)(`path`, {
                    d: `M4 4h16v16H4z`,
                    opacity: `.2`
                }), (0, C.jsx)(`path`, {
                    d: `M8 12h8M12 8v8`
                })]
            })
        }), (0, C.jsx)(`div`, {
            className: `p2-empty-text`,
            children: e
        })]
    })
}

function T({
    rows: e = 5,
    cols: t = 4
}) {
    return (0, C.jsxs)(`div`, {
        className: `p2-tbl`,
        "data-component": `table-skeleton`,
        children: [(0, C.jsx)(`div`, {
            className: `tbl-hd`,
            children: Array.from({
                length: t
            }).map((e, t) => (0, C.jsx)(`div`, {
                className: `tbl-th`,
                style: {
                    opacity: .5
                },
                children: (0, C.jsx)(`div`, {
                    style: {
                        height: 12,
                        width: `${60+t*20}px`,
                        background: `var(--ink-faint)`,
                        borderRadius: 4
                    }
                })
            }, t))
        }), Array.from({
            length: e
        }).map((e, n) => (0, C.jsx)(`div`, {
            className: `tbl-row`,
            children: Array.from({
                length: t
            }).map((e, t) => (0, C.jsx)(`div`, {
                className: `tbl-td`,
                children: (0, C.jsx)(`div`, {
                    style: {
                        height: 14,
                        width: `${50+(n+t)*15}px`,
                        background: `var(--ink-faint)`,
                        borderRadius: 4,
                        opacity: .4 + n * .1
                    }
                })
            }, t))
        }, n))]
    })
}

function E() {
    return (0, C.jsx)(`div`, {
        style: {
            display: `flex`,
            alignItems: `center`,
            justifyContent: `center`,
            padding: 60
        },
        children: (0, C.jsx)(`div`, {
            style: {
                width: 32,
                height: 32,
                border: `3px solid var(--ink-faint)`,
                borderTopColor: `var(--accent)`,
                borderRadius: `50%`,
                animation: `spin 0.8s linear infinite`
            }
        })
    })
}
var D = `/kapi/v1/compliance`;

function O() {
    let e = document.cookie.match(/(?:^|;\s*)csrftoken=([^;]+)/);
    return e ? decodeURIComponent(e[1]) : ``
}
var k = class extends Error {
    status;
    code;
    body;
    constructor(e, t, n, r) {
        super(e), this.name = `StatutoryApiError`, this.status = t, this.body = n, this.code = r
    }
};
async function A(e, t) {
    let n = await fetch(`${D}${e}`, {
            credentials: `include`,
            headers: {
                Accept: `application/json`
            }
        }),
        r = await n.json().catch(() => ({}));
    if (!n.ok) throw new k(r ? .error ? .message || `GET ${e} → ${n.status}`, n.status, r, r ? .error ? .code);
    return t.parse(r.data)
}
async function j(e, t, n, r) {
    let i = await fetch(`${D}${t}`, {
            method: e,
            credentials: `include`,
            headers: {
                "Content-Type": `application/json`,
                "X-CSRFToken": O(),
                Accept: `application/json`
            },
            body: n == null ? void 0 : JSON.stringify(n)
        }),
        a = await i.json().catch(() => ({}));
    if (!i.ok) throw new k(a ? .error ? .message || `${e} ${t} → ${i.status}`, i.status, a, a ? .error ? .code);
    return r.parse(a.data)
}
async function M(e) {
    let t = await fetch(`${D}${e}`, {
        credentials: `include`
    });
    if (!t.ok) {
        let n = await t.json().catch(() => ({}));
        throw new k(n ? .error ? .message || `GET ${e} → ${t.status}`, t.status, n, n ? .error ? .code)
    }
    return t.blob()
}
async function N(e, t) {
    let n = await fetch(`${D}/documents/${e}/render/?run=${t}`, {
        credentials: `include`,
        headers: {
            Accept: `application/pdf,application/json`
        }
    });
    if (!n.ok) {
        let t = await n.json().catch(() => ({}));
        throw new k(t ? .error ? .message || `GET render ${e} → ${n.status}`, n.status, t, t ? .error ? .code)
    }
    return n.blob()
}
var P = f({
        id: d(),
        title: m(),
        city: m(),
        state_code: m().nullable(),
        raw_state: m(),
        is_reg_office: b(),
        is_corp_office: b(),
        is_branch: b(),
        headcount: d().int().nullish()
    }),
    F = f({
        headcount: d().int(),
        state_codes: v(m()),
        establishment_count: d().int(),
        scope_incomplete: b(),
        unmatched_states: v(m()),
        establishments: v(P),
        establishment_basis: m(),
        headcount_unassigned: d().int().nullish()
    }),
    I = f({
        simulated: g(!0),
        state_codes: v(m()),
        headcount: d().int()
    }),
    L = f({
        due: m(),
        klc_id: m(),
        rev: d().int(),
        form_number: m(),
        title: m(),
        artifact_class: m(),
        frequency: m(),
        jurisdiction: m(),
        authority: m(),
        legal_review: m()
    }),
    R = f({
        type: m(),
        severity: y([`critical`, `info`]),
        message: m()
    }),
    z = f({
        klc_id: m(),
        title: m(),
        artifact_class: m(),
        jurisdiction_level: m(),
        state_code: m().nullable(),
        jurisdiction_text: m(),
        regime: m(),
        act_name: m(),
        form_number: m(),
        frequency_text: m(),
        due_trigger: m(),
        authority: m(),
        applicability_text: m(),
        min_employees: d().int().nullable(),
        max_employees: d().int().nullable(),
        data_source: m(),
        confidence: m(),
        phase: m(),
        research_status: m(),
        legal_review: m(),
        build_status: m()
    }),
    B = z.extend({
        applicable: b(),
        has_definition: b()
    }),
    V = f({
        catalog_count: d().int(),
        definition_count: d().int(),
        legal_approved: d().int()
    }),
    H = f({
        scope: F,
        kpis: f({
            applicable: d().int(),
            catalog_total: d().int(),
            renderable_now: d().int(),
            due_next_30_days: d().int()
        }),
        by_class: _(m(), d().int()),
        by_regime: _(m(), d().int()),
        due_next: v(L),
        alerts: v(R),
        health: y([`attention`, `computed_ok`]),
        scope_incomplete: b(),
        content_pipeline: V.nullish()
    }),
    U = f({
        scope: p([F, I]),
        alerts: v(R),
        obligations: v(L)
    }),
    W = f({
        periods: v(f({
            period: m(),
            month: d().int(),
            year: d().int(),
            run_id: d().int()
        }))
    }),
    G = f({
        klc_id: m(),
        rev: d().int(),
        form_number: m(),
        title: m(),
        artifact_class: m(),
        jurisdiction: m(),
        frequency: m(),
        due_rule: m().nullable(),
        legal_review: m(),
        research_status: m(),
        template: m(),
        renderable: b(),
        filing_status: m().nullish(),
        run_count: d().int().nullish().transform(e => e ? ? 0),
        last_rendered_at: m().nullish(),
        slip_count: d().int().nullish()
    }),
    K = f({
        uu: m(),
        run_id: d().int(),
        period: m(),
        status: y([`queued`, `running`, `completed`, `error`]),
        total_count: d().int(),
        processed_count: d().int(),
        generated_count: d().int(),
        blocked_count: d().int(),
        pending_count: d().int(),
        data_gap_count: d().int(),
        error_count: d().int(),
        detail: u().nullish(),
        created_at: m().nullable(),
        updated_at: m().nullable()
    }),
    q = f({
        scope: F,
        alerts: v(R),
        documents: v(G),
        latest_batch: K.nullish(),
        payroll_run: f({
            id: d().int()
        }).nullish()
    }),
    ee = f({
        uu: m(),
        run_id: d().int(),
        rev: d().int().nullable(),
        generated_at: m().nullable(),
        status: m(),
        slip_count: d().int().nullable(),
        failure_count: d().int(),
        download_available: b()
    }),
    te = f({
        klc_id: m(),
        runs: v(ee)
    }),
    ne = f({
        employee_id: d().optional(),
        establishment_id: d().optional(),
        field: m(),
        rule: m(),
        actual: p([d(), h()])
    }),
    re = f({
        by_phase: _(m(), d().int()),
        by_confidence: _(m(), d().int()),
        by_legal_review: _(m(), d().int())
    }),
    ie = f({
        value: m(),
        label: m(),
        count: d().int()
    }),
    ae = f({
        state: v(ie),
        class: v(ie),
        regime: v(ie)
    }),
    oe = f({
        scope: F,
        alerts: v(R),
        total: d().int(),
        page: d().int(),
        page_size: d().int(),
        aggregates: re.nullish(),
        facets: ae.nullish(),
        artifacts: v(B)
    }),
    se = f({
        artifact: z,
        revisions: v(f({
            rev: d().int(),
            effective_from: m(),
            effective_to: m().nullable(),
            legal_review: m(),
            research_status: m(),
            frequency: m(),
            due_rule: m().nullable()
        }))
    }),
    ce = f({
        jurisdiction: m(),
        artifact_count: d().int(),
        regimes: _(m(), d().int()),
        pt_levied: b(),
        lwf_operative: b()
    }),
    le = f({
        scope: F,
        alerts: v(R),
        states: _(m(), ce)
    }),
    ue = f({
        klc_id: m(),
        rev: d().int(),
        legal_review: m(),
        research_status: m(),
        frequency: m(),
        state_code: m().nullable(),
        level: m(),
        effective_from: m(),
        form_number: m().nullish(),
        title: m().nullish(),
        template: m().nullish()
    }),
    de = f({
        catalog_count: d().int(),
        definition_count: d().int(),
        definitions: v(ue),
        by_legal_review: _(m(), d().int()),
        by_research_status: _(m(), d().int()),
        dictionary: f({
            version: d().int(),
            available: v(m()),
            gaps: v(f({
                path: m(),
                reason: m()
            })),
            provisional: v(f({
                path: m(),
                source: m()
            }))
        }),
        renderer_templates: v(m())
    });

function fe(e) {
    let t = new URLSearchParams({
        applicable: String(e.applicableOnly)
    });
    for (let n of e.state ? ? []) t.append(`state`, n);
    for (let n of e.artifactClass ? ? []) t.append(`class`, n);
    for (let n of e.regime ? ? []) t.append(`regime`, n);
    return e.q && t.set(`q`, e.q), t
}

function J(e) {
    let t = fe(e);
    return t.set(`page`, String(e.page)), t.set(`page_size`, String(e.pageSize)), o({
        queryKey: [`statutory`, `artifacts`, e],
        queryFn: () => A(`/artifacts/?${t.toString()}`, oe),
        staleTime: 60 * 1e3
    })
}

function pe(e) {
    return M(`/artifacts/export/?${fe(e).toString()}`)
}

function me(e) {
    return o({
        queryKey: [`statutory`, `artifact-detail`, e],
        queryFn: () => A(`/artifacts/${e}/`, se),
        enabled: !!e
    })
}

function he() {
    return o({
        queryKey: [`statutory`, `overview`],
        queryFn: () => A(`/overview/`, H),
        staleTime: 60 * 1e3
    })
}

function Y({
    title: e,
    action: t,
    children: n,
    compact: r = !1
}) {
    return (0, C.jsxs)(`div`, {
        className: `ce-card`,
        style: r ? {
            marginBottom: 0
        } : void 0,
        children: [e && (0, C.jsxs)(`div`, {
            className: `ce-card-title`,
            children: [(0, C.jsx)(`span`, {
                children: e
            }), t]
        }), n]
    })
}

function ge({
    status: e
}) {
    return e === `Generated` || e === `Filed` ? (0, C.jsx)(`span`, {
        className: `chip cp`,
        children: e
    }) : e === `Blocked` || e === `Overdue` ? (0, C.jsx)(`span`, {
        className: `chip ca`,
        children: e
    }) : e === `Due` ? (0, C.jsx)(`span`, {
        className: `chip ci`,
        children: `Due`
    }) : (0, C.jsx)(`span`, {
        className: `chip cl`,
        children: e
    })
}

function _e({
    confidence: e
}) {
    return e === `High` ? (0, C.jsx)(`span`, {
        className: `chip cp`,
        children: `High`
    }) : e === `Medium` ? (0, C.jsx)(`span`, {
        className: `chip cl`,
        children: `Medium`
    }) : (0, C.jsx)(`span`, {
        className: `chip ca`,
        title: `TBV — research placeholder from secondary sources, not verified fact`,
        children: `Low · TBV`
    })
}

function ve({
    phase: e
}) {
    let t = typeof e == `string` ? parseInt(e.replace(/\D/g, ``), 10) || 0 : e;
    return (0, C.jsxs)(`span`, {
        className: `chip ${t<=1?`ci`:`cl`}`,
        style: {
            padding: `1px 8px`
        },
        children: [`P`, t]
    })
}

function X({
    icon: e,
    label: t,
    value: n
}) {
    return (0, C.jsxs)(`div`, {
        className: `ce-fact`,
        children: [(0, C.jsx)(`div`, {
            className: `ic`,
            children: e
        }), (0, C.jsxs)(`div`, {
            style: {
                flex: 1
            },
            children: [(0, C.jsx)(`div`, {
                className: `l`,
                children: t
            }), (0, C.jsx)(`div`, {
                className: `v`,
                children: n
            })]
        })]
    })
}

function Z({
    tone: e = `default`,
    icon: t,
    children: n
}) {
    return (0, C.jsxs)(`div`, {
        className: e === "default" ? `ce-note` : `ce-note ${e}`,
        children: [t, ` `, (0, C.jsx)(`span`, {
            children: n
        })]
    })
}

function ye({
    context: e = `filing`
}) {
    return (0, C.jsxs)(Z, {
        tone: `default`,
        icon: `⚖️`,
        children: [(0, C.jsx)(`b`, {
            children: `Verify before filing.`
        }), ` `, e === `filing` ? `Documents are generated from your payroll data against versioned form definitions. Kredily applies no internal legal-review gate — please have a qualified compliance expert verify the data and the completed form before you file or submit it to any authority.` : `This catalog is compiled from published sources and carries no internal legal-review gate. Rows marked `, e === `catalog` && (0, C.jsxs)(C.Fragment, {
            children: [(0, C.jsx)(`b`, {
                children: `TBV`
            }), ` are research placeholders from secondary references, not verified fact. Have a qualified compliance expert verify any form before you rely on it for a filing.`]
        })]
    })
}

function Q({
    headers: e,
    children: t,
    scroll: n = !1,
    emptyMessage: r,
    isEmpty: i = !1,
    colSpan: a
}) {
    return (0, C.jsx)(`div`, {
        className: `ce-tbl${n?` scroll`:``}`,
        children: (0, C.jsxs)(`table`, {
            children: [(0, C.jsx)(`thead`, {
                children: (0, C.jsx)(`tr`, {
                    children: e.map((e, t) => (0, C.jsx)(`th`, {
                        children: e
                    }, t))
                })
            }), (0, C.jsx)(`tbody`, {
                children: i ? (0, C.jsx)(`tr`, {
                    children: (0, C.jsx)(`td`, {
                        colSpan: a ? ? e.length,
                        style: {
                            textAlign: `center`,
                            color: `var(--ink-subtle)`,
                            padding: 16
                        },
                        children: r ? ? `No records`
                    })
                }) : t
            })]
        })
    })
}

function be({
    steps: e
}) {
    return (0, C.jsx)(`div`, {
        className: `ce-flow`,
        children: e.map((t, n) => (0, C.jsxs)(S.Fragment, {
            children: [(0, C.jsxs)(`div`, {
                className: `st`,
                children: [t.icon, ` `, t.label, (0, C.jsx)(`span`, {
                    children: t.sub
                })]
            }), n < e.length - 1 && (0, C.jsx)(`div`, {
                className: `cn`
            })]
        }, n))
    })
}

function xe({
    segs: e,
    size: t = 140,
    big: n,
    sub: r
}) {
    let i = (t - 16) / 2,
        a = 2 * Math.PI * i,
        o = t / 2,
        s = e.reduce((e, t) => e + t.v, 0) || 1,
        c = 0,
        l = e.map((e, t) => {
            let n = a * (e.v / s),
                r = `${n.toFixed(1)} ${(a-n).toFixed(1)}`,
                l = -c;
            return c += n, (0, C.jsx)(`circle`, {
                cx: o,
                cy: o,
                r: i,
                fill: `none`,
                stroke: e.color,
                strokeWidth: `14`,
                strokeDasharray: r,
                strokeDashoffset: l.toFixed(1)
            }, t)
        }),
        u = t * (String(n).length > 4 ? .16 : .22);
    return (0, C.jsxs)(`svg`, {
        width: t,
        height: t,
        viewBox: `0 0 ${t} ${t}`,
        style: {
            transform: `rotate(-90deg)`
        },
        children: [(0, C.jsx)(`circle`, {
            cx: o,
            cy: o,
            r: i,
            fill: `none`,
            stroke: `rgba(15,18,30,.08)`,
            strokeWidth: `14`
        }), l, (0, C.jsx)(`text`, {
            x: o,
            y: o,
            transform: `rotate(90 ${o} ${o})`,
            textAnchor: `middle`,
            dy: r ? `-0.05em` : `0.35em`,
            style: {
                fontSize: u,
                fontWeight: 800,
                fill: `var(--ink)`
            },
            children: n
        }), r && (0, C.jsx)(`text`, {
            x: o,
            y: o + t * .13,
            transform: `rotate(90 ${o} ${o})`,
            textAnchor: `middle`,
            style: {
                fontSize: t * .09,
                fontWeight: 700,
                fill: `var(--ink-subtle)`
            },
            children: r
        })]
    })
}

function Se({
    pct: e,
    size: t = 74,
    label: n
}) {
    let r = Math.max(0, Math.min(100, Math.round(e))),
        i = (t - 10) / 2,
        a = 2 * Math.PI * i,
        o = a * (1 - r / 100),
        s = t / 2,
        c = r >= 80 ? `var(--success)` : r >= 50 ? `var(--accent)` : `#eab308`;
    return (0, C.jsxs)(`div`, {
        className: `cpx-ringwrap`,
        children: [(0, C.jsxs)(`svg`, {
            width: t,
            height: t,
            viewBox: `0 0 ${t} ${t}`,
            style: {
                transform: `rotate(-90deg)`
            },
            children: [(0, C.jsx)(`circle`, {
                cx: s,
                cy: s,
                r: i,
                fill: `none`,
                stroke: `rgba(15,18,30,.1)`,
                strokeWidth: `8`
            }), (0, C.jsx)(`circle`, {
                cx: s,
                cy: s,
                r: i,
                fill: `none`,
                stroke: c,
                strokeWidth: `8`,
                strokeLinecap: `round`,
                strokeDasharray: a.toFixed(1),
                strokeDashoffset: o.toFixed(1)
            }), (0, C.jsxs)(`text`, {
                x: s,
                y: s,
                transform: `rotate(90 ${s} ${s})`,
                textAnchor: `middle`,
                dy: `0.35em`,
                style: {
                    fontSize: t * .26,
                    fontWeight: 800,
                    fill: `var(--ink)`
                },
                children: [r, `%`]
            })]
        }), n && (0, C.jsx)(`span`, {
            className: `cpx-ring-cap`,
            children: n
        })]
    })
}
var Ce = {
    Register: `#5b5bff`,
    Return: `#7c4dff`,
    Registration: `#22c55e`,
    "Notice / abstract": `#eab308`,
    "Challan / payment": `#06b6d4`,
    "Wage slip / letter": `#ec4899`
};

function we(e) {
    return new Date(e + `T00:00:00`).toLocaleDateString(`en-IN`, {
        day: `2-digit`,
        month: `short`
    })
}

function Te({
    onNavigate: e
}) {
    let {
        data: t,
        isLoading: n,
        error: r
    } = he();
    if (n) return (0, C.jsx)(E, {});
    if (r || !t) return (0, C.jsx)(Z, {
        tone: `bad`,
        icon: `⛔`,
        children: `Failed to load overview.`
    });
    let {
        scope: i,
        kpis: a,
        by_class: o,
        due_next: s,
        alerts: c,
        health: l
    } = t, u = a.applicable > 0 ? Math.round(a.renderable_now / a.applicable * 100) : 0, d = Object.entries(o).map(([e, t]) => ({
        v: t,
        color: Ce[e] || `#cbd5e1`
    })), f = new Date().toLocaleDateString(`en-IN`, {
        month: `long`,
        year: `numeric`
    }), p = i.state_codes.filter(e => e !== `IN`);
    return (0, C.jsxs)(C.Fragment, {
        children: [(0, C.jsxs)(`div`, {
            className: `ce-hero`,
            children: [(0, C.jsxs)(`div`, {
                className: `t`,
                children: [(0, C.jsxs)(`h3`, {
                    children: [`Compliance health · `, f]
                }), (0, C.jsxs)(`p`, {
                    children: [a.applicable, ` applicable obligation`, a.applicable === 1 ? `` : `s`, ` across`, ` `, i.establishment_count, ` establishment`, i.establishment_count === 1 ? `` : `s`, ` · your universe:`, ` `, (0, C.jsxs)(`b`, {
                        children: [`Central`, p.length ? ` + ${p.join(` · `)}` : ``]
                    }), ` · `, a.renderable_now, ` renderable now. Every artifact is generated natively from payroll & attendance — no uploads.`]
                }), (0, C.jsxs)(`div`, {
                    style: {
                        display: `flex`,
                        gap: 8,
                        flexWrap: `wrap`,
                        marginTop: 10
                    },
                    children: [(0, C.jsx)(`button`, {
                        className: `btn bp bsm`,
                        type: `button`,
                        onClick: () => e(`calendar`),
                        children: `Open calendar`
                    }), (0, C.jsx)(`button`, {
                        className: `btn bs bsm`,
                        type: `button`,
                        onClick: () => e(`documents`),
                        children: `This period's documents`
                    })]
                })]
            }), (0, C.jsx)(`div`, {
                children: (0, C.jsx)(Se, {
                    pct: u,
                    size: 110,
                    label: `Renderable coverage`
                })
            })]
        }), (0, C.jsxs)(`div`, {
            className: `ce-kpis`,
            children: [(0, C.jsxs)(`div`, {
                className: `ce-kpi`,
                children: [(0, C.jsx)(`div`, {
                    className: `l`,
                    children: `Applicable to you`
                }), (0, C.jsx)(`div`, {
                    className: `v`,
                    children: a.applicable
                }), (0, C.jsxs)(`div`, {
                    className: `s`,
                    children: [`of `, a.catalog_total, ` tracked`]
                })]
            }), (0, C.jsxs)(`div`, {
                className: `ce-kpi`,
                children: [(0, C.jsx)(`div`, {
                    className: `l`,
                    children: `Renderable now`
                }), (0, C.jsx)(`div`, {
                    className: `v`,
                    children: a.renderable_now
                }), (0, C.jsx)(`div`, {
                    className: `s`,
                    children: `effective definition on file`
                })]
            }), (0, C.jsxs)(`div`, {
                className: `ce-kpi`,
                children: [(0, C.jsx)(`div`, {
                    className: `l`,
                    children: `Due next 30 days`
                }), (0, C.jsx)(`div`, {
                    className: `v`,
                    children: a.due_next_30_days
                }), (0, C.jsx)(`div`, {
                    className: `s`,
                    children: s[0] ? `next: ${s[0].form_number}` : `nothing pending`
                })]
            }), (0, C.jsxs)(`div`, {
                className: `ce-kpi`,
                children: [(0, C.jsx)(`div`, {
                    className: `l`,
                    children: `Establishments`
                }), (0, C.jsx)(`div`, {
                    className: `v`,
                    children: i.establishment_count
                }), (0, C.jsxs)(`div`, {
                    className: `s`,
                    children: [i.headcount, ` employees in scope`]
                })]
            })]
        }), (0, C.jsxs)(`div`, {
            className: `ce-grid`,
            children: [(0, C.jsxs)(`div`, {
                children: [(0, C.jsx)(Y, {
                    title: `DUE NEXT`,
                    action: (0, C.jsx)(`span`, {
                        style: {
                            marginLeft: `auto`
                        },
                        children: (0, C.jsx)(`button`, {
                            className: `btn bs bxs`,
                            type: `button`,
                            onClick: () => e(`calendar`),
                            children: `Full calendar →`
                        })
                    }),
                    children: (0, C.jsx)(Q, {
                        headers: [`Due`, `Artifact`, `Jurisdiction`, `Authority`, ``],
                        isEmpty: s.length === 0,
                        emptyMessage: `Nothing due in the next 30 days`,
                        colSpan: 5,
                        children: s.map(t => (0, C.jsxs)(`tr`, {
                            children: [(0, C.jsx)(`td`, {
                                style: {
                                    fontWeight: 800,
                                    whiteSpace: `nowrap`
                                },
                                children: we(t.due)
                            }), (0, C.jsxs)(`td`, {
                                children: [(0, C.jsx)(`b`, {
                                    children: t.form_number
                                }), ` · `, t.title]
                            }), (0, C.jsx)(`td`, {
                                children: t.jurisdiction
                            }), (0, C.jsx)(`td`, {
                                style: {
                                    fontSize: 12,
                                    color: `var(--ink-muted)`
                                },
                                children: t.authority
                            }), (0, C.jsx)(`td`, {
                                style: {
                                    textAlign: `right`,
                                    whiteSpace: `nowrap`
                                },
                                children: (0, C.jsx)(`button`, {
                                    className: `btn bs bxs`,
                                    type: `button`,
                                    onClick: () => e(`documents`),
                                    children: `Open →`
                                })
                            })]
                        }, `${t.klc_id}-${t.due}`))
                    })
                }), (0, C.jsxs)(Y, {
                    title: `ALERTS`,
                    children: [c.length === 0 ? (0, C.jsx)(Z, {
                        tone: `info`,
                        icon: `✅`,
                        children: `No data-quality alerts — scope is complete.`
                    }) : c.map((e, t) => (0, C.jsx)(Z, {
                        tone: e.severity === `critical` ? `bad` : `info`,
                        icon: e.severity === `critical` ? `⛔` : `ℹ️`,
                        children: e.message
                    }, t)), l === `attention` && c.length === 0 && (0, C.jsx)(Z, {
                        tone: `info`,
                        icon: `⚠️`,
                        children: `Health flagged for attention — see the Documents screen for computed eligibility detail.`
                    })]
                })]
            }), (0, C.jsxs)(`div`, {
                children: [(0, C.jsxs)(Y, {
                    title: `APPLICABLE TO YOU · BY CLASS`,
                    children: [(0, C.jsx)(`div`, {
                        style: {
                            display: `flex`,
                            justifyContent: `center`,
                            marginBottom: 8
                        },
                        children: (0, C.jsx)(xe, {
                            segs: d,
                            size: 150,
                            big: String(a.applicable),
                            sub: `apply to you`
                        })
                    }), (0, C.jsx)(`div`, {
                        className: `cpx-legend`,
                        children: Object.entries(o).sort((e, t) => t[1] - e[1]).map(([e, t]) => (0, C.jsxs)(`span`, {
                            children: [(0, C.jsx)(`i`, {
                                style: {
                                    background: Ce[e] || `#cbd5e1`
                                }
                            }), e, ` · `, (0, C.jsx)(`b`, {
                                children: t
                            })]
                        }, e))
                    })]
                }), (0, C.jsxs)(Y, {
                    title: `CONTENT PIPELINE`,
                    children: [t.content_pipeline ? (0, C.jsxs)(C.Fragment, {
                        children: [(0, C.jsx)(X, {
                            icon: `📚`,
                            label: `Artifacts tracked`,
                            value: String(t.content_pipeline.catalog_count)
                        }), (0, C.jsx)(X, {
                            icon: `🧾`,
                            label: `Definitions drafted`,
                            value: String(t.content_pipeline.definition_count)
                        }), (0, C.jsx)(X, {
                            icon: `⚖️`,
                            label: `Legal-approved`,
                            value: String(t.content_pipeline.legal_approved)
                        })]
                    }) : (0, C.jsx)(w, {
                        message: `Content pipeline stats are not reported by this server build`
                    }), (0, C.jsx)(`button`, {
                        className: `btn bs bsm`,
                        style: {
                            marginTop: 10
                        },
                        type: `button`,
                        onClick: () => e(`engine`),
                        children: `Engine console →`
                    })]
                }), (0, C.jsxs)(Y, {
                    title: `YOUR ESTABLISHMENTS`,
                    children: [i.establishments.length === 0 ? (0, C.jsx)(w, {
                        message: `No establishments on file`
                    }) : i.establishments.map(e => (0, C.jsx)(X, {
                        icon: `🏢`,
                        label: e.raw_state || `No state on file`,
                        value: e.title || e.city
                    }, e.id)), (0, C.jsx)(`button`, {
                        className: `btn bs bsm`,
                        style: {
                            marginTop: 10
                        },
                        type: `button`,
                        onClick: () => e(`regime`),
                        children: `Open regime map →`
                    })]
                })]
            })]
        })]
    })
}

function Ee(e, t, n) {
    let r = new URLSearchParams({
        month: e,
        months: String(t)
    });
    return n && (r.set(`states`, n.states.join(`,`)), r.set(`headcount`, String(n.headcount))), o({
        queryKey: [`statutory`, `calendar`, e, t, n],
        queryFn: () => A(`/calendar/?${r.toString()}`, U),
        staleTime: 60 * 1e3
    })
}
var De = [`Sun`, `Mon`, `Tue`, `Wed`, `Thu`, `Fri`, `Sat`];

function Oe(e) {
    let t = new Date;
    return t.setDate(1), t.setMonth(t.getMonth() + e), `${t.getFullYear()}-${String(t.getMonth()+1).padStart(2,`0`)}`
}

function ke(e) {
    let t = new Date;
    return t.setHours(0, 0, 0, 0), new Date(e + `T00:00:00`) < t
}

function Ae() {
    let [e, t] = (0, S.useState)(0), [n, r] = (0, S.useState)(null), [i, a] = (0, S.useState)(!1), [o, s] = (0, S.useState)(``), [c, l] = (0, S.useState)(``), [u, d] = (0, S.useState)(null), f = Oe(e), {
        data: p,
        isLoading: m,
        error: h
    } = Ee(f, 1, u), g = (0, S.useMemo)(() => new Date(`${f}-01T00:00:00`).toLocaleDateString(`en-IN`, {
        month: `long`,
        year: `numeric`
    }), [f]);
    if (m) return (0, C.jsx)(E, {});
    if (h || !p) return (0, C.jsx)(Z, {
        tone: `bad`,
        icon: `⛔`,
        children: `Failed to load the calendar.`
    });
    let _ = p.obligations,
        v = _.filter(e => ke(e.due)).length,
        y = _.length - v,
        b = {};
    _.forEach(e => {
        let t = new Date(e.due + `T00:00:00`).getDate();
        (b[t] = b[t] || []).push(e)
    });
    let x = new Date(`${f}-01T00:00:00`),
        w = x.getDay(),
        T = new Date(x.getFullYear(), x.getMonth() + 1, 0).getDate(),
        D = new Date,
        O = D.getFullYear() === x.getFullYear() && D.getMonth() === x.getMonth(),
        k = n ? _.filter(e => new Date(e.due + `T00:00:00`).getDate() === n) : _;

    function A() {
        let e = o.split(`,`).map(e => e.trim().toUpperCase()).filter(Boolean),
            t = parseInt(c, 10);
        e.length && !Number.isNaN(t) && t >= 0 && d({
            states: e,
            headcount: t
        })
    }

    function j() {
        d(null), s(``), l(``), a(!1)
    }
    return (0, C.jsxs)(C.Fragment, {
        children: [(0, C.jsxs)(`div`, {
            style: {
                display: `flex`,
                alignItems: `center`,
                gap: 14,
                flexWrap: `wrap`,
                marginBottom: 12
            },
            children: [(0, C.jsxs)(`div`, {
                className: `ce-mnav`,
                children: [(0, C.jsx)(`button`, {
                    type: `button`,
                    onClick: () => t(e => e - 1),
                    children: `‹`
                }), (0, C.jsx)(`b`, {
                    children: g
                }), (0, C.jsx)(`button`, {
                    type: `button`,
                    onClick: () => t(e => e + 1),
                    children: `›`
                })]
            }), (0, C.jsxs)(`span`, {
                className: `chip ci`,
                children: [_.length, ` obligations`]
            }), (0, C.jsxs)(`span`, {
                className: `chip cl`,
                children: [y, ` upcoming`]
            }), v > 0 && (0, C.jsxs)(`span`, {
                className: `chip ca`,
                children: [v, ` overdue`]
            }), (0, C.jsxs)(`span`, {
                style: {
                    marginLeft: `auto`
                },
                className: `ce-muted`,
                children: [`Due dates derive from each definition's `, (0, C.jsx)(`span`, {
                    className: `ce-code`,
                    children: `due_rule`
                })]
            }), (0, C.jsx)(`button`, {
                className: `btn bs bsm`,
                type: `button`,
                onClick: () => a(e => !e),
                children: u ? `Simulating: ${u.states.join(`,`)} · ${u.headcount}` : `Simulate scope`
            })]
        }), i && (0, C.jsx)(Y, {
            title: `SCOPE SIMULATOR`,
            children: (0, C.jsxs)(`div`, {
                style: {
                    display: `flex`,
                    gap: 8,
                    flexWrap: `wrap`,
                    alignItems: `center`
                },
                children: [(0, C.jsx)(`input`, {
                    className: `f-select`,
                    style: {
                        height: 32,
                        fontSize: 12
                    },
                    placeholder: `State codes, e.g. KA,MH`,
                    value: o,
                    onChange: e => s(e.target.value)
                }), (0, C.jsx)(`input`, {
                    className: `f-select`,
                    style: {
                        height: 32,
                        fontSize: 12,
                        width: 100
                    },
                    type: `number`,
                    placeholder: `Headcount`,
                    value: c,
                    onChange: e => l(e.target.value)
                }), (0, C.jsx)(`button`, {
                    className: `btn bp bsm`,
                    type: `button`,
                    onClick: A,
                    children: `Apply`
                }), u && (0, C.jsx)(`button`, {
                    className: `btn bs bsm`,
                    type: `button`,
                    onClick: j,
                    children: `Clear`
                })]
            })
        }), (0, C.jsxs)(`div`, {
            className: `ce-grid`,
            children: [(0, C.jsx)(Y, {
                compact: !0,
                title: `OBLIGATIONS · ${g.toUpperCase()}${n?` · DAY ${n}`:``}`,
                action: n ? (0, C.jsx)(`button`, {
                    className: `btn bs bxs`,
                    style: {
                        marginLeft: 8
                    },
                    type: `button`,
                    onClick: () => r(null),
                    children: `Clear`
                }) : void 0,
                children: (0, C.jsx)(Q, {
                    scroll: !0,
                    headers: [`Due`, `Artifact`, `Jurisdiction`, `Authority / portal`, `Status`],
                    isEmpty: k.length === 0,
                    emptyMessage: `No obligations on this day`,
                    colSpan: 5,
                    children: k.map(e => (0, C.jsxs)(`tr`, {
                        children: [(0, C.jsx)(`td`, {
                            style: {
                                fontWeight: 800,
                                whiteSpace: `nowrap`
                            },
                            children: new Date(e.due + `T00:00:00`).toLocaleDateString(`en-IN`, {
                                day: `2-digit`,
                                month: `short`
                            })
                        }), (0, C.jsxs)(`td`, {
                            children: [(0, C.jsx)(`b`, {
                                children: e.form_number
                            }), ` · `, e.title, (0, C.jsx)(`div`, {
                                style: {
                                    fontSize: 11,
                                    color: `var(--ink-subtle)`
                                },
                                children: e.klc_id
                            })]
                        }), (0, C.jsx)(`td`, {
                            children: e.jurisdiction
                        }), (0, C.jsx)(`td`, {
                            style: {
                                fontSize: 12,
                                color: `var(--ink-muted)`
                            },
                            children: e.authority
                        }), (0, C.jsx)(`td`, {
                            children: ke(e.due) ? (0, C.jsx)(`span`, {
                                className: `chip ca`,
                                children: `Overdue`
                            }) : (0, C.jsx)(`span`, {
                                className: `chip ci`,
                                children: `Upcoming`
                            })
                        })]
                    }, `${e.klc_id}-${e.due}`))
                })
            }), (0, C.jsxs)(Y, {
                compact: !0,
                title: `MONTH GRID`,
                children: [(0, C.jsxs)(`div`, {
                    className: `ce-cal`,
                    children: [De.map(e => (0, C.jsx)(`div`, {
                        className: `dow`,
                        children: e
                    }, e)), Array.from({
                        length: w
                    }).map((e, t) => (0, C.jsx)(`div`, {
                        className: `ce-day blank`
                    }, `b${t}`)), Array.from({
                        length: T
                    }).map((e, t) => {
                        let i = t + 1,
                            a = b[i] || [];
                        return (0, C.jsxs)(`div`, {
                            className: `ce-day${O&&i===D.getDate()?` today`:``}${n===i?` sel`:``}`,
                            onClick: () => r(n === i ? null : i),
                            title: a.length ? `${a.length} obligation(s)` : ``,
                            children: [(0, C.jsx)(`span`, {
                                className: `n`,
                                children: i
                            }), (0, C.jsx)(`span`, {
                                className: `dots`,
                                children: a.slice(0, 4).map((e, t) => (0, C.jsx)(`i`, {
                                    className: ke(e.due) ? `ovr` : `due`
                                }, t))
                            })]
                        }, i)
                    })]
                }), (0, C.jsxs)(`div`, {
                    style: {
                        display: `flex`,
                        gap: 12,
                        fontSize: 11,
                        color: `var(--ink-muted)`,
                        marginTop: 6
                    },
                    children: [(0, C.jsxs)(`span`, {
                        children: [`● `, (0, C.jsx)(`span`, {
                            style: {
                                color: `#5b5bff`
                            },
                            children: `upcoming`
                        })]
                    }), (0, C.jsxs)(`span`, {
                        children: [`● `, (0, C.jsx)(`span`, {
                            style: {
                                color: `#ef4444`
                            },
                            children: `overdue`
                        })]
                    })]
                }), (0, C.jsx)(Z, {
                    tone: `info`,
                    icon: `📅`,
                    children: `Obligations switch on/off automatically as headcount & wage thresholds change — the calendar engine re-evaluates applicability live.`
                })]
            })]
        })]
    })
}

function je() {
    return o({
        queryKey: [`statutory`, `document-periods`],
        queryFn: () => A(`/documents/periods/`, W),
        staleTime: 60 * 1e3
    })
}

function Me(e) {
    return o({
        queryKey: [`statutory`, `documents`, e],
        queryFn: () => A(`/documents/?period=${e}`, q),
        enabled: !!e,
        staleTime: 60 * 1e3
    })
}

function Ne() {
    return s({
        mutationFn: ({
            runId: e
        }) => j(`POST`, `/documents/generate-all/`, {
            run: e
        }, K)
    })
}

function Pe(e) {
    return o({
        queryKey: [`statutory`, `generation-batch`, e],
        queryFn: () => A(`/documents/batches/${e}/`, K),
        enabled: !!e,
        refetchInterval: e => {
            let t = e.state.data ? .status;
            return t === `queued` || t === `running` ? 2e3 : !1
        }
    })
}

function Fe(e, t) {
    return o({
        queryKey: [`statutory`, `document-history`, e, t],
        queryFn: () => A(`/documents/${e}/history/?period=${t}`, te),
        enabled: !!e,
        staleTime: 30 * 1e3
    })
}

function Ie(e) {
    return `/kapi/v1/compliance/documents/runs/${e}/download/`
}

function Le(e) {
    return `/kapi/v1/compliance/documents/pack/?period=${encodeURIComponent(e)}`
}

function Re() {
    return s({
        mutationFn: async ({
            klcId: e,
            runId: t
        }) => {
            try {
                return {
                    kind: `pdf`,
                    blob: await N(e, t),
                    klcId: e
                }
            } catch (e) {
                if (e instanceof k) {
                    if (e.code === `VALIDATION_BLOCKED`) {
                        let t = e.body ? .error ? .details ? .failures;
                        return {
                            kind: `validation_blocked`,
                            failures: ne.array().parse(t ? ? [])
                        }
                    }
                    if (e.code === `DATA_GAP`) return {
                        kind: `data_gap`,
                        message: e.message
                    };
                    if (e.status === 404) return {
                        kind: `not_found`,
                        message: e.message
                    }
                }
                throw e
            }
        }
    })
}

function ze({
    klcId: e,
    onClose: t
}) {
    let n = me(e);
    return (0, C.jsxs)(l, {
        open: !!e,
        onOpenChange: e => !e && t(),
        size: `wide`,
        icon: `🧾`,
        title: e ? `${e} — ${n.data?.artifact.title??`…`}` : ``,
        subtitle: n.data ? `${n.data.artifact.form_number} · ${n.data.artifact.act_name}` : `Repository definition`,
        footer: (0, C.jsx)(`button`, {
            className: `btn bs`,
            type: `button`,
            onClick: t,
            children: `Close`
        }),
        children: [n.isLoading && (0, C.jsx)(E, {}), n.error && (0, C.jsxs)(Z, {
            tone: `bad`,
            icon: `⛔`,
            children: [`Failed to load `, e, `: `, n.error.message]
        }), n.data && (0, C.jsxs)(C.Fragment, {
            children: [(0, C.jsxs)(`div`, {
                style: {
                    fontSize: `12.5px`,
                    lineHeight: 1.7,
                    marginBottom: 10
                },
                children: [(0, C.jsx)(`b`, {
                    children: `Class:`
                }), ` `, n.data.artifact.artifact_class, ` · `, (0, C.jsx)(`b`, {
                    children: `Regime:`
                }), ` `, n.data.artifact.regime, (0, C.jsx)(`br`, {}), (0, C.jsx)(`b`, {
                    children: `Frequency:`
                }), ` `, n.data.artifact.frequency_text, ` · `, (0, C.jsx)(`span`, {
                    className: `ce-code`,
                    children: n.data.artifact.due_trigger
                }), (0, C.jsx)(`br`, {}), (0, C.jsx)(`b`, {
                    children: `Authority:`
                }), ` `, n.data.artifact.authority, (0, C.jsx)(`br`, {}), (0, C.jsx)(`b`, {
                    children: `Applicability:`
                }), ` `, n.data.artifact.applicability_text]
            }), n.data.revisions.length > 0 && (0, C.jsx)(Q, {
                headers: [`Rev`, `Effective`, `Frequency`, `Due rule`, `Research`, `Legal`],
                children: n.data.revisions.map(e => (0, C.jsxs)(`tr`, {
                    children: [(0, C.jsx)(`td`, {
                        children: e.rev
                    }), (0, C.jsxs)(`td`, {
                        style: {
                            fontSize: 12
                        },
                        children: [e.effective_from, ` → `, e.effective_to ? ? `open`]
                    }), (0, C.jsx)(`td`, {
                        style: {
                            fontSize: 12
                        },
                        children: e.frequency
                    }), (0, C.jsx)(`td`, {
                        children: (0, C.jsx)(`span`, {
                            className: `ce-code`,
                            children: e.due_rule ? ? `—`
                        })
                    }), (0, C.jsx)(`td`, {
                        children: (0, C.jsx)(`span`, {
                            className: `chip ci`,
                            children: e.research_status
                        })
                    }), (0, C.jsx)(`td`, {
                        children: (0, C.jsx)(`span`, {
                            className: `chip cl`,
                            children: e.legal_review
                        })
                    })]
                }, e.rev))
            })]
        })]
    })
}
var $ = [`Jan`, `Feb`, `Mar`, `Apr`, `May`, `Jun`, `Jul`, `Aug`, `Sep`, `Oct`, `Nov`, `Dec`],
    Be = {
        generated: `Generated`,
        blocked: `Blocked`,
        pending: `Pending`,
        data_gap: `Data gap`,
        processing: `Processing`,
        error: `Error`
    };

function Ve(e) {
    return e ? Be[e] ? ? e : null
}

function He(e) {
    return e ? new Date(e).toLocaleDateString(`en-IN`, {
        day: `2-digit`,
        month: `short`,
        hour: `2-digit`,
        minute: `2-digit`
    }) : `—`
}

function Ue() {
    let e = je(),
        t = e.data ? .periods ? ? [],
        [n, r] = (0, S.useState)(null),
        [i, o] = (0, S.useState)(!1);
    (0, S.useEffect)(() => {
        t.length && (n && t.some(e => e.month === n.month && e.year === n.year) || r({
            month: t[0].month,
            year: t[0].year
        }))
    }, [t, n]);
    let s = n ? `${n.year}-${String(n.month).padStart(2,`0`)}` : null,
        c = n ? t.findIndex(e => e.month === n.month && e.year === n.year) : -1,
        l = e => {
            let n = t[c - e];
            n && r({
                month: n.month,
                year: n.year
            })
        },
        {
            data: u,
            isLoading: d,
            error: f
        } = Me(s),
        [p, m] = (0, S.useState)(null),
        h = Re(),
        [g, _] = (0, S.useState)(null),
        v = Fe(g ? .klc_id ? ? null, s ? ? ``),
        [y, b] = (0, S.useState)(null),
        x = a(),
        w = (0, S.useRef)(null),
        T = (0, S.useRef)(null),
        [D, O] = (0, S.useState)(null),
        k = e => O(t => ({
            kind: e,
            n: (t ? .n ? ? 0) + 1
        }));
    (0, S.useEffect)(() => {
        D && (D.kind === `render` ? w : T).current ? .scrollIntoView({
            behavior: `smooth`,
            block: `start`
        })
    }, [D]);
    let A = Ne(),
        [j, M] = (0, S.useState)(null),
        N = Pe(j);
    (0, S.useEffect)(() => {
        M(null), A.reset()
    }, [s]);
    let P = u ? .latest_batch ? ? null;
    (0, S.useEffect)(() => {
        !j && P && (P.status === `queued` || P.status === `running`) && M(P.uu)
    }, [j, P]);
    let F = (0, S.useRef)(null),
        I = N.data ? .status ? ? null;
    (0, S.useEffect)(() => {
        I && I !== F.current && (I === `completed` || I === `error`) && (x.invalidateQueries({
            queryKey: [`statutory`, `documents`]
        }), x.invalidateQueries({
            queryKey: [`statutory`, `document-history`]
        })), F.current = I
    }, [I, x]);
    let L = (N.data && N.data.period === s ? N.data : null) ? ? P,
        R = !!L && (L.status === `queued` || L.status === `running`);
    if (e.isLoading) return (0, C.jsx)(E, {});
    if (e.error) return (0, C.jsx)(Z, {
        tone: `bad`,
        icon: `⛔`,
        children: `Failed to load payroll periods.`
    });
    if (!t.length) return (0, C.jsx)(Z, {
        tone: `info`,
        icon: `🗓️`,
        children: `No payroll has been run yet. Compliance documents are generated from payroll data, so a wage period appears here only once its payroll run exists — run payroll first.`
    });
    if (f) return (0, C.jsx)(Z, {
        tone: `bad`,
        icon: `⛔`,
        children: `Failed to load documents.`
    });
    if (!n || !s || d || !u) return (0, C.jsx)(E, {});
    let z = [];
    for (let e of t) {
        let t = z.find(t => t.year === e.year);
        t || (t = {
            year: e.year,
            months: []
        }, z.push(t)), t.months.push(e.month)
    }
    let {
        documents: B
    } = u, V = e => e === `generated` ? `generated` : e === `blocked` || e === `error` ? `blocked` : `pending`, H = e => B.filter(t => V(t.filing_status) === e).length, U = u.payroll_run ? ? null, W = B.find(e => e.template === `per_employee_slip` && e.renderable) ? ? null;

    function G() {
        if (!p || U === null) return;
        let e = p.klc_id,
            t = window.open(``, `_blank`);
        t && (t.document.write(`<title>Generating…</title><body style="margin:0;display:grid;place-items:center;height:100vh;background:#0b0d14;color:#e7e9f0;font:600 15px system-ui">Generating ${e}… <br/><span style="font-weight:400;font-size:12px;opacity:.7">This tab will show the PDF (or close if generation is blocked — see the panel in Kredily).</span></body>`), t.document.close()), h.mutate({
            klcId: e,
            runId: U.id
        }, {
            onSuccess: e => {
                if (e.kind === `pdf`) {
                    let n = URL.createObjectURL(e.blob);
                    t && !t.closed ? t.location.href = n : window.open(n, `_blank`)
                } else t && !t.closed && t.close()
            },
            onError: () => {
                t && !t.closed && t.close()
            },
            onSettled: () => {
                x.invalidateQueries({
                    queryKey: [`statutory`, `documents`, s]
                }), x.invalidateQueries({
                    queryKey: [`statutory`, `document-history`, e, s]
                })
            }
        })
    }

    function K() {
        U === null || A.isPending || R || A.mutate({
            runId: U.id
        }, {
            onSuccess: e => M(e.uu)
        })
    }
    return (0, C.jsxs)(C.Fragment, {
        children: [(0, C.jsxs)(`div`, {
            style: {
                display: `flex`,
                alignItems: `center`,
                gap: 10,
                flexWrap: `wrap`,
                marginBottom: 12
            },
            children: [(0, C.jsx)(`button`, {
                type: `button`,
                className: `btn bs bsm`,
                disabled: c >= t.length - 1,
                onClick: () => l(-1),
                children: `‹ Prev`
            }), (0, C.jsxs)(`span`, {
                style: {
                    position: `relative`
                },
                children: [(0, C.jsxs)(`button`, {
                    type: `button`,
                    className: `btn bs bsm`,
                    onClick: () => o(e => !e),
                    style: {
                        display: `inline-flex`,
                        alignItems: `center`,
                        gap: 5
                    },
                    children: [$[n.month - 1], ` `, n.year, ` `, (0, C.jsx)(`span`, {
                        style: {
                            fontSize: 10,
                            opacity: .7
                        },
                        children: `▾`
                    })]
                }), i && (0, C.jsxs)(C.Fragment, {
                    children: [(0, C.jsx)(`div`, {
                        style: {
                            position: `fixed`,
                            inset: 0,
                            zIndex: 9998
                        },
                        onClick: () => o(!1)
                    }), (0, C.jsx)(`div`, {
                        style: {
                            position: `absolute`,
                            top: `calc(100% + 6px)`,
                            left: 0,
                            width: 270,
                            maxHeight: 320,
                            overflowY: `auto`,
                            background: `#fff`,
                            border: `1px solid rgba(15,18,30,.12)`,
                            borderRadius: 14,
                            boxShadow: `0 18px 50px -12px rgba(15,18,30,.34)`,
                            padding: 10,
                            zIndex: 9999
                        },
                        children: z.map(({
                            year: e,
                            months: t
                        }) => (0, C.jsxs)(`div`, {
                            style: {
                                marginBottom: 6
                            },
                            children: [(0, C.jsx)(`div`, {
                                style: {
                                    fontSize: 10,
                                    fontWeight: 800,
                                    letterSpacing: `.08em`,
                                    color: `var(--ink-muted)`,
                                    padding: `6px 4px 4px`
                                },
                                children: e
                            }), (0, C.jsx)(`div`, {
                                style: {
                                    display: `grid`,
                                    gridTemplateColumns: `repeat(4,1fr)`,
                                    gap: 6
                                },
                                children: t.map(t => {
                                    let i = n.month === t && n.year === e;
                                    return (0, C.jsx)(`button`, {
                                        type: `button`,
                                        onClick: () => {
                                            r({
                                                month: t,
                                                year: e
                                            }), o(!1)
                                        },
                                        style: {
                                            padding: `8px 0`,
                                            borderRadius: 9,
                                            border: `none`,
                                            cursor: `pointer`,
                                            fontSize: 13,
                                            fontWeight: 700,
                                            fontFamily: `inherit`,
                                            background: i ? `var(--accent)` : `rgba(91,91,255,.06)`,
                                            color: i ? `#fff` : `var(--ink)`
                                        },
                                        children: $[t - 1]
                                    }, t)
                                })
                            })]
                        }, e))
                    })]
                })]
            }), (0, C.jsx)(`button`, {
                type: `button`,
                className: `btn bs bsm`,
                disabled: c <= 0,
                onClick: () => l(1),
                children: `Next ›`
            }), (0, C.jsx)(`span`, {
                className: `ce-muted`,
                style: {
                    fontSize: 12
                },
                children: `· wage period`
            }), (0, C.jsxs)(`span`, {
                className: `chip cp`,
                children: [H(`generated`), ` generated`]
            }), (0, C.jsxs)(`span`, {
                className: `chip ca`,
                children: [H(`blocked`), ` blocked`]
            }), (0, C.jsxs)(`span`, {
                className: `chip cl`,
                children: [H(`pending`), ` pending`]
            }), (0, C.jsx)(`span`, {
                style: {
                    marginLeft: `auto`
                },
                children: (0, C.jsx)(`a`, {
                    className: `btn bs bsm`,
                    href: Le(s),
                    "aria-disabled": H(`generated`) === 0,
                    onClick: e => {
                        H(`generated`) === 0 && e.preventDefault()
                    },
                    style: H(`generated`) === 0 ? {
                        pointerEvents: `none`,
                        opacity: .5
                    } : void 0,
                    children: `⬇ Download pack`
                })
            })]
        }), (0, C.jsxs)(Z, {
            tone: `info`,
            icon: `🧩`,
            children: [`Every document below is rendered by a `, (0, C.jsx)(`b`, {
                children: `generic template engine`
            }), ` from its JSON definition — `, (0, C.jsx)(`span`, {
                className: `ce-code`,
                children: `per_employee_slip`
            }), `,`, ` `, (0, C.jsx)(`span`, {
                className: `ce-code`,
                children: `key_value_form`
            }), `. Zero form-specific code; PII is masked via field `, (0, C.jsx)(`span`, {
                className: `ce-code`,
                children: `mask`
            }), ` attributes (Aadhaar always, bank a/c partially).`]
        }), (0, C.jsx)(ye, {}), (0, C.jsxs)(Y, {
            title: `GENERATE & FILE ALL`,
            action: (0, C.jsx)(`span`, {
                style: {
                    marginLeft: `auto`,
                    fontWeight: 600,
                    fontSize: 11,
                    color: `var(--ink-subtle)`
                },
                children: `async — every eligible document, one batch`
            }),
            children: [(0, C.jsxs)(`div`, {
                style: {
                    display: `flex`,
                    gap: 8,
                    alignItems: `center`,
                    flexWrap: `wrap`
                },
                children: [U ? (0, C.jsxs)(`span`, {
                    className: `ce-muted`,
                    children: [`Payroll run `, (0, C.jsxs)(`b`, {
                        style: {
                            color: `var(--ink)`
                        },
                        children: [`#`, U.id]
                    }), ` · `, $[n.month - 1], ` `, n.year]
                }) : (0, C.jsxs)(`span`, {
                    className: `ce-muted`,
                    children: [`No payroll run for `, $[n.month - 1], ` `, n.year, ` — run payroll first.`]
                }), (0, C.jsx)(`button`, {
                    className: `btn bp bsm`,
                    type: `button`,
                    disabled: U === null || A.isPending || R,
                    onClick: K,
                    children: R ? `Generating…` : `Generate all →`
                }), L && (0, C.jsxs)(`span`, {
                    style: {
                        display: `inline-flex`,
                        gap: 6,
                        alignItems: `center`,
                        flexWrap: `wrap`,
                        fontSize: 12
                    },
                    children: [(0, C.jsx)(ge, {
                        status: L.status === `completed` ? `Completed` : L.status === `error` ? `Error` : `Processing`
                    }), (0, C.jsxs)(`span`, {
                        style: {
                            fontVariantNumeric: `tabular-nums`
                        },
                        children: [L.processed_count, `/`, L.total_count, ` processed`]
                    }), (0, C.jsxs)(`span`, {
                        className: `ce-muted`,
                        children: [`· `, L.generated_count, ` generated · `, L.blocked_count, ` blocked`, L.pending_count > 0 && ` · ${L.pending_count} pending`, L.data_gap_count > 0 && ` · ${L.data_gap_count} data gap`, L.error_count > 0 && ` · ${L.error_count} error`, ` `, `· run #`, L.run_id]
                    })]
                })]
            }), A.isError && (0, C.jsxs)(Z, {
                tone: `bad`,
                icon: `⛔`,
                children: [`Could not enqueue`, A.error ? .message ? `: ${A.error.message}` : ``, `.`]
            }), L ? .status === `error` && (0, C.jsx)(Z, {
                tone: `bad`,
                icon: `⛔`,
                children: `Batch failed — the documents processed before the failure kept their filing runs; re-run to continue (already-recorded documents are skipped).`
            }), L ? .status === `completed` && L.blocked_count > 0 && (0, C.jsxs)(Z, {
                tone: `bad`,
                icon: `⛔`,
                children: [L.blocked_count, ` document(s) blocked by statutory validations — use Render on a blocked row to see the failing rules.`]
            })]
        }), (0, C.jsx)(Y, {
            title: `GENERATED ARTIFACTS`,
            action: (0, C.jsx)(`span`, {
                style: {
                    marginLeft: `auto`,
                    fontWeight: 600,
                    fontSize: 11,
                    color: `var(--ink-subtle)`
                },
                children: `retention: 5 years · audit trail on`
            }),
            children: (0, C.jsx)(Q, {
                headers: [`Form`, `Artifact`, `Renderer`, `Jurisdiction`, `Status`, ``],
                isEmpty: B.length === 0,
                emptyMessage: `No applicable artifacts have a definition yet`,
                colSpan: 6,
                children: B.map(e => {
                    let t = Ve(e.filing_status);
                    return (0, C.jsxs)(`tr`, {
                        children: [(0, C.jsx)(`td`, {
                            style: {
                                fontWeight: 800,
                                whiteSpace: `nowrap`
                            },
                            children: e.form_number
                        }), (0, C.jsxs)(`td`, {
                            children: [(0, C.jsx)(`b`, {
                                children: e.title
                            }), (0, C.jsx)(`div`, {
                                style: {
                                    fontSize: 11,
                                    color: `var(--ink-subtle)`
                                },
                                children: e.klc_id
                            })]
                        }), (0, C.jsx)(`td`, {
                            children: (0, C.jsx)(`span`, {
                                className: `ce-code`,
                                children: e.template || `—`
                            })
                        }), (0, C.jsx)(`td`, {
                            style: {
                                fontSize: 12
                            },
                            children: e.jurisdiction
                        }), (0, C.jsx)(`td`, {
                            children: t ? (0, C.jsxs)(C.Fragment, {
                                children: [(0, C.jsx)(ge, {
                                    status: t
                                }), e.run_count > 1 && (0, C.jsxs)(`span`, {
                                    style: {
                                        fontSize: 11,
                                        color: `var(--ink-subtle)`,
                                        marginLeft: 6
                                    },
                                    children: [`×`, e.run_count]
                                }), e.slip_count != null && e.filing_status === `generated` && (0, C.jsxs)(`div`, {
                                    style: {
                                        fontSize: 11,
                                        color: `var(--ink-subtle)`
                                    },
                                    children: [e.slip_count, ` slips`]
                                })]
                            }) : (0, C.jsx)(`span`, {
                                style: {
                                    fontSize: 12,
                                    color: `var(--ink-subtle)`
                                },
                                children: `not filed`
                            })
                        }), (0, C.jsxs)(`td`, {
                            style: {
                                textAlign: `right`,
                                whiteSpace: `nowrap`
                            },
                            children: [e.run_count > 0 && (0, C.jsx)(`button`, {
                                className: `btn bs bxs`,
                                type: `button`,
                                style: {
                                    marginRight: 6
                                },
                                onClick: () => {
                                    _(e), k(`history`)
                                },
                                children: `History`
                            }), e.renderable ? (0, C.jsx)(`button`, {
                                className: `btn bs bxs`,
                                type: `button`,
                                onClick: () => {
                                    m(e), h.reset(), k(`render`)
                                },
                                children: `Render`
                            }) : (0, C.jsx)(`span`, {
                                style: {
                                    fontSize: 11,
                                    color: `var(--ink-subtle)`
                                },
                                title: `A definition must be effective for this wage period before it can be rendered`,
                                children: `No definition for this period`
                            })]
                        })]
                    }, e.klc_id)
                })
            })
        }), W && (0, C.jsxs)(Y, {
            title: `${W.form_number.toUpperCase()} · LIVE RENDER`,
            children: [(0, C.jsxs)(`div`, {
                className: `ce-muted`,
                style: {
                    marginBottom: 10
                },
                children: [W.title, ` rendered `, (0, C.jsx)(`b`, {
                    children: `purely from its JSON definition`
                }), ` `, `(`, W.klc_id, `, rev `, W.rev, `) — the same interpreter renders every artifact in the repository.`]
            }), (0, C.jsx)(`button`, {
                className: `btn bp bsm`,
                type: `button`,
                style: {
                    marginRight: 6
                },
                onClick: () => {
                    m(W), h.reset(), k(`render`)
                },
                children: `Preview a rendered slip`
            }), (0, C.jsx)(`button`, {
                className: `btn bs bsm`,
                type: `button`,
                onClick: () => b(W.klc_id),
                children: `View the definition`
            })]
        }), (0, C.jsx)(ze, {
            klcId: y,
            onClose: () => b(null)
        }), p && (0, C.jsx)(`div`, {
            ref: w,
            children: (0, C.jsxs)(Y, {
                title: `RENDER · ${p.form_number} — ${p.title}`,
                children: [(0, C.jsxs)(`div`, {
                    style: {
                        display: `flex`,
                        gap: 8,
                        alignItems: `center`,
                        flexWrap: `wrap`,
                        marginBottom: 10
                    },
                    children: [U ? (0, C.jsxs)(`span`, {
                        className: `ce-muted`,
                        children: [`Payroll run `, (0, C.jsxs)(`b`, {
                            style: {
                                color: `var(--ink)`
                            },
                            children: [`#`, U.id]
                        }), ` · `, $[n.month - 1], ` `, n.year]
                    }) : (0, C.jsxs)(`span`, {
                        className: `ce-muted`,
                        children: [`No payroll run for `, $[n.month - 1], ` `, n.year, ` — run payroll first.`]
                    }), (0, C.jsx)(`button`, {
                        className: `btn bp bsm`,
                        type: `button`,
                        disabled: U === null || h.isPending,
                        onClick: G,
                        children: h.isPending ? `Rendering…` : `Render →`
                    }), (0, C.jsx)(`button`, {
                        className: `btn bs bsm`,
                        type: `button`,
                        onClick: () => m(null),
                        children: `Close`
                    })]
                }), h.data ? .kind === `pdf` && (0, C.jsx)(Z, {
                    tone: `info`,
                    icon: `✅`,
                    children: `Rendered — opened in a new tab.`
                }), h.data ? .kind === `not_found` && (0, C.jsx)(Z, {
                    tone: `bad`,
                    icon: `⛔`,
                    children: h.data.message
                }), h.data ? .kind === `data_gap` && (0, C.jsxs)(Z, {
                    tone: `bad`,
                    icon: `⛔`,
                    children: [`Data gap: `, h.data.message]
                }), h.isError && (0, C.jsxs)(Z, {
                    tone: `bad`,
                    icon: `⛔`,
                    children: [`Render failed unexpectedly`, h.error ? .message ? `: ${h.error.message}` : ``, `. Please retry.`]
                }), h.data ? .kind === `validation_blocked` && (0, C.jsxs)(C.Fragment, {
                    children: [(0, C.jsxs)(Z, {
                        tone: `bad`,
                        icon: `⛔`,
                        children: [(0, C.jsxs)(`b`, {
                            children: [`Generation blocked — `, h.data.failures.length, ` validation failure(s).`]
                        }), ` Generation stays blocked until the underlying payroll run is corrected; see the failing rule(s) below.`]
                    }), (0, C.jsx)(Q, {
                        headers: [`Subject`, `Field`, `Rule`, `Actual`],
                        isEmpty: !1,
                        children: h.data.failures.map((e, t) => (0, C.jsxs)(`tr`, {
                            children: [(0, C.jsx)(`td`, {
                                style: {
                                    fontWeight: 700
                                },
                                children: e.employee_id == null ? e.establishment_id == null ? `—` : `Est #${e.establishment_id}` : `Emp #${e.employee_id}`
                            }), (0, C.jsx)(`td`, {
                                children: e.field
                            }), (0, C.jsx)(`td`, {
                                children: (0, C.jsx)(`span`, {
                                    className: `ce-code`,
                                    children: e.rule
                                })
                            }), (0, C.jsx)(`td`, {
                                style: {
                                    color: `#ef4444`,
                                    fontWeight: 800
                                },
                                children: e.actual ? ? `—`
                            })]
                        }, t))
                    })]
                })]
            })
        }), g && (0, C.jsx)(`div`, {
            ref: T,
            children: (0, C.jsxs)(Y, {
                title: `FILING HISTORY · ${g.form_number} — ${g.title}`,
                action: (0, C.jsx)(`button`, {
                    className: `btn bs bsm`,
                    type: `button`,
                    style: {
                        marginLeft: `auto`
                    },
                    onClick: () => _(null),
                    children: `Close`
                }),
                children: [v.isLoading && (0, C.jsx)(E, {}), v.error && (0, C.jsx)(Z, {
                    tone: `bad`,
                    icon: `⛔`,
                    children: `Failed to load filing history.`
                }), v.data && (0, C.jsx)(Q, {
                    headers: [`Generated`, `Status`, `Slips`, `Run`, ``],
                    isEmpty: v.data.runs.length === 0,
                    emptyMessage: `No runs recorded for this period yet`,
                    colSpan: 5,
                    children: v.data.runs.map(e => (0, C.jsxs)(`tr`, {
                        children: [(0, C.jsx)(`td`, {
                            style: {
                                fontSize: 12,
                                whiteSpace: `nowrap`
                            },
                            children: He(e.generated_at)
                        }), (0, C.jsxs)(`td`, {
                            children: [(0, C.jsx)(ge, {
                                status: Ve(e.status) ? ? e.status
                            }), e.failure_count > 0 && (0, C.jsxs)(`span`, {
                                style: {
                                    fontSize: 11,
                                    color: `#ef4444`,
                                    marginLeft: 6
                                },
                                children: [e.failure_count, ` fail`]
                            })]
                        }), (0, C.jsx)(`td`, {
                            style: {
                                fontVariantNumeric: `tabular-nums`
                            },
                            children: e.slip_count ? ? `—`
                        }), (0, C.jsxs)(`td`, {
                            style: {
                                fontSize: 12,
                                color: `var(--ink-subtle)`
                            },
                            children: [`#`, e.run_id]
                        }), (0, C.jsx)(`td`, {
                            style: {
                                textAlign: `right`
                            },
                            children: e.download_available ? (0, C.jsx)(`a`, {
                                className: `btn bs bxs`,
                                href: Ie(e.uu),
                                target: `_blank`,
                                rel: `noopener noreferrer`,
                                children: `Download`
                            }) : (0, C.jsx)(`span`, {
                                style: {
                                    fontSize: 11,
                                    color: `var(--ink-subtle)`
                                },
                                children: `—`
                            })
                        })]
                    }, e.uu))
                })]
            })
        })]
    })
}
var We = e(i(), 1);

function Ge(e, t) {
    let n = e.currentTarget.getBoundingClientRect();
    return {
        x: Math.max(12, Math.min(n.left, window.innerWidth - t - 12)),
        y: n.bottom + 6
    }
}

function Ke({
    anchor: e,
    minWidth: t,
    onClose: n,
    children: r
}) {
    let i = Math.round(window.innerHeight * .6),
        a = window.innerHeight - e.y - 12,
        o = Math.min(i, Math.max(120, a)),
        s = a >= o ? e.y : Math.max(12, window.innerHeight - 12 - o);
    return (0, We.createPortal)((0, C.jsxs)(C.Fragment, {
        children: [(0, C.jsx)(`div`, {
            style: {
                position: `fixed`,
                inset: 0,
                zIndex: 9999
            },
            onClick: n
        }), (0, C.jsx)(`div`, {
            className: `std-funpop`,
            style: {
                left: e.x,
                top: s,
                minWidth: t,
                maxHeight: o
            },
            children: r
        })]
    }), document.body)
}

function qe({
    anchor: e,
    columns: t,
    onPick: n,
    onClose: r
}) {
    return (0, C.jsxs)(Ke, {
        anchor: e,
        minWidth: 200,
        onClose: r,
        children: [(0, C.jsx)(`div`, {
            className: `a2sv-hd`,
            children: `Filter by`
        }), t.map(e => (0, C.jsxs)(`button`, {
            type: `button`,
            className: `a2sv-opt`,
            onClick: () => n(e.key),
            children: [(0, C.jsx)(`span`, {
                className: `a2sv-tx`,
                children: (0, C.jsx)(`b`, {
                    children: e.label
                })
            }), (0, C.jsx)(`span`, {
                style: {
                    color: `var(--ink-subtle)`
                },
                children: `▾`
            })]
        }, e.key))]
    })
}

function Je({
    anchor: e,
    values: t,
    selected: n,
    onApply: r,
    onClose: i
}) {
    let a = (0, S.useRef)(new Set(n)),
        [, o] = (0, S.useState)(0);
    return (0, C.jsxs)(Ke, {
        anchor: e,
        onClose: i,
        children: [t.map(e => (0, C.jsxs)(`label`, {
            className: `std-funpop-item`,
            children: [(0, C.jsx)(`input`, {
                type: `checkbox`,
                checked: a.current.has(e.value),
                onChange: t => {
                    t.target.checked ? a.current.add(e.value) : a.current.delete(e.value), o(e => e + 1)
                }
            }), e.label]
        }, e.value)), !t.length && (0, C.jsx)(`div`, {
            className: `std-funpop-item`,
            style: {
                color: `var(--ink-muted)`
            },
            children: `No values`
        }), (0, C.jsxs)(`div`, {
            className: `std-funpop-foot`,
            children: [(0, C.jsx)(`button`, {
                type: `button`,
                className: `btn bs bxs`,
                onClick: () => {
                    a.current.clear(), o(e => e + 1)
                },
                children: `Clear`
            }), (0, C.jsx)(`button`, {
                type: `button`,
                className: `btn bp bxs`,
                onClick: () => {
                    r([...a.current]), i()
                },
                children: `Apply`
            })]
        })]
    })
}

function Ye({
    anchor: e,
    columns: t,
    onToggle: n,
    onClose: r
}) {
    return (0, C.jsxs)(Ke, {
        anchor: e,
        onClose: r,
        children: [t.map(e => (0, C.jsxs)(`label`, {
            className: `std-funpop-item`,
            children: [(0, C.jsx)(`input`, {
                type: `checkbox`,
                checked: e.on,
                onChange: t => n(e.key, t.target.checked)
            }), e.label]
        }, e.key)), (0, C.jsxs)(`div`, {
            className: `std-funpop-foot`,
            children: [(0, C.jsx)(`span`, {
                style: {
                    fontSize: 11,
                    color: `var(--ink-muted)`
                },
                children: `Columns`
            }), (0, C.jsx)(`button`, {
                type: `button`,
                className: `btn bp bxs`,
                onClick: r,
                children: `Done`
            })]
        })]
    })
}
var Xe = `statutory.view.`;

function Ze(e, t) {
    return `${Xe}${e}.${t}`
}

function Qe(e, t) {
    try {
        if (localStorage.removeItem(Xe + e), !t) return null;
        let n = localStorage.getItem(Ze(e, t));
        return n ? JSON.parse(n) : null
    } catch {
        return null
    }
}

function $e(e, t, n) {
    if (!t) return !1;
    try {
        return localStorage.setItem(Ze(e, t), JSON.stringify(n)), !0
    } catch {
        return !1
    }
}
var et = 25,
    tt = `library.columns`,
    nt = {
        state: [],
        class: [],
        regime: []
    },
    rt = [{
        key: `id`,
        label: `ID`,
        hideable: !1,
        cell: (e, t) => (0, C.jsx)(`td`, {
            style: {
                whiteSpace: `nowrap`
            },
            children: (0, C.jsx)(`button`, {
                className: `ce-link`,
                type: `button`,
                onClick: () => t(e.klc_id),
                children: e.klc_id
            })
        }, `id`)
    }, {
        key: `artifact`,
        label: `Artifact`,
        hideable: !1,
        cell: (e, t) => (0, C.jsxs)(`td`, {
            style: {
                minWidth: 220
            },
            children: [(0, C.jsx)(`b`, {
                style: {
                    cursor: `pointer`
                },
                onClick: () => t(e.klc_id),
                children: e.title
            }), (0, C.jsxs)(`div`, {
                style: {
                    fontSize: 11,
                    color: `var(--ink-subtle)`
                },
                children: [e.form_number, ` · `, e.act_name]
            })]
        }, `artifact`)
    }, {
        key: `class`,
        label: `Class`,
        hideable: !0,
        facet: `class`,
        cell: e => (0, C.jsx)(`td`, {
            style: {
                whiteSpace: `nowrap`
            },
            children: e.artifact_class
        }, `class`)
    }, {
        key: `jurisdiction`,
        label: `Jurisdiction`,
        hideable: !0,
        facet: `state`,
        cell: e => (0, C.jsxs)(`td`, {
            style: {
                whiteSpace: `nowrap`
            },
            children: [e.jurisdiction_text, !e.applicable && (0, C.jsx)(`span`, {
                className: `chip cl`,
                style: {
                    padding: `0 7px`,
                    fontSize: 10
                },
                title: `No establishment in this state`,
                children: `N/A for you`
            })]
        }, `jurisdiction`)
    }, {
        key: `regime`,
        label: `Regime`,
        hideable: !0,
        facet: `regime`,
        cell: e => (0, C.jsx)(`td`, {
            style: {
                fontSize: 12
            },
            children: e.regime
        }, `regime`)
    }, {
        key: `frequency`,
        label: `Frequency`,
        hideable: !0,
        cell: e => (0, C.jsx)(`td`, {
            style: {
                whiteSpace: `nowrap`,
                fontSize: 12
            },
            children: e.frequency_text
        }, `frequency`)
    }, {
        key: `due`,
        label: `Due / trigger`,
        hideable: !0,
        cell: e => (0, C.jsx)(`td`, {
            style: {
                fontSize: 12,
                color: `var(--ink-muted)`,
                minWidth: 150
            },
            children: e.due_trigger
        }, `due`)
    }, {
        key: `source`,
        label: `Data source`,
        hideable: !0,
        cell: e => (0, C.jsx)(`td`, {
            style: {
                fontSize: 12
            },
            children: e.data_source
        }, `source`)
    }, {
        key: `confidence`,
        label: `Confidence`,
        hideable: !0,
        cell: e => (0, C.jsx)(`td`, {
            children: (0, C.jsx)(_e, {
                confidence: e.confidence
            })
        }, `confidence`)
    }, {
        key: `phase`,
        label: `Phase`,
        hideable: !0,
        cell: e => (0, C.jsx)(`td`, {
            children: (0, C.jsx)(ve, {
                phase: e.phase
            })
        }, `phase`)
    }, {
        key: `definition`,
        label: `Definition`,
        hideable: !0,
        cell: e => (0, C.jsx)(`td`, {
            style: {
                whiteSpace: `nowrap`
            },
            children: e.has_definition ? (0, C.jsx)(`span`, {
                className: `chip ci`,
                children: `Drafted`
            }) : (0, C.jsx)(`span`, {
                className: `chip cl`,
                children: `Not started`
            })
        }, `definition`)
    }],
    it = rt.filter(e => !!e.facet).map(e => ({
        key: e.facet,
        label: e.label
    }));

function at() {
    let {
        user: e
    } = c(), t = e ? .id ? ? ``, [n, r] = (0, S.useState)(`mine`), [i, a] = (0, S.useState)(1), [o, s] = (0, S.useState)(``), [u, d] = (0, S.useState)(nt), [f, p] = (0, S.useState)(null), [m, h] = (0, S.useState)(new Set), [g, _] = (0, S.useState)(null), [v, y] = (0, S.useState)(null), [b, w] = (0, S.useState)(null), [D, O] = (0, S.useState)(!1), [k, A] = (0, S.useState)(null), j = x(o, 400);
    (0, S.useEffect)(() => {
        h(new Set(Qe(tt, t) ? ? []))
    }, [t]);
    let M = {
            state: u.state.length ? u.state : void 0,
            artifactClass: u.class.length ? u.class : void 0,
            regime: u.regime.length ? u.regime : void 0
        },
        N = J({
            applicableOnly: !0,
            page: 1,
            pageSize: 1
        }),
        P = J({
            applicableOnly: !1,
            page: 1,
            pageSize: 1
        }),
        F = J({
            applicableOnly: n === `mine`,
            page: i,
            pageSize: et,
            ...M,
            q: j || void 0
        }),
        I = me(f),
        L = (0, S.useRef)(null);
    F.data ? .facets && (L.current = F.data.facets);
    let R = F.data ? .facets ? ? L.current;
    if (F.isLoading) return (0, C.jsx)(E, {});
    if (F.error || !F.data) return (0, C.jsx)(Z, {
        tone: `bad`,
        icon: `⛔`,
        children: `Failed to load the library.`
    });
    let {
        total: z,
        artifacts: B
    } = F.data, V = Math.max(1, Math.ceil(z / et)), H = P.data ? .aggregates ? ? null, U = e => H ? H.by_phase[String(e)] ? ? 0 : `—`, W = rt.filter(e => !m.has(e.key)), G = (e, t) => {
        d(n => ({ ...n,
            [e]: t
        })), a(1)
    }, K = (e, n) => {
        h(r => {
            let i = new Set(r);
            return n ? i.delete(e) : i.add(e), $e(tt, t, [...i]), i
        })
    }, q = Object.keys(u).flatMap(e => u[e].map(t => ({
        facet: e,
        value: t,
        label: R ? .[e].find(e => e.value === t) ? .label ? ? t
    })));
    return (0, C.jsxs)(C.Fragment, {
        children: [(0, C.jsxs)(`div`, {
            className: `ce-kpis`,
            style: {
                gridTemplateColumns: `repeat(auto-fit,minmax(150px,1fr))`
            },
            children: [(0, C.jsxs)(`div`, {
                className: `ce-kpi`,
                children: [(0, C.jsx)(`div`, {
                    className: `l`,
                    children: `Applies to you`
                }), (0, C.jsx)(`div`, {
                    className: `v`,
                    children: N.data ? .total ? ? `—`
                }), (0, C.jsx)(`div`, {
                    className: `s`,
                    children: `from your establishments`
                })]
            }), (0, C.jsxs)(`div`, {
                className: `ce-kpi`,
                children: [(0, C.jsx)(`div`, {
                    className: `l`,
                    children: `Full library`
                }), (0, C.jsx)(`div`, {
                    className: `v`,
                    children: P.data ? .total ? ? `—`
                }), (0, C.jsx)(`div`, {
                    className: `s`,
                    children: `Central + 28 states + 8 UTs`
                })]
            }), (0, C.jsxs)(`div`, {
                className: `ce-kpi`,
                children: [(0, C.jsx)(`div`, {
                    className: `l`,
                    children: `Phase 0 · 1`
                }), (0, C.jsxs)(`div`, {
                    className: `v`,
                    children: [U(0), ` · `, U(1)]
                }), (0, C.jsx)(`div`, {
                    className: `s`,
                    children: `build order`
                })]
            }), (0, C.jsxs)(`div`, {
                className: `ce-kpi`,
                children: [(0, C.jsx)(`div`, {
                    className: `l`,
                    children: `Phase 2 · 3`
                }), (0, C.jsxs)(`div`, {
                    className: `v`,
                    children: [U(2), ` · `, U(3)]
                }), (0, C.jsx)(`div`, {
                    className: `s`,
                    children: `later waves`
                })]
            }), (0, C.jsxs)(`div`, {
                className: `ce-kpi`,
                children: [(0, C.jsx)(`div`, {
                    className: `l`,
                    children: `TBV backlog`
                }), (0, C.jsx)(`div`, {
                    className: `v`,
                    style: {
                        color: H ? `#ef4444` : void 0
                    },
                    children: H ? H.by_confidence.Low ? ? 0 : `—`
                }), (0, C.jsx)(`div`, {
                    className: `s`,
                    children: `unverified — research queue`
                })]
            }), (0, C.jsxs)(`div`, {
                className: `ce-kpi`,
                children: [(0, C.jsx)(`div`, {
                    className: `l`,
                    children: `Legal-approved`
                }), (0, C.jsx)(`div`, {
                    className: `v`,
                    children: H ? H.by_legal_review.approved ? ? 0 : `—`
                }), (0, C.jsx)(`div`, {
                    className: `s`,
                    children: `informational — no internal gate`
                })]
            })]
        }), (0, C.jsx)(ye, {
            context: `catalog`
        }), (0, C.jsxs)(Y, {
            title: `COMPLIANCE MASTER REPOSITORY`,
            action: (0, C.jsx)(`span`, {
                style: {
                    marginLeft: `auto`,
                    fontWeight: 600,
                    fontSize: 11,
                    color: `var(--ink-subtle)`
                },
                children: `source: Kredily Labour Forms Master Tracker`
            }),
            children: [(0, C.jsxs)(`div`, {
                className: `ce-subtabs`,
                style: {
                    padding: 4,
                    marginBottom: 12
                },
                children: [(0, C.jsxs)(`button`, {
                    className: `ce-stab ${n===`mine`?`active`:``}`,
                    type: `button`,
                    onClick: () => {
                        r(`mine`), a(1)
                    },
                    children: [`Applicable to you · `, N.data ? .total ? ? `…`]
                }), (0, C.jsxs)(`button`, {
                    className: `ce-stab ${n===`all`?`active`:``}`,
                    type: `button`,
                    onClick: () => {
                        r(`all`), a(1)
                    },
                    children: [`Full library · `, P.data ? .total ? ? `…`]
                })]
            }), (0, C.jsxs)(`div`, {
                className: `uni-bar`,
                style: {
                    marginBottom: 12
                },
                children: [(0, C.jsx)(`div`, {
                    className: `uni-ic`,
                    children: `✦`
                }), (0, C.jsx)(`input`, {
                    className: `uni-search`,
                    type: `text`,
                    placeholder: `Search artifact, form no, act…`,
                    value: o,
                    onChange: e => {
                        s(e.target.value), a(1)
                    }
                }), (0, C.jsx)(`span`, {
                    className: `uni-hint`,
                    children: `⌘K`
                }), (0, C.jsx)(`span`, {
                    className: `uni-mid`
                }), (0, C.jsx)(`button`, {
                    className: `btn bs bsm`,
                    style: {
                        flexShrink: 0
                    },
                    type: `button`,
                    onClick: e => _(Ge(e, 200)),
                    children: `⨁ Filter`
                }), (0, C.jsxs)(`button`, {
                    className: `btn bs bsm`,
                    style: {
                        flexShrink: 0
                    },
                    type: `button`,
                    disabled: D,
                    onClick: async () => {
                        O(!0), A(null);
                        try {
                            let e = await pe({
                                    applicableOnly: n === `mine`,
                                    ...M,
                                    q: o || void 0
                                }),
                                t = URL.createObjectURL(e),
                                r = document.createElement(`a`);
                            r.href = t, r.download = `compliance-artifacts.xlsx`, r.click(), setTimeout(() => URL.revokeObjectURL(t), 6e4)
                        } catch (e) {
                            A(e instanceof Error ? e.message : `Export failed.`)
                        } finally {
                            O(!1)
                        }
                    },
                    children: [`⬇ `, (0, C.jsx)(`span`, {
                        className: `uni-word`,
                        children: D ? `Exporting…` : `Export`
                    })]
                }), (0, C.jsx)(`button`, {
                    className: `btn bs bsm uni-ico`,
                    style: {
                        flexShrink: 0
                    },
                    type: `button`,
                    title: `Columns`,
                    "aria-label": `Choose columns`,
                    onClick: e => w(Ge(e, 260)),
                    children: `⊞`
                })]
            }), k && (0, C.jsxs)(Z, {
                tone: `bad`,
                icon: `⛔`,
                children: [`Export failed: `, k]
            }), q.length > 0 && (0, C.jsxs)(`div`, {
                style: {
                    display: `flex`,
                    gap: 6,
                    flexWrap: `wrap`,
                    alignItems: `center`,
                    marginBottom: 10
                },
                children: [q.map(e => (0, C.jsxs)(`span`, {
                    className: `chip ci`,
                    style: {
                        display: `inline-flex`,
                        alignItems: `center`,
                        gap: 4
                    },
                    children: [e.label, (0, C.jsx)(`button`, {
                        type: `button`,
                        className: `ce-link`,
                        "aria-label": `Remove filter ${e.label}`,
                        style: {
                            fontSize: 11
                        },
                        onClick: () => G(e.facet, u[e.facet].filter(t => t !== e.value)),
                        children: `✕`
                    })]
                }, `${e.facet}:${e.value}`)), (0, C.jsx)(`button`, {
                    className: `ce-link`,
                    type: `button`,
                    style: {
                        fontSize: 12
                    },
                    onClick: () => {
                        d(nt), a(1)
                    },
                    children: `Reset filters`
                })]
            }), F.isFetching ? (0, C.jsx)(T, {
                cols: W.length
            }) : (0, C.jsx)(Q, {
                scroll: !0,
                headers: W.map(e => e.label),
                isEmpty: B.length === 0,
                emptyMessage: `No artifacts match`,
                colSpan: W.length,
                children: B.map(e => (0, C.jsx)(`tr`, {
                    children: W.map(t => t.cell(e, p))
                }, e.klc_id))
            }), (0, C.jsxs)(`div`, {
                style: {
                    display: `flex`,
                    justifyContent: `space-between`,
                    alignItems: `center`,
                    marginTop: 10,
                    fontSize: 12,
                    color: `var(--ink-muted)`
                },
                children: [(0, C.jsxs)(`span`, {
                    children: [z, ` result`, z === 1 ? `` : `s`]
                }), (0, C.jsxs)(`div`, {
                    style: {
                        display: `flex`,
                        gap: 6
                    },
                    children: [(0, C.jsx)(`button`, {
                        className: `btn bs bxs`,
                        type: `button`,
                        disabled: i <= 1,
                        onClick: () => a(e => e - 1),
                        children: `‹ Prev`
                    }), (0, C.jsxs)(`span`, {
                        style: {
                            padding: `0 6px`
                        },
                        children: [`Page `, i, ` / `, V]
                    }), (0, C.jsx)(`button`, {
                        className: `btn bs bxs`,
                        type: `button`,
                        disabled: i >= V,
                        onClick: () => a(e => e + 1),
                        children: `Next ›`
                    })]
                })]
            })]
        }), g && (0, C.jsx)(qe, {
            anchor: g,
            columns: it,
            onPick: e => {
                _(null), y({
                    facet: e,
                    anchor: g
                })
            },
            onClose: () => _(null)
        }), v && (0, C.jsx)(Je, {
            anchor: v.anchor,
            values: (R ? .[v.facet] ? ? []).map(e => ({
                value: e.value,
                label: e.label
            })),
            selected: u[v.facet],
            onApply: e => G(v.facet, e),
            onClose: () => y(null)
        }), b && (0, C.jsx)(Ye, {
            anchor: b,
            columns: rt.filter(e => e.hideable).map(e => ({
                key: e.key,
                label: e.label,
                on: !m.has(e.key)
            })),
            onToggle: K,
            onClose: () => w(null)
        }), (0, C.jsxs)(l, {
            open: !!f,
            onOpenChange: e => !e && p(null),
            size: `wide`,
            icon: `🧾`,
            title: f ? `${f} — ${I.data?.artifact.title??`…`}` : ``,
            subtitle: I.data ? `${I.data.artifact.form_number} · ${I.data.artifact.act_name}` : `Repository definition`,
            footer: (0, C.jsx)(`button`, {
                className: `btn bs`,
                type: `button`,
                onClick: () => p(null),
                children: `Close`
            }),
            children: [I.isLoading && (0, C.jsx)(E, {}), I.error && (0, C.jsxs)(Z, {
                tone: `bad`,
                icon: `⛔`,
                children: [`Failed to load `, f, `: `, I.error.message]
            }), I.data && (0, C.jsxs)(C.Fragment, {
                children: [(0, C.jsxs)(`div`, {
                    style: {
                        display: `flex`,
                        gap: 6,
                        flexWrap: `wrap`,
                        margin: `10px 0`
                    },
                    children: [(0, C.jsx)(_e, {
                        confidence: I.data.artifact.confidence
                    }), (0, C.jsx)(ve, {
                        phase: I.data.artifact.phase
                    }), (0, C.jsxs)(`span`, {
                        className: `chip cl`,
                        children: [`research: `, I.data.artifact.research_status]
                    }), (0, C.jsxs)(`span`, {
                        className: `chip cl`,
                        children: [`legal: `, I.data.artifact.legal_review]
                    })]
                }), (0, C.jsxs)(`div`, {
                    style: {
                        fontSize: `12.5px`,
                        lineHeight: 1.7,
                        marginBottom: 10
                    },
                    children: [(0, C.jsx)(`b`, {
                        children: `Frequency:`
                    }), ` `, I.data.artifact.frequency_text, ` · `, (0, C.jsx)(`span`, {
                        className: `ce-code`,
                        children: I.data.artifact.due_trigger
                    }), (0, C.jsx)(`br`, {}), (0, C.jsx)(`b`, {
                        children: `Authority:`
                    }), ` `, I.data.artifact.authority, (0, C.jsx)(`br`, {}), (0, C.jsx)(`b`, {
                        children: `Applicability:`
                    }), ` `, I.data.artifact.applicability_text, (0, C.jsx)(`br`, {}), (0, C.jsx)(`b`, {
                        children: `Kredily data source:`
                    }), ` `, I.data.artifact.data_source]
                }), I.data.revisions.length > 0 ? (0, C.jsx)(Q, {
                    headers: [`Rev`, `Effective`, `Frequency`, `Due rule`, `Research`, `Legal`],
                    children: I.data.revisions.map(e => (0, C.jsxs)(`tr`, {
                        children: [(0, C.jsx)(`td`, {
                            children: e.rev
                        }), (0, C.jsxs)(`td`, {
                            style: {
                                fontSize: 12
                            },
                            children: [e.effective_from, ` → `, e.effective_to ? ? `open`]
                        }), (0, C.jsx)(`td`, {
                            style: {
                                fontSize: 12
                            },
                            children: e.frequency
                        }), (0, C.jsx)(`td`, {
                            children: (0, C.jsx)(`span`, {
                                className: `ce-code`,
                                children: e.due_rule ? ? `—`
                            })
                        }), (0, C.jsx)(`td`, {
                            children: (0, C.jsx)(`span`, {
                                className: `chip ci`,
                                children: e.research_status
                            })
                        }), (0, C.jsx)(`td`, {
                            children: (0, C.jsx)(`span`, {
                                className: `chip cl`,
                                children: e.legal_review
                            })
                        })]
                    }, e.rev))
                }) : (0, C.jsx)(Z, {
                    tone: `default`,
                    icon: `⚠️`,
                    children: `Definition not started — sourced from secondary references; the content team must verify against the gazetted text before drafting.`
                })]
            })]
        })]
    })
}

function ot() {
    return o({
        queryKey: [`statutory`, `regime`],
        queryFn: () => A(`/regime/`, le),
        staleTime: 300 * 1e3
    })
}

function st() {
    let {
        data: e,
        isLoading: t,
        error: n
    } = ot(), [r, i] = (0, S.useState)(null);
    if (t) return (0, C.jsx)(E, {});
    if (n || !e) return (0, C.jsx)(Z, {
        tone: `bad`,
        icon: `⛔`,
        children: `Failed to load the regime map.`
    });
    let {
        scope: a,
        states: o
    } = e, s = Object.entries(o), c = s.filter(([, e]) => e.pt_levied).map(([, e]) => e.jurisdiction), u = s.filter(([, e]) => e.lwf_operative).map(([, e]) => e.jurisdiction), d = s.filter(([, e]) => !e.pt_levied && !e.lwf_operative && e.jurisdiction !== `Central`).map(([, e]) => e.jurisdiction);
    return (0, C.jsxs)(C.Fragment, {
        children: [(0, C.jsxs)(Z, {
            tone: `info`,
            icon: `🔀`,
            children: [(0, C.jsx)(`b`, {
                children: `Dual-regime engine.`
            }), ` Legacy-act and Labour-Code definitions coexist with disjoint effective windows per state. When a state notifies final rules, content ops sets the dates and publishes an effective-dated revision — `, (0, C.jsx)(`b`, {
                children: `zero code deployment`
            }), `.`]
        }), (0, C.jsxs)(`div`, {
            className: `ce-grid`,
            children: [(0, C.jsx)(Y, {
                compact: !0,
                title: `JURISDICTIONS · ARTIFACTS & REGIME MIX`,
                action: (0, C.jsx)(`span`, {
                    style: {
                        marginLeft: `auto`,
                        fontWeight: 600,
                        fontSize: 11,
                        color: `var(--ink-subtle)`
                    },
                    children: `as of today`
                }),
                children: (0, C.jsx)(Q, {
                    scroll: !0,
                    headers: [`Jurisdiction`, `Regime mix`, `PT`, `LWF`, `Artifacts`, ``],
                    isEmpty: s.length === 0,
                    colSpan: 6,
                    children: s.sort((e, t) => e[1].jurisdiction.localeCompare(t[1].jurisdiction)).map(([e, t]) => (0, C.jsxs)(`tr`, {
                        style: {
                            cursor: `pointer`
                        },
                        onClick: () => i(e),
                        children: [(0, C.jsxs)(`td`, {
                            style: {
                                fontWeight: 800
                            },
                            children: [t.jurisdiction, a.state_codes.includes(e) && e !== `IN` && (0, C.jsx)(`div`, {
                                style: {
                                    fontSize: 10,
                                    color: `var(--accent)`,
                                    fontWeight: 700
                                },
                                children: `● you operate here`
                            })]
                        }), (0, C.jsx)(`td`, {
                            style: {
                                fontSize: 12
                            },
                            children: Object.entries(t.regimes).map(([e, t]) => `${e} (${t})`).join(` · `)
                        }), (0, C.jsx)(`td`, {
                            children: t.pt_levied ? `✓` : `—`
                        }), (0, C.jsx)(`td`, {
                            children: t.lwf_operative ? `✓` : `—`
                        }), (0, C.jsx)(`td`, {
                            children: (0, C.jsx)(`b`, {
                                children: t.artifact_count
                            })
                        }), (0, C.jsx)(`td`, {
                            style: {
                                textAlign: `right`
                            },
                            children: (0, C.jsx)(`span`, {
                                className: `ce-link`,
                                children: `›`
                            })
                        })]
                    }, e))
                })
            }), (0, C.jsxs)(`div`, {
                children: [(0, C.jsxs)(Y, {
                    title: `YOUR ESTABLISHMENTS`,
                    children: [(0, C.jsx)(Q, {
                        headers: [`Establishment`, `State`, `Headcount`],
                        isEmpty: a.establishments.length === 0,
                        colSpan: 3,
                        children: a.establishments.map(e => (0, C.jsxs)(`tr`, {
                            children: [(0, C.jsx)(`td`, {
                                style: {
                                    fontWeight: 700
                                },
                                children: e.title || e.city || `—`
                            }), (0, C.jsx)(`td`, {
                                children: e.state_code ? ? (0, C.jsx)(`span`, {
                                    className: `chip ca`,
                                    children: `unmatched`
                                })
                            }), (0, C.jsx)(`td`, {
                                children: e.headcount == null ? `—` : e.headcount.toLocaleString(`en-IN`)
                            })]
                        }, e.id))
                    }), (0, C.jsxs)(`div`, {
                        className: `ce-muted`,
                        style: {
                            marginTop: 8
                        },
                        children: [a.headcount.toLocaleString(`en-IN`), ` employees in scope · thresholds re-evaluated per request against headcount & wages.`, !!a.headcount_unassigned && (0, C.jsxs)(C.Fragment, {
                            children: [` `, (0, C.jsx)(`b`, {
                                children: a.headcount_unassigned.toLocaleString(`en-IN`)
                            }), ` not mapped to an establishment (no work location set) — included in the total above, not in any row.`]
                        })]
                    })]
                }), (0, C.jsxs)(Y, {
                    compact: !0,
                    title: `LEVIES BY STATE`,
                    children: [(0, C.jsx)(X, {
                        icon: `💼`,
                        label: `Professional Tax levied`,
                        value: c.length ? c.join(` · `) : `—`
                    }), (0, C.jsx)(X, {
                        icon: `🤝`,
                        label: `Labour Welfare Fund operative`,
                        value: u.length ? u.join(` · `) : `—`
                    }), (0, C.jsx)(X, {
                        icon: `🚫`,
                        label: `Neither PT nor LWF`,
                        value: d.length ? d.join(` · `) : `—`
                    }), (0, C.jsxs)(Z, {
                        tone: `info`,
                        icon: `🗺`,
                        children: [(0, C.jsx)(`b`, {
                            children: `Long tail:`
                        }), ` the remaining states & UTs are tracked as Phase 3 placeholders with PT/LWF applicability pre-mapped — they activate when you open an establishment there.`]
                    }), (0, C.jsxs)(Z, {
                        tone: `default`,
                        icon: `📊`,
                        children: [`PT/LWF `, (0, C.jsx)(`b`, {
                            children: `slab rates live in reference datasets`
                        }), `, referenced by definitions — never hardcoded.`]
                    })]
                })]
            })]
        }), (0, C.jsx)(l, {
            open: !!r,
            onOpenChange: e => !e && i(null),
            icon: `🏛`,
            title: r ? o[r] ? .jurisdiction : ``,
            subtitle: `Regime timeline`,
            footer: (0, C.jsx)(`button`, {
                className: `btn bp`,
                type: `button`,
                onClick: () => i(null),
                children: `Close`
            }),
            children: r && (0, C.jsxs)(`div`, {
                style: {
                    fontSize: 13,
                    lineHeight: 1.7
                },
                children: [(0, C.jsx)(`b`, {
                    children: `Artifacts:`
                }), ` `, o[r].artifact_count, (0, C.jsx)(`br`, {}), (0, C.jsx)(`b`, {
                    children: `Regime breakdown:`
                }), ` `, Object.entries(o[r].regimes).map(([e, t]) => `${e}: ${t}`).join(`, `), (0, C.jsx)(`br`, {}), (0, C.jsx)(`b`, {
                    children: `PT levied:`
                }), ` `, o[r].pt_levied ? `Yes` : `No`, ` · `, (0, C.jsx)(`b`, {
                    children: `LWF operative:`
                }), ` `, o[r].lwf_operative ? `Yes` : `No`, (0, C.jsx)(`br`, {}), (0, C.jsx)(`br`, {}), `The engine resolves the effective revision for each artifact from its versioned window — legacy entries get an`, ` `, (0, C.jsx)(`span`, {
                    className: `ce-code`,
                    children: `effective_to`
                }), `, code entries get an `, (0, C.jsx)(`span`, {
                    className: `ce-code`,
                    children: `effective_from`
                }), ` — zero code deployment on a regime switch.`]
            })
        })]
    })
}

function ct() {
    return o({
        queryKey: [`statutory`, `engine`],
        queryFn: () => A(`/engine/`, de),
        staleTime: 300 * 1e3
    })
}
var lt = {
        per_employee_slip: `Form V wage slips · appointment letters`,
        tabular_register: `Forms I & IV · leave / fines registers`,
        day_grid_muster: `Form IX attendance-cum-muster roll`,
        key_value_form: `PT & LWF returns · registrations · challans`,
        freeform: `escape hatch — notices, abstracts`
    },
    ut = [`per_employee_slip`, `tabular_register`, `day_grid_muster`, `key_value_form`, `freeform`];

function dt() {
    let {
        data: e,
        isLoading: t,
        error: n
    } = ct(), [r, i] = (0, S.useState)(null);
    if (t) return (0, C.jsx)(E, {});
    if (n || !e) return (0, C.jsx)(Z, {
        tone: `bad`,
        icon: `⛔`,
        children: `Failed to load the engine console.`
    });
    let {
        definitions: a,
        dictionary: o,
        renderer_templates: s
    } = e;
    return (0, C.jsxs)(C.Fragment, {
        children: [(0, C.jsxs)(Z, {
            tone: `info`,
            icon: `🧬`,
            children: [(0, C.jsx)(`b`, {
                children: `Forms are data, not code — non-negotiable.`
            }), ` Every statutory artifact is a versioned JSON definition validating against`, ` `, (0, C.jsx)(`span`, {
                className: `ce-code`,
                children: `compliance_form_schema.json`
            }), ` (v1); the engines are generic interpreters. A regulatory change ships as a repository revision, not a release.`]
        }), (0, C.jsx)(Y, {
            title: `CONTENT-OPS PIPELINE`,
            children: (0, C.jsx)(be, {
                steps: [{
                    icon: `📰`,
                    label: `Gazette-watch`,
                    sub: `change queue`
                }, {
                    icon: `✍️`,
                    label: `Analyst`,
                    sub: `definition rev +1`
                }, {
                    icon: `⚖️`,
                    label: `Client verification`,
                    sub: `compliance expert signs off`
                }, {
                    icon: `🚀`,
                    label: `Publish`,
                    sub: `effective-dated`
                }, {
                    icon: `🔍`,
                    label: `Quarterly audit`,
                    sub: `re-verify High-confidence`
                }]
            })
        }), (0, C.jsx)(ye, {}), (0, C.jsxs)(`div`, {
            className: `ce-grid`,
            children: [(0, C.jsxs)(`div`, {
                children: [(0, C.jsx)(Y, {
                    title: `SEED DEFINITIONS · SCHEMA v1`,
                    children: (0, C.jsx)(Q, {
                        scroll: !0,
                        headers: [`ID`, `Form`, `Renderer`, `Effective`, `Research`, `Legal`, ``],
                        isEmpty: a.length === 0,
                        colSpan: 7,
                        children: a.map(e => (0, C.jsxs)(`tr`, {
                            children: [(0, C.jsx)(`td`, {
                                style: {
                                    fontWeight: 800,
                                    whiteSpace: `nowrap`
                                },
                                children: e.klc_id
                            }), (0, C.jsxs)(`td`, {
                                children: [(0, C.jsx)(`b`, {
                                    children: e.form_number || `—`
                                }), e.title ? (0, C.jsxs)(`span`, {
                                    style: {
                                        color: `var(--ink-subtle)`
                                    },
                                    children: [` · `, e.title]
                                }) : null]
                            }), (0, C.jsx)(`td`, {
                                children: e.template ? (0, C.jsx)(`span`, {
                                    className: `ce-code`,
                                    children: e.template
                                }) : `—`
                            }), (0, C.jsxs)(`td`, {
                                style: {
                                    fontSize: 12,
                                    whiteSpace: `nowrap`
                                },
                                children: [e.effective_from, ` · rev `, e.rev]
                            }), (0, C.jsx)(`td`, {
                                children: (0, C.jsx)(`span`, {
                                    className: `chip ci`,
                                    children: e.research_status
                                })
                            }), (0, C.jsx)(`td`, {
                                children: (0, C.jsx)(`span`, {
                                    className: `chip cl`,
                                    children: e.legal_review
                                })
                            }), (0, C.jsx)(`td`, {
                                style: {
                                    textAlign: `right`,
                                    whiteSpace: `nowrap`
                                },
                                children: (0, C.jsx)(`button`, {
                                    className: `btn bs bxs`,
                                    type: `button`,
                                    onClick: () => i(e.klc_id),
                                    children: `Definition`
                                })
                            })]
                        }, `${e.klc_id}-${e.rev}`))
                    })
                }), (0, C.jsxs)(Y, {
                    title: `DATA DICTIONARY · PUBLISHED CONTRACT`,
                    children: [(0, C.jsxs)(`div`, {
                        className: `ce-muted`,
                        style: {
                            marginBottom: 8
                        },
                        children: [`Definitions reference payroll via dotted paths (v`, o.version, `). Adding a path is an engineering change; using one is not.`]
                    }), (0, C.jsx)(`div`, {
                        style: {
                            display: `flex`,
                            gap: 6,
                            flexWrap: `wrap`
                        },
                        children: o.available.map(e => (0, C.jsx)(`span`, {
                            className: `ce-code`,
                            children: e
                        }, e))
                    }), o.gaps.length > 0 && (0, C.jsxs)(`div`, {
                        className: `ce-muted`,
                        style: {
                            marginTop: 10
                        },
                        children: [(0, C.jsxs)(`b`, {
                            children: [`Gaps — block publish (`, o.gaps.length, `):`]
                        }), ` `, o.gaps.map(e => (0, C.jsx)(`span`, {
                            className: `ce-code`,
                            title: e.reason,
                            style: {
                                marginRight: 4
                            },
                            children: e.path
                        }, e.path))]
                    }), (0, C.jsxs)(Z, {
                        tone: `default`,
                        icon: `🔒`,
                        children: [(0, C.jsx)(`b`, {
                            children: `PII policy enforced at the assembler:`
                        }), ` Aadhaar always masked, bank accounts partially masked — via field`, ` `, (0, C.jsx)(`span`, {
                            className: `ce-code`,
                            children: `mask`
                        }), ` attributes, never per-form code.`]
                    })]
                })]
            }), (0, C.jsxs)(`div`, {
                children: [(0, C.jsx)(Y, {
                    title: `GENERIC RENDERERS`,
                    children: ut.map(e => (0, C.jsx)(X, {
                        icon: `🧩`,
                        label: s.includes(e) ? lt[e] : `${lt[e]} · not yet implemented`,
                        value: (0, C.jsx)(`span`, {
                            className: `ce-code`,
                            children: e
                        })
                    }, e))
                }), (0, C.jsxs)(Y, {
                    compact: !0,
                    title: `ENGINEERING DECISIONS`,
                    children: [(0, C.jsx)(X, {
                        icon: `✅`,
                        label: `Expression language`,
                        value: `CEL (cel-python) — sandboxed, AST/cost-limited`
                    }), (0, C.jsx)(X, {
                        icon: `✅`,
                        label: `PDF engine`,
                        value: `reportlab — fine through Phase 2`
                    }), (0, C.jsx)(X, {
                        icon: `✅`,
                        label: `Repository admin`,
                        value: `Django admin, read-only interim`
                    }), (0, C.jsx)(X, {
                        icon: `✅`,
                        label: `Legal review`,
                        value: `No internal gate — client verifies against applicable law`
                    }), (0, C.jsx)(X, {
                        icon: `🔓`,
                        label: `Slab tables as reference data`,
                        value: `Open — resolve before Phase 1 state build-out`
                    })]
                })]
            })]
        }), (0, C.jsx)(ze, {
            klcId: r,
            onClose: () => i(null)
        })]
    })
}
var ft = [{
    id: `overview`,
    label: `Overview`
}, {
    id: `calendar`,
    label: `Calendar`
}, {
    id: `documents`,
    label: `Documents`
}, {
    id: `library`,
    label: `Library`
}, {
    id: `regime`,
    label: `Regime Map`
}, {
    id: `engine`,
    label: `Engine Console`
}];

function pt() {
    let [e, t] = (0, S.useState)(`overview`), n = J({
        applicableOnly: !1,
        page: 1,
        pageSize: 1
    });
    return (0, C.jsxs)(`div`, {
        id: `sta-admin`,
        className: `role-panel active`,
        children: [(0, C.jsxs)(`div`, {
            className: `ce-hdr`,
            children: [(0, C.jsxs)(`div`, {
                className: `ce-hdr-top`,
                children: [(0, C.jsx)(`h2`, {
                    children: `Compliance`
                }), (0, C.jsx)(`span`, {
                    className: `ce-pill`,
                    children: `Statutory Engine`
                }), (0, C.jsx)(`span`, {
                    className: `chip ci`,
                    title: `Every form is a versioned JSON definition — a regulatory change ships as a repository revision, not a release`,
                    children: `⚙ Forms are data, not code`
                })]
            }), (0, C.jsx)(`p`, {
                className: `ce-tag`,
                children: `Registers, returns, registrations, challans, wage slips & notices — auto-generated from Kredily payroll & attendance. Central + every state & UT (top 10 detailed), dual-regime aware.`
            }), (0, C.jsx)(`div`, {
                className: `ce-subtabs`,
                children: ft.map(r => (0, C.jsxs)(`button`, {
                    type: `button`,
                    className: `ce-stab ${e===r.id?`active`:``}`,
                    onClick: () => t(r.id),
                    children: [r.label, r.id === `library` && n.data && (0, C.jsx)(`span`, {
                        className: `chip ci`,
                        style: {
                            marginLeft: 4,
                            padding: `1px 7px`
                        },
                        children: n.data.total
                    })]
                }, r.id))
            })]
        }), (0, C.jsxs)(`div`, {
            className: `ce-screen active`,
            children: [e === `overview` && (0, C.jsx)(Te, {
                onNavigate: t
            }), e === `calendar` && (0, C.jsx)(Ae, {}), e === `documents` && (0, C.jsx)(Ue, {}), e === `library` && (0, C.jsx)(at, {}), e === `regime` && (0, C.jsx)(st, {}), e === `engine` && (0, C.jsx)(dt, {})]
        })]
    })
}

function mt() {
    let {
        user: e,
        isLoading: t
    } = c(), n = r(), i = e ? .actualRole ? ? e ? .role ? ? `employee`, a = i === `admin` || i === `ceo` || !!e ? .isMultiCompany;
    return (0, S.useEffect)(() => {
        !t && !a && n({
            to: `/dashboard`
        })
    }, [t, a, n]), t || !a ? (0, C.jsx)(E, {}) : (0, C.jsx)(`div`, {
        id: `view-statutory`,
        className: `view active`,
        children: (0, C.jsx)(pt, {})
    })
}
export {
    mt as component
};