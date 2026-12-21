import {
    t as e
} from "./jsx-runtime-BqYSgJeI.js";
var t = e(),
    n = {
        background: `linear-gradient(90deg, var(--surface-2,rgba(0,0,0,.06)) 25%, var(--surface-3,rgba(0,0,0,.10)) 50%, var(--surface-2,rgba(0,0,0,.06)) 75%)`,
        backgroundSize: `400% 100%`,
        animation: `das-shimmer 1.6s ease-in-out infinite`,
        borderRadius: 10
    };

function r({
    w: e = `100%`,
    h: r = 16,
    r: i = 10,
    style: a = {}
}) {
    return (0, t.jsx)(`div`, {
        style: {
            width: e,
            height: r,
            borderRadius: i,
            ...n,
            ...a
        }
    })
}

function i() {
    return (0, t.jsxs)(`div`, {
        className: `screen active`,
        children: [(0, t.jsx)(r, {
            h: 56,
            r: 14,
            style: {
                marginBottom: 14
            }
        }), (0, t.jsx)(`div`, {
            className: `d2-kpi-row`,
            children: [0, 1, 2, 3, 4].map(e => (0, t.jsxs)(`div`, {
                className: `d2-kpi`,
                style: {
                    display: `flex`,
                    flexDirection: `column`,
                    gap: 8
                },
                children: [(0, t.jsx)(r, {
                    w: `55%`,
                    h: 11
                }), (0, t.jsx)(r, {
                    w: `45%`,
                    h: 26
                }), (0, t.jsx)(r, {
                    w: `60%`,
                    h: 10
                })]
            }, e))
        }), (0, t.jsxs)(`div`, {
            className: `d2-card`,
            style: {
                marginTop: 14
            },
            children: [(0, t.jsx)(r, {
                w: `30%`,
                h: 14,
                style: {
                    marginBottom: 14
                }
            }), (0, t.jsx)(`div`, {
                style: {
                    display: `grid`,
                    gridTemplateColumns: `repeat(5,1fr)`,
                    gap: 10
                },
                children: [0, 1, 2, 3, 4].map(e => (0, t.jsx)(r, {
                    h: 70,
                    r: 12
                }, e))
            })]
        }), (0, t.jsxs)(`div`, {
            className: `d2-card`,
            style: {
                marginTop: 14
            },
            children: [(0, t.jsx)(r, {
                w: `25%`,
                h: 14,
                style: {
                    marginBottom: 14
                }
            }), (0, t.jsx)(`div`, {
                className: `d2-cluster-grid`,
                children: [0, 1, 2, 3].map(e => (0, t.jsx)(r, {
                    h: 150,
                    r: 14
                }, e))
            })]
        })]
    })
}

function a({
    count: e = 8
}) {
    return (0, t.jsx)(`div`, {
        className: `d2-grid`,
        children: Array.from({
            length: e
        }, (e, n) => (0, t.jsxs)(`div`, {
            className: `d2-person`,
            style: {
                display: `flex`,
                flexDirection: `column`,
                alignItems: `center`,
                gap: 8,
                padding: 16
            },
            children: [(0, t.jsx)(r, {
                w: 62,
                h: 62,
                r: 31
            }), (0, t.jsx)(r, {
                w: `60%`,
                h: 14
            }), (0, t.jsx)(r, {
                w: `80%`,
                h: 11
            }), (0, t.jsx)(r, {
                w: `40%`,
                h: 10
            })]
        }, n))
    })
}

function o({
    rows: e = 8
}) {
    return (0, t.jsx)(`div`, {
        className: `d2-card`,
        style: {
            display: `flex`,
            flexDirection: `column`,
            gap: 12
        },
        children: Array.from({
            length: e
        }, (e, n) => (0, t.jsxs)(`div`, {
            style: {
                display: `flex`,
                alignItems: `center`,
                gap: 12
            },
            children: [(0, t.jsx)(r, {
                w: 30,
                h: 30,
                r: 15
            }), (0, t.jsx)(r, {
                h: 13,
                style: {
                    flex: 1
                }
            }), (0, t.jsx)(r, {
                w: `14%`,
                h: 12
            }), (0, t.jsx)(r, {
                w: `12%`,
                h: 12
            }), (0, t.jsx)(r, {
                w: 60,
                h: 20,
                r: 10
            })]
        }, n))
    })
}

function s({
    cols: e = 5
}) {
    return (0, t.jsxs)(`div`, {
        className: `screen active`,
        children: [(0, t.jsx)(r, {
            h: 56,
            r: 14,
            style: {
                marginBottom: 14
            }
        }), (0, t.jsx)(`div`, {
            className: `d2-2col`,
            style: {
                gridTemplateColumns: `repeat(${e},1fr)`
            },
            children: Array.from({
                length: e
            }, (e, n) => (0, t.jsxs)(`div`, {
                className: `d2-card`,
                style: {
                    display: `flex`,
                    flexDirection: `column`,
                    gap: 8
                },
                children: [(0, t.jsx)(r, {
                    w: `60%`,
                    h: 14
                }), (0, t.jsx)(r, {
                    w: `40%`,
                    h: 10,
                    style: {
                        marginBottom: 6
                    }
                }), [0, 1, 2, 3].map(e => (0, t.jsxs)(`div`, {
                    style: {
                        display: `flex`,
                        gap: 8,
                        alignItems: `center`
                    },
                    children: [(0, t.jsx)(r, {
                        w: 30,
                        h: 30,
                        r: 15
                    }), (0, t.jsx)(r, {
                        h: 11,
                        style: {
                            flex: 1
                        }
                    })]
                }, e))]
            }, n))
        })]
    })
}

function c() {
    return (0, t.jsx)(`div`, {
        className: `screen active`,
        children: (0, t.jsx)(`div`, {
            className: `d2-2col`,
            children: [0, 1].map(e => (0, t.jsxs)(`div`, {
                className: `d2-card`,
                style: {
                    display: `flex`,
                    flexDirection: `column`,
                    gap: 10
                },
                children: [(0, t.jsx)(r, {
                    w: `40%`,
                    h: 14
                }), [0, 1, 2].map(e => (0, t.jsxs)(`div`, {
                    style: {
                        display: `flex`,
                        gap: 10,
                        alignItems: `center`
                    },
                    children: [(0, t.jsx)(r, {
                        w: 36,
                        h: 36,
                        r: 18
                    }), (0, t.jsx)(r, {
                        h: 12,
                        style: {
                            flex: 1
                        }
                    })]
                }, e))]
            }, e))
        })
    })
}

function l() {
    return (0, t.jsxs)(t.Fragment, {
        children: [(0, t.jsx)(r, {
            h: 36,
            r: 10,
            style: {
                marginBottom: 12,
                width: `40%`
            }
        }), (0, t.jsx)(r, {
            h: 480,
            r: 18
        })]
    })
}
export {
    l as a, s as i, a as n, i as o, c as r, o as s, r as t
};