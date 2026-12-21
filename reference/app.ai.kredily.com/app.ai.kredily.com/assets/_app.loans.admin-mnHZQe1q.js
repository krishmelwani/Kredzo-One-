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
} from "./Modal-C3p2NS52.js";
import {
    t as i
} from "./ModuleRoleGate-TmLHWIsH.js";
import {
    A as a,
    D as o,
    E as s,
    F as c,
    H as l,
    I as u,
    L as d,
    M as f,
    N as p,
    P as m,
    T as h,
    U as g,
    V as _,
    W as v,
    _ as y,
    a as b,
    c as x,
    d as S,
    f as C,
    g as w,
    h as T,
    i as E,
    j as D,
    l as O,
    m as k,
    n as A,
    o as j,
    r as M,
    s as N,
    t as P,
    u as F,
    x as I
} from "./Feedback-Bc6XKMxu.js";
import {
    n as L,
    t as R
} from "./ApprovalsInbox-DS38yObQ.js";
var z = e(t(), 1),
    B = n();

function V() {
    let e = new Date;
    return `${e.getFullYear()}-${String(e.getMonth()+1).padStart(2,`0`)}-${String(e.getDate()).padStart(2,`0`)}`
}

function H({
    uu: e,
    employeeId: t,
    principal: n,
    onClose: i
}) {
    let a = c(),
        {
            money: o
        } = w(),
        [s, l] = (0, z.useState)(``),
        [u, d] = (0, z.useState)(``),
        [f, p] = (0, z.useState)(null),
        [m, h] = (0, z.useState)(!1),
        g = (0, z.useRef)(!1),
        _ = s.trim().length > 0,
        v = async () => {
            if (!(!_ || g.current)) {
                g.current = !0, p(null);
                try {
                    (await a.mutateAsync({
                        uu: e,
                        utr: s.trim(),
                        date: u || void 0
                    })).replayed ? h(!0) : i()
                } catch (e) {
                    p(e)
                } finally {
                    g.current = !1
                }
            }
        };
    return (0, B.jsxs)(r, {
        open: !0,
        onOpenChange: e => {
            e || i()
        },
        icon: `🏦`,
        title: `Record the transfer`,
        subtitle: `Marks this loan disbursed and starts its schedule`,
        size: `narrow`,
        footer: m ? (0, B.jsx)(`div`, {
            className: `lnm-foot`,
            children: (0, B.jsx)(`button`, {
                type: `button`,
                className: `btn bp bsm`,
                onClick: i,
                children: `Close`
            })
        }) : (0, B.jsxs)(`div`, {
            className: `lnm-foot`,
            children: [(0, B.jsx)(`button`, {
                type: `button`,
                className: `btn bs bsm`,
                onClick: i,
                children: `Cancel`
            }), (0, B.jsx)(`button`, {
                type: `button`,
                className: `btn bp bsm`,
                disabled: !_ || a.isPending,
                onClick: () => {
                    v()
                },
                children: a.isPending ? `Recording…` : `Record transfer`
            })]
        }),
        children: [(0, B.jsxs)(`div`, {
            className: `lnm-row big`,
            children: [(0, B.jsx)(`span`, {
                children: `Principal`
            }), (0, B.jsx)(`b`, {
                children: o(n)
            })]
        }), (0, B.jsxs)(`div`, {
            className: `lnm-row`,
            children: [(0, B.jsx)(`span`, {
                children: `Employee`
            }), (0, B.jsxs)(`b`, {
                children: [`#`, t]
            })]
        }), m ? (0, B.jsxs)(`div`, {
            className: `lnm-note`,
            children: [`That reference was `, (0, B.jsx)(`b`, {
                children: `already recorded`
            }), ` against this loan, so nothing changed. The loan was disbursed by an earlier attempt.`]
        }) : (0, B.jsxs)(B.Fragment, {
            children: [(0, B.jsx)(`label`, {
                className: `ln-sec-t`,
                htmlFor: `ln-utr-ref`,
                children: `UTR / bank reference`
            }), (0, B.jsx)(`input`, {
                id: `ln-utr-ref`,
                className: `inp`,
                value: s,
                onChange: e => l(e.target.value)
            }), (0, B.jsx)(`label`, {
                className: `ln-sec-t`,
                htmlFor: `ln-utr-date`,
                children: `Date transferred (optional — defaults to today)`
            }), (0, B.jsx)(`input`, {
                id: `ln-utr-date`,
                className: `inp`,
                type: `date`,
                max: V(),
                value: u,
                onChange: e => d(e.target.value)
            }), (0, B.jsx)(`div`, {
                className: `lnm-note`,
                children: `The transfer date anchors the repayment schedule: the first instalment falls in that same payroll month. Re-recording the same reference is safe — it reports the existing state rather than disbursing twice.`
            }), (0, B.jsx)(M, {
                error: f
            })]
        })]
    })
}

function U() {
    let e = u(`loan`, {
            state: `disbursement_queued`,
            limit: 200
        }),
        {
            money: t
        } = w(),
        [n, r] = (0, z.useState)(null);
    if (e.isError) return (0, B.jsx)(S, {
        children: (0, B.jsx)(P, {
            error: e.error,
            what: `the disbursement queue`
        })
    });
    if (e.isPending) return (0, B.jsx)(S, {
        children: (0, B.jsx)(A, {})
    });
    let i = e.data.lens === `loan` ? e.data.rows : [],
        a = e.data.total,
        o = i.filter(e => e.rail === `payroll`),
        s = i.filter(e => e.rail !== `payroll`);
    return (0, B.jsxs)(S, {
        children: [(0, B.jsx)(F, {
            children: `Loans waiting on money to move. A loan paid through payroll is disbursed by the payroll run and confirmed on the Reconciliation tab; one paid by direct transfer advances only once its reference is recorded here.`
        }), a > i.length ? (0, B.jsxs)(F, {
            tone: `amber`,
            children: [`Showing `, i.length, ` of `, (0, B.jsx)(`b`, {
                children: a
            }), ` queued loans. The rest are not on this page — narrow the queue by disbursing these first, or ask for the list to be paged.`]
        }) : null, i.length === 0 ? (0, B.jsx)(E, {
            icon: `🏦`,
            title: `Nothing waiting to be disbursed`,
            children: `Accepted loans appear here until their money has moved.`
        }) : (0, B.jsxs)(B.Fragment, {
            children: [(0, B.jsxs)(`div`, {
                className: `p2-card`,
                children: [(0, B.jsx)(`div`, {
                    className: `p2-card-title`,
                    children: (0, B.jsx)(`span`, {
                        children: `Awaiting a direct transfer`
                    })
                }), s.length === 0 ? (0, B.jsx)(F, {
                    tone: `dim`,
                    children: `Nothing is waiting on a bank transfer.`
                }) : (0, B.jsx)(`div`, {
                    className: `p2-tbl`,
                    children: (0, B.jsx)(`div`, {
                        className: `ln-tbl-scroll`,
                        children: (0, B.jsxs)(`table`, {
                            className: `tbl-std no-std`,
                            children: [(0, B.jsx)(`thead`, {
                                children: (0, B.jsxs)(`tr`, {
                                    children: [(0, B.jsx)(`th`, {
                                        children: `Employee`
                                    }), (0, B.jsx)(`th`, {
                                        children: `Principal`
                                    }), (0, B.jsx)(`th`, {
                                        children: `State`
                                    }), (0, B.jsx)(`th`, {})]
                                })
                            }), (0, B.jsx)(`tbody`, {
                                children: s.map(e => (0, B.jsxs)(`tr`, {
                                    children: [(0, B.jsxs)(`td`, {
                                        children: [`#`, e.employee_id]
                                    }), (0, B.jsx)(`td`, {
                                        children: t(e.principal)
                                    }), (0, B.jsx)(`td`, {
                                        children: (0, B.jsx)(x, {
                                            state: e.state
                                        })
                                    }), (0, B.jsx)(`td`, {
                                        children: (0, B.jsx)(`button`, {
                                            type: `button`,
                                            className: `btn bp bxs`,
                                            onClick: () => r({
                                                uu: e.uu,
                                                employeeId: e.employee_id,
                                                principal: e.principal
                                            }),
                                            children: `Record transfer`
                                        })
                                    })]
                                }, e.uu))
                            })]
                        })
                    })
                })]
            }), (0, B.jsxs)(`div`, {
                className: `p2-card`,
                children: [(0, B.jsx)(`div`, {
                    className: `p2-card-title`,
                    children: (0, B.jsx)(`span`, {
                        children: `Being paid through payroll`
                    })
                }), o.length === 0 ? (0, B.jsx)(F, {
                    tone: `dim`,
                    children: `Nothing is queued on the payroll rail.`
                }) : (0, B.jsxs)(B.Fragment, {
                    children: [(0, B.jsx)(F, {
                        tone: `dim`,
                        children: `These are paid as an earning on the payslip. They become active when you confirm that month on the Reconciliation tab — recording a transfer for them would pay the employee twice, so there is no action here.`
                    }), (0, B.jsx)(`div`, {
                        className: `p2-tbl`,
                        children: (0, B.jsx)(`div`, {
                            className: `ln-tbl-scroll`,
                            children: (0, B.jsxs)(`table`, {
                                className: `tbl-std no-std`,
                                children: [(0, B.jsx)(`thead`, {
                                    children: (0, B.jsxs)(`tr`, {
                                        children: [(0, B.jsx)(`th`, {
                                            children: `Employee`
                                        }), (0, B.jsx)(`th`, {
                                            children: `Principal`
                                        }), (0, B.jsx)(`th`, {
                                            children: `State`
                                        })]
                                    })
                                }), (0, B.jsx)(`tbody`, {
                                    children: o.map(e => (0, B.jsxs)(`tr`, {
                                        children: [(0, B.jsxs)(`td`, {
                                            children: [`#`, e.employee_id]
                                        }), (0, B.jsx)(`td`, {
                                            children: t(e.principal)
                                        }), (0, B.jsx)(`td`, {
                                            children: (0, B.jsx)(x, {
                                                state: e.state
                                            })
                                        })]
                                    }, e.uu))
                                })]
                            })
                        })
                    })]
                })]
            })]
        }), n ? (0, B.jsx)(H, {
            uu: n.uu,
            employeeId: n.employeeId,
            principal: n.principal,
            onClose: () => r(null)
        }) : null]
    })
}
var W = {
    oldest_first: `Oldest agreement first`,
    newest_first: `Newest agreement first`,
    pro_rata: `Split pro-rata across loans`
};

function G() {
    let e = a(),
        t = d(),
        [n, r] = (0, z.useState)(``),
        [i, o] = (0, z.useState)(`oldest_first`),
        [s, c] = (0, z.useState)(``),
        [u, f] = (0, z.useState)(null),
        [p, m] = (0, z.useState)(!1),
        h = (0, z.useRef)(!1);
    if ((0, z.useEffect)(() => {
            e.data && (r(String(e.data.afford_cap_pct)), o(e.data.deduction_priority), c(String(e.data.fin_threshold)))
        }, [e.data]), e.isError) return (0, B.jsx)(S, {
        children: (0, B.jsx)(P, {
            error: e.error,
            what: `the lending policy`
        })
    });
    if (e.isPending) return (0, B.jsx)(S, {
        children: (0, B.jsx)(A, {})
    });
    let g = e.data,
        _ = Number.parseInt(n, 10),
        v = Number.parseFloat(s),
        y = Number.isInteger(_) && _ >= 1 && _ <= 100,
        b = Number.isFinite(v) && v >= 0,
        x = async () => {
            if (!(h.current || !y || !b)) {
                h.current = !0, f(null), m(!1);
                try {
                    await t.mutateAsync({
                        afford_cap_pct: _,
                        deduction_priority: i,
                        fin_threshold: v
                    }), m(!0)
                } catch (e) {
                    f(e)
                } finally {
                    h.current = !1
                }
            }
        };
    return (0, B.jsxs)(S, {
        children: [!g.configured && (0, B.jsx)(F, {
            tone: `amber`,
            children: `No lending policy has been saved yet. The values below are the defaults currently in force — saving makes them explicit.`
        }), (0, B.jsxs)(`div`, {
            className: `p2-card`,
            children: [(0, B.jsx)(`div`, {
                className: `p2-card-title`,
                children: (0, B.jsx)(`span`, {
                    children: `Affordability & recovery`
                })
            }), (0, B.jsxs)(`div`, {
                className: `p2-set-row`,
                children: [(0, B.jsxs)(`div`, {
                    children: [(0, B.jsx)(`div`, {
                        className: `p2-set-lbl`,
                        children: `Affordability cap`
                    }), (0, B.jsx)(`div`, {
                        className: `p2-set-hint`,
                        children: `The most of an employee’s net pay that all loan instalments together may consume.`
                    })]
                }), (0, B.jsxs)(`div`, {
                    className: `ln-set-v`,
                    children: [(0, B.jsx)(`input`, {
                        className: `inp ln-sel-sm`,
                        type: `number`,
                        min: `1`,
                        max: `100`,
                        "aria-label": `Affordability cap percent`,
                        value: n,
                        onChange: e => r(e.target.value)
                    }), ` %`]
                })]
            }), (0, B.jsxs)(`div`, {
                className: `p2-set-row`,
                children: [(0, B.jsxs)(`div`, {
                    children: [(0, B.jsx)(`div`, {
                        className: `p2-set-lbl`,
                        children: `Deduction priority`
                    }), (0, B.jsx)(`div`, {
                        className: `p2-set-hint`,
                        children: `How one payslip deduction is allocated when an employee has several active loans.`
                    })]
                }), (0, B.jsx)(`div`, {
                    className: `ln-set-v`,
                    children: (0, B.jsx)(`select`, {
                        className: `inp ln-sel-sm`,
                        "aria-label": `Deduction priority`,
                        value: i,
                        onChange: e => o(e.target.value),
                        children: l.map(e => (0, B.jsx)(`option`, {
                            value: e,
                            children: W[e] ? ? e
                        }, e))
                    })
                })]
            }), (0, B.jsxs)(`div`, {
                className: `p2-set-row`,
                children: [(0, B.jsxs)(`div`, {
                    children: [(0, B.jsx)(`div`, {
                        className: `p2-set-lbl`,
                        children: `Finance approval threshold`
                    }), (0, B.jsx)(`div`, {
                        className: `p2-set-hint`,
                        children: `Loans at or above this amount pick up a finance approval step.`
                    })]
                }), (0, B.jsx)(`div`, {
                    className: `ln-set-v`,
                    children: (0, B.jsx)(`input`, {
                        className: `inp ln-sel-sm`,
                        type: `number`,
                        min: `0`,
                        step: `1000`,
                        "aria-label": `Finance approval threshold`,
                        value: s,
                        onChange: e => c(e.target.value)
                    })
                })]
            }), !y && (0, B.jsx)(F, {
                tone: `red`,
                children: `The affordability cap must be a whole number between 1 and 100.`
            }), !b && (0, B.jsx)(F, {
                tone: `red`,
                children: `The finance threshold must be a number.`
            }), (0, B.jsx)(M, {
                error: u
            }), p && (0, B.jsx)(F, {
                children: `Policy saved.`
            }), (0, B.jsx)(`div`, {
                className: `lnm-foot`,
                children: (0, B.jsx)(`button`, {
                    type: `button`,
                    className: `btn bp bsm`,
                    disabled: t.isPending || !y || !b,
                    onClick: () => {
                        x()
                    },
                    children: t.isPending ? `Saving…` : `Save policy`
                })
            })]
        }), (0, B.jsxs)(`div`, {
            className: `p2-card`,
            children: [(0, B.jsx)(`div`, {
                className: `p2-card-title`,
                children: (0, B.jsx)(`span`, {
                    children: `Set elsewhere`
                })
            }), (0, B.jsxs)(`div`, {
                className: `p2-set-row`,
                children: [(0, B.jsxs)(`div`, {
                    children: [(0, B.jsx)(`div`, {
                        className: `p2-set-lbl`,
                        children: `Exposure cap`
                    }), (0, B.jsx)(`div`, {
                        className: `p2-set-hint`,
                        children: `Total borrowing as a multiple of monthly CTC.`
                    })]
                }), (0, B.jsx)(`div`, {
                    className: `ln-set-v`,
                    children: g.exposure_cap_x === void 0 ? `Not set` : `${g.exposure_cap_x}×`
                })]
            }), (0, B.jsxs)(`div`, {
                className: `p2-set-row`,
                children: [(0, B.jsxs)(`div`, {
                    children: [(0, B.jsx)(`div`, {
                        className: `p2-set-lbl`,
                        children: `Arrears strategy`
                    }), (0, B.jsx)(`div`, {
                        className: `p2-set-hint`,
                        children: `What happens to the schedule when an instalment is missed.`
                    })]
                }), (0, B.jsx)(`div`, {
                    className: `ln-set-v`,
                    children: g.arrears_strategy
                })]
            }), (0, B.jsxs)(`div`, {
                className: `p2-set-row`,
                children: [(0, B.jsxs)(`div`, {
                    children: [(0, B.jsx)(`div`, {
                        className: `p2-set-lbl`,
                        children: `Perquisite benchmark (SBI rate)`
                    }), (0, B.jsx)(`div`, {
                        className: `p2-set-hint`,
                        children: `Used to value the taxable benefit on concessional loans. Without it, no perquisite estimate is shown to borrowers.`
                    })]
                }), (0, B.jsx)(`div`, {
                    className: `ln-set-v`,
                    children: g.perq.sbi_rate_pa === void 0 ? `Not set` : `${g.perq.sbi_rate_pa}% p.a.`
                })]
            }), (0, B.jsxs)(`div`, {
                className: `p2-set-row`,
                children: [(0, B.jsxs)(`div`, {
                    children: [(0, B.jsx)(`div`, {
                        className: `p2-set-lbl`,
                        children: `Minimum tenure to qualify`
                    }), (0, B.jsx)(`div`, {
                        className: `p2-set-hint`,
                        children: `How long someone must have worked here before borrowing.`
                    })]
                }), (0, B.jsx)(`div`, {
                    className: `ln-set-v`,
                    children: g.gates.tenure_months === void 0 ? `No minimum` : `${g.gates.tenure_months} months`
                })]
            })]
        })]
    })
}

function K({
    onGoToReconciliation: e
}) {
    let t = D(),
        {
            money: n
        } = w();
    if (t.isError) return (0, B.jsx)(S, {
        children: (0, B.jsx)(P, {
            error: t.error,
            what: `the portfolio`
        })
    });
    if (t.isPending) return (0, B.jsx)(S, {
        children: (0, B.jsx)(A, {})
    });
    let {
        book: r,
        attention: i
    } = t.data;
    return (0, B.jsxs)(S, {
        children: [(0, B.jsxs)(`div`, {
            className: `p2-kpi`,
            children: [(0, B.jsx)(j, {
                label: `Active loans`,
                value: String(r.active_loans)
            }), (0, B.jsx)(j, {
                label: `Outstanding`,
                value: n(r.outstanding)
            }), (0, B.jsx)(j, {
                label: `Interest due`,
                value: n(r.interest_due)
            }), (0, B.jsx)(j, {
                label: `Closed`,
                value: String(r.closed_loans)
            }), (0, B.jsx)(j, {
                label: `Queued disbursements`,
                value: String(r.queued_disbursements)
            })]
        }), i.alert ? (0, B.jsxs)(`div`, {
            className: `p2-ai`,
            children: [(0, B.jsx)(`div`, {
                className: `p2-ai-icon`,
                children: `⚠️`
            }), (0, B.jsxs)(`div`, {
                className: `p2-ai-body`,
                children: [(0, B.jsx)(`div`, {
                    className: `p2-ai-label`,
                    children: `Needs attention`
                }), (0, B.jsx)(`div`, {
                    className: `p2-ai-text`,
                    children: i.alert
                })]
            }), (0, B.jsx)(`div`, {
                className: `p2-ai-chips`,
                children: (0, B.jsx)(`button`, {
                    type: `button`,
                    className: `p2-ai-chip`,
                    onClick: e,
                    children: `Open reconciliation`
                })
            })]
        }) : null, (0, B.jsxs)(`div`, {
            className: `ln-2col`,
            children: [(0, B.jsxs)(`div`, {
                className: `p2-card`,
                children: [(0, B.jsx)(`div`, {
                    className: `p2-card-title`,
                    children: (0, B.jsx)(`span`, {
                        children: `Unconfirmed payroll months`
                    })
                }), i.stale_months.length === 0 ? (0, B.jsx)(F, {
                    tone: `dim`,
                    children: `Every month with due instalments has been confirmed.`
                }) : (0, B.jsxs)(B.Fragment, {
                    children: [(0, B.jsxs)(F, {
                        tone: `amber`,
                        children: [`Repayments in these months are `, (0, B.jsx)(`b`, {
                            children: `not recorded`
                        }), ` against any loan until the month is confirmed.`]
                    }), i.stale_months.map(t => (0, B.jsxs)(`div`, {
                        className: `p2-set-row`,
                        children: [(0, B.jsx)(`div`, {
                            children: (0, B.jsx)(`div`, {
                                className: `p2-set-lbl`,
                                children: t
                            })
                        }), (0, B.jsx)(`div`, {
                            className: `ln-set-v`,
                            children: (0, B.jsx)(`button`, {
                                type: `button`,
                                className: `btn bs bxs`,
                                onClick: e,
                                children: `Review`
                            })
                        })]
                    }, t))]
                })]
            }), (0, B.jsxs)(`div`, {
                className: `p2-card`,
                children: [(0, B.jsx)(`div`, {
                    className: `p2-card-title`,
                    children: (0, B.jsx)(`span`, {
                        children: `Book health`
                    })
                }), (0, B.jsxs)(`div`, {
                    className: `p2-set-row`,
                    children: [(0, B.jsxs)(`div`, {
                        children: [(0, B.jsx)(`div`, {
                            className: `p2-set-lbl`,
                            children: `Awaiting confirmation`
                        }), (0, B.jsx)(`div`, {
                            className: `p2-set-hint`,
                            children: `Borrower-months deducted by payroll but not yet banked.`
                        })]
                    }), (0, B.jsx)(`div`, {
                        className: `ln-set-v`,
                        children: i.awaiting_confirmation
                    })]
                }), (0, B.jsxs)(`div`, {
                    className: `p2-set-row`,
                    children: [(0, B.jsxs)(`div`, {
                        children: [(0, B.jsx)(`div`, {
                            className: `p2-set-lbl`,
                            children: `Missed instalments`
                        }), (0, B.jsx)(`div`, {
                            className: `p2-set-hint`,
                            children: `Scheduled instalments payroll did not recover.`
                        })]
                    }), (0, B.jsx)(`div`, {
                        className: `ln-set-v`,
                        children: i.missed_instalments
                    })]
                })]
            })]
        })]
    })
}
var q = {
    active: `cp`,
    paused: `cl`,
    retired: `ci`
};

function J() {
    let e = f(),
        {
            money: t
        } = w();
    return e.isError ? (0, B.jsx)(S, {
        children: (0, B.jsx)(P, {
            error: e.error,
            what: `the product catalog`
        })
    }) : e.isPending ? (0, B.jsx)(S, {
        children: (0, B.jsx)(A, {})
    }) : e.data.products.length === 0 ? (0, B.jsx)(S, {
        children: (0, B.jsx)(E, {
            icon: `💠`,
            title: `No loan products yet`,
            children: `A product defines what can be borrowed, on what terms, and who has to approve it. Until one exists, nobody can apply.`
        })
    }) : (0, B.jsxs)(S, {
        children: [(0, B.jsx)(`div`, {
            className: `ln-prodadm-grid`,
            children: e.data.products.map(e => {
                let n = e.version === null;
                return (0, B.jsxs)(`div`, {
                    className: `ln-prodadm`,
                    children: [(0, B.jsxs)(`div`, {
                        className: `ln-lc-top`,
                        children: [(0, B.jsx)(`div`, {
                            className: `ln-lc-ic sm`,
                            children: e.cls === `advance` ? `⚡` : `💠`
                        }), (0, B.jsxs)(`div`, {
                            className: `ln-lc-tt`,
                            children: [(0, B.jsxs)(`b`, {
                                children: [e.name, e.version === null ? null : (0, B.jsxs)(`span`, {
                                    className: `ln-ver`,
                                    children: [`v`, e.version]
                                })]
                            }), (0, B.jsxs)(`span`, {
                                children: [e.key, ` · `, e.cls]
                            })]
                        }), (0, B.jsx)(`span`, {
                            className: `chip ${q[e.status]??`ci`}`,
                            children: e.status
                        })]
                    }), n ? (0, B.jsx)(F, {
                        tone: `amber`,
                        children: `No published version — this product has no terms and cannot be borrowed against yet.`
                    }) : (0, B.jsxs)(B.Fragment, {
                        children: [(0, B.jsxs)(`div`, {
                            className: `ln-lc-grid c3`,
                            children: [(0, B.jsxs)(`div`, {
                                children: [(0, B.jsx)(`span`, {
                                    children: `Amount`
                                }), (0, B.jsxs)(`b`, {
                                    children: [e.amount_min === null ? `—` : t(e.amount_min), ` – `, e.amount_max === null ? `—` : t(e.amount_max)]
                                })]
                            }), (0, B.jsxs)(`div`, {
                                children: [(0, B.jsx)(`span`, {
                                    children: `Tenure`
                                }), (0, B.jsxs)(`b`, {
                                    children: [e.tenure_min ? ? `—`, `–`, e.tenure_max ? ? `—`, ` months`]
                                })]
                            }), (0, B.jsxs)(`div`, {
                                children: [(0, B.jsx)(`span`, {
                                    children: `Pricing`
                                }), (0, B.jsx)(`b`, {
                                    children: e.convention ? T(e.convention, e.rate_pa) : `—`
                                })]
                            })]
                        }), (0, B.jsxs)(`div`, {
                            className: `ln-lc-hint`,
                            children: [`Approval chain: `, e.chain.length ? e.chain.join(` → `) : `none configured`]
                        })]
                    })]
                }, e.uu)
            })
        }), (0, B.jsx)(F, {
            tone: `dim`,
            children: `Editing a product publishes a new version. Loans already disbursed keep running on the version they were originated under.`
        })]
    })
}

function Y() {
    let e = new Date;
    return `${e.getFullYear()}-${String(e.getMonth()+1).padStart(2,`0`)}`
}
var X = {
        already_banked: `already confirmed in an earlier pass — nothing further to do`,
        no_queued_disbursement: `no disbursement is queued, so nothing was paid out`,
        disbursement_not_paid: `payroll did not pay the disbursement — the borrower is still waiting`
    },
    Z = e => !e.already_banked && e.variance !== `unconfirmable`;

function Q() {
    let [e, t] = (0, z.useState)(Y), [n, r] = (0, z.useState)(`D_emi`), [i, a] = (0, z.useState)(new Map), [o, s] = (0, z.useState)(null), [c, l] = (0, z.useState)(null), u = p(e, n), d = I(), {
        moneyPrecise: f
    } = w(), m = (0, z.useRef)(!1), h = (0, z.useMemo)(() => u.data ? .rows ? ? [], [u.data]), v = (0, z.useMemo)(() => h.filter(Z), [h]), y = (0, z.useMemo)(() => {
        if (!(o instanceof _) || o.status !== 409) return null;
        let e = o.body,
            t = g.safeParse(e ? .error ? .details ? .drifted);
        return t.success ? t.data : null
    }, [o]), b = e => {
        a(t => {
            let n = new Map(t);
            return n.has(e.employee_id) ? n.delete(e.employee_id) : n.set(e.employee_id, e.actual), n
        })
    }, x = (0, z.useMemo)(() => h.filter(e => i.has(e.employee_id) && i.get(e.employee_id) !== e.actual), [h, i]), C = (0, z.useMemo)(() => h.filter(e => i.has(e.employee_id) && Z(e)), [h, i]), T = (0, z.useMemo)(() => [...i.keys()].filter(e => !C.some(t => t.employee_id === e)), [i, C]), E = async () => {
        if (!(m.current || C.length === 0)) {
            m.current = !0, s(null), l(null);
            try {
                let t = C.map(e => ({
                        employee_id: e.employee_id,
                        actual: i.get(e.employee_id) ? ? null
                    })),
                    r = await d.mutateAsync({
                        month: e,
                        kind: n,
                        confirmations: t
                    });
                l({
                    banked: r.banked.length,
                    skipped: r.skipped
                }), a(new Map)
            } catch (e) {
                s(e)
            } finally {
                m.current = !1
            }
        }
    };
    return (0, B.jsx)(S, {
        children: (0, B.jsxs)(`div`, {
            className: `p2-card`,
            children: [(0, B.jsxs)(`div`, {
                className: `p2-card-title`,
                children: [(0, B.jsx)(`span`, {
                    children: `Payroll reconciliation`
                }), (0, B.jsxs)(`span`, {
                    style: {
                        display: `flex`,
                        gap: 8,
                        flexWrap: `wrap`
                    },
                    children: [(0, B.jsx)(`input`, {
                        className: `inp ln-sel-sm`,
                        type: `month`,
                        "aria-label": `Payroll month`,
                        value: e,
                        onChange: e => {
                            t(e.target.value), a(new Map), l(null)
                        }
                    }), (0, B.jsxs)(`select`, {
                        className: `inp ln-sel-sm`,
                        "aria-label": `Component kind`,
                        value: n,
                        onChange: e => {
                            r(e.target.value), a(new Map), l(null)
                        },
                        children: [(0, B.jsx)(`option`, {
                            value: `D_emi`,
                            children: `EMI deductions`
                        }), (0, B.jsx)(`option`, {
                            value: `A_disb`,
                            children: `Disbursements`
                        })]
                    })]
                })]
            }), (0, B.jsx)(F, {
                children: `Payroll deducting money and a loan being credited are two different events. Nothing is recorded against a borrower’s balance until you confirm the month here.`
            }), u.isError ? (0, B.jsx)(P, {
                error: u.error,
                what: `the reconciliation`
            }) : null, u.isPending ? (0, B.jsx)(A, {}) : null, u.data ? (0, B.jsxs)(B.Fragment, {
                children: [u.data.component_error ? (0, B.jsxs)(F, {
                    tone: `red`,
                    children: [(0, B.jsx)(`b`, {
                        children: `Payroll component not resolved.`
                    }), ` `, u.data.component_error]
                }) : (0, B.jsxs)(`div`, {
                    className: `ln-lc-hint`,
                    children: [`Reading payroll component `, (0, B.jsx)(`b`, {
                        children: u.data.component_name
                    }), ` for `, u.data.month, `.`]
                }), (0, B.jsxs)(`div`, {
                    className: `p2-kpi`,
                    style: {
                        marginTop: 12
                    },
                    children: [(0, B.jsx)(j, {
                        label: `Borrowers`,
                        value: String(u.data.summary.borrowers)
                    }), (0, B.jsx)(j, {
                        label: `Awaiting confirmation`,
                        value: String(u.data.summary.awaiting_confirmation)
                    }), (0, B.jsx)(j, {
                        label: `Already banked`,
                        value: String(u.data.summary.already_banked)
                    }), (0, B.jsx)(j, {
                        label: `Not deducted`,
                        value: String(u.data.summary.not_deducted)
                    }), (0, B.jsx)(j, {
                        label: `Unconfirmable`,
                        value: String(u.data.summary.unconfirmable)
                    })]
                }), h.length === 0 ? (0, B.jsx)(F, {
                    tone: `dim`,
                    children: `No borrowers with instalments in this month.`
                }) : (0, B.jsx)(`div`, {
                    className: `p2-tbl`,
                    children: (0, B.jsx)(`div`, {
                        className: `ln-tbl-scroll`,
                        children: (0, B.jsxs)(`table`, {
                            className: `tbl-std no-std`,
                            children: [(0, B.jsx)(`thead`, {
                                children: (0, B.jsxs)(`tr`, {
                                    children: [(0, B.jsx)(`th`, {
                                        style: {
                                            width: 36
                                        },
                                        children: (0, B.jsx)(`input`, {
                                            type: `checkbox`,
                                            "aria-label": `Select all confirmable rows`,
                                            checked: v.length > 0 && v.every(e => i.has(e.employee_id)),
                                            onChange: e => a(e.target.checked ? new Map(v.map(e => [e.employee_id, e.actual])) : new Map)
                                        })
                                    }), (0, B.jsx)(`th`, {
                                        children: `Employee`
                                    }), (0, B.jsx)(`th`, {
                                        children: `Expected`
                                    }), (0, B.jsx)(`th`, {
                                        children: `Actual in payroll`
                                    }), (0, B.jsx)(`th`, {
                                        children: `Variance`
                                    }), (0, B.jsx)(`th`, {
                                        children: `Shortfall`
                                    }), (0, B.jsx)(`th`, {
                                        children: `Note`
                                    })]
                                })
                            }), (0, B.jsx)(`tbody`, {
                                children: h.map(e => (0, B.jsxs)(`tr`, {
                                    children: [(0, B.jsx)(`td`, {
                                        children: (0, B.jsx)(`input`, {
                                            type: `checkbox`,
                                            "aria-label": `Confirm employee ${e.employee_id}`,
                                            disabled: !Z(e),
                                            checked: i.has(e.employee_id),
                                            onChange: () => b(e)
                                        })
                                    }), (0, B.jsxs)(`td`, {
                                        children: [`#`, e.employee_id, e.manual_override ? ` · overridden` : ``]
                                    }), (0, B.jsx)(`td`, {
                                        children: f(e.expected)
                                    }), (0, B.jsx)(`td`, {
                                        children: e.actual === null ? `—` : f(e.actual)
                                    }), (0, B.jsx)(`td`, {
                                        children: (0, B.jsx)(k, {
                                            variance: e.variance
                                        })
                                    }), (0, B.jsx)(`td`, {
                                        children: e.shortfall > 0 ? f(e.shortfall) : `—`
                                    }), (0, B.jsx)(`td`, {
                                        children: e.already_banked ? `Already banked` : e.unconfirmable_reason ? ? ``
                                    })]
                                }, e.employee_id))
                            })]
                        })
                    })
                }), y ? (0, B.jsxs)(F, {
                    tone: `red`,
                    children: [(0, B.jsx)(`b`, {
                        children: `The payroll figures changed since this screen was loaded.`
                    }), ` `, `Reload and review before confirming. Affected:`, ` `, y.map(e => `#${e.employee_id} (shown ${e.shown===null?`—`:f(e.shown)}, now ${e.current===null?`—`:f(e.current)})`).join(`, `), (0, B.jsx)(`div`, {
                        style: {
                            marginTop: 8
                        },
                        children: (0, B.jsx)(`button`, {
                            type: `button`,
                            className: `btn bs bsm`,
                            onClick: () => {
                                s(null), u.refetch(), a(new Map)
                            },
                            children: `Reload figures`
                        })
                    })]
                }) : (0, B.jsx)(M, {
                    error: o
                }), T.length > 0 ? (0, B.jsxs)(F, {
                    tone: `amber`,
                    children: [(0, B.jsxs)(`b`, {
                        children: [T.length, ` ticked row`, T.length === 1 ? `` : `s`, ` can no longer be confirmed`]
                    }), ` `, `and `, T.length === 1 ? `has` : `have`, ` been left out of the batch. `, T.length === 1 ? `It` : `They`, ` may have been confirmed elsewhere, repriced, or `, T.length === 1 ? `is` : `are`, ` no longer due this month:`, ` `, T.map(e => `#${e}`).join(`, `)]
                }) : null, x.length > 0 ? (0, B.jsxs)(F, {
                    tone: `amber`,
                    children: [(0, B.jsxs)(`b`, {
                        children: [x.length, ` selected row`, x.length === 1 ? ` has` : `s have`, ` changed in payroll since you ticked `, x.length === 1 ? `it` : `them`, `.`]
                    }), ` `, `Confirming sends the figures you reviewed, and the server refuses the WHOLE batch when any row has moved — nothing at all will be banked until you re-review these. Untick and review them again:`, ` `, x.map(e => `#${e.employee_id} (reviewed ${i.get(e.employee_id)===null?`—`:f(i.get(e.employee_id)??0)}, now ${e.actual===null?`—`:f(e.actual)})`).join(`, `)]
                }) : null, c ? (0, B.jsxs)(B.Fragment, {
                    children: [(0, B.jsxs)(F, {
                        children: [`Confirmed `, (0, B.jsx)(`b`, {
                            children: c.banked
                        }), ` borrower(s).`]
                    }), c.skipped.length > 0 ? (0, B.jsxs)(F, {
                        tone: `amber`,
                        children: [(0, B.jsxs)(`b`, {
                            children: [c.skipped.length, ` not banked`]
                        }), ` — these need attention:`, (0, B.jsx)(`ul`, {
                            style: {
                                margin: `6px 0 0 18px`
                            },
                            children: c.skipped.map(e => (0, B.jsxs)(`li`, {
                                children: [`#`, e.employee_id, ` —`, ` `, `reason` in e ? X[e.reason] ? ? e.reason : `not banked`]
                            }, e.employee_id))
                        })]
                    }) : null]
                }) : null, (0, B.jsx)(`div`, {
                    className: `lnm-foot`,
                    children: (0, B.jsx)(`button`, {
                        type: `button`,
                        className: `btn bp bsm`,
                        disabled: C.length === 0 || d.isPending,
                        onClick: () => {
                            E()
                        },
                        children: d.isPending ? `Confirming…` : `Confirm ${C.length} borrower${C.length===1?``:`s`}`
                    })
                })]
            }) : null]
        })
    })
}
var $ = [{
    key: `recovered_outside`,
    label: `Recovered outside payroll`,
    hint: `The balance was settled — by transfer, in the full-and-final, or in cash.`
}, {
    key: `waived`,
    label: `Waived`,
    hint: `The organisation is writing the balance off. Needs a document reference.`
}];

function ee({
    uu: e,
    position: t,
    onClose: n
}) {
    let i = h(),
        {
            money: a
        } = w(),
        [o, s] = (0, z.useState)(null),
        [c, l] = (0, z.useState)(``),
        [u, d] = (0, z.useState)(``),
        [f, p] = (0, z.useState)(``),
        [m, g] = (0, z.useState)(null),
        _ = (0, z.useRef)(!1),
        v = o === `waived`,
        y = !!o && c.trim().length > 0 && u.trim().length > 0 && (!v || f.trim().length > 0),
        b = async () => {
            if (!(!y || !o || _.current)) {
                _.current = !0, g(null);
                try {
                    await i.mutateAsync({
                        uu: e,
                        disposition: o,
                        reason: c.trim(),
                        comment: u.trim(),
                        document: v ? f.trim() : void 0
                    }), n()
                } catch (e) {
                    g(e)
                } finally {
                    _.current = !1
                }
            }
        };
    return (0, B.jsxs)(r, {
        open: !0,
        onOpenChange: e => {
            e || n()
        },
        icon: `⚠️`,
        title: `Force-close this loan`,
        subtitle: `This cannot be undone`,
        size: `narrow`,
        footer: (0, B.jsxs)(`div`, {
            className: `lnm-foot`,
            children: [(0, B.jsx)(`button`, {
                type: `button`,
                className: `btn bs bsm`,
                onClick: n,
                children: `Cancel`
            }), (0, B.jsx)(`button`, {
                type: `button`,
                className: `btn bp bsm`,
                disabled: !y || i.isPending,
                onClick: () => {
                    b()
                },
                children: i.isPending ? `Closing…` : `Force-close`
            })]
        }),
        children: [(0, B.jsxs)(`div`, {
            className: `lnm-row big`,
            children: [(0, B.jsx)(`span`, {
                children: `Principal outstanding`
            }), (0, B.jsx)(`b`, {
                children: a(t ? .principal_outstanding ? ? 0)
            })]
        }), (0, B.jsxs)(`div`, {
            className: `lnm-row`,
            children: [(0, B.jsx)(`span`, {
                children: `Interest due`
            }), (0, B.jsx)(`b`, {
                children: a(t ? .interest_due ? ? 0)
            })]
        }), o === `waived` ? (0, B.jsxs)(`div`, {
            className: `lnm-note red`,
            children: [`Waiving writes off`, ` `, (0, B.jsx)(`b`, {
                children: a((t ? .principal_outstanding ? ? 0) + (t ? .interest_due ? ? 0))
            }), ` `, `— the organisation absorbs it and the borrower owes nothing further.`]
        }) : null, (0, B.jsx)(`div`, {
            className: `lnm-cmp`,
            children: $.map(e => (0, B.jsxs)(`button`, {
                type: `button`,
                className: `lnm-cmp-col${o===e.key?` on`:``}`,
                onClick: () => s(e.key),
                children: [(0, B.jsx)(`div`, {
                    className: `lnm-cmp-h`,
                    children: e.label
                }), (0, B.jsx)(`div`, {
                    style: {
                        fontSize: 11.5
                    },
                    children: e.hint
                })]
            }, e.key))
        }), (0, B.jsx)(`label`, {
            className: `ln-sec-t`,
            htmlFor: `ln-fc-reason`,
            children: `Reason`
        }), (0, B.jsx)(`input`, {
            id: `ln-fc-reason`,
            className: `inp`,
            value: c,
            onChange: e => l(e.target.value)
        }), (0, B.jsx)(`label`, {
            className: `ln-sec-t`,
            htmlFor: `ln-fc-comment`,
            children: `Comment`
        }), (0, B.jsx)(`textarea`, {
            id: `ln-fc-comment`,
            className: `inp`,
            rows: 2,
            value: u,
            onChange: e => d(e.target.value)
        }), v && (0, B.jsxs)(B.Fragment, {
            children: [(0, B.jsx)(`label`, {
                className: `ln-sec-t`,
                htmlFor: `ln-fc-doc`,
                children: `Document reference`
            }), (0, B.jsx)(`input`, {
                id: `ln-fc-doc`,
                className: `inp`,
                value: f,
                onChange: e => p(e.target.value)
            })]
        }), (0, B.jsx)(`div`, {
            className: `lnm-note red`,
            children: `Force-closing settles the loan in the ledger and stops all future payroll deductions for it. The audit trail records who did this and why.`
        }), (0, B.jsx)(M, {
            error: m
        })]
    })
}

function te({
    uu: e,
    onClose: t
}) {
    let n = m(),
        {
            moneyPrecise: i
        } = w(),
        [a, o] = (0, z.useState)(``),
        [s, c] = (0, z.useState)(``),
        [l, u] = (0, z.useState)(``),
        [d, f] = (0, z.useState)(null),
        [p, h] = (0, z.useState)(null),
        g = (0, z.useRef)(!1),
        _ = Number.parseFloat(a),
        v = Number.isFinite(_) && _ > 0 && s.trim().length > 0,
        y = async () => {
            if (!(!v || g.current)) {
                g.current = !0, f(null);
                try {
                    let r = await n.mutateAsync({
                        uu: e,
                        amount: _,
                        utr: s.trim(),
                        date: l || void 0
                    });
                    r.replayed ? t() : h({
                        interest: r.interest_part,
                        principal: r.principal_part
                    })
                } catch (e) {
                    f(e)
                } finally {
                    g.current = !1
                }
            }
        };
    return (0, B.jsx)(r, {
        open: !0,
        onOpenChange: e => {
            e || t()
        },
        icon: `🧾`,
        title: `Record a receipt`,
        subtitle: `Money received outside payroll`,
        size: `narrow`,
        footer: p ? (0, B.jsx)(`div`, {
            className: `lnm-foot`,
            children: (0, B.jsx)(`button`, {
                type: `button`,
                className: `btn bp bsm`,
                onClick: t,
                children: `Done`
            })
        }) : (0, B.jsxs)(`div`, {
            className: `lnm-foot`,
            children: [(0, B.jsx)(`button`, {
                type: `button`,
                className: `btn bs bsm`,
                onClick: t,
                children: `Cancel`
            }), (0, B.jsx)(`button`, {
                type: `button`,
                className: `btn bp bsm`,
                disabled: !v || n.isPending,
                onClick: () => {
                    y()
                },
                children: n.isPending ? `Recording…` : `Record receipt`
            })]
        }),
        children: p ? (0, B.jsxs)(B.Fragment, {
            children: [(0, B.jsxs)(`div`, {
                className: `lnm-row good`,
                children: [(0, B.jsx)(`span`, {
                    children: `Applied to interest`
                }), (0, B.jsx)(`b`, {
                    children: i(p.interest)
                })]
            }), (0, B.jsxs)(`div`, {
                className: `lnm-row good`,
                children: [(0, B.jsx)(`span`, {
                    children: `Applied to principal`
                }), (0, B.jsx)(`b`, {
                    children: i(p.principal)
                })]
            })]
        }) : (0, B.jsxs)(B.Fragment, {
            children: [(0, B.jsx)(`label`, {
                className: `ln-sec-t`,
                htmlFor: `ln-receipt-amount`,
                children: `Amount`
            }), (0, B.jsx)(`input`, {
                id: `ln-receipt-amount`,
                className: `inp`,
                type: `number`,
                min: `0`,
                step: `0.01`,
                value: a,
                onChange: e => o(e.target.value)
            }), (0, B.jsx)(`label`, {
                className: `ln-sec-t`,
                htmlFor: `ln-receipt-utr`,
                children: `UTR / reference`
            }), (0, B.jsx)(`input`, {
                id: `ln-receipt-utr`,
                className: `inp`,
                value: s,
                onChange: e => c(e.target.value)
            }), (0, B.jsx)(`label`, {
                className: `ln-sec-t`,
                htmlFor: `ln-receipt-date`,
                children: `Date received (optional)`
            }), (0, B.jsx)(`input`, {
                id: `ln-receipt-date`,
                className: `inp`,
                type: `date`,
                value: l,
                onChange: e => u(e.target.value)
            }), (0, B.jsx)(`div`, {
                className: `lnm-note`,
                children: `The receipt is allocated to interest first, then principal, following the same rules as a payroll recovery.`
            }), (0, B.jsx)(M, {
                error: d
            })]
        })
    })
}
var ne = {
        MGR: `Manager`,
        ADM: `Loan admin`,
        FIN: `Finance`
    },
    re = {
        pending: `awaiting`,
        approved: `approved`,
        rejected: `rejected`,
        changes: `changes requested`,
        skipped: `skipped`
    },
    ie = new Set([`closed_completed`, `closed_foreclosed`, `closed_waived`, `closed_written_off`]);

function ae({
    uu: e,
    onBack: t
}) {
    let [n, r] = (0, z.useState)(void 0), [i, a] = (0, z.useState)(null), o = s(e, n), {
        money: c,
        moneyPrecise: l
    } = w();
    if (o.isError) return (0, B.jsx)(S, {
        children: (0, B.jsx)(P, {
            error: o.error,
            what: `this loan`
        })
    });
    if (o.isPending) return (0, B.jsx)(S, {
        children: (0, B.jsx)(A, {})
    });
    let u = o.data,
        d = u.position,
        f = u.agreement.terms,
        p = ie.has(u.state);
    return (0, B.jsxs)(S, {
        children: [(0, B.jsx)(`button`, {
            type: `button`,
            className: `ln-back`,
            onClick: t,
            children: `← Back to registry`
        }), (0, B.jsxs)(`div`, {
            className: `p2-card`,
            children: [(0, B.jsxs)(`div`, {
                className: `p2-card-title`,
                children: [(0, B.jsxs)(`span`, {
                    children: [c(u.principal), ` over `, u.tenure_months, ` months`]
                }), (0, B.jsxs)(`span`, {
                    style: {
                        display: `flex`,
                        gap: 8,
                        alignItems: `center`,
                        flexWrap: `wrap`
                    },
                    children: [(0, B.jsx)(x, {
                        state: u.state
                    }), (0, B.jsx)(`button`, {
                        type: `button`,
                        className: `btn bs bsm`,
                        onClick: () => {
                            y(e, n)
                        },
                        children: `⬇ CSV`
                    })]
                })]
            }), (0, B.jsxs)(`div`, {
                className: `ln-lc-grid`,
                children: [(0, B.jsxs)(`div`, {
                    children: [(0, B.jsx)(`span`, {
                        children: `Outstanding`
                    }), (0, B.jsx)(`b`, {
                        children: c(d ? .principal_outstanding ? ? 0)
                    })]
                }), (0, B.jsxs)(`div`, {
                    children: [(0, B.jsx)(`span`, {
                        children: `Principal repaid`
                    }), (0, B.jsx)(`b`, {
                        children: c(d ? .principal_repaid ? ? 0)
                    })]
                }), (0, B.jsxs)(`div`, {
                    children: [(0, B.jsx)(`span`, {
                        children: `Interest paid`
                    }), (0, B.jsx)(`b`, {
                        children: c(d ? .interest_paid ? ? 0)
                    })]
                }), (0, B.jsxs)(`div`, {
                    children: [(0, B.jsx)(`span`, {
                        children: `Interest due`
                    }), (0, B.jsx)(`b`, {
                        children: c(d ? .interest_due ? ? 0)
                    })]
                })]
            }), (0, B.jsxs)(`div`, {
                className: `ln-lc-foot`,
                children: [(0, B.jsx)(`button`, {
                    type: `button`,
                    className: `btn bs bsm`,
                    disabled: p,
                    onClick: () => a(`receipt`),
                    children: `Record a receipt`
                }), (0, B.jsx)(`button`, {
                    type: `button`,
                    className: `btn bs bsm`,
                    disabled: p,
                    onClick: () => a(`force-close`),
                    children: `Force-close`
                })]
            }), p ? (0, B.jsx)(`div`, {
                className: `ln-lc-hint`,
                children: `This loan is closed — no further entries can be made.`
            }) : null]
        }), (0, B.jsxs)(`div`, {
            className: `ln-2col`,
            children: [(0, B.jsxs)(`div`, {
                className: `p2-card`,
                children: [(0, B.jsx)(`div`, {
                    className: `p2-card-title`,
                    children: (0, B.jsx)(`span`, {
                        children: `Agreement`
                    })
                }), f ? (0, B.jsxs)(B.Fragment, {
                    children: [(0, B.jsxs)(`div`, {
                        className: `p2-set-row`,
                        children: [(0, B.jsx)(`div`, {
                            className: `p2-set-lbl`,
                            children: `Amount`
                        }), (0, B.jsx)(`div`, {
                            className: `ln-set-v`,
                            children: c(f.amount)
                        })]
                    }), (0, B.jsxs)(`div`, {
                        className: `p2-set-row`,
                        children: [(0, B.jsx)(`div`, {
                            className: `p2-set-lbl`,
                            children: `Rate`
                        }), (0, B.jsx)(`div`, {
                            className: `ln-set-v`,
                            children: T(f.convention, f.rate_pa === null ? null : Number(f.rate_pa))
                        })]
                    }), (0, B.jsxs)(`div`, {
                        className: `p2-set-row`,
                        children: [(0, B.jsx)(`div`, {
                            className: `p2-set-lbl`,
                            children: `Tenure`
                        }), (0, B.jsxs)(`div`, {
                            className: `ln-set-v`,
                            children: [f.tenure_months, ` months`]
                        })]
                    }), (0, B.jsxs)(`div`, {
                        className: `p2-set-row`,
                        children: [(0, B.jsx)(`div`, {
                            className: `p2-set-lbl`,
                            children: `Fee`
                        }), (0, B.jsxs)(`div`, {
                            className: `ln-set-v`,
                            children: [c(f.fee), ` (`, f.fee_mode === `deduct` ? `from disbursal` : `with first EMI`, `)`]
                        })]
                    })]
                }) : (0, B.jsx)(F, {
                    tone: `dim`,
                    children: `No agreement snapshot on this loan.`
                }), u.agreement.signatories ? .length ? (0, B.jsxs)(B.Fragment, {
                    children: [(0, B.jsx)(`div`, {
                        className: `ln-sec-t`,
                        children: `Signatories`
                    }), u.agreement.signatories.map(e => (0, B.jsxs)(`div`, {
                        className: `ln-ev`,
                        children: [(0, B.jsx)(`div`, {
                            className: `ln-ev-d`,
                            children: e.acted_at ? e.acted_at.slice(0, 10) : `—`
                        }), (0, B.jsxs)(`div`, {
                            children: [(0, B.jsxs)(`b`, {
                                children: [ne[e.role] ? ? e.role, ` · level `, e.level, ` ·`, ` `, re[e.state] ? ? e.state]
                            }), (0, B.jsx)(`span`, {
                                children: e.approver_employee_id ? `Employee #${e.approver_employee_id}` : `Unassigned`
                            })]
                        })]
                    }, `${e.level}-${e.role}`))]
                }) : null]
            }), (0, B.jsxs)(`div`, {
                className: `p2-card`,
                children: [(0, B.jsx)(`div`, {
                    className: `p2-card-title`,
                    children: (0, B.jsx)(`span`, {
                        children: `Disbursement`
                    })
                }), (0, B.jsxs)(`div`, {
                    className: `p2-set-row`,
                    children: [(0, B.jsx)(`div`, {
                        className: `p2-set-lbl`,
                        children: `Rail`
                    }), (0, B.jsx)(`div`, {
                        className: `ln-set-v`,
                        children: u.disbursement.rail ? ? `—`
                    })]
                }), (0, B.jsxs)(`div`, {
                    className: `p2-set-row`,
                    children: [(0, B.jsx)(`div`, {
                        className: `p2-set-lbl`,
                        children: `Date`
                    }), (0, B.jsx)(`div`, {
                        className: `ln-set-v`,
                        children: u.disbursement.date ? ? `—`
                    })]
                }), (0, B.jsxs)(`div`, {
                    className: `p2-set-row`,
                    children: [(0, B.jsx)(`div`, {
                        className: `p2-set-lbl`,
                        children: `Payroll month`
                    }), (0, B.jsx)(`div`, {
                        className: `ln-set-v`,
                        children: u.disbursement.month ? ? `—`
                    })]
                }), (0, B.jsxs)(`div`, {
                    className: `p2-set-row`,
                    children: [(0, B.jsx)(`div`, {
                        className: `p2-set-lbl`,
                        children: `UTR`
                    }), (0, B.jsx)(`div`, {
                        className: `ln-set-v`,
                        children: u.disbursement.utr ? ? `—`
                    })]
                })]
            })]
        }), (0, B.jsxs)(`div`, {
            className: `p2-card`,
            children: [(0, B.jsxs)(`div`, {
                className: `p2-card-title`,
                children: [(0, B.jsx)(`span`, {
                    children: `Schedule`
                }), u.versions.length > 1 ? (0, B.jsx)(`select`, {
                    className: `inp ln-sel-sm`,
                    "aria-label": `Schedule version`,
                    value: String(u.version_shown),
                    onChange: e => r(Number(e.target.value)),
                    children: u.versions.map(e => (0, B.jsxs)(`option`, {
                        value: e.v,
                        children: [`v`, e.v, e.reason ? ` · ${e.reason}` : ``]
                    }, e.v))
                }) : null]
            }), (0, B.jsx)(`div`, {
                className: `p2-tbl`,
                children: (0, B.jsx)(`div`, {
                    className: `ln-tbl-scroll`,
                    children: (0, B.jsxs)(`table`, {
                        className: `tbl-std no-std ln-sched`,
                        children: [(0, B.jsx)(`thead`, {
                            children: (0, B.jsxs)(`tr`, {
                                children: [(0, B.jsx)(`th`, {
                                    children: `#`
                                }), (0, B.jsx)(`th`, {
                                    children: `Month`
                                }), (0, B.jsx)(`th`, {
                                    children: `EMI`
                                }), (0, B.jsx)(`th`, {
                                    children: `Interest`
                                }), (0, B.jsx)(`th`, {
                                    children: `Principal`
                                }), (0, B.jsx)(`th`, {
                                    children: `Balance`
                                }), (0, B.jsx)(`th`, {
                                    children: `State`
                                }), (0, B.jsx)(`th`, {
                                    children: `Recovered`
                                })]
                            })
                        }), (0, B.jsx)(`tbody`, {
                            children: u.instalments.map(e => (0, B.jsxs)(`tr`, {
                                className: e.state === `due` ? `ln-due-row` : void 0,
                                children: [(0, B.jsx)(`td`, {
                                    children: e.n
                                }), (0, B.jsx)(`td`, {
                                    children: e.payroll_month
                                }), (0, B.jsx)(`td`, {
                                    children: l(e.emi)
                                }), (0, B.jsx)(`td`, {
                                    children: l(e.interest)
                                }), (0, B.jsx)(`td`, {
                                    children: l(e.principal)
                                }), (0, B.jsx)(`td`, {
                                    children: l(e.balance)
                                }), (0, B.jsx)(`td`, {
                                    children: (0, B.jsx)(b, {
                                        state: e.state
                                    })
                                }), (0, B.jsx)(`td`, {
                                    children: l(e.recovered_amount)
                                })]
                            }, e.n))
                        })]
                    })
                })
            })]
        }), (0, B.jsxs)(`div`, {
            className: `p2-card`,
            children: [(0, B.jsx)(`div`, {
                className: `p2-card-title`,
                children: (0, B.jsx)(`span`, {
                    children: `Ledger`
                })
            }), u.ledger.length === 0 ? (0, B.jsx)(F, {
                tone: `dim`,
                children: `No ledger entries yet.`
            }) : u.ledger.map((e, t) => (0, B.jsxs)(`div`, {
                className: `ln-ev`,
                children: [(0, B.jsx)(`div`, {
                    className: `ln-ev-d`,
                    children: e.at ? e.at.slice(0, 10) : `—`
                }), (0, B.jsxs)(`div`, {
                    style: {
                        flex: 1
                    },
                    children: [(0, B.jsxs)(`b`, {
                        children: [(0, B.jsx)(N, {
                            type: e.type
                        }), ` `, l(e.amount)]
                    }), (0, B.jsxs)(`span`, {
                        children: [`principal `, l(e.principal_part), ` · interest `, l(e.interest_part), e.payroll_month ? ` · ${e.payroll_month}` : ``, e.utr ? ` · UTR ${e.utr}` : ``, e.note ? ` · ${e.note}` : ``]
                    })]
                })]
            }, `${e.at??``}-${e.type}-${t}`))]
        }), i === `receipt` && (0, B.jsx)(te, {
            uu: e,
            onClose: () => a(null)
        }), i === `force-close` && (0, B.jsx)(ee, {
            uu: e,
            position: d,
            onClose: () => a(null)
        })]
    })
}

function oe() {
    let [e, t] = (0, z.useState)(`loan`), [n, r] = (0, z.useState)(``), [i, a] = (0, z.useState)(``), [o, s] = (0, z.useState)(null), c = u(e, {
        state: e === `loan` && n || void 0,
        month: e === `instalment` && i || void 0
    }), {
        money: l,
        moneyPrecise: d
    } = w();
    return o ? (0, B.jsx)(ae, {
        uu: o,
        onBack: () => s(null)
    }) : (0, B.jsxs)(S, {
        children: [(0, B.jsxs)(`div`, {
            className: `p2-itabs`,
            style: {
                marginBottom: 12
            },
            children: [(0, B.jsx)(`button`, {
                type: `button`,
                className: `p2-itab${e===`loan`?` active`:``}`,
                onClick: () => t(`loan`),
                children: `Loan lens`
            }), (0, B.jsx)(`button`, {
                type: `button`,
                className: `p2-itab${e===`instalment`?` active`:``}`,
                onClick: () => t(`instalment`),
                children: `Instalment lens (payroll month)`
            })]
        }), (0, B.jsxs)(`div`, {
            className: `p2-card`,
            children: [(0, B.jsxs)(`div`, {
                className: `p2-card-title`,
                children: [(0, B.jsx)(`span`, {
                    children: e === `loan` ? `Loan registry` : `Instalment outcomes by payroll run`
                }), (0, B.jsx)(`span`, {
                    style: {
                        display: `flex`,
                        gap: 8,
                        flexWrap: `wrap`
                    },
                    children: e === `loan` ? (0, B.jsxs)(`select`, {
                        className: `inp ln-sel-sm`,
                        "aria-label": `Loan state`,
                        value: n,
                        onChange: e => r(e.target.value),
                        children: [(0, B.jsx)(`option`, {
                            value: ``,
                            children: `All states`
                        }), v.map(e => (0, B.jsx)(`option`, {
                            value: e,
                            children: e.replace(/_/g, ` `)
                        }, e))]
                    }) : (0, B.jsx)(`input`, {
                        className: `inp ln-sel-sm`,
                        type: `month`,
                        "aria-label": `Payroll month`,
                        value: i,
                        onChange: e => a(e.target.value)
                    })
                })]
            }), c.isError ? (0, B.jsx)(P, {
                error: c.error,
                what: `the registry`
            }) : null, c.isPending ? (0, B.jsx)(A, {}) : null, c.data ? c.data.rows.length === 0 ? (0, B.jsx)(F, {
                tone: `dim`,
                children: `Nothing matches this filter.`
            }) : (0, B.jsx)(`div`, {
                className: `p2-tbl`,
                children: (0, B.jsx)(`div`, {
                    className: `ln-tbl-scroll`,
                    children: c.data.lens === `loan` ? (0, B.jsxs)(`table`, {
                        className: `tbl-std no-std`,
                        children: [(0, B.jsx)(`thead`, {
                            children: (0, B.jsxs)(`tr`, {
                                children: [(0, B.jsx)(`th`, {
                                    children: `Employee`
                                }), (0, B.jsx)(`th`, {
                                    children: `Principal`
                                }), (0, B.jsx)(`th`, {
                                    children: `Outstanding`
                                }), (0, B.jsx)(`th`, {
                                    children: `Interest due`
                                }), (0, B.jsx)(`th`, {
                                    children: `Version`
                                }), (0, B.jsx)(`th`, {
                                    children: `State`
                                }), (0, B.jsx)(`th`, {})]
                            })
                        }), (0, B.jsx)(`tbody`, {
                            children: c.data.rows.map(e => (0, B.jsxs)(`tr`, {
                                children: [(0, B.jsxs)(`td`, {
                                    children: [`#`, e.employee_id]
                                }), (0, B.jsx)(`td`, {
                                    children: l(e.principal)
                                }), (0, B.jsx)(`td`, {
                                    children: l(e.outstanding)
                                }), (0, B.jsx)(`td`, {
                                    children: l(e.interest_due)
                                }), (0, B.jsxs)(`td`, {
                                    children: [`v`, e.current_version]
                                }), (0, B.jsx)(`td`, {
                                    children: (0, B.jsx)(x, {
                                        state: e.state
                                    })
                                }), (0, B.jsx)(`td`, {
                                    children: (0, B.jsx)(`button`, {
                                        type: `button`,
                                        className: `btn bs bxs`,
                                        onClick: () => s(e.uu),
                                        children: `Open`
                                    })
                                })]
                            }, e.uu))
                        })]
                    }) : (0, B.jsxs)(`table`, {
                        className: `tbl-std no-std`,
                        children: [(0, B.jsx)(`thead`, {
                            children: (0, B.jsxs)(`tr`, {
                                children: [(0, B.jsx)(`th`, {
                                    children: `Employee`
                                }), (0, B.jsx)(`th`, {
                                    children: `#`
                                }), (0, B.jsx)(`th`, {
                                    children: `Payroll month`
                                }), (0, B.jsx)(`th`, {
                                    children: `EMI`
                                }), (0, B.jsx)(`th`, {
                                    children: `Recovered`
                                }), (0, B.jsx)(`th`, {
                                    children: `Outcome`
                                }), (0, B.jsx)(`th`, {})]
                            })
                        }), (0, B.jsx)(`tbody`, {
                            children: c.data.rows.map(e => (0, B.jsxs)(`tr`, {
                                children: [(0, B.jsxs)(`td`, {
                                    children: [`#`, e.employee_id]
                                }), (0, B.jsx)(`td`, {
                                    children: e.n
                                }), (0, B.jsx)(`td`, {
                                    children: e.payroll_month
                                }), (0, B.jsx)(`td`, {
                                    children: d(e.emi)
                                }), (0, B.jsx)(`td`, {
                                    children: d(e.recovered)
                                }), (0, B.jsx)(`td`, {
                                    children: (0, B.jsx)(b, {
                                        state: e.state
                                    })
                                }), (0, B.jsx)(`td`, {
                                    children: (0, B.jsx)(`button`, {
                                        type: `button`,
                                        className: `btn bs bxs`,
                                        onClick: () => s(e.loan_uu),
                                        children: `Open`
                                    })
                                })]
                            }, `${e.loan_uu}-${e.n}`))
                        })]
                    })
                })
            }) : null]
        })]
    })
}
var se = [{
        key: `port`,
        label: `Portfolio`
    }, {
        key: `recon`,
        label: `Reconciliation`
    }, {
        key: `disb`,
        label: `Disbursements`
    }, {
        key: `approvals`,
        label: `Approvals`
    }, {
        key: `reg`,
        label: `Registry & Ledger`
    }, {
        key: `prod`,
        label: `Products`
    }, {
        key: `pol`,
        label: `Policy`
    }],
    ce = [{
        key: `recon`,
        label: `Reconciliation`
    }, {
        key: `approvals`,
        label: `Approvals`
    }];

function le() {
    let e = o(),
        [t, n] = (0, z.useState)(null),
        [r, i] = (0, z.useState)(null);
    if (e.isError) return (0, B.jsx)(`div`, {
        className: `role-panel`,
        style: {
            display: `flex`,
            flexDirection: `column`,
            flex: 1,
            minHeight: 0
        },
        children: (0, B.jsx)(S, {
            children: (0, B.jsx)(P, {
                error: e.error,
                what: `the loans module`
            })
        })
    });
    if (e.isPending) return (0, B.jsx)(`div`, {
        className: `role-panel`,
        style: {
            display: `flex`,
            flexDirection: `column`,
            flex: 1,
            minHeight: 0
        },
        children: (0, B.jsx)(S, {
            children: (0, B.jsx)(A, {})
        })
    });
    let a = e.data.is_admin,
        s = a ? se : ce,
        c = t && s.some(e => e.key === t) ? t : s[0].key;
    return (0, B.jsxs)(`div`, {
        className: `role-panel`,
        style: {
            display: `flex`,
            flexDirection: `column`,
            flex: 1,
            minHeight: 0
        },
        children: [(0, B.jsx)(O, {
            title: `Loans & Advances`,
            pill: a ? `Payroll-native` : `Finance`,
            blurb: a ? `An employee loan is a payroll contract — agreements, schedules & ledger live here; money moves through payroll` : `Confirm what payroll actually deducted, and action the loan approvals routed to finance`,
            children: (0, B.jsx)(C, {
                tabs: s,
                active: c,
                onChange: e => {
                    n(e), i(null)
                }
            })
        }), c === `port` && (0, B.jsx)(K, {
            onGoToReconciliation: () => n(`recon`)
        }), c === `recon` && (0, B.jsx)(Q, {}), c === `disb` && (0, B.jsx)(U, {}), c === `approvals` && (r ? (0, B.jsx)(L, {
            uu: r,
            onBack: () => i(null)
        }) : (0, B.jsxs)(B.Fragment, {
            children: [a ? null : (0, B.jsx)(S, {
                children: (0, B.jsx)(F, {
                    tone: `dim`,
                    children: `These are the loan approvals routed to finance — steps added by the finance threshold in your organisation’s lending policy.`
                })
            }), (0, B.jsx)(R, {
                onOpen: i
            })]
        })), c === `reg` && (0, B.jsx)(oe, {}), c === `prod` && (0, B.jsx)(J, {}), c === `pol` && (0, B.jsx)(G, {})]
    })
}

function ue() {
    return (0, B.jsx)(i, {
        allow: [`admin`, `ceo`],
        to: `/loans`,
        children: (0, B.jsx)(le, {})
    })
}
export {
    ue as component
};