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
    a as i
} from "./flags-cTElMGO7.js";
import "./flags-NQsAO1qb.js";
import {
    li as a
} from "./index-BxvwRR6o.js";
import {
    t as o
} from "./legacy-timesheet-e0FOdYZG.js";
var s = e(t()),
    c = r(),
    l = [{
        who: `Aditi Rao`,
        what: `Acme Mobile App · Development`,
        h: `4h 00m`,
        s: `Pending`
    }, {
        who: `Rohit Verma`,
        what: `Nimbus Data Platform · Backend`,
        h: `5h 00m`,
        s: `Pending`
    }, {
        who: `Meera Iyer`,
        what: `Acme Mobile App · QA & Testing`,
        h: `3h 30m`,
        s: `Approved`
    }, {
        who: `Sameer Khan`,
        what: `Acme Mobile App · Design`,
        h: `3h 00m`,
        s: `Approved`
    }, {
        who: `Neha Gupta`,
        what: `Nimbus Data Platform · DevOps`,
        h: `3h 30m`,
        s: `Pending`
    }];

function u() {
    return (0, c.jsxs)(`div`, {
        style: {
            padding: 24
        },
        children: [(0, c.jsx)(`div`, {
            style: {
                fontSize: 20,
                fontWeight: 800,
                marginBottom: 4
            },
            children: `Timesheet`
        }), (0, c.jsx)(`div`, {
            style: {
                fontSize: 13,
                color: `var(--ink-muted)`,
                marginBottom: 18
            },
            children: `Track time on projects, approve it and bill clients from one place.`
        }), (0, c.jsx)(`div`, {
            style: {
                border: `1px solid var(--edge)`,
                borderRadius: 14,
                background: `#fff`
            },
            children: l.map(e => (0, c.jsxs)(`div`, {
                style: {
                    display: `flex`,
                    alignItems: `center`,
                    gap: 12,
                    padding: `12px 16px`,
                    borderBottom: `1px solid rgba(15,18,30,.05)`
                },
                children: [(0, c.jsx)(`div`, {
                    style: {
                        width: 32,
                        height: 32,
                        borderRadius: 9,
                        background: `rgba(91,91,255,.10)`
                    }
                }), (0, c.jsxs)(`div`, {
                    style: {
                        flex: 1
                    },
                    children: [(0, c.jsx)(`div`, {
                        style: {
                            fontSize: 13,
                            fontWeight: 700
                        },
                        children: e.who
                    }), (0, c.jsx)(`div`, {
                        style: {
                            fontSize: 12,
                            color: `var(--ink-muted)`
                        },
                        children: e.what
                    })]
                }), (0, c.jsx)(`span`, {
                    style: {
                        fontSize: 12,
                        fontWeight: 700
                    },
                    children: e.h
                }), (0, c.jsx)(`span`, {
                    style: {
                        fontSize: 11,
                        fontWeight: 700,
                        color: `var(--accent)`
                    },
                    children: e.s
                })]
            }, e.who))
        })]
    })
}

function d() {
    return (0, s.useEffect)(() => {
        o()
    }, []), (0, c.jsx)(`div`, {
        role: `status`,
        "aria-live": `polite`,
        style: {
            padding: 24,
            color: `var(--ink-muted)`
        },
        children: `Opening Timesheet…`
    })
}

function f() {
    return i(`timesheet.legacy`) ? (0, c.jsx)(d, {}) : (0, c.jsx)(`div`, {
        id: `view-timesheet`,
        style: {
            display: `flex`,
            flexDirection: `column`,
            height: `100%`
        },
        children: (0, c.jsx)(a, {
            feature: `timesheet`,
            preview: (0, c.jsx)(u, {}),
            children: (0, c.jsx)(n, {})
        })
    })
}
export {
    f as component
};