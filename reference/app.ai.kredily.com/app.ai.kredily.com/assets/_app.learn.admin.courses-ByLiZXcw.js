import {
    i as e
} from "./chunk-aKtaBQYM.js";
import {
    t
} from "./react-DxZHKUKd.js";
import {
    r as n
} from "./route-ohC5rtM0.js";
import {
    t as r
} from "./jsx-runtime-BqYSgJeI.js";
import {
    n as i
} from "./Toast-3fL0CG5X.js";
import "./ui-DNbO7hJK.js";
import {
    t as a
} from "./Modal-C3p2NS52.js";
import {
    a as o,
    i as s,
    o as c,
    r as l,
    u
} from "./bits-AUt4oddJ.js";
import {
    M as d,
    N as f,
    R as p,
    W as m,
    ct as h,
    d as g,
    f as _,
    l as v,
    nt as y,
    o as b,
    s as x,
    tt as S,
    u as C,
    y as w
} from "./use-learn-CLzHll5K.js";
import {
    a as T,
    i as E,
    l as D,
    o as O,
    s as k
} from "./table-C8Wxrdig.js";
import {
    a as A,
    i as j,
    n as M,
    o as N,
    r as P
} from "./upload-CiMUgjz_.js";
var F = e(t(), 1),
    I = r(),
    L = [
        [`all`, `All`],
        [`published`, `Published`],
        [`draft`, `Drafts`],
        [`in_review`, `In review`],
        [`archived`, `Archived`]
    ],
    R = [`Onboarding`, `Sales`, `Compliance`, `Tools`, `Soft Skills`, `Management`, `Product`, `Support`, `HR Ops`],
    z = [
        [`video`, `▶ Video`],
        [`document`, `📄 Document`],
        [`text`, `📝 Rich text`],
        [`quiz`, `❓ Quiz`]
    ],
    B = n(`/_app/learn/admin/courses`);

function V() {
    let {
        sub: e
    } = B.useSearch(), t = B.useNavigate(), n = e === `blocks` ? `blocks` : `courses`, r = e => t({
        search: e === `blocks` ? {
            sub: `blocks`
        } : {}
    }), [i, a] = (0, F.useState)(null);
    return i === null ? (0, I.jsxs)(I.Fragment, {
        children: [(0, I.jsxs)(`div`, {
            className: `p2-itabs`,
            children: [(0, I.jsx)(`button`, {
                type: `button`,
                className: `p2-itab ${n===`courses`?`active`:``}`,
                onClick: () => r(`courses`),
                children: `Courses`
            }), (0, I.jsx)(`button`, {
                type: `button`,
                className: `p2-itab ${n===`blocks`?`active`:``}`,
                onClick: () => r(`blocks`),
                children: `Content Blocks`
            })]
        }), n === `courses` ? (0, I.jsx)(H, {
            onEdit: e => a(e),
            onNew: () => a(`new`)
        }) : (0, I.jsx)(J, {})]
    }) : (0, I.jsx)(G, {
        courseId: i === `new` ? null : i,
        onBack: () => a(null)
    })
}

function H({
    onEdit: e,
    onNew: t
}) {
    let {
        toast: n
    } = i(), [r, a] = (0, F.useState)(`all`), o = C({
        limit: 200
    }), s = w(), c = b(), l = p(), u = (0, F.useMemo)(() => o.data ? .items ? ? [], [o.data]), d = (0, F.useMemo)(() => r === `all` ? u : u.filter(e => e.status === r), [u, r]), f = (0, F.useMemo)(() => {
        let e = {
            all: u.length
        };
        for (let t of u) e[t.status] = (e[t.status] ? ? 0) + 1;
        return e
    }, [u]), m = D(d, {
        search: (e, t) => `${e.title} ${e.category}`.toLowerCase().includes(t),
        sortVals: {
            t: e => e.title,
            ver: e => e.version,
            enr: e => e.stats ? .enrolled ? ? 0,
            compl: e => e.stats ? .completed_pct ? ? 0
        }
    });
    return o.isError ? (0, I.jsx)(`div`, {
        className: `p2-card`,
        children: `Couldn’t load courses. Please retry.`
    }) : (0, I.jsxs)(I.Fragment, {
        children: [(0, I.jsx)(`div`, {
            style: {
                display: `flex`,
                gap: 8,
                flexWrap: `wrap`,
                marginBottom: 12
            },
            children: L.map(([e, t]) => (0, I.jsxs)(`button`, {
                type: `button`,
                className: `lrn-cat ${r===e?`on`:``}`,
                onClick: () => a(e),
                children: [t, ` · `, f[e] ? ? 0]
            }, e))
        }), (0, I.jsxs)(`div`, {
            className: `p2-card`,
            children: [(0, I.jsxs)(`div`, {
                className: `p2-card-title`,
                children: [(0, I.jsx)(`span`, {
                    children: `Course library`
                }), (0, I.jsx)(`span`, {
                    style: {
                        display: `flex`,
                        gap: 8,
                        flexWrap: `wrap`
                    },
                    children: (0, I.jsx)(`button`, {
                        type: `button`,
                        className: `btn bp bsm`,
                        onClick: t,
                        children: `＋ New course`
                    })
                })]
            }), (0, I.jsx)(`div`, {
                className: `tbl-toolbar`,
                children: (0, I.jsx)(O, {
                    value: m.q,
                    onChange: m.setQ,
                    placeholder: `Search course, category…`
                })
            }), (0, I.jsx)(`div`, {
                className: `p2-tbl`,
                children: (0, I.jsx)(`div`, {
                    className: `lrn-tbl-scroll`,
                    children: (0, I.jsxs)(`table`, {
                        className: `tbl-std no-std`,
                        children: [(0, I.jsx)(`thead`, {
                            children: (0, I.jsxs)(`tr`, {
                                children: [(0, I.jsx)(k, {
                                    label: `Course`,
                                    col: `t`,
                                    sort: m.sort,
                                    onSort: m.onSort
                                }), (0, I.jsx)(T, {
                                    label: `Skills`
                                }), (0, I.jsx)(T, {
                                    label: `Status`
                                }), (0, I.jsx)(k, {
                                    label: `Version`,
                                    col: `ver`,
                                    sort: m.sort,
                                    onSort: m.onSort
                                }), (0, I.jsx)(k, {
                                    label: `Enrolled`,
                                    col: `enr`,
                                    sort: m.sort,
                                    onSort: m.onSort
                                }), (0, I.jsx)(k, {
                                    label: `Completion`,
                                    col: `compl`,
                                    sort: m.sort,
                                    onSort: m.onSort
                                }), (0, I.jsx)(T, {})]
                            })
                        }), (0, I.jsxs)(`tbody`, {
                            children: [m.pageRows.map(t => (0, I.jsx)(U, {
                                course: t,
                                onEdit: () => e(t.id),
                                onDuplicate: () => s.mutate(t.id, {
                                    onSuccess: e => n({
                                        variant: `success`,
                                        title: `Duplicated as draft — “${e.title}”`
                                    })
                                }),
                                archiving: c.isPending || l.isPending,
                                onArchive: () => c.mutate(t.id, {
                                    onSuccess: () => n({
                                        variant: `info`,
                                        title: `Archived — enrollment history intact`
                                    }),
                                    onError: e => n({
                                        variant: `error`,
                                        title: e instanceof Error ? e.message : `Could not archive this course`
                                    })
                                }),
                                onRestore: () => l.mutate(t.id, {
                                    onSuccess: () => n({
                                        variant: `success`,
                                        title: `Restored to draft — edit and publish when ready`
                                    }),
                                    onError: e => n({
                                        variant: `error`,
                                        title: e instanceof Error ? e.message : `Could not restore this course`
                                    })
                                })
                            }, t.id)), !m.pageRows.length && (0, I.jsx)(`tr`, {
                                children: (0, I.jsx)(`td`, {
                                    colSpan: 7,
                                    style: {
                                        color: `var(--ink-muted)`
                                    },
                                    children: `No courses match`
                                })
                            })]
                        })]
                    })
                })
            }), (0, I.jsx)(E, {
                total: m.filtered.length,
                page: m.page,
                pageSize: m.pageSize,
                onPage: m.setPage,
                onPageSize: m.setPageSize
            })]
        })]
    })
}

function U({
    course: e,
    onEdit: t,
    onDuplicate: n,
    onArchive: r,
    onRestore: i,
    archiving: a
}) {
    let u = e.status === `archived`;
    return (0, I.jsxs)(`tr`, {
        children: [(0, I.jsx)(`td`, {
            style: {
                fontWeight: 700,
                minWidth: 220
            },
            children: (0, I.jsxs)(`span`, {
                style: {
                    display: `inline-flex`,
                    alignItems: `center`,
                    gap: 9
                },
                children: [(0, I.jsx)(s, {
                    g: e.gradient,
                    size: 30,
                    fontSize: 14,
                    children: e.icon
                }), (0, I.jsxs)(`span`, {
                    children: [e.title, (0, I.jsxs)(`div`, {
                        style: {
                            fontSize: 10.5,
                            color: `var(--ink-muted)`,
                            fontWeight: 500
                        },
                        children: [e.category, ` · `, c(e.duration_minutes), e.ai_assisted ? ` · ✦ AI-assisted` : ``]
                    })]
                })]
            })
        }), (0, I.jsx)(`td`, {
            style: {
                fontSize: 11.5
            },
            children: e.skills.map(e => (0, I.jsxs)(`span`, {
                className: `chip ci`,
                style: {
                    margin: 1
                },
                children: [e.name ? ? e.skill_id, ` L`, e.level]
            }, e.skill_id))
        }), (0, I.jsx)(`td`, {
            children: (0, I.jsx)(o, {
                status: e.status
            })
        }), (0, I.jsxs)(`td`, {
            children: [`v`, e.version]
        }), (0, I.jsx)(`td`, {
            children: e.stats ? .enrolled || `—`
        }), (0, I.jsx)(`td`, {
            children: e.stats ? .enrolled ? (0, I.jsxs)(`div`, {
                style: {
                    display: `flex`,
                    alignItems: `center`,
                    gap: 8
                },
                children: [(0, I.jsx)(l, {
                    pct: e.stats.completed_pct,
                    width: 70
                }), (0, I.jsxs)(`b`, {
                    style: {
                        fontSize: 11.5
                    },
                    className: e.stats.completed_pct >= 70 ? `v-green` : `v-amber`,
                    children: [e.stats.completed_pct, `%`]
                })]
            }) : `—`
        }), (0, I.jsxs)(`td`, {
            style: {
                textAlign: `right`,
                whiteSpace: `nowrap`
            },
            children: [(0, I.jsx)(`button`, {
                type: `button`,
                className: `btn bs bxs`,
                title: `Edit`,
                onClick: t,
                children: `✎`
            }), ` `, (0, I.jsx)(`button`, {
                type: `button`,
                className: `btn bs bxs`,
                title: `Duplicate`,
                onClick: n,
                children: `⧉`
            }), ` `, (0, I.jsx)(`button`, {
                type: `button`,
                className: `btn bs bxs`,
                title: u ? `Restore` : `Archive`,
                disabled: a,
                onClick: u ? i : r,
                children: u ? `↩` : `🗄`
            })]
        })]
    })
}

function W(e) {
    let t = e.content;
    return e.type === `video` ? t.file_key ? {
        file_key: t.file_key
    } : t.video_url ? .trim() ? {
        video_url: t.video_url.trim()
    } : {} : e.type === `document` ? t.file_key ? {
        file_key: t.file_key
    } : {} : e.type === `text` && t.html ? {
        html: t.html
    } : {}
}

function G({
    courseId: e,
    onBack: t
}) {
    let {
        toast: n
    } = i(), r = v(e), a = m(), o = x({
        limit: 100
    }), s = _(), c = y(), l = f(), [u, p] = (0, F.useState)(e == null ? {
        title: ``,
        category: `Onboarding`,
        lessons: [{
            title: `Untitled lesson`,
            type: `video`,
            minutes: 10,
            block_id: null,
            content: {}
        }],
        skills: [],
        pass_pct: 70,
        has_certificate: !0,
        questions: [],
        had_quiz: !1
    } : null), [g, b] = (0, F.useState)(!1), [S, C] = (0, F.useState)(!1), [w, T] = (0, F.useState)(e), E = d(), [D, O] = (0, F.useState)(null);
    if (e != null && !u) {
        if (r.isError) return (0, I.jsx)(`div`, {
            className: `p2-card`,
            children: `Couldn’t load the course.`
        });
        if (!r.data) return (0, I.jsx)(`div`, {
            className: `p2-card`,
            style: {
                color: `var(--ink-muted)`
            },
            children: `Loading…`
        });
        let e = r.data;
        return p({
            title: e.title,
            category: e.category || `Onboarding`,
            lessons: e.lessons.map(e => ({
                title: e.title,
                type: e.type,
                minutes: e.minutes ? ? 10,
                block_id: e.block_id,
                content: { ...e.content ? ? {}
                }
            })),
            skills: e.skills.map(e => ({
                skill_id: e.skill_id,
                level: e.level
            })),
            pass_pct: e.quiz ? .pass_pct ? ? 70,
            has_certificate: e.has_certificate,
            questions: (e.quiz ? .questions ? ? []).map(e => ({
                text: e.text,
                options: [...e.options],
                correct: [...e.correct ? ? []],
                multi: e.multi
            })),
            had_quiz: e.quiz != null
        }), null
    }
    if (!u) return null;
    let k = e => a.data ? .items.find(t => t.id === e) ? .name ? ? String(e),
        L = e => {
            if (!u.title.trim()) {
                n({
                    variant: `error`,
                    title: `Give the course a title`
                });
                return
            }
            let t = u.lessons.some(e => e.type === `quiz`),
                r = {
                    title: u.title.trim(),
                    category: u.category,
                    has_certificate: u.has_certificate,
                    lessons: u.lessons.map((e, t) => ({
                        title: e.title,
                        type: e.type,
                        minutes: e.minutes,
                        order: t + 1,
                        block_id: e.block_id ? ? null,
                        content: W(e)
                    })),
                    skills: u.skills,
                    pass_pct: u.pass_pct,
                    ...t && u.questions.length || u.had_quiz ? {
                        quiz: {
                            pass_pct: u.pass_pct,
                            questions: (t ? u.questions : []).map((e, t) => ({
                                text: e.text.trim(),
                                options: e.options.map(e => e.trim()),
                                correct: e.correct,
                                multi: e.multi,
                                order: t + 1
                            }))
                        }
                    } : {}
                },
                i = e => n({
                    variant: `error`,
                    title: e instanceof h ? e.message : `Save failed — please retry`
                }),
                a = () => {
                    t && u.questions.length && p(e => e && { ...e,
                        had_quiz: !0
                    })
                };
            w == null ? s.mutate(r, {
                onSuccess: t => {
                    a(), T(t.id), n({
                        variant: `success`,
                        title: `Draft saved 💾 — “${t.title}”`
                    }), e ? .(t.id)
                },
                onError: i
            }) : c.mutate({
                id: w,
                ...r
            }, {
                onSuccess: () => {
                    a(), n({
                        variant: `success`,
                        title: `Draft saved 💾 — “${u.title}”`
                    }), e ? .(w)
                },
                onError: i
            })
        },
        B = () => L(e => l.mutate(e, {
            onSuccess: () => {
                n({
                    variant: `success`,
                    title: `“${u.title}” published 🚀`
                }), t()
            },
            onError: e => n({
                variant: `error`,
                title: e instanceof h ? e.message : `Publish failed`
            })
        })),
        V = (e, t) => {
            let n = u.lessons.slice();
            n[e] = { ...n[e],
                ...t
            }, p({ ...u,
                lessons: n
            })
        },
        H = (e, t) => V(e, {
            content: { ...u.lessons[e].content,
                ...t
            }
        }),
        U = async (e, t, r) => {
            if (t.size > M[r].bytes) {
                n({
                    variant: `error`,
                    title: `File exceeds the ${M[r].label} limit`
                });
                return
            }
            O(e);
            let i;
            try {
                i = await E.mutateAsync({
                    kind: r,
                    filename: t.name,
                    content_type: t.type,
                    size_bytes: t.size
                })
            } catch (e) {
                n({
                    variant: `error`,
                    title: N(e)
                }), O(null);
                return
            }
            try {
                let n = await A(i, t);
                p(r => {
                    if (!r || !r.lessons[e]) return r;
                    let i = r.lessons.slice();
                    return i[e] = { ...i[e],
                        fileName: t.name,
                        content: { ...i[e].content,
                            file_key: n
                        }
                    }, { ...r,
                        lessons: i
                    }
                })
            } catch (e) {
                n({
                    variant: `error`,
                    title: e instanceof Error ? e.message : `The transfer to storage failed — please retry`
                })
            } finally {
                O(null)
            }
        },
        G = (e, t) => {
            let n = e + t;
            if (n < 0 || n >= u.lessons.length) return;
            let r = u.lessons.slice();
            [r[e], r[n]] = [r[n], r[e]], p({ ...u,
                lessons: r
            })
        },
        J = (e, t) => {
            let n = u.questions.slice();
            n[e] = { ...n[e],
                ...t
            }, p({ ...u,
                questions: n
            })
        },
        Y = (e, t, n) => {
            let r = u.questions[e].options.slice();
            r[t] = n, J(e, {
                options: r
            })
        },
        X = (e, t) => {
            let n = u.questions[e];
            J(e, {
                options: n.options.filter((e, n) => n !== t),
                correct: n.correct.filter(e => e !== t).map(e => e > t ? e - 1 : e)
            })
        },
        Z = (e, t) => {
            let n = u.questions[e];
            J(e, {
                correct: n.multi ? n.correct.includes(t) ? n.correct.filter(e => e !== t) : [...n.correct, t].sort((e, t) => e - t) : [t]
            })
        };
    return (0, I.jsxs)(I.Fragment, {
        children: [(0, I.jsxs)(`div`, {
            style: {
                display: `flex`,
                alignItems: `center`,
                gap: 10,
                marginBottom: 12,
                flexWrap: `wrap`
            },
            children: [(0, I.jsx)(`button`, {
                type: `button`,
                className: `btn bs bsm`,
                onClick: t,
                children: `← Courses`
            }), (0, I.jsx)(`input`, {
                className: `form-input`,
                style: {
                    flex: 1,
                    minWidth: 180,
                    fontSize: 14,
                    fontWeight: 800
                },
                value: u.title,
                placeholder: `Course title…`,
                onChange: e => p({ ...u,
                    title: e.target.value
                })
            }), (0, I.jsx)(`button`, {
                type: `button`,
                className: `btn bs bsm`,
                disabled: D != null,
                onClick: () => L(),
                children: `Save draft`
            }), (0, I.jsx)(`button`, {
                type: `button`,
                className: `btn bp bsm`,
                disabled: D != null,
                onClick: B,
                children: `Publish`
            })]
        }), (0, I.jsxs)(`div`, {
            className: `lrn-two`,
            children: [(0, I.jsx)(`div`, {
                children: (0, I.jsxs)(`div`, {
                    className: `p2-card`,
                    children: [(0, I.jsxs)(`div`, {
                        className: `p2-card-title`,
                        children: [(0, I.jsx)(`span`, {
                            children: `Lessons`
                        }), (0, I.jsx)(`span`, {
                            style: {
                                display: `flex`,
                                gap: 7
                            },
                            children: (0, I.jsx)(`button`, {
                                type: `button`,
                                className: `btn bs bxs`,
                                disabled: D != null,
                                onClick: () => C(!0),
                                children: `＋ From content block`
                            })
                        })]
                    }), u.lessons.map((e, t) => (0, I.jsxs)(`div`, {
                        style: {
                            border: `1px solid rgba(15,18,30,.08)`,
                            borderRadius: 12,
                            padding: `8px 10px`,
                            marginBottom: 7
                        },
                        children: [(0, I.jsxs)(`div`, {
                            className: `lrn-row`,
                            style: {
                                borderBottom: `none`,
                                padding: 0
                            },
                            children: [(0, I.jsxs)(`span`, {
                                style: {
                                    display: `inline-flex`,
                                    flexDirection: `column`,
                                    gap: 2
                                },
                                children: [(0, I.jsx)(`button`, {
                                    type: `button`,
                                    className: `btn bs bxs`,
                                    style: {
                                        padding: `0 5px`
                                    },
                                    disabled: t === 0 || D != null,
                                    onClick: () => G(t, -1),
                                    children: `▲`
                                }), (0, I.jsx)(`button`, {
                                    type: `button`,
                                    className: `btn bs bxs`,
                                    style: {
                                        padding: `0 5px`
                                    },
                                    disabled: t === u.lessons.length - 1 || D != null,
                                    onClick: () => G(t, 1),
                                    children: `▼`
                                })]
                            }), (0, I.jsx)(`span`, {
                                style: {
                                    fontWeight: 800,
                                    color: `var(--ink-subtle)`
                                },
                                children: t + 1
                            }), (0, I.jsx)(`div`, {
                                style: {
                                    flex: 1,
                                    minWidth: 0
                                },
                                children: (0, I.jsx)(`input`, {
                                    className: `form-input`,
                                    style: {
                                        fontSize: 12.5,
                                        fontWeight: 700
                                    },
                                    value: e.title,
                                    onChange: e => V(t, {
                                        title: e.target.value
                                    })
                                })
                            }), (0, I.jsx)(`select`, {
                                className: `form-input`,
                                style: {
                                    width: 110,
                                    fontSize: 11.5
                                },
                                value: e.type,
                                disabled: D != null,
                                onChange: n => {
                                    let {
                                        file_key: r,
                                        ...i
                                    } = e.content;
                                    V(t, {
                                        type: n.target.value,
                                        content: i,
                                        fileName: void 0
                                    })
                                },
                                children: z.map(([e, n]) => {
                                    let r = e === `quiz` && u.lessons.some((e, n) => n !== t && e.type === `quiz`);
                                    return (0, I.jsx)(`option`, {
                                        value: e,
                                        disabled: r,
                                        children: r ? `❓ Quiz · one per course` : n
                                    }, e)
                                })
                            }), (0, I.jsx)(`input`, {
                                className: `form-input`,
                                style: {
                                    width: 64,
                                    fontSize: 11.5
                                },
                                value: `${e.minutes}m`,
                                onChange: e => V(t, {
                                    minutes: parseInt(e.target.value, 10) || 0
                                })
                            }), (0, I.jsx)(`button`, {
                                type: `button`,
                                className: `btn bs bxs`,
                                disabled: D != null,
                                onClick: () => {
                                    let e = u.lessons.filter((e, n) => n !== t);
                                    p({ ...u,
                                        lessons: e.length ? e : [{
                                            title: `Untitled lesson`,
                                            type: `video`,
                                            minutes: 10,
                                            block_id: null,
                                            content: {}
                                        }]
                                    })
                                },
                                children: `✕`
                            })]
                        }), e.type === `video` && (0, I.jsxs)(`div`, {
                            style: {
                                display: `flex`,
                                alignItems: `center`,
                                gap: 8,
                                flexWrap: `wrap`,
                                marginTop: 6,
                                paddingLeft: 34
                            },
                            children: [(0, I.jsx)(`input`, {
                                className: `form-input`,
                                style: {
                                    flex: 1,
                                    minWidth: 160,
                                    fontSize: 11.5
                                },
                                value: e.content.video_url ? ? ``,
                                placeholder: `Video URL — YouTube / Vimeo / direct .mp4`,
                                onChange: e => H(t, {
                                    video_url: e.target.value
                                })
                            }), (0, I.jsxs)(`label`, {
                                className: `btn bs bxs`,
                                style: {
                                    cursor: D === t ? `wait` : `pointer`
                                },
                                children: [D === t ? `Uploading…` : `📎 Upload`, (0, I.jsx)(`input`, {
                                    type: `file`,
                                    accept: `.mp4,.webm,video/mp4,video/webm`,
                                    style: {
                                        display: `none`
                                    },
                                    disabled: D != null,
                                    onChange: e => {
                                        let n = e.target.files ? .[0];
                                        n && U(t, n, `video`), e.target.value = ``
                                    }
                                })]
                            }), e.content.file_key && (0, I.jsxs)(`span`, {
                                style: {
                                    fontSize: 11,
                                    color: `var(--ink-muted)`
                                },
                                children: [`📼 `, e.fileName ? ? e.content.file_key.split(`/`).pop()]
                            })]
                        }), e.type === `document` && (0, I.jsxs)(`div`, {
                            style: {
                                display: `flex`,
                                alignItems: `center`,
                                gap: 8,
                                flexWrap: `wrap`,
                                marginTop: 6,
                                paddingLeft: 34
                            },
                            children: [(0, I.jsxs)(`label`, {
                                className: `btn bs bxs`,
                                style: {
                                    cursor: D === t ? `wait` : `pointer`
                                },
                                children: [D === t ? `Uploading…` : `📎 Upload PDF`, (0, I.jsx)(`input`, {
                                    type: `file`,
                                    accept: `.pdf,application/pdf`,
                                    style: {
                                        display: `none`
                                    },
                                    disabled: D != null,
                                    onChange: e => {
                                        let n = e.target.files ? .[0];
                                        n && U(t, n, `document`), e.target.value = ``
                                    }
                                })]
                            }), e.content.file_key ? (0, I.jsxs)(`span`, {
                                style: {
                                    fontSize: 11,
                                    color: `var(--ink-muted)`
                                },
                                children: [`📄 `, e.fileName ? ? e.content.file_key.split(`/`).pop()]
                            }) : e.content.html ? (0, I.jsxs)(`span`, {
                                style: {
                                    fontSize: 11,
                                    color: `var(--ink-muted)`
                                },
                                children: [`🧩 inline content`, e.block_id == null ? `` : ` (from block)`]
                            }) : (0, I.jsx)(`span`, {
                                style: {
                                    fontSize: 11,
                                    color: `var(--ink-muted)`
                                },
                                children: `No document attached yet`
                            })]
                        }), e.type === `text` && (0, I.jsx)(`div`, {
                            style: {
                                marginTop: 6,
                                paddingLeft: 34
                            },
                            children: (0, I.jsx)(`textarea`, {
                                className: `form-input`,
                                rows: 3,
                                style: {
                                    fontSize: 11.5,
                                    width: `100%`
                                },
                                value: e.content.html ? ? ``,
                                placeholder: `Lesson body — paste or write the reading content…`,
                                onChange: e => H(t, {
                                    html: e.target.value
                                })
                            })
                        }), e.type === `quiz` && (0, I.jsxs)(`div`, {
                            style: {
                                marginTop: 6,
                                paddingLeft: 34
                            },
                            children: [(0, I.jsx)(`div`, {
                                style: {
                                    fontSize: 11,
                                    color: `var(--ink-muted)`,
                                    marginBottom: 6
                                },
                                children: `Final quiz — runs at this lesson. Tick the correct option(s); the pass mark is under Settings.`
                            }), u.questions.map((e, t) => (0, I.jsxs)(`div`, {
                                style: {
                                    border: `1px solid rgba(15,18,30,.08)`,
                                    borderRadius: 10,
                                    padding: `7px 9px`,
                                    marginBottom: 6
                                },
                                children: [(0, I.jsxs)(`div`, {
                                    style: {
                                        display: `flex`,
                                        alignItems: `center`,
                                        gap: 8
                                    },
                                    children: [(0, I.jsxs)(`span`, {
                                        style: {
                                            fontWeight: 800,
                                            fontSize: 11,
                                            color: `var(--ink-subtle)`
                                        },
                                        children: [`Q`, t + 1]
                                    }), (0, I.jsx)(`input`, {
                                        className: `form-input`,
                                        style: {
                                            flex: 1,
                                            fontSize: 11.5
                                        },
                                        value: e.text,
                                        placeholder: `Question text…`,
                                        onChange: e => J(t, {
                                            text: e.target.value
                                        })
                                    }), (0, I.jsxs)(`label`, {
                                        style: {
                                            fontSize: 10.5,
                                            display: `inline-flex`,
                                            alignItems: `center`,
                                            gap: 4,
                                            whiteSpace: `nowrap`
                                        },
                                        children: [(0, I.jsx)(`input`, {
                                            type: `checkbox`,
                                            checked: e.multi,
                                            onChange: n => J(t, {
                                                multi: n.target.checked,
                                                ...n.target.checked ? {} : {
                                                    correct: e.correct.slice(0, 1)
                                                }
                                            })
                                        }), `Multi`]
                                    }), (0, I.jsx)(`button`, {
                                        type: `button`,
                                        className: `btn bs bxs`,
                                        onClick: () => p({ ...u,
                                            questions: u.questions.filter((e, n) => n !== t)
                                        }),
                                        children: `✕`
                                    })]
                                }), e.options.map((n, r) => (0, I.jsxs)(`div`, {
                                    style: {
                                        display: `flex`,
                                        alignItems: `center`,
                                        gap: 8,
                                        marginTop: 5
                                    },
                                    children: [(0, I.jsx)(`input`, {
                                        type: e.multi ? `checkbox` : `radio`,
                                        checked: e.correct.includes(r),
                                        onChange: () => Z(t, r),
                                        title: `Correct answer`
                                    }), (0, I.jsx)(`input`, {
                                        className: `form-input`,
                                        style: {
                                            flex: 1,
                                            fontSize: 11.5
                                        },
                                        value: n,
                                        placeholder: `Option ${r+1}`,
                                        onChange: e => Y(t, r, e.target.value)
                                    }), (0, I.jsx)(`button`, {
                                        type: `button`,
                                        className: `btn bs bxs`,
                                        disabled: e.options.length <= 2,
                                        onClick: () => X(t, r),
                                        children: `✕`
                                    })]
                                }, r)), (0, I.jsx)(`button`, {
                                    type: `button`,
                                    className: `btn bs bxs`,
                                    style: {
                                        marginTop: 5
                                    },
                                    onClick: () => J(t, {
                                        options: [...e.options, ``]
                                    }),
                                    children: `＋ Option`
                                })]
                            }, t)), (0, I.jsx)(`button`, {
                                type: `button`,
                                className: `btn bs bxs`,
                                onClick: () => p({ ...u,
                                    questions: [...u.questions, {
                                        text: ``,
                                        options: [``, ``],
                                        correct: [],
                                        multi: !1
                                    }]
                                }),
                                children: `＋ Add question`
                            })]
                        })]
                    }, t)), (0, I.jsx)(`button`, {
                        type: `button`,
                        className: `btn bs bsm`,
                        disabled: D != null,
                        onClick: () => p({ ...u,
                            lessons: [...u.lessons, {
                                title: `New lesson`,
                                type: `video`,
                                minutes: 8,
                                block_id: null,
                                content: {}
                            }]
                        }),
                        children: `＋ Add lesson`
                    }), u.lessons.some(e => e.type === `quiz`) && (0, I.jsx)(`div`, {
                        style: {
                            fontSize: 11.5,
                            color: `var(--ink-muted)`,
                            marginTop: 8
                        },
                        children: `❓ A course has one final quiz — its questions are shared by the quiz lesson above.`
                    })]
                })
            }), (0, I.jsx)(`div`, {
                children: (0, I.jsxs)(`div`, {
                    className: `p2-card`,
                    children: [(0, I.jsx)(`div`, {
                        className: `p2-card-title`,
                        children: (0, I.jsx)(`span`, {
                            children: `Settings`
                        })
                    }), (0, I.jsxs)(`div`, {
                        className: `form-group`,
                        children: [(0, I.jsx)(`label`, {
                            className: `form-label`,
                            children: `Category`
                        }), (0, I.jsx)(`select`, {
                            className: `form-input`,
                            value: u.category,
                            onChange: e => p({ ...u,
                                category: e.target.value
                            }),
                            children: R.map(e => (0, I.jsx)(`option`, {
                                children: e
                            }, e))
                        })]
                    }), (0, I.jsxs)(`div`, {
                        className: `form-group`,
                        children: [(0, I.jsx)(`label`, {
                            className: `form-label`,
                            children: `Skills covered (writes proficiency on completion)`
                        }), (0, I.jsxs)(`div`, {
                            children: [u.skills.map((e, t) => (0, I.jsxs)(`span`, {
                                className: `chip ci`,
                                style: {
                                    margin: 2
                                },
                                children: [k(e.skill_id), ` · L`, e.level, ` `, (0, I.jsx)(`a`, {
                                    href: `#`,
                                    style: {
                                        color: `inherit`,
                                        textDecoration: `none`
                                    },
                                    onClick: e => {
                                        e.preventDefault(), p({ ...u,
                                            skills: u.skills.filter((e, n) => n !== t)
                                        })
                                    },
                                    children: `✕`
                                })]
                            }, e.skill_id)), (0, I.jsx)(`button`, {
                                type: `button`,
                                className: `btn bs bxs`,
                                onClick: () => b(!0),
                                children: `＋`
                            })]
                        })]
                    }), (0, I.jsxs)(`div`, {
                        className: `p2-set-row`,
                        children: [(0, I.jsxs)(`div`, {
                            className: `p2-set-lbl`,
                            children: [`Certificate on completion`, (0, I.jsx)(`span`, {
                                className: `p2-set-hint`,
                                children: `Org-branded, verifiable ID`
                            })]
                        }), (0, I.jsx)(`span`, {
                            className: `p2-sw ${u.has_certificate?`on`:``}`,
                            onClick: () => p({ ...u,
                                has_certificate: !u.has_certificate
                            })
                        })]
                    }), (0, I.jsxs)(`div`, {
                        className: `p2-set-row`,
                        children: [(0, I.jsx)(`div`, {
                            className: `p2-set-lbl`,
                            children: `Final quiz pass mark`
                        }), (0, I.jsx)(`input`, {
                            className: `form-input`,
                            style: {
                                width: 70
                            },
                            value: `${u.pass_pct}%`,
                            onChange: e => p({ ...u,
                                pass_pct: parseInt(e.target.value, 10) || 70
                            })
                        })]
                    })]
                })
            })]
        }), g && (0, I.jsx)(K, {
            skills: a.data ? .items ? ? [],
            loading: !a.data && !a.isError,
            failed: a.isError,
            onClose: () => b(!1),
            onAdd: (e, t) => {
                u.skills.some(t => t.skill_id === e) || p({ ...u,
                    skills: [...u.skills, {
                        skill_id: e,
                        level: t
                    }]
                }), b(!1)
            }
        }), S && (0, I.jsx)(q, {
            blocks: o.data ? .items ? ? [],
            onClose: () => C(!1),
            onInsert: e => {
                let t = e.type === `video` ? {
                    title: e.title,
                    type: `video`,
                    minutes: 6,
                    block_id: e.id,
                    content: e.file_key ? {
                        file_key: e.file_key
                    } : {
                        video_url: e.url ? ? ``
                    }
                } : e.type === `document` ? {
                    title: e.title,
                    type: `document`,
                    minutes: 6,
                    block_id: e.id,
                    content: e.file_key ? {
                        file_key: e.file_key
                    } : {}
                } : e.type === `link` ? {
                    title: e.title,
                    type: `text`,
                    minutes: 6,
                    block_id: e.id,
                    content: {
                        html: e.url && j(e.url) ? `<p><a href="${P(e.url)}">${P(e.title)}</a></p>` : ``
                    }
                } : {
                    title: e.title,
                    type: `text`,
                    minutes: 6,
                    block_id: e.id,
                    content: {
                        html: e.html ? ? ``
                    }
                };
                p({ ...u,
                    lessons: [...u.lessons, t]
                }), C(!1), n({
                    variant: `success`,
                    title: `Block inserted 🔁`
                })
            }
        })]
    })
}

function K({
    skills: e,
    loading: t,
    failed: n,
    onClose: r,
    onAdd: i
}) {
    let [o, s] = (0, F.useState)(null), c = e.length > 0 && !t && !n, l = o != null && e.some(e => e.id === o), u = c ? l ? o : e[0] ? .id ? ? null : null, [d, f] = (0, F.useState)(2);
    return (0, I.jsx)(a, {
        open: !0,
        onOpenChange: e => !e && r(),
        icon: `🧠`,
        title: `Add covered skill`,
        subtitle: `Completion writes this level to the proficiency ledger`,
        footer: (0, I.jsxs)(I.Fragment, {
            children: [(0, I.jsx)(`button`, {
                type: `button`,
                className: `btn bs`,
                onClick: r,
                children: `Cancel`
            }), (0, I.jsx)(`button`, {
                type: `button`,
                className: `btn bp`,
                disabled: u == null,
                onClick: () => u != null && i(u, d),
                children: `Add skill`
            })]
        }),
        children: (0, I.jsxs)(`div`, {
            className: `form-row`,
            children: [(0, I.jsx)(`div`, {
                className: `form-group`,
                children: c ? (0, I.jsxs)(I.Fragment, {
                    children: [(0, I.jsx)(`label`, {
                        className: `form-label`,
                        htmlFor: `lrn-cb-skill`,
                        children: `Skill`
                    }), (0, I.jsx)(`select`, {
                        id: `lrn-cb-skill`,
                        className: `form-input`,
                        value: u ? ? ``,
                        onChange: e => s(Number(e.target.value)),
                        children: e.map(e => (0, I.jsx)(`option`, {
                            value: e.id,
                            children: e.name
                        }, e.id))
                    })]
                }) : (0, I.jsxs)(I.Fragment, {
                    children: [(0, I.jsx)(`div`, {
                        className: `form-label`,
                        children: `Skill`
                    }), (0, I.jsx)(`div`, {
                        style: {
                            fontSize: 12,
                            color: `var(--ink-muted)`
                        },
                        children: t ? `Loading skills…` : n ? `Couldn’t load skills. Please retry.` : `No skills defined yet. Add them under Learn → Skills, then reopen this course.`
                    })]
                })
            }), (0, I.jsxs)(`div`, {
                className: `form-group`,
                children: [(0, I.jsx)(`label`, {
                    className: `form-label`,
                    children: `Level on completion`
                }), (0, I.jsx)(`select`, {
                    className: `form-input`,
                    value: d,
                    onChange: e => f(Number(e.target.value)),
                    children: [1, 2, 3, 4, 5].map(e => (0, I.jsx)(`option`, {
                        value: e,
                        children: e
                    }, e))
                })]
            })]
        })
    })
}

function q({
    blocks: e,
    onClose: t,
    onInsert: n
}) {
    return (0, I.jsxs)(a, {
        open: !0,
        onOpenChange: e => !e && t(),
        icon: `🧩`,
        title: `Insert content block`,
        subtitle: `Reusable across courses`,
        footer: (0, I.jsx)(`button`, {
            type: `button`,
            className: `btn bs`,
            onClick: t,
            children: `Close`
        }),
        children: [e.map(e => (0, I.jsxs)(`div`, {
            className: `lrn-row`,
            children: [(0, I.jsx)(s, {
                g: null,
                children: e.icon
            }), (0, I.jsxs)(`div`, {
                style: {
                    flex: 1,
                    minWidth: 0
                },
                children: [(0, I.jsx)(`div`, {
                    className: `lrn-row-t`,
                    children: e.title
                }), (0, I.jsxs)(`div`, {
                    className: `lrn-row-s`,
                    children: [e.type, ` · v`, e.version, ` · used in `, e.used_in_courses, ` courses`]
                })]
            }), (0, I.jsx)(`button`, {
                type: `button`,
                className: `btn bp bxs`,
                onClick: () => n(e),
                children: `Insert`
            })]
        }, e.id)), !e.length && (0, I.jsx)(`div`, {
            style: {
                fontSize: 12,
                color: `var(--ink-muted)`
            },
            children: `No blocks yet — create one under Content Blocks.`
        })]
    })
}

function J() {
    let {
        dayLabel: e
    } = u(), {
        toast: t
    } = i(), n = x({
        limit: 100
    }), r = g(), a = S(), [o, s] = (0, F.useState)(null);
    return n.isError ? (0, I.jsx)(`div`, {
        className: `p2-card`,
        children: `Couldn’t load blocks. Please retry.`
    }) : (0, I.jsxs)(`div`, {
        className: `p2-card`,
        children: [(0, I.jsxs)(`div`, {
            className: `p2-card-title`,
            children: [(0, I.jsx)(`span`, {
                children: `Content blocks · reusable across courses`
            }), (0, I.jsx)(`button`, {
                type: `button`,
                className: `btn bp bsm`,
                onClick: () => s(`new`),
                children: `＋ New block`
            })]
        }), (0, I.jsx)(`div`, {
            style: {
                fontSize: 12,
                color: `var(--ink-muted)`,
                margin: `-6px 0 10px`
            },
            children: `Insert a block into any course from the course builder.`
        }), (0, I.jsx)(`div`, {
            className: `p2-tbl`,
            children: (0, I.jsx)(`div`, {
                className: `lrn-tbl-scroll`,
                children: (0, I.jsxs)(`table`, {
                    className: `tbl-std no-std`,
                    children: [(0, I.jsx)(`thead`, {
                        children: (0, I.jsxs)(`tr`, {
                            children: [(0, I.jsx)(`th`, {
                                children: `Block`
                            }), (0, I.jsx)(`th`, {
                                children: `Type`
                            }), (0, I.jsx)(`th`, {
                                children: `Used in`
                            }), (0, I.jsx)(`th`, {
                                children: `Version`
                            }), (0, I.jsx)(`th`, {
                                children: `Updated`
                            }), (0, I.jsx)(`th`, {
                                style: {
                                    textAlign: `right`
                                },
                                children: `Actions`
                            })]
                        })
                    }), (0, I.jsxs)(`tbody`, {
                        children: [(n.data ? .items ? ? []).map(t => (0, I.jsxs)(`tr`, {
                            children: [(0, I.jsxs)(`td`, {
                                style: {
                                    fontWeight: 700
                                },
                                children: [t.icon, ` `, t.title]
                            }), (0, I.jsx)(`td`, {
                                children: t.type.replace(`_`, ` `)
                            }), (0, I.jsxs)(`td`, {
                                children: [t.used_in_courses, ` courses`]
                            }), (0, I.jsxs)(`td`, {
                                children: [`v`, t.version]
                            }), (0, I.jsx)(`td`, {
                                children: e(t.updated_at)
                            }), (0, I.jsx)(`td`, {
                                style: {
                                    textAlign: `right`,
                                    whiteSpace: `nowrap`
                                },
                                children: (0, I.jsx)(`button`, {
                                    type: `button`,
                                    className: `btn bs bxs`,
                                    onClick: () => s(t),
                                    children: `✎`
                                })
                            })]
                        }, t.id)), !(n.data ? .items ? ? []).length && (0, I.jsx)(`tr`, {
                            children: (0, I.jsx)(`td`, {
                                colSpan: 6,
                                style: {
                                    color: `var(--ink-muted)`
                                },
                                children: `No blocks yet.`
                            })
                        })]
                    })]
                })
            })
        }), o !== null && (0, I.jsx)(Y, {
            block: o === `new` ? null : o,
            saving: r.isPending || a.isPending,
            onClose: () => s(null),
            onSave: (e, n) => {
                let i = {
                    onSuccess: () => {
                        s(null), t({
                            variant: `success`,
                            title: n ? `Block saved` : `Block created`
                        })
                    }
                };
                n ? a.mutate({
                    id: n,
                    ...e
                }, i) : r.mutate(e, i)
            }
        })]
    })
}

function Y({
    block: e,
    saving: t,
    onClose: n,
    onSave: r
}) {
    let {
        toast: o
    } = i(), s = d(), [c, l] = (0, F.useState)(e ? .title ? ? ``), [u, f] = (0, F.useState)(e ? .type ? ? `rich_text`), [p, m] = (0, F.useState)(e ? .html ? ? ``), [h, g] = (0, F.useState)(e ? .url ? ? ``), [_, v] = (0, F.useState)(e ? .file_key ? ? ``), [y, b] = (0, F.useState)(``), [x, S] = (0, F.useState)(!1), C = async (e, t) => {
        if (e.size > M[t].bytes) {
            o({
                variant: `error`,
                title: `File exceeds the ${M[t].label} limit`
            });
            return
        }
        S(!0);
        let n;
        try {
            n = await s.mutateAsync({
                kind: t,
                filename: e.name,
                content_type: e.type,
                size_bytes: e.size
            })
        } catch (e) {
            o({
                variant: `error`,
                title: N(e)
            }), S(!1);
            return
        }
        try {
            v(await A(n, e)), b(e.name)
        } catch (e) {
            o({
                variant: `error`,
                title: e instanceof Error ? e.message : `The transfer to storage failed — please retry`
            })
        } finally {
            S(!1)
        }
    }, w = () => {
        if (!c.trim()) {
            o({
                variant: `error`,
                title: `Give the block a name`
            });
            return
        }
        if (u === `link` && !h.trim()) {
            o({
                variant: `error`,
                title: `Add the target URL`
            });
            return
        }
        if (u === `video` && !h.trim() && !_) {
            o({
                variant: `error`,
                title: `Add a video URL or upload a file`
            });
            return
        }
        if (u === `document` && !_) {
            o({
                variant: `error`,
                title: `Upload the document (PDF)`
            });
            return
        }
        r({
            title: c.trim(),
            type: u,
            html: u === `rich_text` ? p : ``,
            url: u === `video` || u === `link` ? h.trim() : ``,
            file_key: u === `video` || u === `document` ? _ : ``
        }, e ? .id)
    }, T = (e, t, n) => (0, I.jsxs)(`label`, {
        className: `btn bs bsm`,
        style: {
            cursor: x ? `wait` : `pointer`
        },
        children: [x ? `Uploading…` : n, (0, I.jsx)(`input`, {
            type: `file`,
            accept: t,
            style: {
                display: `none`
            },
            disabled: x,
            onChange: t => {
                let n = t.target.files ? .[0];
                n && C(n, e), t.target.value = ``
            }
        })]
    }), E = y || (_ ? _.split(`/`).pop() : ``);
    return (0, I.jsxs)(a, {
        open: !0,
        onOpenChange: e => !e && n(),
        icon: `🧩`,
        title: e ? `Edit block — ${e.title}` : `New content block`,
        subtitle: `Reusable unit: video, doc, rich text or link`,
        footer: (0, I.jsxs)(I.Fragment, {
            children: [(0, I.jsx)(`button`, {
                type: `button`,
                className: `btn bs`,
                onClick: n,
                children: `Cancel`
            }), (0, I.jsx)(`button`, {
                type: `button`,
                className: `btn bp`,
                disabled: t || x,
                onClick: w,
                children: e ? `Save block` : `Create block`
            })]
        }),
        children: [(0, I.jsxs)(`div`, {
            className: `form-row`,
            children: [(0, I.jsxs)(`div`, {
                className: `form-group`,
                children: [(0, I.jsx)(`label`, {
                    className: `form-label`,
                    children: `Block name`
                }), (0, I.jsx)(`input`, {
                    className: `form-input`,
                    value: c,
                    placeholder: `e.g. PF slab table FY27`,
                    onChange: e => l(e.target.value)
                })]
            }), (0, I.jsxs)(`div`, {
                className: `form-group`,
                children: [(0, I.jsx)(`label`, {
                    className: `form-label`,
                    children: `Type`
                }), (0, I.jsxs)(`select`, {
                    className: `form-input`,
                    value: u,
                    disabled: x,
                    onChange: e => {
                        f(e.target.value), v(``), b(``)
                    },
                    children: [(0, I.jsx)(`option`, {
                        value: `rich_text`,
                        children: `Rich text`
                    }), (0, I.jsx)(`option`, {
                        value: `video`,
                        children: `Video`
                    }), (0, I.jsx)(`option`, {
                        value: `document`,
                        children: `Document`
                    }), (0, I.jsx)(`option`, {
                        value: `link`,
                        children: `Link`
                    })]
                })]
            })]
        }), u === `rich_text` && (0, I.jsxs)(`div`, {
            className: `form-group`,
            children: [(0, I.jsx)(`label`, {
                className: `form-label`,
                children: `Content`
            }), (0, I.jsx)(`textarea`, {
                className: `form-input`,
                rows: 4,
                value: p,
                placeholder: `Paste or write the block content…`,
                onChange: e => m(e.target.value)
            })]
        }), (u === `video` || u === `link`) && (0, I.jsxs)(`div`, {
            className: `form-group`,
            children: [(0, I.jsx)(`label`, {
                className: `form-label`,
                children: u === `video` ? `Video URL` : `Target URL`
            }), (0, I.jsx)(`input`, {
                className: `form-input`,
                value: h,
                placeholder: u === `video` ? `https://youtube.com/… · Vimeo · direct .mp4/.webm` : `https://…`,
                onChange: e => g(e.target.value)
            })]
        }), u === `video` && (0, I.jsxs)(`div`, {
            className: `form-group`,
            children: [(0, I.jsx)(`label`, {
                className: `form-label`,
                children: `…or upload the file (MP4/WebM, ≤500 MB)`
            }), (0, I.jsxs)(`div`, {
                style: {
                    display: `flex`,
                    alignItems: `center`,
                    gap: 8,
                    flexWrap: `wrap`
                },
                children: [T(`video`, `.mp4,.webm,video/mp4,video/webm`, `📎 Upload video`), E && (0, I.jsxs)(`span`, {
                    style: {
                        fontSize: 11.5,
                        color: `var(--ink-muted)`
                    },
                    children: [`📼 `, E]
                })]
            })]
        }), u === `document` && (0, I.jsxs)(`div`, {
            className: `form-group`,
            children: [(0, I.jsx)(`label`, {
                className: `form-label`,
                children: `Document file (PDF, ≤25 MB)`
            }), (0, I.jsxs)(`div`, {
                style: {
                    display: `flex`,
                    alignItems: `center`,
                    gap: 8,
                    flexWrap: `wrap`
                },
                children: [T(`document`, `.pdf,application/pdf`, `📎 Upload PDF`), E && (0, I.jsxs)(`span`, {
                    style: {
                        fontSize: 11.5,
                        color: `var(--ink-muted)`
                    },
                    children: [`📄 `, E]
                })]
            })]
        })]
    })
}
var X = V;
export {
    X as component
};