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
    C as i,
    n as a
} from "./HolidayListCells-Dgqw1Li-.js";
var o = e(t(), 1),
    s = e(r(), 1),
    c = n();

function l(e) {
    let [t, n, r] = e.split(`-`);
    return `${r}/${n}/${t}`
}

function u(e) {
    return /[",\r\n]/.test(e) ? `"${e.replace(/"/g,`""`)}"` : e
}
var d = 15;

function f({
    year: e
}) {
    let t = i(e),
        [n, r] = (0, o.useState)(``),
        [f, p] = (0, o.useState)(1),
        [m, h] = (0, o.useState)(null),
        [g, _] = (0, o.useState)(null),
        [v, y] = (0, o.useState)(!1),
        b = (0, o.useRef)(null),
        x = (0, o.useRef)(null),
        [S, C] = (0, o.useState)(null),
        [w, T] = (0, o.useState)(null),
        [E, D] = (0, o.useState)(`asc`);
    (0, o.useEffect)(() => {
        if (!v) return;
        if (b.current) {
            let e = b.current.getBoundingClientRect();
            C({
                top: e.bottom + 4,
                left: e.left
            })
        }

        function e(e) {
            b.current ? .contains(e.target) || x.current ? .contains(e.target) || y(!1)
        }
        return document.addEventListener(`mousedown`, e), () => document.removeEventListener(`mousedown`, e)
    }, [v]);
    let O = (0, o.useMemo)(() => {
            let e = t.data ? .holidays ? ? [],
                n = new Set;
            for (let t of e) n.add(t.day);
            return [...n].sort((e, t) => {
                let n = [`Monday`, `Tuesday`, `Wednesday`, `Thursday`, `Friday`, `Saturday`, `Sunday`];
                return n.indexOf(e) - n.indexOf(t)
            })
        }, [t.data]),
        k = (0, o.useMemo)(() => {
            let e = t.data ? .holidays ? ? [],
                n = new Set;
            for (let t of e) n.add(t.type);
            return [...n].sort()
        }, [t.data]),
        A = (0, o.useMemo)(() => {
            let e = t.data ? .holidays ? ? [],
                r = n.trim().toLowerCase(),
                i = r ? e.filter(e => e.title.toLowerCase().includes(r) || l(e.date).includes(r) || e.day.toLowerCase().includes(r) || e.type.toLowerCase().includes(r)) : e;
            return m && (i = i.filter(e => e.day === m)), g && (i = i.filter(e => e.type === g)), w && (i = [...i].sort((e, t) => {
                let n = w === `title` ? e.title.toLowerCase() : e.date,
                    r = w === `title` ? t.title.toLowerCase() : t.date;
                return E === `asc` ? n.localeCompare(r) : r.localeCompare(n)
            })), i
        }, [t.data, n, m, g, w, E]),
        j = Math.max(1, Math.ceil(A.length / d)),
        M = Math.min(f, j),
        N = A.slice((M - 1) * d, M * d);
    if (t.isError) return (0, c.jsxs)(`div`, {
        className: `hol-warn crit`,
        children: [(0, c.jsx)(`span`, {
            className: `hol-warn-ic`,
            children: `⚠`
        }), `Could not load your holidays.`]
    });
    if (!t.data) return (0, c.jsx)(`div`, {
        className: `hol-empty-s`,
        children: `Loading…`
    });
    let {
        location: P,
        empty_reason: F,
        counts: I
    } = t.data, L = m !== null || g !== null;

    function R(e) {
        w === e ? D(e => e === `asc` ? `desc` : `asc`) : (T(e), D(`asc`)), p(1)
    }

    function z() {
        let t = A.map(e => `${u(e.title)},${l(e.date)},${u(e.day)},${u(e.type)}`),
            n = new Blob([`Holiday,Date,Day,Type
` + t.join(`
`)], {
                type: `text/csv;charset=utf-8`
            }),
            r = URL.createObjectURL(n),
            i = document.createElement(`a`);
        i.href = r, i.download = `my-holidays-${e}.csv`, i.click(), URL.revokeObjectURL(r)
    }
    return (0, c.jsxs)(c.Fragment, {
        children: [(0, c.jsx)(`div`, {
            children: (0, c.jsxs)(`div`, {
                className: `hol-warn`,
                style: {
                    background: `rgba(46,99,255,.08)`,
                    borderColor: `rgba(46,99,255,.22)`
                },
                children: [(0, c.jsx)(`span`, {
                    className: `hol-warn-ic`,
                    children: `📍`
                }), (0, c.jsx)(`span`, {
                    style: {
                        flex: 1,
                        minWidth: `200px`
                    },
                    children: F === `no_work_location` ? (0, c.jsx)(c.Fragment, {
                        children: `No work location is set on your profile, so we cannot tell which city’s holidays apply to you. Ask HR to set it.`
                    }) : (0, c.jsxs)(c.Fragment, {
                        children: [`Showing holidays for your work location `, (0, c.jsx)(`b`, {
                            children: P
                        }), ` —`, ` `, I.total, ` this year, `, I.optional, ` optional. Holidays tagged to other locations do not apply to you.`]
                    })
                }), (0, c.jsxs)(`span`, {
                    style: {
                        display: `inline-flex`,
                        alignItems: `center`,
                        gap: 6,
                        padding: `5px 12px`,
                        borderRadius: 8,
                        fontSize: 12,
                        fontWeight: 600,
                        background: `rgba(255,255,255,.65)`,
                        border: `1px solid rgba(255,255,255,.8)`,
                        color: `var(--ink)`,
                        whiteSpace: `nowrap`,
                        flexShrink: 0
                    },
                    children: [(0, c.jsx)(`span`, {
                        style: {
                            width: 7,
                            height: 7,
                            borderRadius: `50%`,
                            background: `var(--teal, #14b8a6)`,
                            flexShrink: 0
                        }
                    }), `Assigned by HR`]
                })]
            })
        }), (0, c.jsxs)(`div`, {
            className: `p2-card`,
            children: [(0, c.jsxs)(`div`, {
                className: `p2-card-title`,
                children: [(0, c.jsxs)(`span`, {
                    children: [`My holidays · `, e]
                }), (0, c.jsxs)(`span`, {
                    style: {
                        display: `flex`,
                        gap: `8px`,
                        flexWrap: `wrap`
                    },
                    children: [(0, c.jsx)(`a`, {
                        className: `btn bs bsm`,
                        href: `/kapi/v1/holiday/me/holidays/ics/?year=${e}`,
                        children: `📅 Add to calendar`
                    }), (0, c.jsx)(`button`, {
                        type: `button`,
                        className: `btn bs bsm`,
                        onClick: () => window.print(),
                        children: `🖨 Print`
                    })]
                })]
            }), (0, c.jsxs)(`div`, {
                className: `tbl-toolbar`,
                children: [(0, c.jsxs)(`div`, {
                    className: `srch`,
                    children: [(0, c.jsxs)(`svg`, {
                        viewBox: `0 0 16 16`,
                        fill: `none`,
                        stroke: `currentColor`,
                        strokeWidth: `2`,
                        "aria-hidden": `true`,
                        children: [(0, c.jsx)(`circle`, {
                            cx: `6.5`,
                            cy: `6.5`,
                            r: `5`
                        }), (0, c.jsx)(`path`, {
                            d: `M11 11l3 3`
                        })]
                    }), (0, c.jsx)(`input`, {
                        type: `text`,
                        placeholder: `Search holiday…`,
                        value: n,
                        onChange: e => {
                            r(e.target.value), p(1)
                        }
                    })]
                }), (0, c.jsxs)(`button`, {
                    ref: b,
                    type: `button`,
                    className: `btn bs bsm${L?` active`:``}`,
                    style: {
                        flexShrink: 0
                    },
                    onClick: () => y(e => !e),
                    children: [`⨁ Filter`, L && (0, c.jsx)(`span`, {
                        style: {
                            marginLeft: 6,
                            cursor: `pointer`
                        },
                        onClick: e => {
                            e.stopPropagation(), h(null), _(null), p(1)
                        },
                        title: `Clear all filters`,
                        children: `✕`
                    })]
                }), v && S && (0, s.createPortal)((0, c.jsxs)(`div`, {
                    ref: x,
                    style: {
                        position: `fixed`,
                        top: S.top,
                        left: S.left,
                        zIndex: 9999,
                        background: `#fff`,
                        border: `1px solid #e2e5e9`,
                        borderRadius: 8,
                        boxShadow: `0 4px 16px rgba(0,0,0,.12)`,
                        padding: `14px 16px`,
                        minWidth: 220
                    },
                    children: [(0, c.jsx)(`div`, {
                        style: {
                            fontSize: 11,
                            fontWeight: 700,
                            textTransform: `uppercase`,
                            letterSpacing: `0.06em`,
                            color: `#6b7280`,
                            marginBottom: 12
                        },
                        children: `Filter by`
                    }), (0, c.jsxs)(`div`, {
                        style: {
                            display: `flex`,
                            flexDirection: `column`,
                            gap: 10
                        },
                        children: [(0, c.jsxs)(`div`, {
                            style: {
                                display: `flex`,
                                alignItems: `center`,
                                gap: 10
                            },
                            children: [(0, c.jsx)(`label`, {
                                style: {
                                    fontSize: 13,
                                    fontWeight: 600,
                                    minWidth: 40
                                },
                                children: `Day`
                            }), (0, c.jsxs)(`select`, {
                                className: `hol-sel`,
                                style: {
                                    flex: 1,
                                    fontSize: 13
                                },
                                value: m ? ? ``,
                                onChange: e => {
                                    h(e.target.value || null), p(1)
                                },
                                children: [(0, c.jsx)(`option`, {
                                    value: ``,
                                    children: `All days`
                                }), O.map(e => (0, c.jsx)(`option`, {
                                    value: e,
                                    children: e
                                }, e))]
                            })]
                        }), (0, c.jsxs)(`div`, {
                            style: {
                                display: `flex`,
                                alignItems: `center`,
                                gap: 10
                            },
                            children: [(0, c.jsx)(`label`, {
                                style: {
                                    fontSize: 13,
                                    fontWeight: 600,
                                    minWidth: 40
                                },
                                children: `Type`
                            }), (0, c.jsxs)(`select`, {
                                className: `hol-sel`,
                                style: {
                                    flex: 1,
                                    fontSize: 13
                                },
                                value: g ? ? ``,
                                onChange: e => {
                                    _(e.target.value || null), p(1)
                                },
                                children: [(0, c.jsx)(`option`, {
                                    value: ``,
                                    children: `All types`
                                }), k.map(e => (0, c.jsx)(`option`, {
                                    value: e,
                                    children: e
                                }, e))]
                            })]
                        })]
                    })]
                }), document.body), (0, c.jsx)(`button`, {
                    type: `button`,
                    className: `btn bs bsm`,
                    onClick: z,
                    disabled: A.length === 0,
                    style: {
                        marginLeft: `auto`,
                        flexShrink: 0
                    },
                    children: `⬇ Export`
                })]
            }), (0, c.jsx)(`div`, {
                className: `p2-tbl`,
                children: (0, c.jsx)(`div`, {
                    className: `hol-tbl-scroll`,
                    children: (0, c.jsxs)(`table`, {
                        className: `tbl-std no-std`,
                        children: [(0, c.jsx)(`thead`, {
                            children: (0, c.jsxs)(`tr`, {
                                children: [(0, c.jsxs)(`th`, {
                                    style: {
                                        cursor: `pointer`,
                                        userSelect: `none`
                                    },
                                    onClick: () => R(`title`),
                                    children: [`Holiday`, ` `, w === `title` ? E === `asc` ? `▲` : `▼` : `⇅`]
                                }), (0, c.jsxs)(`th`, {
                                    style: {
                                        cursor: `pointer`,
                                        userSelect: `none`
                                    },
                                    onClick: () => R(`date`),
                                    children: [`Date`, ` `, w === `date` ? E === `asc` ? `▲` : `▼` : `⇅`]
                                }), (0, c.jsx)(`th`, {
                                    children: `Day`
                                }), (0, c.jsx)(`th`, {
                                    children: `Type`
                                })]
                            })
                        }), (0, c.jsxs)(`tbody`, {
                            children: [N.length === 0 && (0, c.jsx)(`tr`, {
                                children: (0, c.jsxs)(`td`, {
                                    colSpan: 4,
                                    style: {
                                        padding: `11px 14px`
                                    },
                                    children: [`No holidays for `, e]
                                })
                            }), N.map(e => {
                                let t = e.day === `Saturday` || e.day === `Sunday`;
                                return (0, c.jsxs)(`tr`, {
                                    children: [(0, c.jsx)(`td`, {
                                        style: {
                                            padding: `11px 14px`,
                                            fontWeight: 700
                                        },
                                        children: e.title
                                    }), (0, c.jsx)(`td`, {
                                        style: {
                                            padding: `11px 14px`,
                                            fontVariantNumeric: `tabular-nums`
                                        },
                                        children: l(e.date)
                                    }), (0, c.jsxs)(`td`, {
                                        style: {
                                            padding: `11px 14px`,
                                            ...t ? {
                                                color: `var(--danger)`,
                                                fontWeight: 700
                                            } : {}
                                        },
                                        children: [e.day, t ? ` · weekend` : ``]
                                    }), (0, c.jsx)(`td`, {
                                        style: {
                                            padding: `11px 14px`
                                        },
                                        children: (0, c.jsx)(a, {
                                            type: e.type
                                        })
                                    })]
                                }, e.holiday_uu)
                            })]
                        })]
                    })
                })
            }), j > 1 && (0, c.jsxs)(`div`, {
                className: `pgr-wrap`,
                children: [(0, c.jsx)(`button`, {
                    type: `button`,
                    className: `btn bs bsm`,
                    disabled: M === 1,
                    onClick: () => p(M - 1),
                    children: `‹ Prev`
                }), (0, c.jsxs)(`span`, {
                    style: {
                        fontSize: `12px`,
                        fontWeight: 600
                    },
                    children: [`Page `, M, ` of `, j]
                }), (0, c.jsx)(`button`, {
                    type: `button`,
                    className: `btn bs bsm`,
                    disabled: M === j,
                    onClick: () => p(M + 1),
                    children: `Next ›`
                })]
            })]
        })]
    })
}
export {
    f as t
};