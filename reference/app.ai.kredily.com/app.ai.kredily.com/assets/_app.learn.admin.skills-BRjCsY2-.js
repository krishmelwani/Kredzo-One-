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
    t as i
} from "./Modal-C3p2NS52.js";
import {
    W as a,
    h as o,
    ot as s,
    q as c,
    st as l,
    u,
    z as d
} from "./use-learn-CLzHll5K.js";
var f = e(t(), 1),
    p = n(),
    m = [`Soft Skills`, `Sales`, `Tools`, `Management`, `Compliance`, `HR Ops`, `Product`, `Support`];

function h() {
    let {
        toast: e
    } = r(), t = a(), n = u({
        limit: 200
    }), i = d(), o = c(), [s, l] = (0, f.useState)(null), [m, h] = (0, f.useState)(null), v = () => o.mutate({}, {
        onSuccess: t => e({
            variant: `success`,
            title: t.created ? `Kredily default taxonomy synced — ${t.created} skill${t.created>1?`s`:``} added` : `Kredily default taxonomy already in place — nothing to add`
        }),
        onError: () => e({
            variant: `error`,
            title: `Sync failed — please retry`
        })
    });
    if (t.isError) return (0, p.jsx)(`div`, {
        className: `p2-card`,
        children: `Couldn’t load skills. Please retry.`
    });
    if (!t.data) return (0, p.jsx)(`div`, {
        className: `p2-card`,
        style: {
            color: `var(--ink-muted)`
        },
        children: `Loading…`
    });
    let y = e => (n.data ? .items ? ? []).filter(t => t.skills.some(t => t.skill_id === e)).length,
        b = e => t.data ? .items.find(t => t.id === e) ? .name ? ? String(e),
        x = (() => {
            if (!n.data) return null;
            let e = new Map;
            for (let n of t.data.items) {
                let t = n.category || `Uncategorised`,
                    r = e.get(t) ? ? {
                        total: 0,
                        covered: 0
                    };
                r.total += 1, y(n.id) > 0 && (r.covered += 1), e.set(t, r)
            }
            return [...e.entries()].map(([e, t]) => ({
                category: e,
                pct: Math.round(t.covered / t.total * 100)
            })).sort((e, t) => e.category.localeCompare(t.category))
        })();
    return (0, p.jsxs)(p.Fragment, {
        children: [(0, p.jsxs)(`div`, {
            className: `p2-ai`,
            children: [(0, p.jsx)(`div`, {
                className: `p2-ai-icon`,
                children: `🧠`
            }), (0, p.jsxs)(`div`, {
                className: `p2-ai-body`,
                children: [(0, p.jsx)(`div`, {
                    className: `p2-ai-label`,
                    children: `Skill graph · first-class`
                }), (0, p.jsxs)(`div`, {
                    className: `p2-ai-text`,
                    children: [`Courses `, (0, p.jsx)(`b`, {
                        children: `cover`
                    }), ` skills at a level → completions write the `, (0, p.jsx)(`b`, {
                        children: `proficiency ledger`
                    }), ` → roles`, ` `, (0, p.jsx)(`b`, {
                        children: `require`
                    }), ` skills. PMS reads this seam — it never creates it.`]
                })]
            }), (0, p.jsx)(`div`, {
                className: `p2-ai-chips`,
                children: (0, p.jsx)(`button`, {
                    type: `button`,
                    className: `p2-ai-chip`,
                    disabled: o.isPending,
                    onClick: v,
                    children: `Sync default taxonomy`
                })
            })]
        }), (0, p.jsxs)(`div`, {
            className: `lrn-two`,
            children: [(0, p.jsx)(`div`, {
                children: (0, p.jsxs)(`div`, {
                    className: `p2-card`,
                    children: [(0, p.jsxs)(`div`, {
                        className: `p2-card-title`,
                        children: [(0, p.jsx)(`span`, {
                            children: `Skill taxonomy`
                        }), (0, p.jsx)(`button`, {
                            type: `button`,
                            className: `btn bp bsm`,
                            onClick: () => l(`new`),
                            children: `＋ Add skill`
                        })]
                    }), (0, p.jsx)(`div`, {
                        className: `p2-tbl`,
                        children: (0, p.jsx)(`div`, {
                            className: `lrn-tbl-scroll`,
                            children: (0, p.jsxs)(`table`, {
                                className: `tbl-std no-std`,
                                children: [(0, p.jsx)(`thead`, {
                                    children: (0, p.jsxs)(`tr`, {
                                        children: [(0, p.jsx)(`th`, {
                                            children: `Skill`
                                        }), (0, p.jsx)(`th`, {
                                            children: `Category`
                                        }), (0, p.jsx)(`th`, {
                                            children: `Covering courses`
                                        }), (0, p.jsx)(`th`, {
                                            children: `People with proficiency`
                                        }), (0, p.jsx)(`th`, {
                                            style: {
                                                textAlign: `right`
                                            }
                                        })]
                                    })
                                }), (0, p.jsxs)(`tbody`, {
                                    children: [t.data.items.map(e => {
                                        let t = y(e.id);
                                        return (0, p.jsxs)(`tr`, {
                                            children: [(0, p.jsx)(`td`, {
                                                style: {
                                                    fontWeight: 700
                                                },
                                                children: e.name
                                            }), (0, p.jsx)(`td`, {
                                                children: (0, p.jsx)(`span`, {
                                                    className: `chip ci`,
                                                    children: e.category || `—`
                                                })
                                            }), (0, p.jsx)(`td`, {
                                                children: t || (0, p.jsx)(`span`, {
                                                    className: `v-red`,
                                                    children: `0 ⚠`
                                                })
                                            }), (0, p.jsx)(`td`, {
                                                children: e.people_with_proficiency ? ? `—`
                                            }), (0, p.jsx)(`td`, {
                                                style: {
                                                    textAlign: `right`
                                                },
                                                children: (0, p.jsx)(`button`, {
                                                    type: `button`,
                                                    className: `btn bs bxs`,
                                                    onClick: () => l(e),
                                                    children: `✎`
                                                })
                                            })]
                                        }, e.id)
                                    }), !t.data.items.length && (0, p.jsx)(`tr`, {
                                        children: (0, p.jsx)(`td`, {
                                            colSpan: 5,
                                            style: {
                                                color: `var(--ink-muted)`
                                            },
                                            children: `No skills yet — add your taxonomy.`
                                        })
                                    })]
                                })]
                            })
                        })
                    })]
                })
            }), (0, p.jsxs)(`div`, {
                children: [(0, p.jsxs)(`div`, {
                    className: `p2-card`,
                    children: [(0, p.jsx)(`div`, {
                        className: `p2-card-title`,
                        children: (0, p.jsx)(`span`, {
                            children: `Org skill coverage`
                        })
                    }), (0, p.jsx)(`div`, {
                        style: {
                            fontSize: 11,
                            color: `var(--ink-muted)`,
                            marginBottom: 8
                        },
                        children: `Share of each category’s skills covered by at least one course`
                    }), x === null && (0, p.jsx)(`div`, {
                        style: {
                            fontSize: 12,
                            color: `var(--ink-muted)`
                        },
                        children: `Loading…`
                    }), (x ? ? []).map(e => (0, p.jsxs)(`div`, {
                        className: `lrn-skillrow`,
                        children: [(0, p.jsx)(`div`, {
                            style: {
                                flex: 1,
                                minWidth: 0
                            },
                            children: (0, p.jsx)(`div`, {
                                className: `lrn-row-t`,
                                children: e.category
                            })
                        }), (0, p.jsxs)(`div`, {
                            style: {
                                display: `flex`,
                                alignItems: `center`,
                                gap: 8
                            },
                            children: [(0, p.jsx)(`div`, {
                                className: `lrn-prog`,
                                style: {
                                    width: 110
                                },
                                children: (0, p.jsx)(`div`, {
                                    className: `lrn-prog-b`,
                                    style: {
                                        width: `${e.pct}%`
                                    }
                                })
                            }), (0, p.jsxs)(`b`, {
                                style: {
                                    fontSize: 11.5
                                },
                                className: e.pct >= 70 ? `v-green` : e.pct >= 50 ? `v-amber` : `v-red`,
                                children: [e.pct, `%`]
                            })]
                        })]
                    }, e.category)), x !== null && !x.length && (0, p.jsx)(`div`, {
                        style: {
                            fontSize: 12,
                            color: `var(--ink-muted)`
                        },
                        children: `No categorised skills yet.`
                    })]
                }), (0, p.jsxs)(`div`, {
                    className: `p2-card`,
                    style: {
                        marginBottom: 0
                    },
                    children: [(0, p.jsx)(`div`, {
                        className: `p2-card-title`,
                        children: (0, p.jsx)(`span`, {
                            children: `Role requirements`
                        })
                    }), (i.data ? .role_requirements ? ? []).map(e => (0, p.jsxs)(`div`, {
                        className: `lrn-row`,
                        children: [(0, p.jsxs)(`div`, {
                            style: {
                                flex: 1,
                                minWidth: 0
                            },
                            children: [(0, p.jsx)(`div`, {
                                className: `lrn-row-t`,
                                children: e.designation_name || `Designation ${e.designation_id}`
                            }), (0, p.jsx)(`div`, {
                                className: `lrn-row-s`,
                                children: e.skills.map(e => `${e.name??b(e.skill_id)} L${e.level}`).join(` · `) || `No requirements yet`
                            })]
                        }), (0, p.jsx)(`button`, {
                            type: `button`,
                            className: `btn bs bxs`,
                            onClick: () => h(e),
                            children: `Edit`
                        })]
                    }, e.designation_id)), !(i.data ? .role_requirements ? ? []).length && (0, p.jsx)(`div`, {
                        style: {
                            fontSize: 12,
                            color: `var(--ink-muted)`
                        },
                        children: `No role requirements yet.`
                    })]
                })]
            })]
        }), s !== null && (0, p.jsx)(g, {
            skill: s === `new` ? null : s,
            onClose: () => l(null)
        }), m && (0, p.jsx)(_, {
            requirement: m,
            skills: t.data.items,
            onClose: () => h(null)
        })]
    })
}

function g({
    skill: e,
    onClose: t
}) {
    let {
        toast: n
    } = r(), [a, c] = (0, f.useState)(e ? .name ? ? ``), [l, u] = (0, f.useState)(e ? .category || `Soft Skills`), [d, h] = (0, f.useState)(e ? .level_anchors ? ? ``), g = o(), _ = s(), v = g.isPending || _.isPending;
    return (0, p.jsxs)(i, {
        open: !0,
        onOpenChange: e => !e && t(),
        icon: `🧠`,
        title: e ? `Edit skill — ${e.name}` : `Add skill`,
        subtitle: `Define levels so courses & roles can reference them`,
        footer: (0, p.jsxs)(p.Fragment, {
            children: [(0, p.jsx)(`button`, {
                type: `button`,
                className: `btn bs`,
                onClick: t,
                children: `Cancel`
            }), (0, p.jsx)(`button`, {
                type: `button`,
                className: `btn bp`,
                disabled: v,
                onClick: () => {
                    if (!a.trim()) {
                        n({
                            variant: `error`,
                            title: `Give the skill a name`
                        });
                        return
                    }
                    let r = {
                            onSuccess: () => {
                                n({
                                    variant: `success`,
                                    title: e ? `Skill updated 🧠` : `Skill added to taxonomy 🧠`
                                }), t()
                            }
                        },
                        i = {
                            name: a.trim(),
                            category: l,
                            level_anchors: d.trim()
                        };
                    e ? _.mutate({
                        id: e.id,
                        ...i
                    }, r) : g.mutate(i, r)
                },
                children: e ? `Save skill` : `Add skill`
            })]
        }),
        children: [(0, p.jsxs)(`div`, {
            className: `form-row`,
            children: [(0, p.jsxs)(`div`, {
                className: `form-group`,
                children: [(0, p.jsx)(`label`, {
                    className: `form-label`,
                    children: `Skill name`
                }), (0, p.jsx)(`input`, {
                    className: `form-input`,
                    value: a,
                    placeholder: `e.g. Public Speaking`,
                    onChange: e => c(e.target.value)
                })]
            }), (0, p.jsxs)(`div`, {
                className: `form-group`,
                children: [(0, p.jsx)(`label`, {
                    className: `form-label`,
                    children: `Category`
                }), (0, p.jsx)(`select`, {
                    className: `form-input`,
                    value: l,
                    onChange: e => u(e.target.value),
                    children: m.map(e => (0, p.jsx)(`option`, {
                        children: e
                    }, e))
                })]
            })]
        }), (0, p.jsxs)(`div`, {
            className: `form-group`,
            style: {
                marginTop: 12
            },
            children: [(0, p.jsx)(`label`, {
                className: `form-label`,
                children: `Level anchors (1–5)`
            }), (0, p.jsx)(`input`, {
                className: `form-input`,
                value: d,
                placeholder: `L1 = aware · L3 = independent · L5 = teaches others`,
                onChange: e => h(e.target.value)
            })]
        })]
    })
}

function _({
    requirement: e,
    skills: t,
    onClose: n
}) {
    let {
        toast: a
    } = r(), o = l(), [s, c] = (0, f.useState)(e.skills.map(e => ({
        skill_id: e.skill_id,
        level: e.level
    })));
    return (0, p.jsxs)(i, {
        open: !0,
        onOpenChange: e => !e && n(),
        icon: `🧩`,
        title: `Role–skill matrix — ${e.designation_name||e.designation_id}`,
        subtitle: `Roles declare required skills — Learn & PMS both read this`,
        footer: (0, p.jsxs)(p.Fragment, {
            children: [(0, p.jsx)(`button`, {
                type: `button`,
                className: `btn bs`,
                onClick: n,
                children: `Cancel`
            }), (0, p.jsx)(`button`, {
                type: `button`,
                className: `btn bp`,
                disabled: o.isPending,
                onClick: () => o.mutate({
                    designation_id: e.designation_id,
                    skills: s
                }, {
                    onSuccess: () => {
                        a({
                            variant: `success`,
                            title: `Role requirements saved 🧩`
                        }), n()
                    }
                }),
                children: `Save matrix`
            })]
        }),
        children: [s.map((e, n) => (0, p.jsxs)(`div`, {
            className: `lrn-row`,
            style: {
                gap: 8
            },
            children: [(0, p.jsx)(`select`, {
                className: `form-input`,
                style: {
                    flex: 1,
                    fontSize: 12
                },
                value: e.skill_id,
                onChange: e => c(s.map((t, r) => r === n ? { ...t,
                    skill_id: Number(e.target.value)
                } : t)),
                children: t.map(e => (0, p.jsx)(`option`, {
                    value: e.id,
                    children: e.name
                }, e.id))
            }), (0, p.jsx)(`select`, {
                className: `form-input`,
                style: {
                    width: 90,
                    fontSize: 12
                },
                value: e.level,
                onChange: e => c(s.map((t, r) => r === n ? { ...t,
                    level: Number(e.target.value)
                } : t)),
                children: [1, 2, 3, 4, 5].map(e => (0, p.jsxs)(`option`, {
                    value: e,
                    children: [`L`, e]
                }, e))
            }), (0, p.jsx)(`button`, {
                type: `button`,
                className: `btn bs bxs`,
                onClick: () => c(s.filter((e, t) => t !== n)),
                children: `✕`
            })]
        }, n)), (0, p.jsx)(`button`, {
            type: `button`,
            className: `btn bs bsm`,
            style: {
                marginTop: 6
            },
            onClick: () => t.length && c([...s, {
                skill_id: t[0].id,
                level: 2
            }]),
            children: `＋ Add skill`
        })]
    })
}
var v = h;
export {
    v as component
};