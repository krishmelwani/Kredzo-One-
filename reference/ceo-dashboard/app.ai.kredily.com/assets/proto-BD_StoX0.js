import {
    i as e
} from "./chunk-aKtaBQYM.js";
import {
    t
} from "./react-DxZHKUKd.js";
import {
    t as n
} from "./jsx-runtime-BqYSgJeI.js";
var r = e(t(), 1),
    i = n(),
    a = `rgba(91,91,255,.07)`;

function o({
    w: e = `100%`,
    h: t = 14,
    r: n = 8,
    style: r = {}
}) {
    return (0, i.jsx)(`div`, {
        style: {
            width: e,
            height: t,
            borderRadius: n,
            background: a,
            overflow: `hidden`,
            position: `relative`,
            flexShrink: 0,
            ...r
        },
        children: (0, i.jsx)(`div`, {
            style: {
                position: `absolute`,
                inset: 0,
                background: `linear-gradient(90deg,transparent 0%,rgba(255,255,255,.55) 50%,transparent 100%)`,
                animation: `p2shimmer 1.4s ease-in-out infinite`
            }
        })
    })
}
var s = () => (0, i.jsx)(`style`, {
    children: `@keyframes p2shimmer{0%{transform:translateX(-100%)}100%{transform:translateX(100%)}}`
});

function c() {
    return (0, i.jsxs)(i.Fragment, {
        children: [(0, i.jsx)(s, {}), (0, i.jsxs)(`div`, {
            className: `cpx-hero`,
            style: {
                alignItems: `center`,
                gap: 14
            },
            children: [(0, i.jsx)(o, {
                w: 64,
                h: 64,
                r: 16
            }), (0, i.jsxs)(`div`, {
                style: {
                    flex: 1,
                    display: `flex`,
                    flexDirection: `column`,
                    gap: 8
                },
                children: [(0, i.jsx)(o, {
                    w: `40%`,
                    h: 20,
                    r: 6
                }), (0, i.jsx)(o, {
                    w: `55%`,
                    h: 12,
                    r: 5
                }), (0, i.jsx)(`div`, {
                    style: {
                        display: `flex`,
                        gap: 6,
                        marginTop: 2
                    },
                    children: [0, 1, 2].map(e => (0, i.jsx)(o, {
                        w: 70,
                        h: 20,
                        r: 20
                    }, e))
                })]
            }), (0, i.jsx)(o, {
                w: 74,
                h: 74,
                r: 37
            })]
        }), (0, i.jsx)(`div`, {
            className: `cpx-stats`,
            style: {
                marginTop: 14
            },
            children: [0, 1, 2, 3, 4].map(e => (0, i.jsxs)(`div`, {
                className: `cpx-stat`,
                style: {
                    display: `flex`,
                    flexDirection: `column`,
                    gap: 8,
                    alignItems: `center`
                },
                children: [(0, i.jsx)(o, {
                    w: 28,
                    h: 28,
                    r: 8
                }), (0, i.jsx)(o, {
                    w: 40,
                    h: 18,
                    r: 6
                }), (0, i.jsx)(o, {
                    w: 60,
                    h: 10,
                    r: 5
                })]
            }, e))
        }), (0, i.jsxs)(`div`, {
            className: `cpx-grid2`,
            style: {
                marginTop: 14
            },
            children: [(0, i.jsxs)(`div`, {
                className: `p2-card`,
                children: [(0, i.jsx)(o, {
                    w: `45%`,
                    h: 13,
                    r: 6,
                    style: {
                        marginBottom: 14
                    }
                }), (0, i.jsx)(`div`, {
                    style: {
                        display: `grid`,
                        gridTemplateColumns: `1fr 1fr`,
                        gap: `18px 24px`
                    },
                    children: [0, 1, 2, 3, 4, 5].map(e => (0, i.jsxs)(`div`, {
                        style: {
                            display: `flex`,
                            flexDirection: `column`,
                            gap: 6
                        },
                        children: [(0, i.jsx)(o, {
                            w: `55%`,
                            h: 10,
                            r: 5
                        }), (0, i.jsx)(o, {
                            w: `80%`,
                            h: 14,
                            r: 6
                        })]
                    }, e))
                })]
            }), (0, i.jsxs)(`div`, {
                children: [(0, i.jsxs)(`div`, {
                    className: `p2-card`,
                    style: {
                        marginBottom: 14
                    },
                    children: [(0, i.jsx)(o, {
                        w: `55%`,
                        h: 13,
                        r: 6,
                        style: {
                            marginBottom: 12
                        }
                    }), (0, i.jsx)(o, {
                        w: 72,
                        h: 72,
                        r: 36
                    })]
                }), (0, i.jsxs)(`div`, {
                    className: `p2-card`,
                    children: [(0, i.jsx)(o, {
                        w: `45%`,
                        h: 13,
                        r: 6,
                        style: {
                            marginBottom: 12
                        }
                    }), (0, i.jsx)(o, {
                        w: `60%`,
                        h: 30,
                        r: 8
                    })]
                })]
            })]
        })]
    })
}

function l({
    rows: e = 3
}) {
    return (0, i.jsxs)(`div`, {
        className: `p2-card`,
        children: [(0, i.jsxs)(`div`, {
            style: {
                display: `flex`,
                alignItems: `center`,
                justifyContent: `space-between`,
                marginBottom: 14
            },
            children: [(0, i.jsx)(o, {
                w: `35%`,
                h: 13,
                r: 6
            }), (0, i.jsx)(o, {
                w: 110,
                h: 30,
                r: 8
            })]
        }), Array.from({
            length: e
        }).map((t, n) => (0, i.jsxs)(`div`, {
            style: {
                display: `flex`,
                flexDirection: `column`,
                gap: 8,
                padding: `14px 0`,
                borderBottom: n < e - 1 ? `1px solid rgba(15,18,30,.06)` : `none`
            },
            children: [(0, i.jsx)(o, {
                w: `30%`,
                h: 12,
                r: 6
            }), (0, i.jsx)(o, {
                w: `70%`,
                h: 12,
                r: 6
            }), (0, i.jsx)(o, {
                w: `55%`,
                h: 12,
                r: 6
            })]
        }, n))]
    })
}

function u() {
    return (0, i.jsxs)(i.Fragment, {
        children: [(0, i.jsx)(s, {}), (0, i.jsx)(l, {
            rows: 2
        }), (0, i.jsx)(`div`, {
            style: {
                marginTop: 14
            },
            children: (0, i.jsx)(l, {
                rows: 2
            })
        })]
    })
}

function d() {
    return (0, i.jsxs)(i.Fragment, {
        children: [(0, i.jsx)(s, {}), (0, i.jsx)(l, {
            rows: 4
        })]
    })
}

function f() {
    return (0, i.jsxs)(i.Fragment, {
        children: [(0, i.jsx)(s, {}), (0, i.jsxs)(`div`, {
            className: `cpx-2col`,
            children: [(0, i.jsxs)(`div`, {
                className: `p2-card`,
                children: [(0, i.jsxs)(`div`, {
                    style: {
                        display: `flex`,
                        alignItems: `center`,
                        justifyContent: `space-between`,
                        marginBottom: 12
                    },
                    children: [(0, i.jsx)(o, {
                        w: 130,
                        h: 13,
                        r: 6
                    }), (0, i.jsxs)(`div`, {
                        style: {
                            display: `flex`,
                            gap: 8,
                            alignItems: `center`
                        },
                        children: [(0, i.jsx)(o, {
                            w: 130,
                            h: 11,
                            r: 5
                        }), (0, i.jsx)(o, {
                            w: 120,
                            h: 28,
                            r: 8
                        })]
                    })]
                }), (0, i.jsxs)(`div`, {
                    style: {
                        display: `flex`,
                        alignItems: `center`,
                        gap: 9,
                        padding: `11px 14px`,
                        border: `1px solid rgba(91,91,255,.12)`,
                        borderRadius: 18,
                        marginBottom: 14
                    },
                    children: [(0, i.jsx)(o, {
                        w: 20,
                        h: 20,
                        r: 6
                    }), (0, i.jsx)(o, {
                        h: 16,
                        r: 6,
                        style: {
                            flex: 1
                        }
                    }), (0, i.jsx)(o, {
                        w: 80,
                        h: 30,
                        r: 20
                    }), (0, i.jsx)(o, {
                        w: 90,
                        h: 30,
                        r: 20
                    })]
                }), (0, i.jsx)(`div`, {
                    style: {
                        display: `flex`,
                        gap: 12,
                        padding: `10px 12px`
                    },
                    children: [`32%`, `26%`, `24%`, `14%`].map((e, t) => (0, i.jsx)(o, {
                        w: e,
                        h: 11,
                        r: 5
                    }, t))
                }), [0, 1, 2, 3, 4].map(e => (0, i.jsxs)(`div`, {
                    style: {
                        display: `flex`,
                        gap: 12,
                        alignItems: `center`,
                        padding: `13px 12px`,
                        borderTop: `1px solid rgba(15,18,30,.05)`
                    },
                    children: [(0, i.jsxs)(`div`, {
                        style: {
                            flex: `0 0 32%`,
                            display: `flex`,
                            flexDirection: `column`,
                            gap: 6
                        },
                        children: [(0, i.jsx)(o, {
                            w: `70%`,
                            h: 13,
                            r: 6
                        }), (0, i.jsx)(o, {
                            w: `45%`,
                            h: 10,
                            r: 5
                        })]
                    }), (0, i.jsx)(o, {
                        w: `24%`,
                        h: 26,
                        r: 20
                    }), (0, i.jsx)(o, {
                        w: `22%`,
                        h: 14,
                        r: 6
                    }), (0, i.jsx)(o, {
                        h: 8,
                        r: 20,
                        style: {
                            flex: 1
                        }
                    })]
                }, e))]
            }), (0, i.jsxs)(`div`, {
                className: `p2-card`,
                children: [(0, i.jsx)(`div`, {
                    style: {
                        display: `flex`,
                        justifyContent: `center`,
                        marginBottom: 14
                    },
                    children: (0, i.jsx)(o, {
                        w: 140,
                        h: 140,
                        r: 70
                    })
                }), [0, 1, 2, 3, 4].map(e => (0, i.jsxs)(`div`, {
                    style: {
                        display: `flex`,
                        alignItems: `center`,
                        gap: 8,
                        marginBottom: 9
                    },
                    children: [(0, i.jsx)(o, {
                        w: 10,
                        h: 10,
                        r: 3
                    }), (0, i.jsx)(o, {
                        h: 11,
                        r: 5,
                        style: {
                            flex: 1
                        }
                    })]
                }, e)), (0, i.jsx)(o, {
                    w: `40%`,
                    h: 11,
                    r: 5,
                    style: {
                        margin: `10px 0 12px`
                    }
                }), [0, 1].map(e => (0, i.jsxs)(`div`, {
                    style: {
                        display: `flex`,
                        alignItems: `center`,
                        gap: 10,
                        marginBottom: 10
                    },
                    children: [(0, i.jsx)(o, {
                        w: 30,
                        h: 30,
                        r: 9
                    }), (0, i.jsxs)(`div`, {
                        style: {
                            flex: 1,
                            display: `flex`,
                            flexDirection: `column`,
                            gap: 5
                        },
                        children: [(0, i.jsx)(o, {
                            w: `40%`,
                            h: 10,
                            r: 5
                        }), (0, i.jsx)(o, {
                            w: `65%`,
                            h: 13,
                            r: 6
                        })]
                    })]
                }, e))]
            })]
        })]
    })
}

function p({
    cols: e = 3,
    rows: t = 5
}) {
    return (0, i.jsxs)(`div`, {
        className: `p2-card`,
        children: [(0, i.jsxs)(`div`, {
            style: {
                display: `flex`,
                alignItems: `center`,
                justifyContent: `space-between`,
                marginBottom: 12
            },
            children: [(0, i.jsx)(o, {
                w: 130,
                h: 13,
                r: 6
            }), (0, i.jsxs)(`div`, {
                style: {
                    display: `flex`,
                    gap: 8,
                    alignItems: `center`
                },
                children: [(0, i.jsx)(o, {
                    w: 120,
                    h: 11,
                    r: 5
                }), (0, i.jsx)(o, {
                    w: 130,
                    h: 28,
                    r: 8
                })]
            })]
        }), (0, i.jsxs)(`div`, {
            style: {
                display: `flex`,
                alignItems: `center`,
                gap: 9,
                padding: `11px 14px`,
                border: `1px solid rgba(91,91,255,.12)`,
                borderRadius: 18,
                marginBottom: 14
            },
            children: [(0, i.jsx)(o, {
                w: 20,
                h: 20,
                r: 6
            }), (0, i.jsx)(o, {
                h: 16,
                r: 6,
                style: {
                    flex: 1
                }
            })]
        }), (0, i.jsx)(`div`, {
            style: {
                display: `flex`,
                gap: 12,
                padding: `10px 12px`
            },
            children: Array.from({
                length: e
            }).map((t, n) => (0, i.jsx)(o, {
                w: `${Math.round(70/e)}%`,
                h: 11,
                r: 5
            }, n))
        }), Array.from({
            length: t
        }).map((e, t) => (0, i.jsxs)(`div`, {
            style: {
                display: `flex`,
                gap: 12,
                alignItems: `center`,
                padding: `13px 12px`,
                borderTop: `1px solid rgba(15,18,30,.05)`
            },
            children: [(0, i.jsx)(o, {
                w: `40%`,
                h: 13,
                r: 6
            }), (0, i.jsx)(o, {
                h: 8,
                r: 20,
                style: {
                    flex: 1
                }
            }), (0, i.jsx)(o, {
                w: 30,
                h: 14,
                r: 6
            })]
        }, t))]
    })
}

function m({
    variant: e = `desig`
}) {
    return (0, i.jsxs)(i.Fragment, {
        children: [(0, i.jsx)(s, {}), (0, i.jsxs)(`div`, {
            style: {
                display: `flex`,
                gap: 6,
                marginBottom: 14
            },
            children: [(0, i.jsx)(o, {
                w: 110,
                h: 34,
                r: 10
            }), (0, i.jsx)(o, {
                w: 90,
                h: 34,
                r: 10
            })]
        }), e === `desig` ? (0, i.jsxs)(`div`, {
            className: `cpx-2col`,
            children: [(0, i.jsx)(p, {
                cols: 3,
                rows: 5
            }), (0, i.jsxs)(`div`, {
                className: `p2-card`,
                children: [(0, i.jsx)(`div`, {
                    style: {
                        display: `flex`,
                        justifyContent: `center`,
                        marginBottom: 14
                    },
                    children: (0, i.jsx)(o, {
                        w: 140,
                        h: 140,
                        r: 70
                    })
                }), [0, 1, 2, 3, 4].map(e => (0, i.jsxs)(`div`, {
                    style: {
                        display: `flex`,
                        alignItems: `center`,
                        gap: 8,
                        marginBottom: 9
                    },
                    children: [(0, i.jsx)(o, {
                        w: 10,
                        h: 10,
                        r: 3
                    }), (0, i.jsx)(o, {
                        h: 11,
                        r: 5,
                        style: {
                            flex: 1
                        }
                    })]
                }, e))]
            })]
        }) : (0, i.jsx)(p, {
            cols: 3,
            rows: 6
        })]
    })
}

function h() {
    return (0, i.jsxs)(i.Fragment, {
        children: [(0, i.jsx)(s, {}), (0, i.jsxs)(`div`, {
            className: `p2-card`,
            style: {
                marginBottom: 14
            },
            children: [(0, i.jsx)(o, {
                w: 130,
                h: 13,
                r: 6,
                style: {
                    marginBottom: 12
                }
            }), (0, i.jsx)(o, {
                h: 72,
                r: 12
            }), (0, i.jsxs)(`div`, {
                style: {
                    display: `flex`,
                    justifyContent: `space-between`,
                    alignItems: `center`,
                    marginTop: 8
                },
                children: [(0, i.jsx)(o, {
                    w: 110,
                    h: 11,
                    r: 5
                }), (0, i.jsx)(o, {
                    w: 80,
                    h: 30,
                    r: 20
                })]
            })]
        }), (0, i.jsxs)(`div`, {
            className: `p2-card`,
            children: [(0, i.jsx)(o, {
                w: 160,
                h: 13,
                r: 6,
                style: {
                    marginBottom: 14
                }
            }), [0, 1, 2].map(e => (0, i.jsxs)(`div`, {
                style: {
                    display: `flex`,
                    gap: 12,
                    alignItems: `flex-start`,
                    padding: `12px 0`,
                    borderTop: e > 0 ? `1px solid rgba(15,18,30,.05)` : `none`
                },
                children: [(0, i.jsx)(o, {
                    w: 36,
                    h: 36,
                    r: 10
                }), (0, i.jsxs)(`div`, {
                    style: {
                        flex: 1,
                        display: `flex`,
                        flexDirection: `column`,
                        gap: 7
                    },
                    children: [(0, i.jsx)(o, {
                        w: `85%`,
                        h: 13,
                        r: 6
                    }), (0, i.jsx)(o, {
                        w: `40%`,
                        h: 10,
                        r: 5
                    })]
                }), (0, i.jsx)(o, {
                    w: 44,
                    h: 16,
                    r: 6
                })]
            }, e))]
        })]
    })
}

function g() {
    return (0, i.jsxs)(i.Fragment, {
        children: [(0, i.jsx)(s, {}), (0, i.jsxs)(`div`, {
            style: {
                display: `flex`,
                gap: 6,
                marginBottom: 14
            },
            children: [(0, i.jsx)(o, {
                w: 140,
                h: 34,
                r: 10
            }), (0, i.jsx)(o, {
                w: 90,
                h: 34,
                r: 10
            })]
        }), (0, i.jsxs)(`div`, {
            className: `p2-card`,
            children: [(0, i.jsxs)(`div`, {
                style: {
                    display: `flex`,
                    alignItems: `center`,
                    justifyContent: `space-between`,
                    marginBottom: 12
                },
                children: [(0, i.jsx)(o, {
                    w: 150,
                    h: 13,
                    r: 6
                }), (0, i.jsx)(o, {
                    w: 100,
                    h: 30,
                    r: 8
                })]
            }), [0, 1, 2, 3].map(e => (0, i.jsxs)(`div`, {
                style: {
                    display: `flex`,
                    alignItems: `center`,
                    gap: 12,
                    padding: `13px 0`,
                    borderTop: `1px solid rgba(15,18,30,.05)`
                },
                children: [(0, i.jsx)(o, {
                    w: `45%`,
                    h: 13,
                    r: 6
                }), (0, i.jsx)(`span`, {
                    style: {
                        marginLeft: `auto`,
                        display: `flex`,
                        gap: 12
                    },
                    children: [0, 1, 2, 3].map(e => (0, i.jsx)(o, {
                        w: 16,
                        h: 16,
                        r: 5
                    }, e))
                })]
            }, e))]
        })]
    })
}

function _({
    rows: e = 6
}) {
    return (0, i.jsxs)(i.Fragment, {
        children: [(0, i.jsx)(s, {}), (0, i.jsxs)(`div`, {
            style: {
                display: `flex`,
                gap: 10,
                padding: `10px 12px`
            },
            children: [(0, i.jsx)(o, {
                w: 14,
                h: 11,
                r: 4
            }), (0, i.jsx)(o, {
                w: 60,
                h: 11,
                r: 5
            }), (0, i.jsx)(o, {
                w: 150,
                h: 11,
                r: 5
            }), (0, i.jsx)(o, {
                w: 100,
                h: 11,
                r: 5
            }), (0, i.jsx)(o, {
                w: 90,
                h: 11,
                r: 5
            }), (0, i.jsx)(o, {
                w: 120,
                h: 11,
                r: 5,
                style: {
                    marginLeft: `auto`
                }
            })]
        }), Array.from({
            length: e
        }).map((e, t) => (0, i.jsxs)(`div`, {
            style: {
                display: `flex`,
                alignItems: `center`,
                gap: 10,
                padding: `13px 12px`,
                borderTop: `1px solid rgba(15,18,30,.05)`
            },
            children: [(0, i.jsx)(o, {
                w: 14,
                h: 14,
                r: 4
            }), (0, i.jsx)(o, {
                w: 60,
                h: 13,
                r: 6
            }), (0, i.jsx)(o, {
                w: `26%`,
                h: 13,
                r: 6
            }), (0, i.jsx)(o, {
                w: `18%`,
                h: 13,
                r: 6
            }), (0, i.jsx)(o, {
                w: `16%`,
                h: 13,
                r: 6
            }), (0, i.jsx)(o, {
                w: 44,
                h: 13,
                r: 6,
                style: {
                    marginLeft: `auto`
                }
            })]
        }, t))]
    })
}

function v() {
    return (0, i.jsxs)(i.Fragment, {
        children: [(0, i.jsx)(s, {}), (0, i.jsxs)(`div`, {
            className: `p2-card`,
            style: {
                marginBottom: 14
            },
            children: [(0, i.jsx)(o, {
                w: 110,
                h: 13,
                r: 6,
                style: {
                    marginBottom: 14
                }
            }), (0, i.jsx)(`div`, {
                className: `cpx-admin-grid`,
                children: [0, 1, 2, 3, 4].map(e => (0, i.jsxs)(`div`, {
                    className: `cpx-role`,
                    children: [(0, i.jsxs)(`div`, {
                        style: {
                            display: `flex`,
                            gap: 10,
                            alignItems: `center`,
                            marginBottom: 10
                        },
                        children: [(0, i.jsx)(o, {
                            w: 40,
                            h: 40,
                            r: 12
                        }), (0, i.jsxs)(`div`, {
                            style: {
                                flex: 1,
                                display: `flex`,
                                flexDirection: `column`,
                                gap: 6
                            },
                            children: [(0, i.jsx)(o, {
                                w: `55%`,
                                h: 13,
                                r: 6
                            }), (0, i.jsx)(o, {
                                w: `70%`,
                                h: 10,
                                r: 5
                            })]
                        })]
                    }), (0, i.jsx)(o, {
                        w: `90%`,
                        h: 11,
                        r: 5,
                        style: {
                            marginBottom: 10
                        }
                    }), (0, i.jsxs)(`div`, {
                        style: {
                            display: `flex`,
                            gap: 6,
                            marginBottom: 12
                        },
                        children: [(0, i.jsx)(o, {
                            w: 90,
                            h: 20,
                            r: 20
                        }), (0, i.jsx)(o, {
                            w: 80,
                            h: 20,
                            r: 20
                        })]
                    }), [0, 1, 2].map(e => (0, i.jsx)(o, {
                        w: `80%`,
                        h: 11,
                        r: 5,
                        style: {
                            marginBottom: 8
                        }
                    }, e)), (0, i.jsxs)(`div`, {
                        style: {
                            display: `flex`,
                            justifyContent: `space-between`,
                            alignItems: `center`,
                            marginTop: 11,
                            paddingTop: 11,
                            borderTop: `1px solid rgba(15,18,30,.06)`
                        },
                        children: [(0, i.jsx)(o, {
                            w: 90,
                            h: 24,
                            r: 20
                        }), (0, i.jsx)(o, {
                            w: 64,
                            h: 24,
                            r: 8
                        })]
                    })]
                }, e))
            })]
        }), (0, i.jsxs)(`div`, {
            className: `p2-card`,
            children: [(0, i.jsx)(o, {
                w: 150,
                h: 13,
                r: 6,
                style: {
                    marginBottom: 14
                }
            }), [0, 1, 2, 3, 4, 5].map(e => (0, i.jsxs)(`div`, {
                style: {
                    display: `flex`,
                    gap: 12,
                    alignItems: `center`,
                    padding: `9px 0`,
                    borderTop: e > 0 ? `1px solid rgba(15,18,30,.05)` : `none`
                },
                children: [(0, i.jsx)(o, {
                    w: `30%`,
                    h: 12,
                    r: 6
                }), [0, 1, 2, 3, 4].map(e => (0, i.jsx)(o, {
                    w: 20,
                    h: 12,
                    r: 5,
                    style: {
                        marginLeft: `auto`
                    }
                }, e))]
            }, e))]
        })]
    })
}

function y() {
    return (0, i.jsxs)(i.Fragment, {
        children: [(0, i.jsx)(s, {}), (0, i.jsxs)(`div`, {
            className: `cpx-hero`,
            style: {
                marginBottom: 14,
                alignItems: `center`,
                gap: 14
            },
            children: [(0, i.jsx)(o, {
                w: 56,
                h: 56,
                r: 16
            }), (0, i.jsxs)(`div`, {
                style: {
                    flex: 1,
                    display: `flex`,
                    flexDirection: `column`,
                    gap: 8
                },
                children: [(0, i.jsx)(o, {
                    w: `35%`,
                    h: 18,
                    r: 6
                }), (0, i.jsx)(o, {
                    w: `55%`,
                    h: 12,
                    r: 5
                }), (0, i.jsxs)(`div`, {
                    style: {
                        display: `flex`,
                        gap: 6
                    },
                    children: [(0, i.jsx)(o, {
                        w: 90,
                        h: 20,
                        r: 20
                    }), (0, i.jsx)(o, {
                        w: 90,
                        h: 20,
                        r: 20
                    })]
                })]
            }), (0, i.jsx)(o, {
                w: 86,
                h: 86,
                r: 43
            })]
        }), (0, i.jsxs)(`div`, {
            className: `p2-card`,
            style: {
                marginBottom: 14
            },
            children: [(0, i.jsx)(o, {
                w: 120,
                h: 13,
                r: 6,
                style: {
                    marginBottom: 14
                }
            }), (0, i.jsx)(`div`, {
                style: {
                    display: `grid`,
                    gridTemplateColumns: `1fr 1fr`,
                    gap: `18px 24px`
                },
                children: [0, 1, 2, 3, 4, 5].map(e => (0, i.jsxs)(`div`, {
                    style: {
                        display: `flex`,
                        flexDirection: `column`,
                        gap: 6
                    },
                    children: [(0, i.jsx)(o, {
                        w: `45%`,
                        h: 10,
                        r: 5
                    }), (0, i.jsx)(o, {
                        w: `70%`,
                        h: 14,
                        r: 6
                    })]
                }, e))
            })]
        }), (0, i.jsxs)(`div`, {
            className: `p2-card`,
            style: {
                marginBottom: 14
            },
            children: [(0, i.jsx)(`div`, {
                style: {
                    display: `flex`,
                    gap: 6,
                    marginBottom: 12
                },
                children: [0, 1, 2].map(e => (0, i.jsx)(o, {
                    w: 100,
                    h: 30,
                    r: 10
                }, e))
            }), [0, 1, 2].map(e => (0, i.jsxs)(`div`, {
                style: {
                    display: `flex`,
                    gap: 12,
                    alignItems: `center`,
                    padding: `11px 0`,
                    borderTop: e > 0 ? `1px solid rgba(15,18,30,.05)` : `none`
                },
                children: [(0, i.jsx)(o, {
                    w: `25%`,
                    h: 12,
                    r: 6
                }), (0, i.jsx)(o, {
                    w: `30%`,
                    h: 12,
                    r: 6
                }), (0, i.jsx)(o, {
                    w: `20%`,
                    h: 12,
                    r: 6
                }), (0, i.jsx)(o, {
                    w: 40,
                    h: 12,
                    r: 6,
                    style: {
                        marginLeft: `auto`
                    }
                })]
            }, e))]
        }), (0, i.jsxs)(`div`, {
            className: `p2-card`,
            children: [(0, i.jsx)(o, {
                w: 150,
                h: 13,
                r: 6,
                style: {
                    marginBottom: 14
                }
            }), (0, i.jsx)(`div`, {
                style: {
                    display: `grid`,
                    gridTemplateColumns: `1fr 1fr`,
                    gap: `18px 24px`
                },
                children: [0, 1, 2, 3].map(e => (0, i.jsxs)(`div`, {
                    style: {
                        display: `flex`,
                        flexDirection: `column`,
                        gap: 6
                    },
                    children: [(0, i.jsx)(o, {
                        w: `40%`,
                        h: 10,
                        r: 5
                    }), (0, i.jsx)(o, {
                        w: `65%`,
                        h: 14,
                        r: 6
                    })]
                }, e))
            })]
        })]
    })
}

function b() {
    return (0, i.jsxs)(i.Fragment, {
        children: [(0, i.jsx)(s, {}), (0, i.jsxs)(`div`, {
            className: `cpx-hero`,
            style: {
                marginBottom: 14,
                alignItems: `center`,
                gap: 14
            },
            children: [(0, i.jsx)(o, {
                w: 56,
                h: 56,
                r: 16
            }), (0, i.jsxs)(`div`, {
                style: {
                    flex: 1,
                    display: `flex`,
                    flexDirection: `column`,
                    gap: 8
                },
                children: [(0, i.jsx)(o, {
                    w: `35%`,
                    h: 20,
                    r: 6
                }), (0, i.jsx)(o, {
                    w: `55%`,
                    h: 12,
                    r: 5
                }), (0, i.jsxs)(`div`, {
                    style: {
                        display: `flex`,
                        gap: 6
                    },
                    children: [(0, i.jsx)(o, {
                        w: 80,
                        h: 20,
                        r: 20
                    }), (0, i.jsx)(o, {
                        w: 120,
                        h: 20,
                        r: 20
                    })]
                })]
            })]
        }), (0, i.jsx)(`div`, {
            className: `cpx-stats`,
            style: {
                marginBottom: 16
            },
            children: [0, 1, 2, 3].map(e => (0, i.jsxs)(`div`, {
                className: `cpx-stat`,
                style: {
                    display: `flex`,
                    flexDirection: `column`,
                    gap: 8
                },
                children: [(0, i.jsxs)(`div`, {
                    style: {
                        display: `flex`,
                        justifyContent: `space-between`
                    },
                    children: [(0, i.jsx)(o, {
                        w: 80,
                        h: 11,
                        r: 5
                    }), (0, i.jsx)(o, {
                        w: 60,
                        h: 13,
                        r: 6
                    })]
                }), (0, i.jsx)(o, {
                    h: 8,
                    r: 20
                })]
            }, e))
        }), (0, i.jsxs)(`div`, {
            className: `p2-card`,
            children: [(0, i.jsx)(o, {
                w: 130,
                h: 13,
                r: 6,
                style: {
                    marginBottom: 14
                }
            }), (0, i.jsx)(`div`, {
                style: {
                    display: `flex`,
                    gap: 12,
                    padding: `10px 0`
                },
                children: [`38%`, `20%`, `20%`, `20%`].map((e, t) => (0, i.jsx)(o, {
                    w: e,
                    h: 12,
                    r: 5
                }, t))
            }), [0, 1, 2, 3, 4, 5, 6, 7].map(e => (0, i.jsxs)(`div`, {
                style: {
                    display: `flex`,
                    gap: 12,
                    padding: `9px 0`,
                    borderTop: `1px solid rgba(15,18,30,.05)`
                },
                children: [(0, i.jsx)(o, {
                    w: `38%`,
                    h: 11,
                    r: 5
                }), (0, i.jsx)(o, {
                    w: `18%`,
                    h: 11,
                    r: 5
                }), (0, i.jsx)(o, {
                    w: `18%`,
                    h: 11,
                    r: 5
                }), (0, i.jsx)(o, {
                    w: `18%`,
                    h: 11,
                    r: 5
                })]
            }, e))]
        })]
    })
}

function x({
    message: e = `No records found.`
}) {
    return (0, i.jsxs)(`div`, {
        className: `p2-empty`,
        "data-component": `table-empty`,
        children: [(0, i.jsx)(`div`, {
            className: `p2-empty-icon`,
            children: (0, i.jsxs)(`svg`, {
                fill: `none`,
                stroke: `currentColor`,
                strokeWidth: `1.5`,
                viewBox: `0 0 24 24`,
                width: `40`,
                height: `40`,
                children: [(0, i.jsx)(`path`, {
                    d: `M4 4h16v16H4z`,
                    opacity: `.2`
                }), (0, i.jsx)(`path`, {
                    d: `M8 12h8M12 8v8`
                })]
            })
        }), (0, i.jsx)(`div`, {
            className: `p2-empty-text`,
            children: e
        })]
    })
}

function S({
    rows: e = 5,
    cols: t = 4
}) {
    return (0, i.jsxs)(`div`, {
        className: `p2-tbl`,
        "data-component": `table-skeleton`,
        children: [(0, i.jsx)(`div`, {
            className: `tbl-hd`,
            children: Array.from({
                length: t
            }).map((e, t) => (0, i.jsx)(`div`, {
                className: `tbl-th`,
                style: {
                    opacity: .5
                },
                children: (0, i.jsx)(`div`, {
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
        }).map((e, n) => (0, i.jsx)(`div`, {
            className: `tbl-row`,
            children: Array.from({
                length: t
            }).map((e, t) => (0, i.jsx)(`div`, {
                className: `tbl-td`,
                children: (0, i.jsx)(`div`, {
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

function C() {
    return (0, i.jsxs)(`div`, {
        className: `p2-screen active`,
        "data-component": `page-skeleton`,
        children: [(0, i.jsx)(`div`, {
            className: `p2-kpi-strip`,
            style: {
                display: `flex`,
                gap: 12,
                marginBottom: 20
            },
            children: [1, 2, 3, 4].map(e => (0, i.jsx)(`div`, {
                style: {
                    flex: 1,
                    height: 80,
                    borderRadius: 14,
                    background: `var(--glass-soft)`,
                    animation: `pulse 1.5s ease-in-out infinite`
                }
            }, e))
        }), (0, i.jsx)(S, {})]
    })
}

function w() {
    return (0, i.jsx)(`div`, {
        style: {
            display: `flex`,
            alignItems: `center`,
            justifyContent: `center`,
            padding: 60
        },
        children: (0, i.jsx)(`div`, {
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

function T({
    label: e,
    value: t,
    empty: n = `—`,
    editable: r = !1
}) {
    return (0, i.jsxs)(`div`, {
        className: `cp-field`,
        children: [(0, i.jsx)(`div`, {
            className: `cp-f-lbl`,
            children: e
        }), (0, i.jsxs)(`div`, {
            className: `cp-f-val`,
            children: [(0, i.jsx)(`span`, {
                children: t ? ? n
            }), r && (0, i.jsx)(`button`, {
                type: `button`,
                className: `cp-edit-btn`,
                disabled: !0,
                title: `Edit (M2)`,
                style: {
                    marginLeft: 8
                },
                children: (0, i.jsx)(`svg`, {
                    fill: `none`,
                    stroke: `currentColor`,
                    strokeWidth: `2`,
                    viewBox: `0 0 14 14`,
                    width: `12`,
                    height: `12`,
                    children: (0, i.jsx)(`path`, {
                        d: `M2 10.5V12h1.5l7.37-7.37-1.5-1.5L2 10.5zM13.71 3.04a.5.5 0 000-.71l-.79-.79a.5.5 0 00-.71 0l-.73.73 1.5 1.5.73-.73z`
                    })
                })
            })]
        })]
    })
}

function E({
    title: e,
    children: t,
    action: n,
    grid: r = !1
}) {
    return (0, i.jsxs)(`section`, {
        className: `p2-card`,
        children: [(0, i.jsxs)(`div`, {
            className: `p2-card-title`,
            children: [(0, i.jsx)(`span`, {
                children: e
            }), n && (0, i.jsx)(`span`, {
                style: {
                    marginLeft: `auto`
                },
                children: n
            })]
        }), (0, i.jsx)(`div`, {
            className: r ? `cp-fields` : void 0,
            children: t
        })]
    })
}

function D({
    headers: e,
    children: t,
    empty: n
}) {
    let a = r.Children.count(t) > 0;
    return (0, i.jsxs)(`div`, {
        className: `p2-tbl tbl-std`,
        children: [(0, i.jsx)(`div`, {
            className: `tbl-hd`,
            children: e.map((e, t) => (0, i.jsx)(`div`, {
                className: `tbl-th`,
                children: e
            }, t))
        }), a ? t : n ? ? (0, i.jsx)(x, {})]
    })
}

function O({
    cols: e,
    rows: t,
    empty: n = `No matches`,
    sort: r,
    onSort: a
}) {
    return (0, i.jsx)(`div`, {
        className: `p2-tbl`,
        children: (0, i.jsxs)(`table`, {
            className: `tbl-std`,
            style: {
                width: `100%`,
                borderCollapse: `collapse`,
                fontSize: 13
            },
            children: [(0, i.jsx)(`thead`, {
                children: (0, i.jsx)(`tr`, {
                    children: e.map(e => {
                        let t = r ? .col === e.key,
                            n = e.sortable !== !1 && !!a;
                        return (0, i.jsx)(`th`, {
                            className: `${n?`std-sort`:``} ${t?`on`:``}`,
                            style: e.align === `right` ? {
                                textAlign: `right`
                            } : void 0,
                            children: (0, i.jsx)(`span`, {
                                className: `std-th-inner`,
                                children: n ? (0, i.jsxs)(`span`, {
                                    className: `std-th-lbl`,
                                    onClick: () => a ? .(e.key),
                                    children: [e.label, (0, i.jsx)(`span`, {
                                        className: `std-sind`,
                                        children: t ? r ? .dir === 1 ? `↑` : `↓` : `↕`
                                    })]
                                }) : (0, i.jsx)(`span`, {
                                    children: e.label
                                })
                            })
                        }, e.key)
                    })
                })
            }), (0, i.jsx)(`tbody`, {
                children: t.length === 0 ? (0, i.jsx)(`tr`, {
                    children: (0, i.jsx)(`td`, {
                        colSpan: e.length,
                        style: {
                            padding: 16,
                            textAlign: `center`,
                            color: `var(--ink-subtle)`
                        },
                        children: n
                    })
                }) : t.map((t, n) => (0, i.jsx)(`tr`, {
                    children: e.map(e => (0, i.jsx)(`td`, {
                        style: {
                            padding: `11px 12px`,
                            ...e.align === `right` ? {
                                textAlign: `right`,
                                whiteSpace: `nowrap`
                            } : {}
                        },
                        children: e.render(t)
                    }, e.key))
                }, n))
            })]
        })
    })
}

function k({
    segs: e,
    size: t = 140,
    big: n,
    sub: r
}) {
    let a = (t - 16) / 2,
        o = 2 * Math.PI * a,
        s = t / 2,
        c = e.reduce((e, t) => e + t.v, 0) || 1,
        l = 0,
        u = e.map((e, t) => {
            let n = o * (e.v / c),
                r = `${n.toFixed(1)} ${(o-n).toFixed(1)}`,
                u = -l;
            return l += n, (0, i.jsx)(`circle`, {
                cx: s,
                cy: s,
                r: a,
                fill: `none`,
                stroke: e.color,
                strokeWidth: `14`,
                strokeDasharray: r,
                strokeDashoffset: u.toFixed(1)
            }, t)
        }),
        d = t * (String(n).length > 4 ? .16 : .22);
    return (0, i.jsxs)(`svg`, {
        width: t,
        height: t,
        viewBox: `0 0 ${t} ${t}`,
        style: {
            transform: `rotate(-90deg)`
        },
        children: [(0, i.jsx)(`circle`, {
            cx: s,
            cy: s,
            r: a,
            fill: `none`,
            stroke: `rgba(15,18,30,.08)`,
            strokeWidth: `14`
        }), u, (0, i.jsx)(`text`, {
            x: s,
            y: s,
            transform: `rotate(90 ${s} ${s})`,
            textAnchor: `middle`,
            dy: r ? `-0.05em` : `0.35em`,
            style: {
                fontSize: d,
                fontWeight: 800,
                fill: `var(--ink)`
            },
            children: n
        }), r && (0, i.jsx)(`text`, {
            x: s,
            y: s + t * .13,
            transform: `rotate(90 ${s} ${s})`,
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

function A({
    pct: e,
    w: t = 120
}) {
    return (0, i.jsx)(`div`, {
        className: `cpx-bar`,
        style: {
            width: t
        },
        children: (0, i.jsx)(`div`, {
            className: `cpx-bar-fill`,
            style: {
                width: `${Math.max(2,Math.min(100,e))}%`
            }
        })
    })
}

function j({
    name: e,
    idx: t = 0
}) {
    let n = (e || `?`).split(` `).map(e => e[0]).join(``).slice(0, 2).toUpperCase();
    return (0, i.jsx)(`div`, {
        className: `av av-sm av${t%7}`,
        children: n
    })
}
var M = [`#5b5bff`, `#7c4dff`, `#22c55e`, `#eab308`, `#ef4444`, `#06b6d4`, `#ec4899`];

function N({
    pct: e,
    size: t = 74,
    label: n
}) {
    let r = Math.max(0, Math.min(100, Math.round(e))),
        a = (t - 10) / 2,
        o = 2 * Math.PI * a,
        s = o * (1 - r / 100),
        c = t / 2,
        l = r >= 80 ? `var(--success)` : r >= 50 ? `var(--accent)` : `#eab308`;
    return (0, i.jsxs)(`div`, {
        className: `cpx-ringwrap`,
        children: [(0, i.jsxs)(`svg`, {
            width: t,
            height: t,
            viewBox: `0 0 ${t} ${t}`,
            style: {
                transform: `rotate(-90deg)`
            },
            children: [(0, i.jsx)(`circle`, {
                cx: c,
                cy: c,
                r: a,
                fill: `none`,
                stroke: `rgba(15,18,30,.1)`,
                strokeWidth: `8`
            }), (0, i.jsx)(`circle`, {
                cx: c,
                cy: c,
                r: a,
                fill: `none`,
                stroke: l,
                strokeWidth: `8`,
                strokeLinecap: `round`,
                strokeDasharray: o.toFixed(1),
                strokeDashoffset: s.toFixed(1)
            }), (0, i.jsxs)(`text`, {
                x: c,
                y: c,
                transform: `rotate(90 ${c} ${c})`,
                textAnchor: `middle`,
                dy: `0.35em`,
                style: {
                    fontSize: t * .26,
                    fontWeight: 800,
                    fill: `var(--ink)`
                },
                children: [r, `%`]
            })]
        }), n && (0, i.jsx)(`span`, {
            className: `cpx-ring-cap`,
            children: n
        })]
    })
}
export {
    x as C, y as S, c as _, T as a, b, E as c, v as d, h as f, _ as g, m as h, O as i, D as l, f as m, A as n, k as o, d as p, M as r, N as s, j as t, u, C as v, g as x, w as y
};