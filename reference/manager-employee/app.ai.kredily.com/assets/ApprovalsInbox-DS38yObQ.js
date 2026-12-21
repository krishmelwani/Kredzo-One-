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
    C as r,
    b as i,
    d as a,
    g as o,
    i as s,
    n as c,
    p as l,
    r as u,
    t as d,
    u as f,
    y as p
} from "./Feedback-Bc6XKMxu.js";
var m = e(t(), 1),
    h = n(),
    g = {
        comfortable: {
            label: `Comfortable`,
            tone: `cp`,
            hint: `Well inside their repayment capacity.`
        },
        moderate: {
            label: `Moderate`,
            tone: `cl`,
            hint: `A meaningful share of their capacity.`
        },
        near_limit: {
            label: `Near limit`,
            tone: `ca`,
            hint: `Close to the affordability cap.`
        },
        over_limit: {
            label: `Over limit`,
            tone: `ca`,
            hint: `Above the affordability cap.`
        }
    },
    _ = {
        MGR: `Manager`,
        ADM: `Loan admin`,
        FIN: `Finance`
    },
    v = {
        pending: `Awaiting`,
        approved: `Approved`,
        rejected: `Rejected`,
        changes: `Changes requested`,
        skipped: `Skipped`
    };

function y({
    uu: e,
    onBack: t
}) {
    let n = i(e),
        s = r(),
        {
            money: p
        } = o(),
        [y, b] = (0, m.useState)(null),
        [x, S] = (0, m.useState)(``),
        [C, w] = (0, m.useState)(null),
        T = (0, m.useRef)(!1);
    if (n.isError) return (0, h.jsx)(a, {
        children: (0, h.jsx)(d, {
            error: n.error,
            what: `this application`
        })
    });
    if (n.isPending) return (0, h.jsx)(a, {
        children: (0, h.jsx)(c, {})
    });
    let E = n.data,
        D = E.capacity.headroom_band ? g[E.capacity.headroom_band] : null,
        O = y === `reject` || y === `changes`,
        k = async () => {
            if (!(!y || T.current) && !(O && !x.trim())) {
                T.current = !0, w(null);
                try {
                    await s.mutateAsync({
                        uu: e,
                        action: y,
                        reason: x.trim() || void 0
                    }), t()
                } catch (e) {
                    w(e)
                } finally {
                    T.current = !1
                }
            }
        };
    return (0, h.jsxs)(a, {
        children: [(0, h.jsx)(`button`, {
            type: `button`,
            className: `ln-back`,
            onClick: t,
            children: `← Back to approvals`
        }), (0, h.jsxs)(`div`, {
            className: `p2-card`,
            children: [(0, h.jsxs)(`div`, {
                className: `p2-card-title`,
                children: [(0, h.jsxs)(`span`, {
                    children: [`Employee #`, E.employee_id, ` · `, E.product_name]
                }), (0, h.jsx)(`span`, {
                    className: `chip ci`,
                    children: E.state.replace(/_/g, ` `)
                })]
            }), (0, h.jsxs)(`div`, {
                className: `ln-lc-grid`,
                children: [(0, h.jsxs)(`div`, {
                    children: [(0, h.jsx)(`span`, {
                        children: `Amount`
                    }), (0, h.jsx)(`b`, {
                        children: p(E.requested.amount)
                    })]
                }), (0, h.jsxs)(`div`, {
                    children: [(0, h.jsx)(`span`, {
                        children: `Tenure`
                    }), (0, h.jsxs)(`b`, {
                        children: [E.requested.tenure_months, ` months`]
                    })]
                }), (0, h.jsxs)(`div`, {
                    children: [(0, h.jsx)(`span`, {
                        children: `Rate`
                    }), (0, h.jsx)(`b`, {
                        children: E.requested.rate_pa > 0 ? `${E.requested.rate_pa}% p.a.` : `Interest-free or unpriced`
                    })]
                }), (0, h.jsxs)(`div`, {
                    children: [(0, h.jsx)(`span`, {
                        children: `Instalment`
                    }), (0, h.jsx)(`b`, {
                        children: p(E.computed.emi)
                    })]
                })]
            }), (0, h.jsx)(`div`, {
                className: `ln-sec-t`,
                children: `Repayment capacity`
            }), D ? (0, h.jsxs)(`div`, {
                className: `ln-note`,
                children: [(0, h.jsx)(`span`, {
                    className: `chip ${D.tone}`,
                    children: D.label
                }), ` `, D.hint]
            }) : (0, h.jsxs)(f, {
                tone: `amber`,
                children: [`Capacity is `, (0, h.jsx)(`b`, {
                    children: `unknown`
                }), ` — we could not read this employee’s pay. That is not the same as “fine”; decide on the other evidence.`]
            }), (0, h.jsx)(`div`, {
                className: `ln-lc-hint`,
                children: `Pay details are deliberately not shown to approvers. The band is the only capacity figure this screen has.`
            }), (0, h.jsx)(`div`, {
                className: `ln-sec-t`,
                children: `Consents`
            }), (0, h.jsxs)(`div`, {
                className: `p2-set-row`,
                children: [(0, h.jsx)(`div`, {
                    children: (0, h.jsx)(`div`, {
                        className: `p2-set-lbl`,
                        children: `Payroll deduction`
                    })
                }), (0, h.jsx)(`div`, {
                    className: `ln-set-v`,
                    children: E.consents.payroll_deduction ? `✅ Given` : `— Not given`
                })]
            }), (0, h.jsxs)(`div`, {
                className: `p2-set-row`,
                children: [(0, h.jsx)(`div`, {
                    children: (0, h.jsx)(`div`, {
                        className: `p2-set-lbl`,
                        children: `Full-and-final recovery`
                    })
                }), (0, h.jsx)(`div`, {
                    className: `ln-set-v`,
                    children: E.consents.fnf_recovery ? `✅ Given` : `— Not given`
                })]
            }), (0, h.jsx)(`div`, {
                className: `ln-sec-t`,
                children: `Borrowing history`
            }), E.loan_history.available ? (0, h.jsxs)(`div`, {
                className: `ln-note`,
                children: [E.loan_history.count, ` previous loan(s) · `, p(E.loan_history.outstanding), ` outstanding`]
            }) : (0, h.jsx)(f, {
                tone: `dim`,
                children: `Borrowing history is not available in this release.`
            }), (0, h.jsx)(`div`, {
                className: `ln-sec-t`,
                children: `Approval chain`
            }), (0, h.jsx)(l, {
                steps: E.chain.map(e => ({
                    title: `${_[e.role]??e.role} — ${v[e.state]??e.state}`,
                    meta: [e.approver_employee_id ? `Employee #${e.approver_employee_id}` : null, e.note || null, e.escalation_note || null].filter(Boolean).join(` · `) || void 0,
                    done: e.state !== `pending`
                }))
            })]
        }), (0, h.jsxs)(`div`, {
            className: `p2-card`,
            children: [(0, h.jsx)(`div`, {
                className: `p2-card-title`,
                children: (0, h.jsx)(`span`, {
                    children: `Your decision`
                })
            }), (0, h.jsxs)(`div`, {
                className: `p2-itabs`,
                style: {
                    marginBottom: 12
                },
                children: [(0, h.jsx)(`button`, {
                    type: `button`,
                    className: `p2-itab${y===`approve`?` active`:``}`,
                    onClick: () => b(`approve`),
                    children: `Approve`
                }), (0, h.jsx)(`button`, {
                    type: `button`,
                    className: `p2-itab${y===`changes`?` active`:``}`,
                    onClick: () => b(`changes`),
                    children: `Request changes`
                }), (0, h.jsx)(`button`, {
                    type: `button`,
                    className: `p2-itab${y===`reject`?` active`:``}`,
                    onClick: () => b(`reject`),
                    children: `Reject`
                })]
            }), O && (0, h.jsxs)(h.Fragment, {
                children: [(0, h.jsx)(`label`, {
                    className: `ln-sec-t`,
                    htmlFor: `ln-decide-reason`,
                    children: `Reason (required — the applicant sees this)`
                }), (0, h.jsx)(`textarea`, {
                    id: `ln-decide-reason`,
                    className: `inp`,
                    rows: 2,
                    value: x,
                    onChange: e => S(e.target.value)
                })]
            }), (0, h.jsx)(f, {
                tone: `dim`,
                children: `Terms cannot be modified here — counter-offers are not part of this release, so “request changes” is the way to ask for different terms.`
            }), (0, h.jsx)(u, {
                error: C
            }), (0, h.jsx)(`div`, {
                className: `lnm-foot`,
                children: (0, h.jsx)(`button`, {
                    type: `button`,
                    className: `btn bp bsm`,
                    disabled: !y || s.isPending || O && !x.trim(),
                    onClick: () => {
                        k()
                    },
                    children: s.isPending ? `Submitting…` : `Submit decision`
                })
            })]
        })]
    })
}
var b = {
    MGR: `Manager step`,
    ADM: `Loan admin step`,
    FIN: `Finance step`
};

function x({
    onOpen: e
}) {
    let t = p(),
        {
            money: n
        } = o();
    return t.isError ? (0, h.jsx)(a, {
        children: (0, h.jsx)(d, {
            error: t.error,
            what: `your approvals`
        })
    }) : t.isPending ? (0, h.jsx)(a, {
        children: (0, h.jsx)(c, {})
    }) : t.data.steps.length === 0 ? (0, h.jsx)(a, {
        children: (0, h.jsx)(s, {
            icon: `✅`,
            title: `Nothing waiting on you`,
            children: `Loan requests routed to your approval step will appear here.`
        })
    }) : (0, h.jsxs)(a, {
        children: [t.data.steps.map(t => (0, h.jsxs)(`button`, {
            type: `button`,
            className: `ln-app-row`,
            onClick: () => e(t.application_uu),
            children: [(0, h.jsx)(`div`, {
                className: `ln-lc-ic sm`,
                children: `📄`
            }), (0, h.jsxs)(`div`, {
                style: {
                    flex: 1,
                    minWidth: 0,
                    textAlign: `left`
                },
                children: [(0, h.jsxs)(`b`, {
                    children: [`Employee #`, t.employee_id, ` · `, t.product_name]
                }), (0, h.jsxs)(`div`, {
                    className: `ln-app-sub`,
                    children: [n(t.amount), ` · `, b[t.role] ? ? t.role, ` (level `, t.level, `)`]
                })]
            }), t.escalation_note ? (0, h.jsx)(`span`, {
                className: `chip ca`,
                children: `Escalated`
            }) : null]
        }, `${t.application_uu}-${t.level}`)), (0, h.jsx)(f, {
            tone: `dim`,
            children: `Approving advances the request to the next step in the chain. Terms cannot be changed here — use “request changes” to send it back to the applicant.`
        })]
    })
}
export {
    y as n, x as t
};