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
    n as i,
    t as a
} from "./useNavigate-BdPvFcYt.js";
import {
    t as o
} from "./useRouterState-BgxL1LA3.js";
import {
    p as s
} from "./useQuery-DNYBQ5CA.js";
import {
    n as c
} from "./Toast-3fL0CG5X.js";
import "./ui-DNbO7hJK.js";
import {
    a as l
} from "./flags-cTElMGO7.js";
import {
    n as u
} from "./anchors-4hyAoLnb.js";
import {
    t as d
} from "./ModuleRoleGate-TmLHWIsH.js";
import {
    n as f
} from "./client-DjNKjmhe.js";
import {
    n as p,
    r as m,
    t as h
} from "./access-DlJBo1_k.js";
import {
    n as g,
    t as _
} from "./access-ku-Qnjhd.js";
var v = e(t()),
    y = r(),
    b = [{
        key: `hub`,
        label: `✦ Hub`,
        tabs: [{
            key: `overview`,
            label: `✦ Hub`,
            to: `/hiring/admin/overview`
        }]
    }, {
        key: `recruit`,
        label: `Recruitment`,
        tabs: [{
            key: `jobs`,
            label: `Jobs`,
            to: `/hiring/admin/jobs`
        }, {
            key: `candidates`,
            label: `Candidates`,
            to: `/hiring/admin/candidates`
        }, {
            key: `hiring-plan`,
            label: `Hiring Plan`,
            to: `/hiring/admin/hiring-plan`
        }]
    }, {
        key: `pipe`,
        label: `Pipeline`,
        tabs: [{
            key: `pipeline`,
            label: `Pipeline`,
            to: `/hiring/admin/pipeline`
        }, {
            key: `interviews`,
            label: `Interviews`,
            to: `/hiring/admin/interviews`
        }, {
            key: `feedback`,
            label: `Feedback`,
            to: `/hiring/admin/feedback`
        }, {
            key: `scorecards`,
            label: `Scorecards`,
            to: `/hiring/admin/scorecards`
        }, {
            key: `offers`,
            label: `Offers`,
            to: `/hiring/admin/offers`
        }, {
            key: `approvals`,
            label: `Approvals`,
            to: `/hiring/admin/approvals`
        }]
    }, {
        key: `outreach`,
        label: `Outreach`,
        tabs: [{
            key: `talent-pools`,
            label: `Talent Pools`,
            to: `/hiring/admin/talent-pools`
        }, {
            key: `job-board`,
            label: `Job Board`,
            to: `/hiring/admin/job-board`
        }, {
            key: `email-templates`,
            label: `Email Templates`,
            to: `/hiring/admin/email-templates`
        }]
    }, {
        key: `insights`,
        label: `Insights`,
        tabs: [{
            key: `analytics`,
            label: `Analytics`,
            to: `/hiring/admin/analytics`
        }, {
            key: `ai-hub`,
            label: `AI Hub`,
            to: `/hiring/admin/ai-hub`
        }, {
            key: `activity-log`,
            label: `Activity Log`,
            to: `/hiring/admin/activity-log`
        }]
    }, {
        key: `settings`,
        label: `Settings`,
        tabs: [{
            key: `team`,
            label: `Team`,
            to: `/hiring/admin/team`
        }, {
            key: `automations`,
            label: `Approvals & Automations`,
            to: `/hiring/admin/automations`
        }]
    }];

function x(e) {
    return e.replace(/\/$/, ``).split(`/`)[3] ? ? `overview`
}

function S({
    recruiterOnly: e = !1
}) {
    let t = i(),
        {
            toast: r
        } = c(),
        d = o({
            select: e => e.location.pathname
        }),
        g = s(),
        [_, S] = (0, v.useState)(!1),
        C = async () => {
            if (!_) {
                S(!0);
                try {
                    let e = (await g.fetchQuery({
                        queryKey: [`hiring`, `candidates`, {
                            pageSize: 500
                        }],
                        queryFn: () => f.getCandidates({
                            pageSize: 500
                        }),
                        staleTime: 3e4
                    })) ? .data ? ? [];
                    if (!e.length) {
                        r({
                            variant: `info`,
                            title: `Nothing to export`
                        });
                        return
                    }
                    let t = [{
                            key: `firstName`,
                            label: `First Name`
                        }, {
                            key: `lastName`,
                            label: `Last Name`
                        }, {
                            key: `email`,
                            label: `Email`
                        }, {
                            key: `phone`,
                            label: `Phone`
                        }, {
                            key: `jobTitle`,
                            label: `Job`
                        }, {
                            key: `stage`,
                            label: `Stage`
                        }, {
                            key: `source`,
                            label: `Source`
                        }, {
                            key: `currentCompany`,
                            label: `Company`
                        }, {
                            key: `currentTitle`,
                            label: `Title`
                        }, {
                            key: `totalExp`,
                            label: `Exp (months)`
                        }, {
                            key: `score`,
                            label: `Kai Fit`
                        }, {
                            key: `createdAt`,
                            label: `Applied`
                        }],
                        n = e => `"${String(e??``).replace(/"/g,`""`)}"`,
                        i = e.map(e => t.map(t => n(e[t.key])).join(`,`)).join(`
`),
                        a = `${t.map(e=>n(e.label)).join(`,`)}\n${i}`,
                        o = URL.createObjectURL(new Blob([a], {
                            type: `text/csv;charset=utf-8;`
                        })),
                        s = document.createElement(`a`);
                    s.href = o, s.download = `hiring-candidates-${new Date().toISOString().slice(0,10)}.csv`, s.click(), URL.revokeObjectURL(o), r({
                        variant: `success`,
                        title: `Exported ${e.length} candidates (CSV)`
                    })
                } catch {
                    r({
                        variant: `error`,
                        title: `Export failed — try again`
                    })
                } finally {
                    S(!1)
                }
            }
        },
        w = l(`kaihub.v2`),
        T = (0, v.useMemo)(() => {
            let t = w ? b : b.map(e => e.key === `insights` ? { ...e,
                tabs: e.tabs.filter(e => e.key !== `ai-hub`)
            } : e);
            return e ? m(t) : t
        }, [w, e]),
        E = x(d),
        D = e && !p(E),
        O = T.find(e => e.tabs.some(e => e.key === E)) ? .key ? ? `hub`,
        [k, A] = (0, v.useState)(null),
        j = k ? ? O,
        M = T.find(e => e.key === j) ? ? T[0],
        N = e => {
            let n = e.tabs.find(e => e.to);
            n ? .to ? (A(null), t({
                to: n.to
            })) : A(e.key)
        },
        P = e => {
            e.to ? (A(null), t({
                to: e.to
            })) : r({
                variant: `info`,
                title: `${e.label} — coming in Phase 2`
            })
        };
    return D ? (0, y.jsx)(a, {
        to: h,
        replace: !0
    }) : (0, y.jsxs)(`div`, {
        className: `role-panel active`,
        id: `ats-admin`,
        children: [(0, y.jsxs)(`div`, {
            className: `atsx-hdr`,
            children: [(0, y.jsxs)(`div`, {
                className: `atsx-hdr-top`,
                ...u(`hiring.header`),
                children: [(0, y.jsxs)(`div`, {
                    className: `atsx-title`,
                    children: [(0, y.jsx)(`h2`, {
                        children: `Hiring OS`
                    }), (0, y.jsx)(`span`, {
                        className: `atsx-pill`,
                        children: `ATS`
                    }), (0, y.jsx)(`p`, {
                        children: `· Pipeline · Candidates · Interviews · Kai`
                    })]
                }), (0, y.jsxs)(`div`, {
                    className: `atsx-hdr-actions`,
                    children: [(0, y.jsx)(`button`, {
                        type: `button`,
                        className: `btn bs bsm`,
                        onClick: () => t({
                            to: `/hiring/admin/candidates`,
                            search: {}
                        }),
                        children: `✦ Kai Search`
                    }), (0, y.jsx)(`button`, {
                        type: `button`,
                        className: `btn bs bsm`,
                        disabled: _,
                        onClick: C,
                        children: _ ? `⏳ Exporting…` : `⬇ Export`
                    }), !e && (0, y.jsx)(`button`, {
                        type: `button`,
                        className: `btn bp bsm`,
                        ...u(`hiring.newJob`),
                        onClick: () => t({
                            to: `/hiring/admin/jobs`
                        }),
                        children: `＋ New Job`
                    })]
                })]
            }), (0, y.jsx)(`div`, {
                className: `atsx-sects`,
                ...u(`hiring.sections`),
                children: T.map(e => (0, y.jsx)(`button`, {
                    type: `button`,
                    "data-sect": e.key,
                    className: `atsx-sect${e.key===j?` active`:``}`,
                    onClick: () => N(e),
                    children: e.label
                }, e.key))
            }), (0, y.jsx)(`div`, {
                className: `atsx-subtabs atsx-subrow`,
                "data-sect": M.key,
                children: M.tabs.map(e => (0, y.jsx)(`button`, {
                    type: `button`,
                    "data-key": e.key,
                    className: `atsx-stab${e.key===E?` active`:``}`,
                    onClick: () => P(e),
                    children: e.label
                }, e.key))
            })]
        }), (0, y.jsx)(`div`, {
            className: `screen active`,
            ...u(`hiring.screen`),
            children: (0, y.jsx)(n, {})
        })]
    })
}

function C() {
    let e = _(),
        t = g();
    return (0, y.jsx)(d, {
        allow: [`admin`, `ceo`],
        to: `/hiring`,
        alsoAllow: e === null ? null : e === `recruiter`,
        children: (0, y.jsx)(S, {
            recruiterOnly: t
        })
    })
}
export {
    C as component
};