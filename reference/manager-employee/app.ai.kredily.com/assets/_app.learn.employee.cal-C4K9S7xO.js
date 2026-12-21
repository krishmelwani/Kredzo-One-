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
    i as a
} from "./bits-AUt4oddJ.js";
import {
    E as o,
    O as s
} from "./use-learn-CLzHll5K.js";
var c = e(t(), 1),
    l = n(),
    u = [`S`, `M`, `T`, `W`, `T`, `F`, `S`];

function d() {
    let {
        formatDate: e
    } = i(), t = r(), [n] = (0, c.useState)(() => new Date), d = `${n.getFullYear()}-${String(n.getMonth()+1).padStart(2,`0`)}`, f = o(d), p = s({
        limit: 200
    }), m = (0, c.useMemo)(() => new Map((p.data ? .items ? ? []).map(e => [e.id, e])), [p.data]), h = new Date(n.getFullYear(), n.getMonth() + 1, 0).getDate(), g = new Date(n.getFullYear(), n.getMonth(), 1).getDay(), _ = new Date().getDate();
    if (f.isError) return (0, l.jsx)(`div`, {
        className: `p2-card`,
        children: `Couldn’t load your calendar. Please retry.`
    });
    if (!f.data) return (0, l.jsx)(`div`, {
        className: `p2-card`,
        style: {
            color: `var(--ink-muted)`
        },
        children: `Loading…`
    });
    let v = f.data,
        y = new Set(v.due.filter(e => e.date.startsWith(d)).map(e => Number(e.date.slice(8, 10)))),
        b = v.due.length,
        x = e => {
            e.course_id == null ? t({
                to: `/learn/employee/journeys`
            }) : t({
                to: `/learn/employee/player/$courseId`,
                params: {
                    courseId: String(e.course_id)
                },
                search: {
                    les: 0
                }
            })
        };
    return (0, l.jsxs)(`div`, {
        className: `lrn-two`,
        children: [(0, l.jsx)(`div`, {
            children: [
                [`⏰ Due this week`, v.due, `ca`],
                [`📌 Upcoming`, v.upcoming, `cl`],
                [`🆕 Recently assigned`, v.recently_assigned, `ci`],
                [`✅ Completed this month`, v.completed, `cp`]
            ].map(([t, n, r]) => (0, l.jsxs)(`div`, {
                className: `p2-card`,
                children: [(0, l.jsx)(`div`, {
                    className: `p2-card-title`,
                    children: (0, l.jsx)(`span`, {
                        children: t
                    })
                }), n.map((t, n) => {
                    let i = t.course_id == null ? void 0 : m.get(t.course_id);
                    return (0, l.jsxs)(`div`, {
                        className: `lrn-row`,
                        children: [(0, l.jsx)(a, {
                            g: i ? .gradient ? ? null,
                            children: i ? .icon ? ? `🛤`
                        }), (0, l.jsxs)(`div`, {
                            style: {
                                flex: 1,
                                minWidth: 0
                            },
                            children: [(0, l.jsx)(`div`, {
                                className: `lrn-row-t`,
                                children: t.title
                            }), (0, l.jsx)(`div`, {
                                className: `lrn-row-s`,
                                children: e(t.date, `weekdayDayMonth`)
                            })]
                        }), (0, l.jsx)(`span`, {
                            className: `chip ${r}`,
                            children: r === `cp` ? `Done` : r === `ca` ? `Due` : `Open`
                        }), r !== `cp` && (0, l.jsx)(`button`, {
                            type: `button`,
                            className: `btn bs bxs`,
                            onClick: () => x(t),
                            children: `Open`
                        })]
                    }, n)
                }), !n.length && (0, l.jsx)(`div`, {
                    style: {
                        fontSize: 12,
                        color: `var(--ink-muted)`
                    },
                    children: `Nothing here.`
                })]
            }, t))
        }), (0, l.jsx)(`div`, {
            children: (0, l.jsxs)(`div`, {
                className: `p2-card`,
                children: [(0, l.jsx)(`div`, {
                    className: `p2-card-title`,
                    children: (0, l.jsx)(`span`, {
                        children: e(n, `monthYear`)
                    })
                }), (0, l.jsxs)(`div`, {
                    className: `lrn-mini`,
                    children: [u.map((e, t) => (0, l.jsx)(`div`, {
                        className: `lrn-mwd`,
                        children: e
                    }, `${e}${t}`)), Array.from({
                        length: g
                    }, (e, t) => (0, l.jsx)(`div`, {}, `pad${t}`)), Array.from({
                        length: h
                    }, (e, t) => {
                        let n = t + 1;
                        return (0, l.jsx)(`div`, {
                            className: `lrn-mday ${n===_?`today`:``} ${y.has(n)?`dot`:``}`,
                            children: n
                        }, n)
                    })]
                }), (0, l.jsxs)(`div`, {
                    style: {
                        fontSize: 10.5,
                        color: `var(--ink-muted)`,
                        fontWeight: 600,
                        marginTop: 10
                    },
                    children: [`● due date · `, (0, l.jsx)(`b`, {
                        children: _
                    }), ` today · `, b, ` item`, b === 1 ? `` : `s`, ` due soon`]
                })]
            })
        })]
    })
}
var f = d;
export {
    f as component
};