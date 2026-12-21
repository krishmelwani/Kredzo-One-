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
    f as r,
    h as i
} from "./useAuth-DkEkuI-s.js";
var a = e(t(), 1),
    o = n();

function s(e) {
    return /^\d{4}-\d{2}-\d{2}$/.test(e) ? i(e, r, `weekdayOnly`) : ``
}

function c({
    locations: e,
    duplicateNames: t,
    rules: n,
    existing: r,
    presetDate: i,
    saving: c = !1,
    errors: l,
    errorMessage: u,
    onCancel: d,
    onSave: f
}) {
    let [p, m] = (0, a.useState)(r ? .title ? ? ``), [h, g] = (0, a.useState)(r ? .date ? ? i ? ? ``), [_, v] = (0, a.useState)(() => e.map(e => {
        let t = r ? .locations.find(t => t.name === e);
        return {
            name: e,
            on: !!t,
            optional: !!t ? .is_optional
        }
    })), [y, b] = (0, a.useState)(() => new Set(r ? .calendar_rule_uus ? ? [])), [x, S] = (0, a.useState)(null);
    (0, a.useEffect)(() => {
        v(t => e.map(e => {
            let n = t.find(t => t.name === e);
            if (n) return n;
            let i = r ? .locations.find(t => t.name === e);
            return {
                name: e,
                on: !!i,
                optional: !!i ? .is_optional
            }
        }))
    }, [e, r]);
    let C = _.filter(e => e.on),
        w = C.filter(e => e.optional).length,
        T = (0, a.useMemo)(() => /^\d{4}-\d{2}-\d{2}$/.test(h) ? h < new Date().toISOString().slice(0, 10) : !1, [h]),
        E = e => v(t => t.map(t => ({ ...t,
            on: e
        }))),
        D = e => v(t => t.map(t => t.on ? { ...t,
            optional: e
        } : t));
    return (0, o.jsxs)(`div`, {
        children: [(0, o.jsxs)(`div`, {
            style: {
                display: `grid`,
                gap: `12px`
            },
            children: [(0, o.jsxs)(`div`, {
                style: {
                    display: `grid`,
                    gridTemplateColumns: `1fr 1fr`,
                    gap: `16px`
                },
                children: [(0, o.jsxs)(`div`, {
                    children: [(0, o.jsx)(`label`, {
                        className: `hol-lbl`,
                        htmlFor: `hol-f-title`,
                        children: `Name`
                    }), (0, o.jsx)(`input`, {
                        id: `hol-f-title`,
                        className: `hol-in`,
                        value: p,
                        onChange: e => m(e.target.value),
                        placeholder: `e.g. Independence Day`
                    }), l ? .title ? .map(e => (0, o.jsxs)(`div`, {
                        className: `hol-warn crit`,
                        children: [(0, o.jsx)(`span`, {
                            className: `hol-warn-ic`,
                            children: `⚠`
                        }), e]
                    }, e))]
                }), (0, o.jsxs)(`div`, {
                    children: [(0, o.jsx)(`label`, {
                        className: `hol-lbl`,
                        htmlFor: `hol-f-date`,
                        children: `Date`
                    }), (0, o.jsx)(`input`, {
                        id: `hol-f-date`,
                        className: `hol-in`,
                        type: `date`,
                        value: h,
                        onChange: e => g(e.target.value)
                    }), h && (0, o.jsx)(`p`, {
                        style: {
                            fontSize: `11.5px`,
                            color: `var(--ink-muted)`,
                            marginTop: `4px`
                        },
                        children: s(h)
                    }), T && (0, o.jsxs)(`div`, {
                        className: `hol-warn`,
                        children: [(0, o.jsx)(`span`, {
                            className: `hol-warn-ic`,
                            children: `⏱`
                        }), `This date is in the past — attendance will be re-processed for every active employee.`]
                    }), l ? .start_date ? .map(e => (0, o.jsxs)(`div`, {
                        className: `hol-warn crit`,
                        children: [(0, o.jsx)(`span`, {
                            className: `hol-warn-ic`,
                            children: `⚠`
                        }), e]
                    }, e))]
                })]
            }), (0, o.jsxs)(`div`, {
                children: [(0, o.jsx)(`label`, {
                    className: `hol-lbl`,
                    children: `Applicable for`
                }), (0, o.jsxs)(`div`, {
                    style: {
                        display: `flex`,
                        gap: `6px`,
                        flexWrap: `wrap`,
                        marginBottom: `8px`
                    },
                    children: [(0, o.jsx)(`button`, {
                        type: `button`,
                        className: `btn bs bxs`,
                        onClick: () => E(!0),
                        children: `All locations`
                    }), (0, o.jsx)(`button`, {
                        type: `button`,
                        className: `btn bs bxs`,
                        onClick: () => E(!1),
                        children: `Clear`
                    }), (0, o.jsx)(`button`, {
                        type: `button`,
                        className: `btn bs bxs`,
                        onClick: () => D(!1),
                        children: `All mandatory`
                    }), (0, o.jsx)(`button`, {
                        type: `button`,
                        className: `btn bs bxs`,
                        onClick: () => D(!0),
                        children: `All optional`
                    })]
                }), (0, o.jsx)(`div`, {
                    className: `hol-cgrid`,
                    children: _.map((e, n) => (0, o.jsxs)(`div`, {
                        className: `hol-crow${e.on?` on`:``}`,
                        children: [(0, o.jsxs)(`label`, {
                            className: `hol-crow-l`,
                            children: [(0, o.jsx)(`input`, {
                                type: `checkbox`,
                                checked: e.on,
                                onChange: e => v(t => t.map((t, r) => r === n ? { ...t,
                                    on: e.target.checked
                                } : t))
                            }), (0, o.jsx)(`span`, {
                                className: `hol-crow-n`,
                                children: e.name
                            }), t ? .has(e.name) && (0, o.jsx)(`span`, {
                                className: `hol-crow-w`,
                                title: `Possible duplicate city — tag both names or employees in the other one will not see this holiday`,
                                children: `⚠`
                            })]
                        }), (0, o.jsxs)(`span`, {
                            className: `hol-seg`,
                            children: [(0, o.jsx)(`button`, {
                                type: `button`,
                                className: `hol-segb${e.optional?``:` on`}`,
                                onClick: () => v(e => e.map((e, t) => t === n ? { ...e,
                                    optional: !1
                                } : e)),
                                children: `Mandatory`
                            }), (0, o.jsx)(`button`, {
                                type: `button`,
                                className: `hol-segb opt${e.optional?` on`:``}`,
                                onClick: () => v(e => e.map((e, t) => t === n ? { ...e,
                                    optional: !0
                                } : e)),
                                children: `Optional`
                            })]
                        })]
                    }, e.name))
                }), (0, o.jsx)(`p`, {
                    style: {
                        fontSize: `11.5px`,
                        color: `var(--ink-muted)`,
                        marginTop: `9px`
                    },
                    children: `Optional holidays are shown to employees but do not mark the day as a company-wide off.`
                }), (0, o.jsxs)(`p`, {
                    style: {
                        fontSize: `11.5px`,
                        fontWeight: 600,
                        marginTop: `4px`
                    },
                    children: [C.length, ` of `, _.length, ` selected`, w > 0 ? ` · ${w} optional` : ``]
                })]
            }), (x || u) && (0, o.jsxs)(`div`, {
                className: `hol-warn crit`,
                children: [(0, o.jsx)(`span`, {
                    className: `hol-warn-ic`,
                    children: `⚠`
                }), x ? ? u]
            })]
        }), n && n.length > 0 && (0, o.jsxs)(`div`, {
            children: [(0, o.jsx)(`label`, {
                className: `hol-lbl`,
                children: `Add to calendars`
            }), (0, o.jsx)(`div`, {
                className: `hol-cgrid`,
                children: n.map(e => (0, o.jsxs)(`div`, {
                    className: `hol-crow${y.has(e.rule_uu)?` on`:``}`,
                    children: [(0, o.jsxs)(`label`, {
                        className: `hol-crow-l`,
                        children: [(0, o.jsx)(`input`, {
                            type: `checkbox`,
                            checked: y.has(e.rule_uu),
                            onChange: t => b(n => {
                                let r = new Set(n);
                                return t.target.checked ? r.add(e.rule_uu) : r.delete(e.rule_uu), r
                            })
                        }), (0, o.jsx)(`span`, {
                            className: `hol-crow-n`,
                            children: e.name
                        })]
                    }), (0, o.jsxs)(`span`, {
                        style: {
                            fontSize: `11.5px`,
                            color: `var(--ink-muted)`,
                            whiteSpace: `nowrap`
                        },
                        children: [e.employee_count, ` emp`]
                    })]
                }, e.rule_uu))
            }), (0, o.jsx)(`p`, {
                style: {
                    fontSize: `11.5px`,
                    color: `var(--ink-muted)`,
                    marginTop: `9px`
                },
                children: `Employees see this holiday only if their assigned calendar contains it. Locations above are kept for the legacy app and the import template — they no longer decide who sees it.`
            })]
        }), (0, o.jsxs)(`div`, {
            className: `ex2cl-foot`,
            children: [(0, o.jsx)(`button`, {
                type: `button`,
                className: `ex2cl-btn ex2cl-btn-ghost`,
                onClick: d,
                children: `Cancel`
            }), (0, o.jsx)(`button`, {
                type: `button`,
                className: `ex2cl-btn ex2cl-btn-primary`,
                onClick: () => {
                    if (!C.length) {
                        S(`Select at least one location — otherwise nobody will see this holiday.`);
                        return
                    }
                    S(null), f({
                        title: p,
                        start_date: h,
                        cities: C.map(e => ({
                            name: e.name,
                            is_optional: e.optional
                        })),
                        ...n ? .length ? {
                            calendar_rule_uus: [...y]
                        } : {}
                    })
                },
                disabled: c,
                children: c ? `Saving…` : `Apply`
            })]
        })]
    })
}
export {
    c as t
};