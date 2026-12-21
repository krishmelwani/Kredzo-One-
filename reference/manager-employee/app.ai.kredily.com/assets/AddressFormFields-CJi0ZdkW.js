import {
    t as e
} from "./jsx-runtime-BqYSgJeI.js";
import {
    t
} from "./address-form-2bZzZrFx.js";
var n = e();

function r({
    form: e,
    set: r,
    showTitle: i,
    allowNoState: a = !1
}) {
    return (0, n.jsxs)(n.Fragment, {
        children: [i && (0, n.jsxs)(`div`, {
            className: `form-group`,
            children: [(0, n.jsxs)(`label`, {
                className: `form-label`,
                children: [`Address Title `, (0, n.jsx)(`span`, {
                    style: {
                        color: `#ef4444`
                    },
                    children: `*`
                })]
            }), (0, n.jsx)(`input`, {
                className: `form-input`,
                value: e.title,
                onChange: r(`title`),
                placeholder: `e.g. Head Office`
            })]
        }), (0, n.jsxs)(`div`, {
            className: `form-group`,
            children: [(0, n.jsx)(`label`, {
                className: `form-label`,
                children: `Company / Office Name`
            }), (0, n.jsx)(`input`, {
                className: `form-input`
            })]
        }), (0, n.jsxs)(`div`, {
            className: `form-group`,
            children: [(0, n.jsx)(`label`, {
                className: `form-label`,
                children: `Address Line 1`
            }), (0, n.jsx)(`input`, {
                className: `form-input`,
                value: e.address_line_1,
                onChange: r(`address_line_1`),
                placeholder: `Enter a location`
            })]
        }), (0, n.jsxs)(`div`, {
            className: `form-group`,
            children: [(0, n.jsx)(`label`, {
                className: `form-label`,
                children: `Address Line 2`
            }), (0, n.jsx)(`input`, {
                className: `form-input`,
                value: e.address_line_2,
                onChange: r(`address_line_2`)
            })]
        }), (0, n.jsxs)(`div`, {
            className: `form-row`,
            style: {
                display: `grid`,
                gridTemplateColumns: `1fr 1fr`,
                gap: 12
            },
            children: [(0, n.jsxs)(`div`, {
                className: `form-group`,
                children: [(0, n.jsx)(`label`, {
                    className: `form-label`,
                    children: `City`
                }), (0, n.jsx)(`input`, {
                    className: `form-input`,
                    value: e.city,
                    onChange: r(`city`)
                })]
            }), (0, n.jsxs)(`div`, {
                className: `form-group`,
                children: [(0, n.jsx)(`label`, {
                    className: `form-label`,
                    children: `State`
                }), (0, n.jsxs)(`select`, {
                    className: `form-input`,
                    value: e.state,
                    onChange: r(`state`),
                    children: [a && !e.state && (0, n.jsx)(`option`, {
                        value: ``,
                        children: `Select state`
                    }), t.map(e => (0, n.jsx)(`option`, {
                        children: e
                    }, e))]
                })]
            }), (0, n.jsxs)(`div`, {
                className: `form-group`,
                children: [(0, n.jsx)(`label`, {
                    className: `form-label`,
                    children: `Country`
                }), (0, n.jsx)(`input`, {
                    className: `form-input`,
                    value: e.country,
                    onChange: r(`country`)
                })]
            }), (0, n.jsxs)(`div`, {
                className: `form-group`,
                children: [(0, n.jsxs)(`label`, {
                    className: `form-label`,
                    children: [`Pincode `, (0, n.jsx)(`span`, {
                        style: {
                            color: `#ef4444`
                        },
                        children: `*`
                    })]
                }), (0, n.jsx)(`input`, {
                    className: `form-input`,
                    value: e.pin,
                    onChange: r(`pin`)
                })]
            })]
        })]
    })
}
export {
    r as t
};