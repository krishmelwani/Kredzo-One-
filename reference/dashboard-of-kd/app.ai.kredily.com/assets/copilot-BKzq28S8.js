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
} from "./useRouter-CuzZg9k9.js";
import {
    t as i
} from "./react-dom-rMUovVdx.js";
import {
    t as a
} from "./useRouterState-BgxL1LA3.js";
import {
    p as o,
    t as s
} from "./useQuery-DNYBQ5CA.js";
import {
    t as c
} from "./useInfiniteQuery-B4PVpg4n.js";
import {
    n as l,
    s as u
} from "./client-CDgxSnfv.js";
import {
    M as d,
    r as f
} from "./useAuth-DkEkuI-s.js";
import {
    n as p
} from "./OrgLocaleProvider-DNA7X0rP.js";
import {
    t as m
} from "./createLucideIcon-BEDrRoWd.js";
import {
    b as h
} from "./ui-DNbO7hJK.js";
import {
    a as g
} from "./flags-cTElMGO7.js";
import "./flags-NQsAO1qb.js";
import {
    o as _
} from "./schemas-0EXweDvc.js";
import {
    n as v
} from "./anchors-4hyAoLnb.js";
import {
    M as y,
    P as b,
    a as x,
    n as S
} from "./api-J6LtgQA3.js";
import {
    Dt as C,
    Go as w
} from "./index-BxvwRR6o.js";
import {
    A as T,
    c as ee,
    g as E,
    u as D
} from "./hooks-BR6DqM2E.js";
import {
    A as te,
    C as O,
    D as k,
    F as ne,
    H as re,
    I as A,
    L as ie,
    M as ae,
    N as oe,
    P as se,
    R as ce,
    S as le,
    U as j,
    V as M,
    W as N,
    _ as P,
    a as ue,
    b as F,
    c as de,
    d as I,
    f as fe,
    g as pe,
    h as me,
    i as he,
    j as L,
    k as ge,
    l as R,
    m as _e,
    o as ve,
    r as ye,
    t as be,
    u as xe,
    v as Se,
    x as Ce,
    y as z,
    z as B
} from "./use-run-refresh-BZ-TEcMQ.js";
import {
    $ as we,
    B as Te,
    Bt as Ee,
    C as De,
    Ct as V,
    E as Oe,
    F as ke,
    G as Ae,
    Gt as je,
    H as Me,
    Ht as Ne,
    I as Pe,
    Jt as Fe,
    Kt as Ie,
    Q as Le,
    Qt as Re,
    R as ze,
    St as Be,
    T as Ve,
    U as He,
    Ut as Ue,
    V as We,
    Vt as Ge,
    Wt as Ke,
    X as H,
    Xt as qe,
    Y as Je,
    Yt as Ye,
    Z as Xe,
    Zt as Ze,
    _t as Qe,
    at as $e,
    b as et,
    bt as tt,
    ct as nt,
    dt as rt,
    et as it,
    ft as at,
    gt as ot,
    h as st,
    ht as ct,
    it as lt,
    lt as ut,
    m as dt,
    mt as ft,
    n as pt,
    nt as mt,
    ot as ht,
    pt as gt,
    q as _t,
    qt as vt,
    r as yt,
    rt as bt,
    st as xt,
    tt as St,
    ut as Ct,
    v as wt,
    vt as U,
    xt as Tt,
    yt as Et,
    z as Dt,
    zt as Ot
} from "./company-draft-sync-DB_y1oRQ.js";
import {
    i as W,
    n as kt,
    r as At,
    t as jt
} from "./auto-navigate-CJpsRk4-.js";
var Mt = m(`thumbs-down`, [
        [`path`, {
            d: `M9 18.12 10 14H4.17a2 2 0 0 1-1.92-2.56l2.33-8A2 2 0 0 1 6.5 2H20a2 2 0 0 1 2 2v8a2 2 0 0 1-2 2h-2.76a2 2 0 0 0-1.79 1.11L12 22a3.13 3.13 0 0 1-3-3.88Z`,
            key: `m61m77`
        }],
        [`path`, {
            d: `M17 14V2`,
            key: `8ymqnk`
        }]
    ]),
    Nt = m(`thumbs-up`, [
        [`path`, {
            d: `M15 5.88 14 10h5.83a2 2 0 0 1 1.92 2.56l-2.33 8A2 2 0 0 1 17.5 22H4a2 2 0 0 1-2-2v-8a2 2 0 0 1 2-2h2.76a2 2 0 0 0 1.79-1.11L12 2a3.13 3.13 0 0 1 3 3.88Z`,
            key: `emmmcr`
        }],
        [`path`, {
            d: `M7 10v12`,
            key: `1qc93n`
        }]
    ]),
    Pt = m(`user-round`, [
        [`circle`, {
            cx: `12`,
            cy: `8`,
            r: `5`,
            key: `1hypcn`
        }],
        [`path`, {
            d: `M20 21a8 8 0 0 0-16 0`,
            key: `rfgkzh`
        }]
    ]),
    G = e(t(), 1);

function Ft(e) {
    return e === `ceo` || e === `admin` || e === `partner`
}

function It(e) {
    return s({
        queryKey: [`copilot`, `attention`],
        enabled: e,
        staleTime: 6e4,
        queryFn: async () => (await l(`/ai/chat/attention/`)) ? .runs ? ? []
    })
}

function Lt(e) {
    return c({
        queryKey: [`copilot`, `conversations`],
        enabled: e,
        staleTime: 3e4,
        initialPageParam: 0,
        queryFn: async ({
            pageParam: e
        }) => {
            let t = await l(`/ai/conversations/?limit=50&offset=${e}`),
                n = ne.parse(t);
            return {
                rows: n.conversations,
                hasMore: n.has_more,
                offset: e
            }
        },
        getNextPageParam: e => e.hasMore ? e.offset + 50 : void 0,
        select: e => {
            let t = new Set;
            return e.pages.flatMap(e => e.rows).filter(e => !t.has(e.id) && !!t.add(e.id))
        }
    })
}

function Rt(e, t) {
    return s({
        queryKey: [`copilot`, `context`, t],
        enabled: e,
        staleTime: 6e4,
        retry: (e, t) => e < 2 && t instanceof u && t.status >= 500,
        retryDelay: 400,
        queryFn: async () => {
            let e = t ? `?nav=${encodeURIComponent(t)}` : ``;
            return A.parse(await l(`/ai/context/${e}`))
        }
    })
}
var zt = [/^\/payroll(\/|$)/, /^\/onboarding(\/|$)/];

function K(e) {
    let t = zt.find(t => t.test(e));
    return t ? t.source : null
}

function Bt(e, t) {
    return e.narrow ? `overlay` : e.placementChoice ? e.placementChoice : K(t) ? `dock` : `overlay`
}
var Vt = new Set;

function Ht(e) {
    let t = K(e);
    return !t || Vt.has(t) ? !1 : (Vt.add(t), !0)
}
var Ut = 50,
    Wt = [];

function Gt(e) {
    return Wt.includes(e) ? !1 : (Wt.push(e), Wt.length > Ut && Wt.shift(), !0)
}

function Kt(e) {
    if (!e || typeof e.run_id != `string` || !e.run_id || typeof e.state != `string` || ce.has(e.state)) return null;
    let t = e.screen ? .url;
    if (typeof t != `string`) return null;
    let n = W(t);
    return n ? .startsWith(`/`) ? {
        runId: e.run_id,
        href: n
    } : null
}

function qt(e, t) {
    for (let n of t) {
        e.add(n.id);
        let t = n.workflow ? .run_id;
        typeof t == `string` && t && Gt(t)
    }
}

function Jt(e) {
    let t = e.indexOf(`?`);
    return t === -1 ? e : e.slice(0, t)
}

function Yt(e) {
    let t = e.indexOf(`?`),
        n = t === -1 ? `` : e.slice(t);
    return n === `?` ? `` : n
}

function Xt(e, t, n, i = ``) {
    let a = r(),
        o = (0, G.useRef)(null),
        s = (0, G.useRef)(n);
    o.current === null && (o.current = new Set, qt(o.current, e)), (0, G.useEffect)(() => {
        let r = o.current;
        if (s.current !== n) {
            s.current = n, qt(r, e);
            return
        }
        let c = null;
        for (let t of e) {
            if (t.role !== `assistant` || !t.workflow || r.has(t.id)) continue;
            r.add(t.id);
            let e = Kt(t.workflow);
            e && Gt(e.runId) && (c = e)
        }
        c && (Jt(c.href) === t && Yt(c.href) === Yt(i || `?`) || jt() || a.history.push(c.href))
    }, [e, t, i, a, n])
}
var Zt = {
        partner: {
            label: `CA & Partner Portal`,
            headline: `Ask about Kredily`,
            tagline: `Answers come from the Kredily help centre.`,
            intro: `You're in the CA & Partner Portal. I can help chartered accountants and partners get started, switch between client companies, and handle client work.`,
            chips: [`Log in to the partner portal`, `Switch between client companies`, `Add a client company`, `Manage client payroll and compliance`],
            articles: [{
                title: `Add and manage clients, and sign in as a client`,
                url: `/partner/add-and-manage-clients.html`
            }, {
                title: `Audit Trail`,
                url: `/partner/audit-trail.html`
            }, {
                title: `CA & Partner Portal: overview`,
                url: `/partner/overview.html`
            }, {
                title: `Compliance Master and Compliance Calendar`,
                url: `/partner/compliance-master-and-calendar.html`
            }, {
                title: `File Manager`,
                url: `/partner/file-manager.html`
            }, {
                title: `Licensing: buy, assign from pool and track renewals`,
                url: `/partner/licensing.html`
            }, {
                title: `Marketplace profile`,
                url: `/partner/marketplace-profile.html`
            }, {
                title: `Partner portal: sign up or accept an invite`,
                url: `/partner/sign-up-or-accept-an-invite.html`
            }, {
                title: `Payroll inputs for your CA (client company)`,
                url: `/partner/payroll-inputs-for-your-ca.html`
            }, {
                title: `Run payroll for a client: Payroll Control Centre, inputs and register`,
                url: `/partner/run-payroll-for-a-client.html`
            }, {
                title: `Team & Access`,
                url: `/partner/team-and-access.html`
            }]
        },
        admin: {
            label: `Admin & Access`,
            intro: `You're in Admin & Access. I can help with roles, permissions, and user licenses.`,
            chips: [`Add an admin`, `Increase user licenses`, `Roles & permissions`],
            articles: [{
                title: `Increase your user licenses / seats`,
                url: `/admin/increase-user-licenses.html`
            }, {
                title: `Your admin dashboard — a guided tour`,
                url: `/admin/admin-dashboard-tour.html`
            }]
        },
        "ai-copilot": {
            label: `Kai`,
            intro: `You're with Kai, Kredily's AI assistant. Ask Kai about payroll, attendance, leave or compliance, or have Kai run payroll or set up your company. Kai does it only after you confirm.`,
            chips: [`What can Kai do?`, `Run payroll with Kai`, `Set up my company with Kai`, `Is my data private?`],
            articles: [{
                title: `Ask Kai, confirm actions and how privacy works`,
                url: `/ai-copilot/asking-the-copilot-and-privacy.html`
            }, {
                title: `Run payroll with Kai`,
                url: `/ai-copilot/run-payroll-with-kai.html`
            }, {
                title: `Set up your company with Kai`,
                url: `/ai-copilot/set-up-your-company-with-kai.html`
            }, {
                title: `What Kai can do`,
                url: `/ai-copilot/what-it-can-do.html`
            }]
        },
        assets: {
            label: `Assets`,
            intro: `You're in Assets. I can help you add and assign assets, handle asset requests, import from Excel, or see what you or your team hold.`,
            chips: [`Assign an asset to an employee`, `Import assets from Excel`, `Request an asset`, `Approve an asset request`],
            articles: [{
                title: `Add assets, assign them and take them back (admin)`,
                url: `/assets/add-assign-and-return-assets.html`
            }, {
                title: `Asset requests: approve, reject and issue (admin)`,
                url: `/assets/asset-requests-admin.html`
            }, {
                title: `Assets: overview`,
                url: `/assets/overview.html`
            }, {
                title: `Import assets from Excel (admin)`,
                url: `/assets/import-assets-from-excel.html`
            }, {
                title: `My Assets: view your assets and request one (employee)`,
                url: `/assets/my-assets-employee.html`
            }, {
                title: `Team Assets: see what your team holds and approve requests (manager)`,
                url: `/assets/team-assets-manager.html`
            }]
        },
        attendance: {
            label: `Attendance`,
            intro: `You're in Attendance. I can help with clock-in issues, shift rules, regularisation, or biometric sync.`,
            chips: [`Can't clock in`, `Set up a shift rule`, `Regularise a punch`, `Biometric not syncing`],
            articles: [{
                title: `Biometric attendance & device sync`,
                url: `/attendance/biometric-devices.html`
            }, {
                title: `Can't clock in: web and mobile`,
                url: `/attendance/clock-in-not-working.html`
            }, {
                title: `Enrol faces for KredEYE`,
                url: `/attendance/enroll-faces.html`
            }, {
                title: `Face clock-in troubleshooting`,
                url: `/attendance/face-clock-in-troubleshooting.html`
            }, {
                title: `Geo-fencing and selfie validation`,
                url: `/attendance/geo-fencing-and-selfie.html`
            }, {
                title: `Overtime & comp-off`,
                url: `/attendance/overtime-and-comp-off.html`
            }, {
                title: `Regularize attendance & approve requests`,
                url: `/attendance/regularize-attendance.html`
            }, {
                title: `Set up KredEYE face-recognition attendance`,
                url: `/attendance/set-up-kredeye.html`
            }, {
                title: `Set up attendance rules & shifts`,
                url: `/attendance/attendance-rules-and-shifts.html`
            }]
        },
        bgv: {
            label: `Background Verification`,
            intro: `You're in Background Verification. I can help you order a check, track a case, adjudicate a flag, or complete your own verification.`,
            chips: [`Order a background check`, `Track a verification`, `Why was a check flagged?`, `Complete my verification`],
            articles: [{
                title: `BGV plans and settings`,
                url: `/bgv/plans-providers-and-settings.html`
            }, {
                title: `Background Verification (BGV): how it works`,
                url: `/bgv/overview.html`
            }, {
                title: `Complete your background verification`,
                url: `/bgv/complete-your-verification.html`
            }, {
                title: `Order a background check`,
                url: `/bgv/order-a-verification.html`
            }, {
                title: `Review and adjudicate flagged checks`,
                url: `/bgv/adjudicate-flagged-checks.html`
            }, {
                title: `Track a case and read the report`,
                url: `/bgv/track-and-read-results.html`
            }]
        },
        company: {
            label: `Company Profile`,
            intro: `You're in Company Profile. I can help with company details, office addresses, departments & designations, custom fields, announcements, policies & eSign, admin roles, or statutory details.`,
            chips: [`Add an office address`, `Create a department`, `Set up admin roles`, `Upload a policy for eSign`],
            articles: [{
                title: `Account deletion — how to request it and what happens`,
                url: `/company/account-deletion-policy.html`
            }, {
                title: `Add and import office addresses`,
                url: `/company/office-addresses.html`
            }, {
                title: `Admin roles & the permission matrix`,
                url: `/company/admin-roles-and-permissions.html`
            }, {
                title: `Company Profile: set up your organisation`,
                url: `/company/overview.html`
            }, {
                title: `Company statutory identifiers & bank details`,
                url: `/company/statutory-and-bank-details.html`
            }, {
                title: `Create custom employee fields`,
                url: `/company/custom-employee-fields.html`
            }, {
                title: `Edit company details, logo & social profile`,
                url: `/company/company-details-and-social.html`
            }, {
                title: `How Kredily protects your data (and IP restriction)`,
                url: `/company/data-security-and-ip-restriction.html`
            }, {
                title: `Manage departments, designations & grades`,
                url: `/company/departments-designations-grades.html`
            }, {
                title: `Post announcements & manage policies with eSign`,
                url: `/company/announcements-and-policies.html`
            }]
        },
        documents: {
            label: `Letters & Documents`,
            intro: `You're in Letters & Documents. I can help generate offer/relieving letters or Form 16.`,
            chips: [`Generate a letter`, `Generate Form 16`, `Why did letter generation fail?`],
            articles: [{
                title: `Generate letters and Form 16`,
                url: `/documents/generate-letters.html`
            }, {
                title: `Upload employee documents & how verification works`,
                url: `/documents/upload-and-verify-documents.html`
            }]
        },
        employee: {
            label: `People & Onboarding`,
            intro: `You're in People & Onboarding. I can help you add or invite people, start a joiner's onboarding, make a leaver inactive, or fix a profile.`,
            chips: [`How do I add an employee?`, `Make someone inactive`, `Update bank / IFSC`, `Change reporting manager`],
            articles: [{
                title: `Add employees and invite them to Kredily`,
                url: `/employee/add-and-invite-employees.html`
            }, {
                title: `Complete your joining journey (new hire)`,
                url: `/employee/complete-your-joining-journey.html`
            }, {
                title: `Joiners: onboarding templates (admin)`,
                url: `/employee/joiners-templates.html`
            }, {
                title: `Joiners: review and approve a new hire's details (admin)`,
                url: `/employee/joiners-review.html`
            }, {
                title: `Joiners: start onboarding and track the board (admin)`,
                url: `/employee/joiners-start-onboarding-and-board.html`
            }, {
                title: `Make an employee inactive, or remove them`,
                url: `/employee/make-employee-inactive.html`
            }, {
                title: `People: directory, org chart & reporting manager`,
                url: `/employee/directory-and-reporting-manager.html`
            }, {
                title: `Update employee profile & bank details (IFSC)`,
                url: `/employee/update-profile-and-bank-details.html`
            }]
        },
        exit: {
            label: `E-Exit`,
            intro: `You're in E-Exit. I can help you resign, approve a resignation, run clearance and handover, or settle a leaver's full and final.`,
            chips: [`How do I resign?`, `Approve a resignation`, `Run full and final settlement`, `Terminate an employee`],
            articles: [{
                title: `Clearance & Handover: department sign-offs, assets, checklist and knowledge transfer`,
                url: `/exit/clearance-and-handover.html`
            }, {
                title: `E-Exit Command Center, Approvals and Logs (admin)`,
                url: `/exit/command-center-approvals-and-logs.html`
            }, {
                title: `E-Exit settings: checklist templates, exit documents and interview forms`,
                url: `/exit/settings-checklists-documents-and-interview-forms.html`
            }, {
                title: `E-Exit settings: controls, authorities and approval chains`,
                url: `/exit/settings-controls-authorities-and-approval-chains.html`
            }, {
                title: `E-Exit: how offboarding works`,
                url: `/exit/how-offboarding-works.html`
            }, {
                title: `Exit interviews: schedule, record and review`,
                url: `/exit/exit-interviews.html`
            }, {
                title: `Full & final settlement: generate, adjust and download`,
                url: `/exit/full-and-final-settlement.html`
            }, {
                title: `Handovers and clearances waiting on you`,
                url: `/exit/handovers-and-clearances-waiting-on-you.html`
            }, {
                title: `Letters & Documents release (admin)`,
                url: `/exit/letters-and-documents.html`
            }, {
                title: `Resign, track your exit and withdraw (employee)`,
                url: `/exit/resign-track-and-withdraw.html`
            }, {
                title: `Review and approve a resignation (manager and admin)`,
                url: `/exit/review-and-approve-a-resignation.html`
            }, {
                title: `Terminate an employee (admin)`,
                url: `/exit/terminate-an-employee.html`
            }]
        },
        expense: {
            label: `Expense`,
            intro: `You're in Expense Management. I can help you submit a claim, track its status, approve your team's claims, or run reimbursements.`,
            chips: [`How do I submit a claim?`, `Why was my claim rejected?`, `Approve a team claim`, `Run a reimbursement payout`],
            articles: [{
                title: `Approve or reject team claims (manager)`,
                url: `/expense/approve-or-reject-claims.html`
            }, {
                title: `Manage expense categories and limits (admin)`,
                url: `/expense/manage-expense-categories.html`
            }, {
                title: `Reimburse approved claims (admin)`,
                url: `/expense/run-reimbursements.html`
            }, {
                title: `Set up the expense approval workflow (admin)`,
                url: `/expense/set-up-approval-workflow.html`
            }, {
                title: `Submit an expense claim`,
                url: `/expense/submit-a-claim.html`
            }, {
                title: `Track your expense claim`,
                url: `/expense/track-claim-status.html`
            }]
        },
        holiday: {
            label: `Holiday Calendar`,
            intro: `You're in Holiday Calendar. I can help you build the holiday list, set a calendar for each office, or see your own and your team's holidays.`,
            chips: [`Add or import holidays`, `Set a calendar for each office`, `See my holidays`, `Check team coverage on a holiday`],
            articles: [{
                title: `Calendar Rules: a holiday calendar for each office`,
                url: `/holiday/calendar-rules.html`
            }, {
                title: `Holiday List: add, edit and import holidays`,
                url: `/holiday/holiday-list.html`
            }, {
                title: `My Calendar and My Holidays`,
                url: `/holiday/my-calendar-and-my-holidays.html`
            }, {
                title: `Team Calendar and Coverage`,
                url: `/holiday/team-calendar-and-coverage.html`
            }]
        },
        idstudio: {
            label: `ID Studio`,
            intro: `You're in ID Studio. I can help you design company ID and visiting cards, check print readiness, bulk-export cards, or share your own card.`,
            chips: [`Design the ID card`, `Bulk-export ID cards`, `Check print readiness`, `Share my visiting card`],
            articles: [{
                title: `Check print readiness, roll out and bulk-export cards (admin)`,
                url: `/idstudio/check-print-readiness-roll-out-and-export.html`
            }, {
                title: `Design your company ID and visiting cards (admin)`,
                url: `/idstudio/design-id-and-visiting-cards.html`
            }, {
                title: `View, flip and share your ID and visiting card (employee and manager)`,
                url: `/idstudio/view-flip-and-share-your-cards.html`
            }]
        },
        insurance: {
            label: `Insurance`,
            intro: `You're in Insurance. I can help you set up the group health policy, manage insured members, send endorsements, or check your own cover.`,
            chips: [`Set up the group health policy`, `Import insured members`, `Send an endorsement to the insurer`, `Check my cover and dependents`],
            articles: [{
                title: `Endorsement: export and lock membership changes for the insurer (admin)`,
                url: `/insurance/endorsement.html`
            }, {
                title: `Insurance (Group Health): overview`,
                url: `/insurance/overview.html`
            }, {
                title: `Insured members: import, sync and export (admin)`,
                url: `/insurance/insured-members.html`
            }, {
                title: `My Insurance: view your cover and dependents (employee and manager)`,
                url: `/insurance/my-insurance.html`
            }, {
                title: `Reconcile with insurer: compare the insurer's statement with HRMS (admin)`,
                url: `/insurance/reconcile-with-insurer.html`
            }, {
                title: `Set up the group health policy (admin)`,
                url: `/insurance/set-up-group-health-policy.html`
            }]
        },
        integrations: {
            label: `Integrations`,
            intro: `You're in Integrations. I can help set up ICICI salary payout.`,
            chips: [`Set up ICICI salary payout`, `Payout failed`],
            articles: [{
                title: `ICICI bank integration & salary payout`,
                url: `/integrations/icici-salary-payout.html`
            }]
        },
        "kai-hub": {
            label: `Kai Hub (AI Credits)`,
            intro: `You're in Kai Hub. I can help with AI credits, usage, top-ups, auto-recharge, feature toggles, and caps.`,
            chips: [`Top up AI credits`, `What's using my credits?`, `Set up auto-recharge`, `Add a usage cap`],
            articles: [{
                title: `Caps, employee reserve & low-balance alerts`,
                url: `/kai-hub/caps-reserve-and-alerts.html`
            }, {
                title: `Control AI features & execution modes`,
                url: `/kai-hub/ai-features-and-modes.html`
            }, {
                title: `Kai Hub: your AI credit wallet`,
                url: `/kai-hub/overview.html`
            }, {
                title: `Top up credits & set auto-recharge`,
                url: `/kai-hub/top-up-and-auto-recharge.html`
            }, {
                title: `Understand credits, modes & usage metering`,
                url: `/kai-hub/credits-and-usage.html`
            }]
        },
        learn: {
            label: `Learn`,
            intro: `You're in Learn. I can help you create courses, import the starter library, and build learning journeys for your team.`,
            chips: [`Create a course with Kai`, `Import the starter library`, `Build a learning journey`, `What is Learn?`],
            articles: [{
                title: `Assign learning: rules, manual assign, reminders (admin)`,
                url: `/learn/assign-learning-rules-and-reminders.html`
            }, {
                title: `Build learning journeys (admin)`,
                url: `/learn/build-learning-journeys.html`
            }, {
                title: `Create courses with Kai or the course builder, and import the starter library (admin)`,
                url: `/learn/create-courses-and-starter-library.html`
            }, {
                title: `Learn analytics and settings (admin)`,
                url: `/learn/analytics-and-settings.html`
            }, {
                title: `Learn: overview`,
                url: `/learn/overview.html`
            }, {
                title: `Skills and role requirements (admin)`,
                url: `/learn/skills-and-role-requirements.html`
            }, {
                title: `Take a course, pass the quiz and view your certificate (employee)`,
                url: `/learn/take-a-course-and-get-a-certificate.html`
            }, {
                title: `Team learning and skill gaps (manager)`,
                url: `/learn/team-learning-and-skill-gaps.html`
            }, {
                title: `Your learning home: Explore, My Journeys, Calendar, Me (employee)`,
                url: `/learn/your-learning-home.html`
            }]
        },
        leave: {
            label: `Leave`,
            intro: `You're in Leave. I can help you apply, configure rules/accruals, or find the holiday list.`,
            chips: [`Apply for leave`, `Configure a leave rule`, `Carry-forward & encashment`, `Where's the holiday list?`],
            articles: [{
                title: `Apply for leave`,
                url: `/leave/apply-for-leave.html`
            }, {
                title: `Configure leave rules (types, accrual, carry-forward)`,
                url: `/leave/configure-leave-rules.html`
            }, {
                title: `Holiday Calendar overview`,
                url: `/leave/holidays-and-holiday-list.html`
            }]
        },
        loans: {
            label: `Loans & Advances`,
            intro: `You're in Loans & Advances. I can help you apply for a loan, approve requests, record a disbursement, or reconcile loan deductions with payroll.`,
            chips: [`Apply for a loan`, `Approve a loan request`, `Record a direct transfer`, `Download my loan statement`],
            articles: [{
                title: `Approve loan requests (manager)`,
                url: `/loans/approve-loan-requests.html`
            }, {
                title: `Check your eligibility, simulate and apply for a loan (employee)`,
                url: `/loans/apply-for-a-loan.html`
            }, {
                title: `Disbursements: record a direct transfer (loans admin)`,
                url: `/loans/record-a-direct-transfer.html`
            }, {
                title: `Loan Products and Policy (admin)`,
                url: `/loans/products-and-policy.html`
            }, {
                title: `Loans & Advances: overview`,
                url: `/loans/overview.html`
            }, {
                title: `My Loans and Statements: track a loan, accept the offer, download a statement (employee)`,
                url: `/loans/my-loans-and-statements.html`
            }, {
                title: `Reconcile payroll with loans (admin or finance)`,
                url: `/loans/reconcile-payroll.html`
            }, {
                title: `Registry & Ledger: record receipts and force-close a loan (admin)`,
                url: `/loans/registry-and-ledger.html`
            }]
        },
        login: {
            label: `Login & Access`,
            intro: `You're in Login & Access. I can help with passwords, OTP, and activation.`,
            chips: [`OTP not received`, `Reset my password`, `Resend activation link`],
            articles: [{
                title: `Login & account access (password, OTP, activation)`,
                url: `/login/login-and-access.html`
            }]
        },
        "mobile-app": {
            label: `Mobile App`,
            intro: `You're in the Kredily mobile app. I can help you sign in, clock in, apply leave, approve requests, or find your payslip.`,
            chips: [`Install and sign in`, `Clock in on mobile`, `Where's my payslip?`, `Approve requests on mobile`],
            articles: [{
                title: `Add employees from the app`,
                url: `/mobile-app/add-employees-from-the-app.html`
            }, {
                title: `Apply for leave on the Kredily app`,
                url: `/mobile-app/leave-and-payslip-on-mobile.html`
            }, {
                title: `Approve requests on the mobile app`,
                url: `/mobile-app/approve-requests-on-mobile.html`
            }, {
                title: `Clock in and clock out on the Kredily app`,
                url: `/mobile-app/clock-in-on-mobile.html`
            }, {
                title: `Create your company and activate an invite on the mobile app`,
                url: `/mobile-app/sign-up-your-company-on-the-app.html`
            }, {
                title: `Delete your account from the mobile app`,
                url: `/mobile-app/delete-your-account.html`
            }, {
                title: `Find a colleague and check your profile on the app`,
                url: `/mobile-app/find-a-colleague-and-check-your-profile.html`
            }, {
                title: `I can't clock in on the Kredily app`,
                url: `/mobile-app/cant-clock-in-on-the-app.html`
            }, {
                title: `Live tracking on the mobile app: consent, your field day and the team view`,
                url: `/mobile-app/live-tracking-on-mobile.html`
            }, {
                title: `Location, auto clock-in and background tracking on the app`,
                url: `/mobile-app/location-and-background-tracking.html`
            }, {
                title: `Log time and submit your timesheet on the mobile app`,
                url: `/mobile-app/timesheet-on-mobile.html`
            }, {
                title: `Notifications and shift reminders on the mobile app`,
                url: `/mobile-app/notifications.html`
            }, {
                title: `See your attendance and request a correction on the app`,
                url: `/mobile-app/see-attendance-and-request-regularization.html`
            }, {
                title: `Set up face attendance on the mobile app`,
                url: `/mobile-app/set-up-face-attendance-on-mobile.html`
            }, {
                title: `Sign in to the Kredily app`,
                url: `/mobile-app/install-and-login.html`
            }, {
                title: `Submit and track expense claims on the mobile app`,
                url: `/mobile-app/expense-claims-on-mobile.html`
            }, {
                title: `View company holidays and your ID card on the mobile app`,
                url: `/mobile-app/holidays-and-id-card-on-mobile.html`
            }, {
                title: `View your payslips and salary structure on the app`,
                url: `/mobile-app/payslip-and-salary-on-mobile.html`
            }]
        },
        notifications: {
            label: `Notifications`,
            intro: `You're in Notifications. I can help you use the bell and the Notification Centre to find, read and clear what needs your attention.`,
            chips: [`Where is the Notification Centre?`, `Mark notifications as read`, `Find an old notification`, `What triggers a notification?`],
            articles: [{
                title: `Notifications: the bell and the Notification Centre`,
                url: `/notifications/bell-and-notification-centre.html`
            }]
        },
        payroll: {
            label: `Payroll`,
            intro: `You're in Payroll. I can walk you through a run, payslips, salary structure, or tax.`,
            chips: [`How do I run payroll?`, `Download a payslip`, `Fix a wrong salary`, `Old vs new tax regime`],
            articles: [{
                title: `Download a payslip`,
                url: `/payroll/download-payslip.html`
            }, {
                title: `Revise salary & handle arrears`,
                url: `/payroll/salary-revision-and-arrears.html`
            }, {
                title: `Run payroll, step by step`,
                url: `/payroll/run-payroll.html`
            }, {
                title: `Salary structure & components`,
                url: `/payroll/salary-structure-and-components.html`
            }, {
                title: `Tax declarations, tax scheme & income-tax override`,
                url: `/payroll/tax-declaration-and-regime.html`
            }]
        },
        peoplexp: {
            label: `PeopleXP`,
            intro: `You're in PeopleXP. I can help with the feed, giving recognition, your points wallet and rewards, or engagement insights.`,
            chips: [`Give recognition`, `Check my points wallet`, `See the leaderboard`, `How does the daily pulse work?`],
            articles: [{
                title: `Engagement and culture insights`,
                url: `/peoplexp/engagement-and-culture-insights.html`
            }, {
                title: `Give and receive recognition`,
                url: `/peoplexp/give-and-receive-recognition.html`
            }, {
                title: `Leaderboard and the daily pulse`,
                url: `/peoplexp/leaderboard-and-daily-pulse.html`
            }, {
                title: `Manage badges and recognition settings`,
                url: `/peoplexp/manage-badges-and-approvals.html`
            }, {
                title: `The social feed and announcements`,
                url: `/peoplexp/social-feed-and-announcements.html`
            }, {
                title: `What is PeopleXP?`,
                url: `/peoplexp/what-is-peoplexp.html`
            }, {
                title: `Your points wallet and gift vouchers`,
                url: `/peoplexp/points-wallet-and-reward-store.html`
            }]
        },
        performance: {
            label: `Performance`,
            intro: `You're in Performance. I can help with review cycles, goals/OKRs, self and manager reviews, and ratings.`,
            chips: [`Start a review cycle`, `Set goals / OKRs`, `How does 360 feedback work?`, `Calibration & ratings`],
            articles: [{
                title: `360-degree feedback`,
                url: `/performance/360-feedback.html`
            }, {
                title: `Calibration and final ratings`,
                url: `/performance/calibration-and-ratings.html`
            }, {
                title: `Complete a self-review and manager review`,
                url: `/performance/self-and-manager-review.html`
            }, {
                title: `Set goals and track OKRs`,
                url: `/performance/goals-and-okrs.html`
            }, {
                title: `Set up and run a performance review cycle`,
                url: `/performance/review-cycles.html`
            }]
        },
        recruitment: {
            label: `Hiring OS`,
            intro: `You're in Hiring OS. I can help you post a job, manage the candidate pipeline, schedule interviews, or make an offer.`,
            chips: [`Create a job`, `Move a candidate to the next stage`, `Schedule an interview`, `Make an offer`],
            articles: [{
                title: `Add candidates to a job`,
                url: `/recruitment/add-candidates.html`
            }, {
                title: `Capture interview feedback (scorecards)`,
                url: `/recruitment/interview-feedback-scorecards.html`
            }, {
                title: `Create and publish a job`,
                url: `/recruitment/create-a-job.html`
            }, {
                title: `Hiring OS for managers: requisitions, candidates and approvals`,
                url: `/recruitment/hiring-for-managers.html`
            }, {
                title: `Hiring OS: set up your hiring team`,
                url: `/recruitment/set-up-your-hiring-team.html`
            }, {
                title: `Make an offer`,
                url: `/recruitment/make-an-offer.html`
            }, {
                title: `Manage the hiring pipeline`,
                url: `/recruitment/manage-the-pipeline.html`
            }, {
                title: `Schedule interviews`,
                url: `/recruitment/schedule-interviews.html`
            }, {
                title: `Set up hiring approvals`,
                url: `/recruitment/set-up-hiring-approvals.html`
            }]
        },
        reports: {
            label: `Reports`,
            intro: `You're in Reports. I can help you export the pay register, attendance, or salary data.`,
            chips: [`Export the pay register`, `Download attendance report`, `Export salary in bulk`],
            articles: [{
                title: `Export reports (pay register, attendance, salary)`,
                url: `/reports/export-reports.html`
            }]
        },
        statutory: {
            label: `Statutory settings (PF, ESI, PT, TDS)`,
            intro: `You're in Statutory settings. I can help configure PF, ESI and Professional Tax, and explain TDS and Form 16.`,
            chips: [`Configure PF & ESI`, `Set up Professional Tax`, `PT not deducting`, `Generate Form 16`],
            articles: [{
                title: `Configure ESI`,
                url: `/statutory/esi-configuration.html`
            }, {
                title: `Configure PF, ESI & Professional Tax`,
                url: `/statutory/configure-pf-esi-pt.html`
            }, {
                title: `TDS and Form 16`,
                url: `/statutory/tds-and-form-16.html`
            }]
        },
        subscription: {
            label: `Subscription & Billing`,
            intro: `You're in Subscription & Billing. I can help with your plan, seats, add-ons, checkout, invoices, or accepting a proposal.`,
            chips: [`Upgrade my plan`, `Add an add-on`, `Buy more seats`, `Download an invoice`],
            articles: [{
                title: `Buy add-ons and start free trials`,
                url: `/subscription/add-ons-store.html`
            }, {
                title: `Cart, estimate, checkout & payment`,
                url: `/subscription/cart-checkout-and-payment.html`
            }, {
                title: `Invoices & billing history`,
                url: `/subscription/invoices-and-billing-history.html`
            }, {
                title: `Subscription & Billing: the Billing OS`,
                url: `/subscription/overview.html`
            }, {
                title: `Your plan, seats & renewal`,
                url: `/subscription/plans-seats-and-renewal.html`
            }]
        },
        timesheet: {
            label: `Timesheet`,
            intro: `You're in Timesheet. I can help you log your hours, submit a timesheet for approval, or review your team's timesheets.`,
            chips: [`Fill in my timesheet`, `Submit a timesheet for approval`, `Approve my team's timesheets`, `Set up projects and tasks`],
            articles: [{
                title: `Approve time logs (manager and admin)`,
                url: `/timesheet/approve-time-logs.html`
            }, {
                title: `Finance and invoices (admin)`,
                url: `/timesheet/finance-and-invoices.html`
            }, {
                title: `Log your time and submit your week (employee)`,
                url: `/timesheet/log-time-and-submit-your-week.html`
            }, {
                title: `Timesheet reports`,
                url: `/timesheet/timesheet-reports.html`
            }, {
                title: `Timesheet settings (admin)`,
                url: `/timesheet/timesheet-settings.html`
            }, {
                title: `Timesheet: overview, roles and seats`,
                url: `/timesheet/overview.html`
            }, {
                title: `Workspace: members, clients, projects and tasks (admin)`,
                url: `/timesheet/workspace-members-clients-projects-tasks.html`
            }]
        },
        "workforce-intelligence": {
            label: `Workforce Intelligence`,
            intro: `You're in Workforce Intelligence. Ask about attrition, flight risk, cost or headcount, or export a board-ready report.`,
            chips: [`Why is attrition rising?`, `Who is at flight risk?`, `What is driving cost per head?`, `Export a board deck`],
            articles: [{
                title: `Ask Workforce Copilot a question`,
                url: `/workforce-intelligence/ask-copilot.html`
            }, {
                title: `Export board-ready reports`,
                url: `/workforce-intelligence/export-and-schedule.html`
            }, {
                title: `Filter the board and read the analytics`,
                url: `/workforce-intelligence/analytics-and-filters.html`
            }, {
                title: `Flight-risk scores and early-warning signals`,
                url: `/workforce-intelligence/flight-risk-and-signals.html`
            }, {
                title: `Workforce Intelligence: your analytics cockpit`,
                url: `/workforce-intelligence/overview.html`
            }]
        },
        _default: {
            label: `Help Center`,
            intro: `I'm Kai, your Kredily assistant. Ask me anything about payroll, attendance, leave, onboarding or compliance — I answer from the help center.`,
            chips: [`How do I run payroll?`, `Apply for leave`, `Make an employee inactive`, `Can't clock in`],
            articles: [{
                title: `Download a payslip`,
                url: `/payroll/download-payslip.html`
            }, {
                title: `Biometric attendance & device sync`,
                url: `/attendance/biometric-devices.html`
            }, {
                title: `Apply for leave`,
                url: `/leave/apply-for-leave.html`
            }, {
                title: `Add employees and invite them to Kredily`,
                url: `/employee/add-and-invite-employees.html`
            }]
        }
    },
    Qt = `https://kredily.com/support`,
    $t = /(^|\/)(\.|%2e){2}(\/|$)/i;

function en(e) {
    return typeof e != `string` || !e.startsWith(`/`) || e.startsWith(`//`) || $t.test(e.split(/[?#]/)[0].replace(/\\/g, `/`)) ? null : `${Qt}${e}`
}
var tn = Zt,
    nn = {
        attendance: `attendance`,
        "company-profile": `company`,
        directory: `employee`,
        people: `employee`,
        "my-profile": `employee`,
        onboarding: `employee`,
        expense: `expense`,
        partner: `partner`,
        hiring: `recruitment`,
        kaihub: `kai-hub`,
        leave: `leave`,
        letters: `documents`,
        payroll: `payroll`,
        peoplexp: `peoplexp`,
        pms: `performance`,
        reports: `reports`,
        settings: `admin`,
        statutory: `statutory`,
        subscription: `subscription`,
        verification: `bgv`,
        wi: `workforce-intelligence`
    };

function rn(e) {
    return nn[e.replace(/^\/+/, ``).split(/[?#]/)[0].split(`/`)[0] ? ? ``] ? ? `_default`
}
var an = new Set([`payroll`, `attendance`, `leave`, `employee`, `admin`, `reports`, `documents`, `statutory`, `integrations`, `login`, `onboarding`]);

function on(e) {
    if ((e.replace(/^\/+/, ``).split(/[?#]/)[0].split(`/`)[0] ? ? ``) === `onboarding`) return `onboarding`;
    let t = rn(e);
    return an.has(t) ? t : null
}
var sn = {
    onboarding: [`Help me import employees from GreytHR`, `Help me set up payroll`, `What’s left in my setup?`]
};

function cn(e = !0) {
    let t = a({
            select: e => e.location.pathname
        }),
        [n, r] = (0, G.useState)(tn);
    (0, G.useEffect)(() => {
        if (!e) return;
        let t = !0,
            n = e => {
                t && e && typeof e == `object` && r(e)
            };
        return fetch(`/ai/support/context/`, {
            credentials: `same-origin`
        }).then(e => e.ok ? e.json() : Promise.reject(Error(`unavailable`))).then(n).catch(() => fetch(`${Qt}/support-context.json`, {
            cache: `force-cache`
        }).then(e => e.ok ? e.json() : null).then(n).catch(() => {})), () => {
            t = !1
        }
    }, [e]);
    let i = rn(t),
        o = n[i] ? ? tn[i] ? ? n._default ? ? tn._default,
        s = sn[t.replace(/^\/+/, ``).split(`/`)[0] ? ? ``],
        c = s ? { ...o,
            chips: s
        } : o;
    return {
        module: i === `partner` ? { ...c,
            articles: c.articles.filter(e => e.url.startsWith(`/partner/`))
        } : c,
        allUrl: `${Qt}/`
    }
}
var ln = d(() => ({
        agentTyping: !1,
        typingName: null
    })),
    q = null;

function un() {
    let {
        conversationId: e,
        humanHandling: t
    } = k.getState();
    if (!e || !t) return;
    let n = Date.now();
    q ? .id === e && n - q.at < 3e3 || (q = {
        id: e,
        at: n
    }, l(`/ai/conversations/${e}/typing/`, {
        method: `POST`
    }).catch(() => {}))
}

function dn(e, t) {
    l(`/ai/conversations/${e}/read/`, {
        method: `POST`,
        body: JSON.stringify({
            seq: t
        })
    }).catch(() => {})
}
var fn = 4e3,
    pn = new Set([`waiting_for_agent`, `in_progress`]);

function mn(e) {
    return e.reduce((e, t) => typeof t.seq == `number` && t.seq > e ? t.seq : e, 0)
}

function hn(e, t) {
    let n = [];
    for (let r of e)
        if (!t.has(r.seq)) {
            if (r.msg_type === `system_event`) {
                let e = r.meta ? .kind ? ? ``,
                    t = L(r.actor_name),
                    i = oe(e, r.content, r.meta ? .note, t);
                if (!i) continue;
                n.push({
                    id: `live-${r.seq}`,
                    role: `assistant`,
                    content: i,
                    seq: r.seq,
                    system: !0,
                    eventKind: e,
                    ...t ? {
                        agentName: t
                    } : {}
                });
                continue
            }
            if (r.role === `assistant` && r.msg_type === `chat` && r.author_participant_id) {
                let e = L(r.author_name);
                n.push({
                    id: `live-${r.seq}`,
                    role: `assistant`,
                    content: r.content ? ? ``,
                    seq: r.seq,
                    agent: !0,
                    ...e ? {
                        agentName: e
                    } : {}
                })
            }
        }
    return n
}

function gn(e) {
    for (let t of e) {
        let e = t && typeof t == `object` ? L(t.name) : void 0;
        if (e) return e
    }
    return null
}

function _n() {
    let e = k(e => e.conversationId),
        t = k(e => e.threadKey),
        n = k(e => e.streaming),
        r = k(e => e.humanHandling),
        i = (0, G.useRef)(null);
    (0, G.useEffect)(() => {
        if (!e || n || r) return;
        let a = `${t}|${e}`;
        if (i.current === a) return;
        i.current = a;
        let o = !1;
        return l(`/ai/conversations/${e}/poll/?since=${mn(k.getState().messages)}&mode=workflow`).then(e => {
            let n = e ? .lifecycle;
            !o && n && pn.has(n) && k.getState().threadKey === t && k.setState({
                humanHandling: !0
            })
        }).catch(() => {}), () => {
            o = !0
        }
    }, [e, t, n, r]);
    let a = (0, G.useRef)(null);
    (0, G.useEffect)(() => {
        if (!e || !r || n) return;
        let i = t;
        a.current ? .thread !== i && (a.current = {
            thread: i,
            seq: mn(k.getState().messages)
        });
        let o = !1,
            s, c = 0,
            u = async () => {
                if (o || k.getState().threadKey !== i || !a.current) return;
                let t = a.current.seq;
                try {
                    let n = await l(`/ai/conversations/${e}/poll/?since=${t}`),
                        r = k.getState();
                    if (o || r.threadKey !== i) return;
                    let s = n ? .messages ? ? [],
                        u = hn(s, new Set(r.messages.map(e => e.seq).filter(e => typeof e == `number`))),
                        d = s.reduce((e, t) => t.seq > e ? t.seq : e, t);
                    a.current ? .thread === i && (a.current.seq = d);
                    let f = Array.isArray(n ? .presence ? .typing) ? n.presence.typing : [];
                    ln.setState({
                        agentTyping: f.length > 0,
                        typingName: gn(f)
                    }), d > c && document.visibilityState !== `hidden` && (c = d, dn(e, d));
                    let p = !!n ? .lifecycle && !pn.has(n.lifecycle);
                    if ((u.length || p) && k.setState({ ...u.length ? {
                                messages: [...r.messages, ...u]
                            } : {},
                            ...p ? {
                                humanHandling: !1
                            } : {}
                        }), p) return
                } catch {}
                o || (s = setTimeout(u, fn))
            };
        return s = setTimeout(u, fn), () => {
            o = !0, s && clearTimeout(s), ln.setState({
                agentTyping: !1,
                typingName: null
            })
        }
    }, [e, t, r, n])
}
var J = n();

function vn() {
    let e = k(e => e.humanHandling),
        t = k(e => ae(e.messages));
    return !e || !t ? null : (0, J.jsxs)(`span`, {
        "data-testid": `cp-head-agent`,
        title: `Chatting with ${t} · ${te}`,
        style: {
            fontSize: 11.5,
            fontWeight: 500,
            color: `var(--wmut)`,
            minWidth: 0,
            overflow: `hidden`,
            textOverflow: `ellipsis`,
            whiteSpace: `nowrap`
        },
        children: [`Chatting with `, t, ` · `, te]
    })
}

function yn() {
    let e = _e(),
        t = pe(),
        n = e.data !== void 0,
        r = e.data ? .auto_navigate ? ? !0;
    return (0, J.jsxs)(`button`, {
        type: `button`,
        className: `cp-set-row${n&&r?` is-active`:``}`,
        title: n ? `Kai can navigate for me — ${r?`on`:`off`}` : `Kai can navigate for me`,
        "aria-label": `Kai can navigate for me`,
        "aria-pressed": n ? r : void 0,
        disabled: !n || t.isPending,
        onClick: () => t.mutate({
            auto_navigate: !r
        }),
        children: [(0, J.jsxs)(`span`, {
            className: `cp-set-text`,
            children: [(0, J.jsx)(`span`, {
                className: `cp-set-name`,
                children: `Kai can navigate for me`
            }), (0, J.jsx)(`span`, {
                className: `cp-set-sub`,
                children: `Open the screen an answer refers to, automatically`
            })]
        }), (0, J.jsx)(`span`, {
            className: `cp-set-switch`,
            "aria-hidden": `true`,
            children: (0, J.jsx)(`span`, {
                className: `cp-set-knob`
            })
        })]
    })
}
var bn = 4,
    xn = 8e3,
    Sn = 0,
    Y = {
        text: ``,
        focused: !1
    },
    Cn = null,
    wn = `kai:draft-seeded`;

function Tn(e) {
    let t = Cn !== null && Y.text === Cn;
    Y.text.trim() !== `` && !t || (Y.text = e, Cn = e, window.dispatchEvent(new Event(wn)))
}

function En() {
    Cn !== null && Y.text === Cn && (Y.text = ``, window.dispatchEvent(new Event(wn))), Cn = null
}
var Dn = (0, G.forwardRef)(function({
    onSend: e,
    busy: t,
    conversationId: n,
    threadKey: r,
    onUpload: i,
    onConversation: a
}, o) {
    let [s, c] = (0, G.useState)(() => Y.text), l = e => {
        Y.text = e, Cn = null, c(e)
    }, u = (0, G.useRef)(null);
    (0, G.useEffect)(() => {
        let e = () => c(Y.text);
        return window.addEventListener(wn, e), () => window.removeEventListener(wn, e)
    }, []), (0, G.useEffect)(() => (console.info(`[kai composer] mount`, {
        threadKey: r,
        restored: Y.text.length,
        refocus: Y.focused
    }), Y.focused && u.current ? .focus(), () => console.info(`[kai composer] unmount`, {
        threadKey: r,
        chars: Y.text.length
    })), []);
    let [d, f] = (0, G.useState)([]), p = (0, G.useRef)(null), m = (0, G.useRef)(n), h = (0, G.useRef)(n), g = (0, G.useRef)(0), _ = (0, G.useRef)(!1), v = (0, G.useRef)(r);
    r !== v.current && (v.current = r, m.current = n, g.current += 1, _.current = !0), n !== h.current && (h.current = n, m.current !== n && (m.current = n, g.current += 1, _.current = !0)), (0, G.useEffect)(() => {
        _.current && (_.current = !1, f(e => (e.forEach(e => e.preview && URL.revokeObjectURL(e.preview)), e.length ? [] : e)))
    }, [n, r]);
    let y = (0, G.useRef)(Promise.resolve()),
        b = (s.trim() || d.some(e => e.uploaded)) && !t,
        x = () => {
            let n = s.trim();
            if (!n && d.length === 0 || t) {
                t && console.info(`[kai composer] Enter ignored — Kai is still answering`);
                return
            }
            let r = d.filter(e => e.uploaded),
                i = r.map(e => e.uploaded.attachment_id),
                a = r.length && r.every(e => e.kind === `image`) ? `(image)` : `(file)`;
            e(n || a, i), l(``), d.forEach(e => e.preview && URL.revokeObjectURL(e.preview)), f([])
        },
        S = async e => {
            if (!e || !i) return;
            let t = Array.from(e),
                n = [];
            for (let e = 0; e < t.length && d.length + n.length < bn; e++) {
                let r = t[e],
                    i = Ze(r),
                    a = Ye(r);
                n.push({
                    file: r,
                    kind: a,
                    preview: a === `image` && !i ? URL.createObjectURL(r) : ``,
                    key: `f${++Sn}`,
                    error: i ? ? void 0,
                    uploading: !i
                })
            }
            f(e => [...e, ...n]);
            let r = g.current,
                o = async () => {
                    for (let e of n)
                        if (!e.error) {
                            if (r !== g.current) break;
                            try {
                                let t = await i(e.file, m.current);
                                if (r !== g.current) continue;
                                t.conversation_id && t.conversation_id !== m.current && (m.current = t.conversation_id, a ? .(t.conversation_id)), f(n => n.map(n => n.file === e.file ? { ...n,
                                    uploaded: t,
                                    uploading: !1
                                } : n))
                            } catch (t) {
                                f(n => n.map(n => n.file === e.file ? { ...n,
                                    error: t instanceof Error ? t.message : `Upload failed`,
                                    uploading: !1
                                } : n))
                            }
                        }
                },
                s = y.current.then(o, o);
            y.current = s, await s
        };
    (0, G.useImperativeHandle)(o, () => ({
        addFiles: e => void S(e)
    }));
    let C = e => {
        f(t => {
            let n = t.find(t => t.file === e);
            return n ? .preview && URL.revokeObjectURL(n.preview), t.filter(t => t.file !== e)
        })
    };
    return (0, J.jsxs)(`div`, {
        className: `cp-composer`,
        children: [d.length > 0 && (0, J.jsx)(`div`, {
            className: `cp-staged`,
            children: d.map(e => e.preview ? (0, J.jsxs)(`div`, {
                className: `cp-thumb${e.error?` cp-thumb-err`:``}`,
                children: [(0, J.jsx)(`img`, {
                    src: e.preview,
                    alt: e.file.name
                }), e.uploading && (0, J.jsx)(`span`, {
                    className: `cp-thumb-spin`
                }), e.error && (0, J.jsx)(`span`, {
                    className: `cp-thumb-badge`,
                    title: e.error,
                    children: `!`
                }), (0, J.jsx)(`button`, {
                    type: `button`,
                    className: `cp-thumb-rm`,
                    "aria-label": `Remove ${e.file.name}`,
                    onClick: () => C(e.file),
                    children: `×`
                })]
            }, e.key) : (0, J.jsxs)(`div`, {
                className: `cp-filechip${e.error?` cp-filechip-err`:``}${e.uploading?` cp-filechip-up`:``}`,
                "data-kind": e.kind ? ? `unknown`,
                "data-testid": `cp-filechip`,
                title: e.error ? ? `${e.file.name} · ${Fe(e.file.size)}`,
                children: [(0, J.jsx)(`span`, {
                    className: `cp-filechip-ic`,
                    "aria-hidden": `true`,
                    children: e.kind ? Ie[e.kind].icon : `⚠`
                }), (0, J.jsx)(`span`, {
                    className: `cp-filechip-name`,
                    children: e.file.name
                }), (0, J.jsx)(`span`, {
                    className: `cp-filechip-meta`,
                    children: e.error ? e.error : e.uploading ? `Uploading…` : Fe(e.file.size)
                }), (0, J.jsx)(`button`, {
                    type: `button`,
                    className: `cp-filechip-rm`,
                    "aria-label": `Remove ${e.file.name}`,
                    onClick: () => C(e.file),
                    children: `×`
                })]
            }, e.key))
        }), (0, J.jsxs)(`div`, {
            className: `cp-composer-row`,
            children: [(0, J.jsx)(`input`, {
                ref: p,
                type: `file`,
                accept: je,
                multiple: !0,
                hidden: !0,
                onChange: e => {
                    S(e.target.files), e.target.value = ``
                }
            }), (0, J.jsx)(`button`, {
                type: `button`,
                className: `cp-attach`,
                disabled: t || !i || d.length >= bn,
                title: `Attach a file (image, spreadsheet or document)`,
                "aria-label": `Attach a file`,
                onClick: () => p.current ? .click(),
                children: (0, J.jsx)(`svg`, {
                    viewBox: `0 0 20 20`,
                    width: `18`,
                    height: `18`,
                    fill: `none`,
                    stroke: `currentColor`,
                    strokeWidth: `1.8`,
                    children: (0, J.jsx)(`path`, {
                        d: `M14.5 10.5l-5 5a3.5 3.5 0 01-5-5l6-6a2 2 0 013 3l-5.5 5.5a.5.5 0 01-1-1L12 7`
                    })
                })
            }), (0, J.jsx)(`textarea`, {
                ref: u,
                onFocus: () => {
                    Y.focused = !0
                },
                onBlur: () => {
                    u.current ? .isConnected && (Y.focused = !1)
                },
                className: `cp-input`,
                rows: 1,
                maxLength: xn,
                placeholder: `Ask about leave, attendance, payroll…`,
                value: s,
                disabled: t,
                onChange: e => {
                    l(e.target.value), un()
                },
                onKeyDown: e => {
                    e.key === `Enter` && !e.shiftKey && (e.preventDefault(), x())
                },
                onPaste: e => {
                    let t = e.clipboardData ? .items;
                    if (!t) return;
                    let n = [];
                    for (let e of t)
                        if (e.type.startsWith(`image/`)) {
                            let t = e.getAsFile();
                            t && n.push(t)
                        }
                    n.length > 0 && S(n)
                }
            }), (0, J.jsx)(`button`, {
                type: `button`,
                className: `cp-send`,
                disabled: !b,
                onClick: x,
                "aria-label": `Send`,
                children: t ? (0, J.jsx)(`span`, {
                    className: `cp-send-dot`
                }) : (0, J.jsx)(`svg`, {
                    viewBox: `0 0 20 20`,
                    width: `18`,
                    height: `18`,
                    fill: `none`,
                    stroke: `currentColor`,
                    strokeWidth: `1.8`,
                    children: (0, J.jsx)(`path`, {
                        d: `M3 10l14-6-6 14-2-6-6-2z`
                    })
                })
            })]
        }), s.length >= 8e3 * .9 && (0, J.jsxs)(`div`, {
            "data-testid": `cp-count`,
            style: {
                fontSize: 11,
                textAlign: `right`,
                color: `var(--wmut)`,
                marginTop: 4
            },
            children: [s.length.toLocaleString(), ` / `, 8e3.toLocaleString()]
        })]
    })
});

function On({
    pathname: e
}) {
    let t = k(e => e.narrow),
        n = k(e => e.placementChoice),
        r = k(e => e.setPlacementChoice),
        i = Bt({
            narrow: t,
            placementChoice: n
        }, e) === `dock`;
    return (0, J.jsxs)(`button`, {
        type: `button`,
        className: `cp-set-row${i?` is-active`:``}`,
        title: t ? `Dock Kai to the side — needs a wider window` : `Dock Kai to the side — ${i?`on`:`off`}`,
        "aria-label": `Dock Kai to the side`,
        "aria-pressed": t ? void 0 : i,
        disabled: t,
        onClick: () => r(i ? `overlay` : `dock`),
        children: [(0, J.jsxs)(`span`, {
            className: `cp-set-text`,
            children: [(0, J.jsx)(`span`, {
                className: `cp-set-name`,
                children: `Dock Kai to the side`
            }), (0, J.jsx)(`span`, {
                className: `cp-set-sub`,
                children: `Keep the screen visible beside the chat`
            })]
        }), (0, J.jsx)(`span`, {
            className: `cp-set-switch`,
            "aria-hidden": `true`,
            children: (0, J.jsx)(`span`, {
                className: `cp-set-knob`
            })
        })]
    })
}

function kn() {
    let e = ln(e => e.agentTyping),
        t = ln(e => e.typingName),
        n = k(e => e.humanHandling);
    return !e || !n ? null : (0, J.jsx)(`div`, {
        "data-testid": `cp-agent-typing`,
        role: `status`,
        "aria-live": `polite`,
        style: {
            margin: `0 14px 6px`,
            fontSize: 12,
            fontStyle: `italic`,
            color: `var(--wmut)`
        },
        children: t ? `${t} is typing…` : `Support agent is typing…`
    })
}
var An = {
        waiting_for_agent: `Waiting for an agent`,
        in_progress: `With a support agent`,
        resolved: `Resolved by support`,
        closed: `Closed by support`
    },
    jn = new Set([`waiting_for_agent`, `in_progress`]);

function X(e) {
    return e && An[e] || null
}

function Mn({
    onResume: e
}) {
    let t = Lt(!0).data ? .find(e => !!e.lifecycle && jn.has(e.lifecycle));
    return t ? (0, J.jsxs)(`div`, {
        className: `cp-human-resume`,
        role: `status`,
        "aria-label": `Open support chat`,
        children: [(0, J.jsxs)(`span`, {
            className: `cp-human-resume-t`,
            children: [t.lifecycle === `in_progress` ? `You're chatting with a support agent` : `Your support chat is waiting for an agent`, (0, J.jsx)(`span`, {
                className: `cp-human-resume-s`,
                children: t.title || `Untitled conversation`
            })]
        }), (0, J.jsx)(`button`, {
            type: `button`,
            className: `cp-human-resume-btn`,
            onClick: () => e(t.id),
            children: `Resume`
        })]
    }) : null
}

function Nn(e, t) {
    let n = e ? .matchRoutes;
    if (typeof n != `function` || !t.startsWith(`/`) || t.startsWith(`//`)) return !1;
    let [r, i = ``] = t.split(`?`);
    try {
        return n.call(e, r, Object.fromEntries(new URLSearchParams(i))).length > 1
    } catch {
        return !1
    }
}
var Pn = 1500;

function Fn(e) {
    let t = r(),
        n = (0, G.useRef)(!1),
        i = (0, G.useRef)(new Map);
    return (0, G.useCallback)(r => {
        if (n.current) return;
        if (r.drill && e) {
            e(r.drill, r);
            return
        }
        let a = W(r.target ? ? void 0);
        if (a) {
            if (r.new_tab) {
                let e = performance.now();
                if (e - (i.current.get(a) ? ? -1 / 0) < Pn) return;
                i.current.set(a, e), window.open(a, `_blank`, `noopener,noreferrer`);
                return
            }
            if (Nn(t, a)) {
                let e = performance.now();
                if (e - (i.current.get(a) ? ? -1 / 0) < Pn) return;
                i.current.set(a, e), t.history.push(a)
            } else n.current = !0, window.location.assign(a)
        }
    }, [t, e])
}

function In(e) {
    let {
        formatTime: t
    } = p();
    if (!e) return null;
    let n = new Date(e);
    return Number.isNaN(n.getTime()) ? null : t(n) || null
}

function Ln(e) {
    return e.replace(/_/g, ` `)
}

function Rn(e) {
    let {
        step_index: t,
        step_total: n,
        state: r
    } = e, i = r ? Ln(r) : ``;
    if (typeof t == `number` && typeof n == `number` && n > 0 && t >= 0 && t < n) {
        let r = typeof e.step_label == `string` && e.step_label.trim() ? e.step_label.trim() : ``;
        return [`Step ${t+1} of ${n}`, r, i].filter(Boolean).join(` · `)
    }
    return i
}

function zn({
    message: e,
    freshness: t,
    chips: n,
    onChip: r
}) {
    let i = In(t);
    return (0, J.jsxs)(`div`, {
        className: `sp-ai-block`,
        children: [(0, J.jsxs)(`div`, {
            className: `sp-ai-row`,
            children: [(0, J.jsx)(`div`, {
                className: `sp-ai-dot`,
                "aria-hidden": `true`,
                children: `✦`
            }), (0, J.jsx)(`div`, {
                className: `sp-ai-msg`,
                children: e
            })]
        }), n.length > 0 && (0, J.jsx)(`div`, {
            className: `sp-ai-chips`,
            children: n.map(e => (0, J.jsx)(`button`, {
                type: `button`,
                className: `sp-ai-chip`,
                onClick: () => r(e),
                children: e
            }, e))
        }), i && (0, J.jsxs)(`div`, {
            className: `sp-fresh`,
            children: [`Computed from your data · as of `, i]
        })]
    })
}

function Bn({
    actions: e,
    dispatch: t
}) {
    return e.length === 0 ? null : (0, J.jsx)(`div`, {
        className: `sp-acts`,
        children: e.map(e => (0, J.jsxs)(`button`, {
            type: `button`,
            className: `sp-act${e.primary?` pri`:``}`,
            ...e.primary ? v(`kai.primaryAction`) : {},
            onClick: () => t(e),
            children: [(0, J.jsx)(`span`, {
                className: `sp-act-ic`,
                "aria-hidden": `true`,
                children: e.icon
            }), (0, J.jsxs)(`span`, {
                className: `sp-act-tx`,
                children: [(0, J.jsx)(`span`, {
                    className: `sp-act-t`,
                    children: e.title
                }), e.sub && (0, J.jsx)(`span`, {
                    className: `sp-act-s`,
                    children: e.sub
                })]
            }), (0, J.jsx)(`span`, {
                className: `sp-act-go`,
                "aria-hidden": `true`,
                children: `›`
            })]
        }, `${e.target??``}|${e.title}`))
    })
}

function Vn({
    guide: e
}) {
    let t = en(e.href);
    return t ? (0, J.jsxs)(`a`, {
        className: `sp-guide`,
        href: t,
        target: `_blank`,
        rel: `noopener noreferrer`,
        children: [(0, J.jsx)(`span`, {
            className: `sp-guide-ic`,
            "aria-hidden": `true`,
            children: `📄`
        }), (0, J.jsxs)(`span`, {
            children: [`Guide: `, e.title]
        })]
    }) : null
}

function Hn({
    strip: e,
    dispatch: t,
    openThread: n
}) {
    let r = Rn(e);
    return (0, J.jsxs)(`div`, {
        children: [(0, J.jsx)(`div`, {
            className: `sp-section-label`,
            children: `Continue where you left off`
        }), (0, J.jsxs)(`button`, {
            type: `button`,
            className: `sp-cont-row`,
            onClick: () => e.conversation_id ? n(e.conversation_id) : t({
                target: e.target
            }),
            children: [(0, J.jsx)(`span`, {
                className: `sp-cont-ic`,
                "aria-hidden": `true`,
                children: `↻`
            }), (0, J.jsxs)(`span`, {
                className: `sp-act-tx`,
                children: [(0, J.jsx)(`span`, {
                    className: `sp-act-t`,
                    children: e.label
                }), r && (0, J.jsx)(`span`, {
                    className: `sp-act-s`,
                    children: r
                })]
            }), (0, J.jsx)(`span`, {
                className: `sp-cont-res`,
                children: `Resume ›`
            })]
        })]
    })
}

function Un({
    articles: e
}) {
    return e.some(e => en(e.href)) ? (0, J.jsxs)(`div`, {
        children: [(0, J.jsx)(`div`, {
            className: `sp-section-label`,
            children: `Help articles`
        }), (0, J.jsx)(`div`, {
            className: `sp-art-grid`,
            children: e.map(e => en(e.href) && (0, J.jsxs)(`a`, {
                className: `sp-art`,
                href: en(e.href),
                target: `_blank`,
                rel: `noopener noreferrer`,
                children: [(0, J.jsx)(`span`, {
                    className: `sp-art-ic`,
                    "aria-hidden": `true`,
                    children: `📄`
                }), (0, J.jsx)(`span`, {
                    className: `sp-art-t`,
                    children: e.title
                }), (0, J.jsx)(`span`, {
                    className: `sp-art-go`,
                    children: `Read →`
                })]
            }, e.href))
        })]
    }) : null
}

function Wn() {
    let e = g(`guide.v1`),
        t = (0, G.useContext)(f) ? .user ? ? null,
        n = a({
            select: e => e.location.pathname
        }),
        r = b(t);
    if (!e || !r) return null;
    let i = y(n, r)[0];
    return i ? (0, J.jsxs)(`button`, {
        type: `button`,
        className: `gd-kai-row`,
        onClick: () => S(i.id, `kai`),
        children: [(0, J.jsx)(`span`, {
            className: `i`,
            "aria-hidden": `true`,
            children: `▶`
        }), (0, J.jsxs)(`span`, {
            children: [(0, J.jsxs)(`span`, {
                className: `t`,
                children: [`Tour this screen: `, i.t]
            }), (0, J.jsx)(`br`, {}), (0, J.jsxs)(`span`, {
                className: `s`,
                children: [i.steps.length, ` steps · `, i.mins]
            })]
        })]
    }) : null
}
var Gn = {
    green: `v-green`,
    red: `v-red`,
    amber: `v-amber`,
    brand: `v-brand`
};

function Kn({
    rail: e,
    dispatch: t
}) {
    let n = e.kpis.slice(0, 4),
        r = (e.evidence ? .rows ? ? []).slice(0, 4);
    return n.length === 0 && r.length === 0 ? null : (0, J.jsxs)(`aside`, {
        className: `sp-rail`,
        "aria-label": n.length > 0 ? `Snapshot` : e.evidence ? .title,
        children: [n.length > 0 && (0, J.jsxs)(J.Fragment, {
            children: [(0, J.jsx)(`div`, {
                className: `sp-section-label`,
                children: `Snapshot`
            }), (0, J.jsx)(`div`, {
                className: `sp-kpi-grid`,
                children: n.map(e => (0, J.jsxs)(`div`, {
                    className: `sp-kpi`,
                    children: [(0, J.jsx)(`div`, {
                        className: `sp-kpi-v${e.tone?` ${Gn[e.tone]}`:``}`,
                        children: e.value
                    }), (0, J.jsx)(`div`, {
                        className: `sp-kpi-l`,
                        children: e.label
                    })]
                }, `${e.label}|${e.value}`))
            })]
        }), r.length > 0 && (0, J.jsxs)(J.Fragment, {
            children: [(0, J.jsx)(`div`, {
                className: `sp-section-label${n.length>0?` sp-rail-gap`:``}`,
                children: e.evidence ? .title
            }), (0, J.jsx)(`div`, {
                className: `sp-acts`,
                children: r.map(e => (0, J.jsxs)(`button`, {
                    type: `button`,
                    className: `sp-act sm`,
                    onClick: () => t(e),
                    children: [(0, J.jsx)(`span`, {
                        className: `sp-act-ic`,
                        "aria-hidden": `true`,
                        children: e.icon
                    }), (0, J.jsxs)(`span`, {
                        className: `sp-act-tx`,
                        children: [(0, J.jsx)(`span`, {
                            className: `sp-act-t`,
                            children: e.title
                        }), e.sub && (0, J.jsx)(`span`, {
                            className: `sp-act-s`,
                            children: e.sub
                        })]
                    }), (0, J.jsx)(`span`, {
                        className: `sp-act-go`,
                        "aria-hidden": `true`,
                        children: `›`
                    })]
                }, `${e.target??``}|${e.title}`))
            })]
        })]
    })
}

function qn({
    ctx: e,
    onChip: t
}) {
    let n = Fn(),
        r = k(e => e.openConversation),
        i = k(e => e.size) !== `drawer` && e.rail && (e.rail.kpis.length > 0 || (e.rail.evidence ? .rows.length ? ? 0) > 0) ? e.rail : null;
    return (0, J.jsxs)(`div`, {
        className: `cp-landing sp-cols${i?``:` nor`}`,
        "data-kai-state": e.state,
        "data-kai-persona": e.persona,
        children: [(0, J.jsxs)(`div`, {
            className: `sp-main`,
            children: [(0, J.jsx)(zn, {
                message: e.message,
                freshness: e.freshness,
                chips: e.chips,
                onChip: t
            }), (0, J.jsx)(Bn, {
                actions: e.actions,
                dispatch: n
            }), e.guide && (0, J.jsx)(Vn, {
                guide: e.guide
            }), e.continue ? .target && (0, J.jsx)(Hn, {
                strip: e.continue,
                dispatch: n,
                openThread: e => void r(e)
            }), (0, J.jsx)(Un, {
                articles: e.articles
            }), (0, J.jsx)(Wn, {})]
        }), i && (0, J.jsx)(Kn, {
            rail: i,
            dispatch: n
        })]
    })
}

function Jn(e) {
    let t = e.title.toLowerCase();
    return /salar|payroll|pf\b|esi|professional tax|pay cycle|component|dearness/.test(t) ? `payroll` : /invite/.test(t) ? `invites` : /employee|column/.test(t) ? `employees` : `company`
}
var Yn = d(() => ({
        topics: []
    })),
    Xn = e => e.length <= 1 ? e.join(``) : `${e.slice(0,-1).join(`, `)} and ${e[e.length-1]}`;

function Zn(e) {
    if (e.bullets ? .length) return `${e.title} · ${e.bullets.slice(0,2).map(e=>`${e.b}${e.t??``}`).join(`, `)}`;
    let t = e.rows.filter(e => (e.after || e.before) && !/^\+\d+ more$/.test(e.label)).map(e => e.label);
    if (!t.length || e.tone !== `ok`) return e.title;
    let n = t.slice(0, 3);
    return `${e.title} for ${Xn(t.length>3?[...n,`${t.length-3} more`]:n)}`
}

function Qn(e) {
    if (e.para) return e.para;
    let t = (/^(.+?) (?:updated|changed)$/i.exec(e.title) ? .[1] ? ? ``).toLowerCase(),
        n = e.rows.map(n => {
            let r = t && n.label.toLowerCase() !== t ? `${n.label}'s ${t}` : n.label;
            return n.before && n.after ? `${r} from ${n.before} to ${n.after}` : n.after ? t ? `${r} to ${n.after}` : `${n.label} ${n.after}` : n.note && e.tone === `ok` && !/^new /.test(n.note) ? `${n.label} (${n.note})` : n.label
        });
    return n.length ? e.tone === `ok` ? e.rows.some(e => e.before || e.after) && t ? `Changed ${Xn(n)}.` : `${e.title}: ${Xn(n)}.` : `${Xn(n)}.`.replace(/\.\.$/, `.`) : ``
}

function $n(e) {
    if (e.tone !== `ok`) return null;
    let t = /^(.+?) (added|removed)$/i.exec(e.title),
        n = e.rows.filter(e => !e.before && !e.after && !/^\+\d+ more$/.test(e.label)).map(e => e.label);
    if (t && n.length && n.length === e.rows.length && n.length <= 4) {
        let e = t[1].toLowerCase(),
            r = /y$/.test(e) ? `${e.slice(0,-1)}ies` : /s$/.test(e) ? e : `${e}s`,
            i = Xn(n);
        return t[2].toLowerCase() === `added` && /^(employee|person|people|row)s?$/.test(e) ? {
            text: `I added ${i} to the table. Say “add them” to save.`,
            diff: {
                after: n.join(`, `)
            }
        } : t[2].toLowerCase() === `added` ? {
            text: `Done. I added ${i} to your ${r}.`,
            diff: {
                after: n.join(`, `)
            }
        } : {
            text: `Done. I removed ${i} from your ${r}.`,
            diff: {
                before: n.join(`, `),
                after: `Removed`
            }
        }
    }
    let r = e.rows.filter(e => e.after && !/^\+\d+ more$/.test(e.label));
    if (/renamed$/i.test(e.title) && r.length === 1 && r[0].before) return {
        text: `Done. I renamed ${r[0].before} to ${r[0].after}.`,
        diff: {
            before: r[0].before,
            after: r[0].after
        }
    };
    let i = (/^(.+?) (?:updated|changed|set|added)$/i.exec(e.title) ? .[1] ? ? ``).toLowerCase().replace(/\b(pf|esi|pt|ctc|da)\b/g, e => e.toUpperCase());
    if (!i || !r.length) return null;
    if (!r.every(e => e.after === r[0].after && (e.before ? ? ``) === (r[0].before ? ? ``))) {
        let t = e => e.split(` `)[0],
            n = `${r.slice(0,3).map(e=>`${t(e.label)} ${e.after}`).join(` · `)}${r.length>3?` · +${r.length-3} more`:``}`,
            a = Xn(r.length > 3 ? [...r.slice(0, 3).map(e => e.label), `${r.length-3} more`] : r.map(e => e.label));
        return /added$/i.test(e.title) && r.every(e => !e.before) ? {
            text: `Done. I added the ${i} for ${a}.`,
            diff: {
                after: n
            }
        } : {
            text: `Done. I changed the ${i} for ${a}.`,
            diff: {
                after: n
            }
        }
    }
    let a = { ...r[0].before ? {
            before: r[0].before
        } : {},
        after: r[0].after
    };
    if (r.every(e => e.before === e.after)) return {
        text: `Nothing to change. ${r.length===1?`${r[0].label.toLowerCase()===i?`The ${i}`:`${r[0].label}'s ${i}`} is`:`The ${i} of ${r.length} people is`} already ${r[0].after}.`
    };
    if (r.length === 1) {
        let e = r[0].label.toLowerCase() === i || /^employer pf|^pf|^pay cycle|^salary structure/i.test(r[0].label) ? `the ${i}` : `${r[0].label}'s ${i}`;
        return {
            text: `Done. I ${!r[0].before&&/salary|ctc/i.test(i)?`added`:`changed`} ${e}.`,
            diff: a
        }
    }
    let o = r.map(e => e.label),
        s = `${o.slice(0,3).join(`, `)}${o.length>3?` + ${o.length-3} more`:``}`;
    return {
        text: `Done. I changed the ${i} for ${r.length} people.`,
        diff: a,
        who: s
    }
}
var er = e => window.dispatchEvent(new CustomEvent(`kai:focus-step`, {
    detail: {
        step: e
    }
}));

function tr({
    card: e,
    collapsed: t = !1
}) {
    let n = Ke(t => e.undoId !== void 0 && t.stack.some(t => t.id === e.undoId)),
        r = `kai:undone:${e.undoId??``}|${e.title}|${e.rows.map(e=>`${e.label}:${e.before??``}>${e.after??``}`).join(`,`)}`,
        [i, a] = (0, G.useState)(() => {
            try {
                return sessionStorage.getItem(r) === `1`
            } catch {
                return !1
            }
        }),
        o = () => {
            if (e.undoId !== void 0) {
                window.dispatchEvent(new CustomEvent(`kai:undo`, {
                    detail: {
                        changeId: e.undoId
                    }
                })), a(!0);
                try {
                    sessionStorage.setItem(r, `1`)
                } catch {}
            }
        },
        s = t ? null : $n(e);
    return s ? (0, J.jsx)(Ue, {
        status: `done`,
        title: s.diff ? e.title : ``,
        text: s.text,
        diff: s.diff,
        note: s.who,
        onUndo: n && s.diff ? o : void 0,
        undone: i
    }) : (0, J.jsx)(Ue, {
        tiles: e.tiles,
        next: e.next ? (0, J.jsx)(`button`, {
            type: `button`,
            className: `cp-btn cp-btn-primary`,
            onClick: () => {
                er(e.next.step);
                let t = e.next.tab;
                t && window.setTimeout(() => window.dispatchEvent(new CustomEvent(`kai:open-tab`, {
                    detail: {
                        step: e.next.step,
                        tab: t
                    }
                })), 150)
            },
            children: e.next.label
        }) : void 0,
        status: e.tone === `ok` ? `done` : e.tone === `warn` ? `partial` : `failed`,
        title: t ? Zn(e) : e.title,
        compact: t,
        text: e.bullets ? .length || e.rows.length > 4 ? void 0 : Qn(e) || void 0,
        bullets: e.bullets,
        rows: !e.bullets ? .length && e.rows.length > 4 ? e.rows.map(e => ({
            label: e.label,
            value: e.after ? ? e.note,
            before: e.before
        })) : [],
        note: e.caption,
        onUndo: n ? o : void 0,
        undone: i
    })
}

function nr({
    name: e,
    row: t,
    ok: n,
    why: r,
    salaries: i,
    go: a,
    off: o
}) {
    return (0, J.jsxs)(`button`, {
        type: `button`,
        className: `ko-imp-li`,
        disabled: o,
        onClick: () => i ? rr() : (a ? ? He)(t),
        children: [(0, J.jsx)(`span`, {
            className: n ? `ko-imp-ok` : `ko-imp-x`,
            "aria-hidden": `true`,
            children: n ? `✓` : `✕`
        }), (0, J.jsxs)(`span`, {
            className: `ko-imp-n`,
            children: [e, !n && r ? ` · ${r}` : ``]
        }), (0, J.jsxs)(`span`, {
            className: `ko-imp-r`,
            children: [`row `, t]
        })]
    })
}
var rr = () => window.dispatchEvent(new CustomEvent(`kai:focus-step`, {
    detail: {
        step: `payroll`
    }
}));

function ir({
    p: e,
    latest: t = !0
}) {
    let [n, r] = (0, G.useState)(!1), i = Ne(e => e.awaitingGo), a = Ne(e => e.runEnded), o = Ne(e => e.pastEmployees), s = Ne(t => !!e.runId && t.endedRuns.includes(e.runId)), c = k(n => {
        if (t || e.kind === `salaries`) return ``;
        let r = n.messages.findIndex(t => t.importProgress === e),
            i = r < 0 ? [] : n.messages.slice(r + 1).flatMap(e => e.importProgress && (e.importProgress.kind ? ? `people`) === `people` ? [e.importProgress] : []);
        if (!i.length || i.some(e => !e.settled)) return ``;
        let a = i[i.length - 1];
        return `${i.reduce((e,t)=>e+t.added+(t.updated??0),0)}:${a.failed+(a.held??0)}`
    }), l = e.total ? Math.round(e.done / e.total * 100) : 0, u = e => void k.getState().send(e), d = e.failedRows ? ? [], f = e.kind === `salaries`, p = e.updated ? ? 0, m = e.added + p;
    if (!e.settled) {
        let t = Math.min(e.done + 1, e.total),
            n = Math.max(0, e.total - e.done);
        return (0, J.jsxs)(`div`, {
            className: `ko-imp`,
            "aria-live": `polite`,
            children: [(0, J.jsxs)(`div`, {
                className: `ko-imp-h`,
                children: [(0, J.jsx)(`span`, {
                    className: `ko-imp-spin`,
                    "aria-hidden": `true`
                }), (0, J.jsx)(`b`, {
                    children: f ? `Setting up salaries` : `Adding your people`
                }), (0, J.jsxs)(`span`, {
                    className: `ko-imp-c`,
                    children: [t, ` of `, e.total, e.done > 0 ? ` · ${l}%` : ``]
                })]
            }), (0, J.jsx)(`div`, {
                className: `ko-imp-bar run`,
                children: (0, J.jsx)(`div`, {
                    style: {
                        width: `${Math.max(l,2)}%`
                    }
                })
            }), e.current && (0, J.jsxs)(`div`, {
                className: `ko-imp-now`,
                children: [`Now: `, (0, J.jsx)(`b`, {
                    children: e.current
                })]
            }), e.done > 0 && (0, J.jsxs)(`div`, {
                className: `ko-imp-chips`,
                children: [(0, J.jsxs)(`span`, {
                    className: `ko-imp-chip ok`,
                    children: [e.added, ` `, f ? `set up` : `added`]
                }), p > 0 && (0, J.jsxs)(`span`, {
                    className: `ko-imp-chip ok`,
                    children: [p, ` updated`]
                }), e.failed > 0 && (0, J.jsxs)(`span`, {
                    className: `ko-imp-chip f`,
                    children: [e.failed, ` not `, f ? `set up` : `added`]
                }), n > 0 && (0, J.jsxs)(`span`, {
                    className: `ko-imp-chip q`,
                    children: [n, ` to go`]
                })]
            }), e.recent && e.recent.length > 0 ? (0, J.jsx)(`div`, {
                className: `ko-imp-list`,
                children: e.recent.map(e => (0, J.jsx)(nr, { ...e,
                    salaries: f
                }, `${e.row}-${e.name}`))
            }) : (0, J.jsx)(`div`, {
                className: `ko-imp-s`,
                children: `You can keep working. The rows turn Done on the left as they finish.`
            })]
        })
    }
    let h = e.failed + (e.held ? ? 0),
        g = h > 0,
        _ = e.total + (e.held ? ? 0),
        v = a || s || !f && (!t || n || o),
        [y, b] = c ? c.split(`:`).map(Number) : [0, 0],
        x = y > 0 && b === 0 && m + y >= _,
        S = y ? x ? ` → all ${_} added after retry` : ` → ${y} more added after retry${b?`, ${b} still not added`:``}` : ``,
        C = e => {
            He(e) || r(!0)
        };
    return (0, J.jsxs)(`div`, {
        className: `ko-imp`,
        children: [(0, J.jsxs)(`div`, {
            className: `ko-imp-h`,
            children: [(0, J.jsx)(`span`, {
                className: (g || !m) && !x ? `ko-imp-warn` : `ko-imp-done`,
                "aria-hidden": `true`,
                children: (g || !m) && !x ? `!` : `✓`
            }), (0, J.jsxs)(`b`, {
                children: [f ? e.added ? g ? `${e.added} set up, ${e.failed} not set up` : `${e.added} ${e.added===1?`salary`:`salaries`} set up` : `None of the ${e.total} salaries could be set up` : m ? g || p ? [e.added ? `${e.added} added` : ``, p ? `${p} updated` : ``, g ? `${h} not added` : ``].filter(Boolean).join(`, `) : e.added === 1 && e.names[0] ? `${e.names[0]} added` : `${e.added} ${e.added===1?`person`:`people`} added` : `None of the ${_} could be added`, S]
            }), (0, J.jsxs)(`span`, {
                className: `ko-imp-c`,
                children: [_, ` of `, _]
            })]
        }), (0, J.jsx)(`div`, {
            className: `ko-imp-bar done`,
            children: (0, J.jsx)(`div`, {
                style: {
                    width: `${_?Math.round(m/_*100):0}%`
                }
            })
        }), (0, J.jsxs)(`div`, {
            className: `ko-imp-chips`,
            children: [e.added > 0 && (0, J.jsxs)(`span`, {
                className: `ko-imp-chip ok`,
                children: [e.added, ` `, f ? `set up` : `added`]
            }), p > 0 && (0, J.jsxs)(`span`, {
                className: `ko-imp-chip ok`,
                children: [p, ` updated`]
            }), g && (0, J.jsxs)(`span`, {
                className: `ko-imp-chip f`,
                children: [f ? e.failed : h, ` not `, f ? `set up` : `added`]
            }), e.warnings > 0 && (0, J.jsxs)(`span`, {
                className: `ko-imp-chip q`,
                children: [e.warnings, ` with a detail not saved`]
            })]
        }), d.length > 0 && (0, J.jsxs)(`div`, {
            className: `ko-imp-list`,
            children: [d.slice(0, 2).map(e => (0, J.jsx)(nr, {
                name: e.name,
                row: e.row,
                ok: !1,
                why: e.why,
                salaries: f,
                go: C,
                off: v
            }, `${e.row}-${e.name}`)), d.length > 2 && (0, J.jsxs)(`button`, {
                type: `button`,
                className: `ko-imp-li ko-imp-more`,
                disabled: v,
                onClick: () => f ? rr() : C(d[2].row),
                children: [`+`, d.length - 2, ` more on the left →`]
            })]
        }), !f && !g && _ <= 3 && (e.recent ? ? []).some(e => e.ok) && (0, J.jsx)(`div`, {
            className: `ko-imp-list`,
            children: (e.recent ? ? []).filter(e => e.ok).map(e => (0, J.jsx)(nr, { ...e,
                go: C,
                off: v
            }, `${e.row}-${e.name}`))
        }), e.notes.filter(e => /kept back/.test(e)).map(e => (0, J.jsx)(`div`, {
            className: `ko-imp-s`,
            children: e
        }, e)), !f && !t && (0, J.jsx)(`div`, {
            className: `ko-imp-s`,
            children: `Retried below.`
        }), !f && t && (n || o) && g && (0, J.jsx)(`div`, {
            className: `ko-imp-s`,
            children: `Skipped. Add them later from Employees, then set their salary in Payroll → People & Salaries.`
        }), (0, J.jsx)(`div`, {
            className: `ko-imp-a`,
            children: v ? null : f ? g ? (0, J.jsx)(`div`, {
                className: `ko-imp-s`,
                children: `Set these up later from Payroll → People & Salaries.`
            }) : null : g ? (0, J.jsxs)(J.Fragment, {
                children: [(0, J.jsxs)(`button`, {
                    type: `button`,
                    className: `ko-btn-p`,
                    onClick: () => {
                        Me() || r(!0)
                    },
                    children: [`Fix the `, h, ` on the left`]
                }), m > 0 && !i && (0, J.jsxs)(`button`, {
                    type: `button`,
                    className: `ko-btn-l`,
                    onClick: () => u(`Continue to payroll`),
                    children: [`Continue without the `, h, ` →`]
                })]
            }) : m > 0 && !i ? (0, J.jsxs)(J.Fragment, {
                children: [(0, J.jsx)(`button`, {
                    type: `button`,
                    className: `ko-btn-p`,
                    onClick: () => {
                        let e = new CustomEvent(`kai:people-to-payroll`, {
                            cancelable: !0
                        });
                        window.dispatchEvent(e) && u(`Continue to payroll`)
                    },
                    children: `Next: payroll →`
                }), (0, J.jsx)(`button`, {
                    type: `button`,
                    className: `ko-btn-l`,
                    onClick: () => u(`Add more people`),
                    children: `Add more people`
                })]
            }) : null
        })]
    })
}
var ar = 1500;

function or() {
    let e = r(),
        t = (0, G.useRef)(new Map);
    return n => r => {
        if (r.defaultPrevented || r.button !== 0 || r.metaKey || r.ctrlKey || r.shiftKey || r.altKey || !Nn(e, n)) return;
        r.preventDefault();
        let i = performance.now();
        i - (t.current.get(n) ? ? -1 / 0) < ar || (t.current.set(n, i), e.history.push(n))
    }
}

function sr({
    actions: e
}) {
    let t = or();
    return e.length === 0 ? null : (0, J.jsx)(`div`, {
        className: `cp-actions`,
        children: e.map(e => {
            let n = W(e.url),
                r = `${e.label}|${e.url??``}`;
            return n ? (0, J.jsx)(`a`, {
                className: `cp-action-chip`,
                href: n,
                ...e.aria_label ? {
                    "aria-label": e.aria_label
                } : {},
                ...e.new_tab ? {
                    target: `_blank`,
                    rel: `noopener noreferrer`
                } : {
                    onClick: t(n)
                },
                children: e.label
            }, r) : (0, J.jsx)(`span`, {
                className: `cp-action-chip`,
                children: e.label
            }, r)
        })
    })
}
var cr = {
    success: `generated`,
    queued: `generating`,
    pending_approval: `awaiting approval`,
    failed: `failed`,
    skipped: `not generated`,
    not_generated: `not generated`,
    validate_only: `not generated (validate-only deployment)`,
    unknown: `status unknown`
};

function lr(e) {
    return typeof e == `string` ? cr[e] ? ? e.replace(/_/g, ` `) : cr.unknown
}
var ur = {
        employees: `employees`,
        wage_employees: `wage-based`,
        net: `net pay`,
        net_delta: `vs previous month`,
        headcount_delta: `headcount change`,
        high: `high findings`,
        attention: `attention findings`,
        eligible: `eligible`,
        generated: `payslips generated`,
        on_hold: `on hold`,
        failed: `failed`
    },
    dr = new Set([`net`, `net_delta`]),
    fr = {
        attendance: [`anomaly`, `anomalies`],
        leave: [`pending request`, `pending requests`],
        overtime: [`open record`, `open records`],
        salary_revision: [`revision`, `revisions`]
    };

function pr(e, t) {
    let n = e ? fr[e] : void 0,
        r = gr(t, !1);
    return n ? ` · ${r} ${t===1?n[0]:n[1]}` : ` · ${r}`
}
var mr = /^(baseline_(year|month)|year|month|count|exists|measurable|ok|done|complete|settled)$|^has_/,
    hr = {
        ok: `✓`,
        attention: `⚠`,
        blocker: `⛔`
    };

function gr(e, t, n = !1) {
    if (typeof e == `boolean`) return e ? `yes` : `no`;
    let r = Math.abs(e),
        i = t ? `₹${r.toLocaleString(`en-IN`,{maximumFractionDigits:0})}` : r.toLocaleString(`en-IN`, {
            maximumFractionDigits: 2
        });
    if (n || t) {
        if (e < 0) return `−${i}`;
        if (n && e > 0) return `+${i}`
    }
    return i
}

function _r(e) {
    if (!e) return `Review`;
    let t = e.replace(/_/g, ` `).trim();
    return t.charAt(0).toUpperCase() + t.slice(1)
}

function vr(e) {
    let t = e.toFixed(1).replace(/\.0$/, ``);
    return `${e>0?`+`:``}${t}%`
}

function yr(e, t) {
    return t ? ` cf` : e === `attention` ? ` warn` : e === `blocker` ? ` stop` : ``
}

function br(e) {
    let t = typeof e.name == `string` ? e.name : typeof e.employee == `string` ? e.employee : ``,
        n = typeof e.employee_number == `string` ? e.employee_number : ``;
    return t && n ? `${t} (${n})` : t || n
}

function xr(e) {
    return typeof e.kind == `string` || typeof e.severity == `string`
}

function Sr(e) {
    return typeof e.detail == `string` && e.detail.trim() ? e.detail.trim() : typeof e.kind == `string` ? e.kind.replace(/_/g, ` `) : ``
}

function Cr({
    figures: e
}) {
    let t = Object.entries(e).filter(([e, t]) => e in ur && (typeof t == `number` || typeof t == `boolean`));
    return t.length === 0 ? null : (0, J.jsx)(`div`, {
        className: `sp-kpi-grid`,
        children: t.map(([e, t]) => {
            let n = dr.has(e),
                r = e.endsWith(`_delta`);
            return (0, J.jsxs)(`div`, {
                className: `sp-kpi`,
                children: [(0, J.jsx)(`div`, {
                    className: `sp-kpi-v${e===`high`&&t?` v-red`:e===`attention`&&t?` v-amber`:r?Number(t)<0?` v-red`:` v-green`:``}`,
                    children: gr(t, n, r)
                }), (0, J.jsx)(`div`, {
                    className: `sp-kpi-l`,
                    children: ur[e]
                })]
            }, e)
        })
    })
}

function wr({
    metrics: e
}) {
    let t = Object.entries(e).filter(([e, t]) => typeof t == `number` && !mr.test(e));
    return t.length === 0 ? null : (0, J.jsx)(`div`, {
        className: `cp-ck-metrics`,
        children: t.map(([e, t]) => (0, J.jsxs)(`span`, {
            className: `cp-ck-metric`,
            children: [(0, J.jsx)(`b`, {
                children: gr(t, !1)
            }), ` `, e.replace(/_/g, ` `)]
        }, e))
    })
}
var Tr = [`Jan`, `Feb`, `Mar`, `Apr`, `May`, `Jun`, `Jul`, `Aug`, `Sep`, `Oct`, `Nov`, `Dec`];

function Er(e, t = new Date().getFullYear()) {
    let n = /^(\d{4})-(\d{2})-(\d{2})/.exec(e);
    if (!n) return e;
    let r = Number(n[1]),
        i = Number(n[2]),
        a = Number(n[3]);
    if (i < 1 || i > 12 || a < 1 || a > 31) return e;
    let o = `${a} ${Tr[i-1]}`;
    return r === t ? o : `${o} ${r}`
}

function Dr({
    row: e
}) {
    let t = or(),
        n = e.details ? ? {},
        r = Object.entries(n).filter(([, e]) => Array.isArray(e) && e.length > 0);
    return r.length === 0 ? null : (0, J.jsx)(J.Fragment, {
        children: r.map(([n, r]) => {
            let i = r.filter(e => !!e && typeof e == `object`);
            if (n === `due_dates` && i.length > 0 && i.every(e => typeof e.label == `string`)) return (0, J.jsx)(`div`, {
                className: `cp-ck-sample cp-ck-calendar`,
                children: i.map((e, t) => {
                    let n = typeof e.days_remaining == `number` ? e.days_remaining : null,
                        r = e.overdue === !0 || n != null && n < 0,
                        i = n == null ? `` : r ? `${Math.abs(n)} day${Math.abs(n)===1?``:`s`} overdue` : `${n} day${n===1?``:`s`} left`;
                    return (0, J.jsxs)(`div`, {
                        className: `cp-ck-cal${r?` overdue`:n!=null&&n<=10?` soon`:``}`,
                        children: [(0, J.jsx)(`span`, {
                            className: `cp-ck-cal-d`,
                            children: typeof e.due_date == `string` ? Er(e.due_date) : ``
                        }), (0, J.jsx)(`span`, {
                            className: `cp-ck-cal-n`,
                            children: String(e.label)
                        }), (0, J.jsx)(`span`, {
                            className: `cp-ck-cal-l`,
                            children: i
                        })]
                    }, t)
                })
            }, n);
            let a = i.length > 0 && i.every(xr),
                o = e.truncated ? .[n],
                s = typeof o == `number` && o > i.length ? o - i.length : 0;
            if (i.length > 0 && i.every(e => `component` in e)) {
                let r = i.filter(e => typeof e.component == `string` && e.component.trim()).map(e => {
                    let t = typeof e.total == `number` ? e.total : typeof e.amount == `number` ? e.amount : null;
                    return [br(e), `${String(e.component)}${e.type===`Deduction`?` (deduction)`:``}`, typeof e.count == `number` ? `${e.count} ${e.count===1?`entry`:`entries`}` : ``, t == null ? `` : gr(t, !0)].filter(Boolean).join(` · `)
                });
                return r.length === 0 ? null : (0, J.jsxs)(`div`, {
                    className: `cp-ck-sample`,
                    "data-sample": `components`,
                    children: [(0, J.jsx)(`div`, {
                        className: `cp-ck-people`,
                        children: r.map((e, t) => (0, J.jsx)(`div`, {
                            children: e
                        }, t))
                    }), s > 0 && (0, J.jsx)(Or, {
                        more: s,
                        fix: e.fix,
                        pushInPanel: t
                    })]
                }, n)
            }
            return (0, J.jsxs)(`div`, {
                className: `cp-ck-sample`,
                children: [a ? (0, J.jsx)(`table`, {
                    className: `kd-var`,
                    children: (0, J.jsx)(`tbody`, {
                        children: i.map((e, t) => {
                            let n = typeof e.delta == `number` ? e.delta : null,
                                r = [];
                            typeof e.netpay == `number` && r.push(gr(e.netpay, !0)), typeof e.prev_netpay == `number` && r.push(`was ${gr(e.prev_netpay,!0)}`);
                            let i = [];
                            return n != null && i.push(gr(n, !0, !0)), typeof e.pct_text == `string` && e.pct_text ? i.push(e.pct_text) : typeof e.pct == `number` && i.push(vr(e.pct)), (0, J.jsxs)(`tr`, {
                                "data-severity": typeof e.severity == `string` ? e.severity : void 0,
                                children: [(0, J.jsxs)(`td`, {
                                    children: [br(e) && (0, J.jsx)(`span`, {
                                        className: `cp-ck-who`,
                                        children: br(e)
                                    }), Sr(e) && (0, J.jsx)(`span`, {
                                        className: `cp-ck-reason`,
                                        children: Sr(e)
                                    })]
                                }), (0, J.jsxs)(`td`, {
                                    className: n == null ? `` : n < 0 ? `dn` : `up`,
                                    children: [(0, J.jsx)(`span`, {
                                        className: `cp-ck-amt`,
                                        children: r.join(` · `)
                                    }), i.length > 0 && (0, J.jsx)(`span`, {
                                        className: `cp-ck-chg`,
                                        children: i.join(`, `)
                                    })]
                                })]
                            }, t)
                        })
                    })
                }) : (0, J.jsx)(`div`, {
                    className: `cp-ck-people`,
                    children: i.map(br).filter(Boolean).join(` · `)
                }), s > 0 && (0, J.jsx)(Or, {
                    more: s,
                    fix: e.fix,
                    pushInPanel: t
                })]
            }, n)
        })
    })
}

function Or({
    more: e,
    fix: t,
    pushInPanel: n
}) {
    let r = t ? W(t.url) : null;
    return r ? (0, J.jsxs)(`a`, {
        className: `cp-ck-more`,
        href: r,
        title: t ? .label,
        ...t ? .new_tab ? {
            target: `_blank`,
            rel: `noopener noreferrer`
        } : {
            onClick: n(r)
        },
        children : [`+`, e, ` more · see all`]
    }) : (0, J.jsxs)(`div`, {
        className: `cp-ck-more`,
        children: [`+`, e, ` more`]
    })
}

function kr(e) {
    return typeof e == `string` ? e : ``
}

function Ar({
    files: e,
    withLabel: t
}) {
    let n = e.filter(e => !!e && typeof e == `object` && typeof e.kind == `string`);
    return n.length === 0 ? null : (0, J.jsx)(`ul`, {
        className: `cp-ck-files`,
        "aria-label": `Statutory files`,
        children: n.map(e => {
            let n = e.status === `success`,
                r = e.link && typeof e.link == `object` ? e.link : void 0,
                i = r ? W(kr(r.url)) : null,
                a = kr(e.label) || e.kind,
                o = kr(e.reason);
            return (0, J.jsxs)(`li`, {
                className: `cp-ck-file cp-ck-file-${n?`ok`:e.status===`failed`?`failed`:`pending`}`,
                "data-kind": e.kind,
                "data-status": e.status,
                children: [(0, J.jsxs)(`span`, {
                    className: `cp-ck-file-s`,
                    children: [t ? `${a} · ` : ``, lr(e.status), !n && o ? ` — ${o}` : ``, n && !r ? ` — download not available to you` : ``]
                }), i && r && (0, J.jsx)(`span`, {
                    className: `cp-ck-file-dl`,
                    children: (0, J.jsx)(sr, {
                        actions: [{
                            label: kr(r.label) || `Download`,
                            aria_label: `${kr(r.label)||`Download`} — ${a}`,
                            url: kr(r.url),
                            new_tab: !!r.new_tab
                        }]
                    })
                })]
            }, e.kind)
        })
    })
}

function jr({
    flags: e
}) {
    let t = e.filter(e => !!e && typeof e == `object`).map(e => ({
        step: kr(e.step),
        label: kr(e.label),
        detail: kr(e.detail),
        stop: e.status === `blocker`
    })).filter(e => e.label || e.detail);
    return t.length === 0 ? null : (0, J.jsx)(`ul`, {
        className: `cp-ck-flags`,
        "aria-label": `Flagged by the audit`,
        children: t.map(e => (0, J.jsxs)(`li`, {
            className: `cp-ck-flagline${e.stop?` stop`:``}`,
            "data-step": e.step || void 0,
            children: [(0, J.jsx)(`span`, {
                "aria-hidden": `true`,
                children: `⚑`
            }), ` `, e.label ? (0, J.jsx)(`b`, {
                children: e.label
            }) : null, e.label && e.detail ? ` — ` : ``, e.detail]
        }, `${e.step}|${e.label}|${e.detail}`))
    })
}

function Mr({
    row: e,
    open: t,
    onToggle: n,
    flagged: r,
    onRejectRow: i,
    rejectRowDisabled: a,
    gesture: o
}) {
    let s = e.status ? ? `ok`,
        c = e.check_failed === !0;
    c && (i = void 0);
    let l = e.label ? ? _r(e.step),
        u = typeof e.detail == `string` ? e.detail.trim().replace(/[.\s]+$/, ``) : ``,
        d = !!e.figures || !!e.metrics || !!(e.details && Object.keys(e.details).length) || !!e.fix || !!i || !!o;
    return (0, J.jsxs)(`div`, {
        className: `kai-chk${yr(s,c)}${t?` open`:``}${r?` flagged`:``}`,
        "data-step": e.step,
        "data-status": s,
        "data-check-failed": c ? `true` : void 0,
        "data-flagged": r ? `true` : void 0,
        children: [(0, J.jsx)(`span`, {
            "aria-hidden": `true`,
            children: c ? `↻` : hr[s] ? ? `·`
        }), (0, J.jsxs)(`div`, {
            children: [(0, J.jsx)(`button`, {
                type: `button`,
                className: `cp-ck-rowbtn`,
                "aria-expanded": t,
                onClick: n,
                disabled: !d,
                children: (0, J.jsxs)(`b`, {
                    children: [l, typeof e.count == `number` ? pr(e.step, e.count) : ``]
                })
            }), u && (0, J.jsx)(`span`, {
                children: u
            }), (e.file || Array.isArray(e.files) && e.files.length > 0) && (0, J.jsx)(Ar, {
                files: e.file ? [e.file] : e.files,
                withLabel: !e.file
            }), Array.isArray(e.flags) && e.flags.length > 0 && (0, J.jsx)(jr, {
                flags: e.flags
            }), t && (0, J.jsxs)(`div`, {
                className: `cp-ck-body`,
                children: [e.figures && (0, J.jsx)(Cr, {
                    figures: e.figures
                }), e.metrics && (0, J.jsx)(wr, {
                    metrics: e.metrics
                }), (0, J.jsx)(Dr, {
                    row: e
                }), (o || e.fix) && (0, J.jsxs)(`div`, {
                    className: `cp-ck-acts`,
                    children: [o, e.fix && (0, J.jsx)(sr, {
                        actions: [{
                            label: e.fix.label,
                            url: e.fix.url,
                            new_tab: !!e.fix.new_tab
                        }]
                    })]
                }), i && e.step && (0, J.jsx)(`button`, {
                    type: `button`,
                    className: `cp-ck-wrong`,
                    disabled: !!a,
                    onClick: () => i(e.step),
                    "aria-label": `This looks wrong: ${l}`,
                    children: `This looks wrong`
                })]
            }), r && (0, J.jsx)(`span`, {
                className: `cp-ck-flag`,
                children: `flagged as wrong`
            })]
        })]
    })
}
var Nr = {
        done: `done`,
        run: `in progress`,
        wait: `waiting for you`,
        todo: `not started`,
        skipped: `not applicable for this company`,
        failed: `failed`,
        stopped: `stopped here`
    },
    Pr = {
        blocker: `blocked`,
        attention: `needs attention`,
        cf: `check could not run`
    },
    Fr = {
        done: `✓`,
        skipped: `–`,
        failed: `✗`,
        stopped: `■`,
        blocker: `■`,
        attention: `!`,
        cf: `↻`
    };

function Ir(e, t) {
    let n = (e.steps ? ? []).map(e => t ? .[e]).filter(e => !!e && typeof e == `object`);
    return n.some(e => e.status === `blocker` && e.check_failed !== !0) ? `blocker` : n.some(e => e.check_failed === !0) ? `cf` : e.verdict === `blocker` ? `blocker` : e.verdict === `attention` || n.some(e => e.status === `attention`) ? `attention` : ``
}

function Lr(e, t, n, r, i) {
    let a = e[t],
        o = t + 1,
        s = a.skipped ? `skipped` : a.state === `failed` || a.state === `stopped` ? a.state : n == null ? a.state === `done` ? `done` : a.state === `current` ? r ? `wait` : `run` : `todo` : o < n ? `done` : o === n ? r ? `wait` : `run` : `todo`,
        c = s === `todo` || s === `skipped` ? `` : Ir(a, i),
        l = [Nr[s] ? ? s, c ? Pr[c] : ``].filter(Boolean).join(`, `);
    return {
        state: s,
        mark: c,
        name: `Step ${o} of ${e.length} · ${a.label} · ${l}`,
        words: l,
        stateWord: Nr[s] ? ? s,
        glyph: Fr[c] ? ? Fr[s] ? ? ``
    }
}

function Rr({
    sequence: e,
    index: t,
    waiting: n = !1,
    dims: r,
    focusable: i = !1,
    shown: a,
    nowLabel: o
}) {
    if (e.length === 0) return null;
    let s = (0, J.jsx)(`div`, {
        className: `kd-plan-h`,
        role: `list`,
        "aria-label": `Run steps`,
        children: e.map((o, s) => {
            let {
                state: c,
                mark: l,
                name: u,
                glyph: d
            } = Lr(e, s, t, n, r);
            return (0, J.jsx)(`span`, {
                role: `listitem`,
                className: `kd-tk ${c}${l?` ${l}`:``}${a===o.gate?` sel`:``}`,
                title: u,
                "aria-label": u,
                "aria-current": t != null && s + 1 === t ? `step` : void 0,
                tabIndex: i ? 0 : void 0,
                "data-state": c,
                "data-mark": l || void 0,
                "data-gate": o.gate,
                children: (0, J.jsx)(`span`, {
                    "aria-hidden": `true`,
                    children: d
                })
            }, o.gate)
        })
    });
    return o ? (0, J.jsxs)(`div`, {
        className: `kd-plan-hw`,
        children: [s, (0, J.jsxs)(`span`, {
            className: `kd-plan-h-now`,
            "data-testid": `kai-step-now`,
            children: [`Now: `, o]
        })]
    }) : s
}

function zr(e) {
    let t = e.filter(e => e.status === `attention`).length,
        n = e.filter(e => e.status === `blocker`).length;
    return n > 0 ? `${n} item${n===1?``:`s`} stop${n===1?`s`:``} the run` : t > 0 ? `${t} item${t===1?``:`s`} need${t===1?`s`:``} attention` : e.length > 0 ? `all clear` : ``
}

function Br(e) {
    return e.rejected ? `Not accepted` : e.auto ? (e.rows ? ? []).length > 0 ? `Reviewed automatically` : `Done automatically` : `Earlier review`
}

function Vr(e) {
    if (e.gate ? .gate || e.state !== `blocked`) return;
    let t = Array.isArray(e.sequence) ? e.sequence : [],
        n = e.dimensions && typeof e.dimensions == `object` ? e.dimensions : {},
        r = (e.blockers ? ? []).find(e => e && typeof e.dimension == `string`) ? .dimension,
        i = e => n[e],
        a = r ? t.findIndex(e => e.steps ? .includes(r)) : -1;
    if (a < 0 && (a = t.findIndex(e => (e.steps ? ? []).some(e => i(e) ? .status === `blocker`))), a < 0) return;
    let o = t[a],
        s = (o.steps ? ? []).map(e => {
            let t = i(e);
            return t && typeof t == `object` ? { ...t,
                step: t.step ? ? e
            } : void 0
        }).filter(e => !!e);
    return {
        gate: o.gate,
        label: o.label,
        index: a + 1,
        total: t.length,
        rows: s
    }
}

function Hr({
    gate: e,
    sequence: t,
    runMode: n,
    mode: r,
    runId: i,
    children: a,
    onRejectRow: o,
    rejectRowDisabled: s,
    rows: c = !0,
    period: l,
    verdict: u = !0
}) {
    let d = (e.rows ? ? []).filter(e => !!e && typeof e == `object`),
        [f, p] = (0, G.useState)(() => new Set),
        m = e => {
            let t = e.step ? ? ``,
                n = e.status === `attention` || e.status === `blocker`;
            return f.has(t) ? !n : n
        },
        h = e => p(t => {
            let n = new Set(t);
            return n.has(e) ? n.delete(e) : n.add(e), n
        }),
        g = `${e.index!=null&&e.total!=null?`Step ${e.index} of ${e.total} · `:``}${e.label??e.gate??`Checkpoint`}`,
        _ = d.filter(e => e.status === `blocker`).length,
        v = r === `history` || u ? zr(d) : ``,
        y = n === `auto` ? `Auto` : n === `copilot` ? `Copilot` : ``,
        b = k(e => tt(i, e.messages)),
        x = typeof e.status_text == `string` ? e.status_text : ``,
        S = r === `history` ? [b ? x : Br(e), v].filter(Boolean).join(` · `) : [y, l ? ? ``, v].filter(Boolean).join(` · `);
    return (0, J.jsxs)(`div`, {
        className: `cp-pending cp-ck cp-ck-${r}${_?` cp-pending-critical`:``}`,
        "data-run-id": i,
        "data-gate": e.gate,
        "data-mode": r,
        children: [(0, J.jsxs)(`div`, {
            className: `sp-drill-head`,
            children: [(0, J.jsx)(`div`, {
                className: `sp-drill-ic`,
                "aria-hidden": `true`,
                children: r === `history` ? `✓` : `✦`
            }), (0, J.jsxs)(`div`, {
                children: [(0, J.jsx)(`div`, {
                    className: `sp-drill-t`,
                    children: g
                }), S && (0, J.jsx)(`div`, {
                    className: `sp-drill-s`,
                    children: S
                })]
            })]
        }), c && t && t.length > 0 && (0, J.jsx)(Rr, {
            sequence: t,
            index: e.index,
            dims: Object.fromEntries(d.filter(e => !!e.step).map(e => [e.step, e]))
        }), c && d.length > 0 && (0, J.jsx)(`div`, {
            className: `sp-drill-checks`,
            children: d.map((t, n) => (0, J.jsx)(Mr, {
                row: t,
                open: m(t),
                onToggle: () => h(t.step ? ? ``),
                flagged: !!e.rejected && !!t.step && (e.rejected_steps ? ? []).includes(t.step),
                onRejectRow: r === `live` && !e.rejected && t.step ? o : void 0,
                rejectRowDisabled: s
            }, t.step ? ? n))
        }), a]
    })
}

function Ur(e) {
    let t = e && typeof e == `object` ? e : {};
    if (typeof t.outcome_kind == `string`) return [`done`, `partial`, `queued`].includes(t.outcome_kind);
    let n = !!t.data && typeof t.data == `object` && !!t.data.error;
    return (!!t.turn || t.status === `success`) && t.executed !== !1 && !n
}

function Wr(e, t, n) {
    let r = (0, G.useRef)(null),
        i = (0, G.useRef)(``),
        a = (0, G.useRef)(``),
        o = (0, G.useRef)(!1),
        [s] = (0, G.useState)(() => {
            let e = e => {
                let t = r.current;
                if (r.current = null, !t) return;
                let n = k.getState();
                n.setGestureInFlight(t, !1), e !== void 0 && (i.current && Ur(e) && n.retireGesture(i.current), a.current && a.current === n.threadKey && (o.current = !0, n.requestDrain()))
            };
            return {
                onSuccess: t => e(t),
                onError: () => e()
            }
        }),
        c = We(s),
        l = k(e => e.appendServerTurn),
        u = k(e => e.requestDrain),
        d = k(e => e.threadKey),
        f = k(e => e.streaming),
        p = k(e => e.gestureInFlight),
        m = k(e => e.retiredGestures),
        h = k(e => e.setGestureInFlight),
        g = k(e => e.retireGesture),
        [_, v] = (0, G.useState)(null),
        y = (0, G.useRef)(!1);
    y.current = c.isPending, (0, G.useEffect)(() => () => {
        let e = r.current;
        e && !y.current && h(e, !1)
    }, [h]);
    let b = e ? .confirmation ? .summary,
        x = e ? .confirmation ? .dimension ? ? ``,
        S = b ? .tool ? `${b.tool}:${x}` : ``,
        C = n && S && x ? `${n}:${S}` : ``,
        w = !!C,
        T = w && m.includes(C),
        ee = T ? _ ? ? `Approved.` : _,
        E = v,
        D = c.isPending || f || !!S && p.includes(S);
    return {
        confirm: n => {
            if (!b ? .tool || D || T) return;
            let s = d;
            h(S, !0), r.current = S, i.current = C, a.current = s, o.current = !1, c.mutate({
                tool_name: b.tool,
                arguments: b.arguments ? ? {},
                confirmed: !0,
                ...typeof e ? .confirmation ? .confirm_token == `string` && e.confirmation.confirm_token ? {
                    confirm_token: e.confirmation.confirm_token
                } : {},
                conversation_id : t
            }, {
                onSuccess: e => {
                    h(S, !1), r.current = null, s === k.getState().threadKey && !o.current && u(), w && Ur(e) && g(C);
                    let t = e && typeof e == `object` ? e : {},
                        i = !!t.turn && l(t.turn, s);
                    i && E(t.executed === !1 ? `Validated only — nothing was changed.` : `Approved.`), n ? .(e, s, i)
                },
                onError: e => {
                    h(S, !1), r.current = null, E(e.message)
                }
            })
        },
        busy: D,
        outcome: ee,
        setOutcome: E,
        canConfirm: !!b ? .tool && !T
    }
}

function Gr(e) {
    return Array.isArray(e) ? `[${e.map(Gr).join(`,`)}]` : e && typeof e == `object` ? `{${Object.keys(e).sort().map(t=>`${JSON.stringify(t)}:${Gr(e[t])}`).join(`,`)}}` : JSON.stringify(e ? ? null)
}

function Kr({
    row: e,
    pending: t,
    conversationId: n,
    runId: r,
    kind: i = `one`
}) {
    let a = i === `ready` ? e.ready_gesture : e.one_gesture,
        o = (t ? ? []).find(t => {
            if (t.approval ? .approval_token || t.status !== `requires_confirmation`) return !1;
            let n = t.confirmation;
            return n ? .summary ? .tool === a ? .tool ? n ? .dimension ? n.dimension === e.step : Gr(n ? .summary ? .arguments) === Gr(a ? .arguments) : !1
        }),
        {
            confirm: s,
            busy: c,
            outcome: l,
            canConfirm: u
        } = Wr(o, n, r);
    return !o || !u || !a ? .tool ? null : l ? (0, J.jsx)(`div`, {
        className: `cp-pending-outcome kd-det-out`,
        children: l
    }) : (0, J.jsx)(`button`, {
        type: `button`,
        className: `kd-det-act kd-det-gesture${i===`ready`?` kd-det-ready`:``}`,
        disabled: c,
        onClick: e => {
            e.stopPropagation(), s()
        },
        "data-step": e.step,
        "data-gesture": i,
        children: c ? i === `ready` ? `Continuing…` : `Approving…` : `${a.label??(i===`ready`?`Continue for the ready`:`Approve`)} ›`
    })
}
var qr = {
    done: `✓`,
    attention: `!`,
    blocker: `■`,
    skipped: `–`,
    failed: `✗`,
    stopped: `■`
};

function Jr(e, t) {
    if (!e || typeof e != `object`) return;
    let n = e,
        r = typeof n.step == `string` ? n.step : t;
    return r ? { ...n,
        step: r
    } : { ...n,
        step: void 0
    }
}

function Yr(e, t) {
    return t ? (e.steps ? ? []).map(e => Jr(t[e], e)).filter(e => !!e) : []
}

function Xr(e, t, n = !1) {
    let r = typeof e.run_id == `string` ? e.run_id : null;
    if (!r) return null;
    let i = t.pinned ? ? {},
        a = t.runs ? ? {};
    if (i[r]) return i[r];
    if (n) return null;
    let o = Object.values(a).find(e => e ? .runId === r);
    return Zr(e, o) && o ? .progress ? .gate ? o.progress.gate : e.progress ? .gate ? ? (typeof e.gate ? .gate == `string` && e.gate.gate ? e.gate.gate : null) ? ? o ? .progress ? .gate ? ? Vr(e) ? .gate ? ? null
}

function Zr(e, t) {
    if (!t || typeof e.run_id != `string` || t.runId !== e.run_id) return !1;
    let n = typeof e.updated_at == `string` ? Date.parse(e.updated_at) : NaN,
        r = typeof t.freshness == `string` ? Date.parse(t.freshness) : NaN;
    if (Number.isNaN(n) || Number.isNaN(r) || r <= n) return !1;
    let i = !!t.state && !!e.state && t.state !== e.state,
        a = !!t.progress ? .gate && !!e.progress ? .gate && t.progress.gate !== e.progress.gate;
    return i || a
}

function Qr(e, t) {
    let n = t ? ? ``,
        r = ce.has(n),
        i = e.findIndex(e => e.current);
    return e.map((e, t) => {
        let a = Array.isArray(e.steps) ? e.steps : [],
            o = Array.isArray(e.skipped) ? e.skipped : [],
            s = a.length > 0 && a.every(e => o.includes(e)),
            c;
        return c = s ? `skipped` : n === `completed` ? `done` : r ? void 0 : i < 0 ? `pending` : t < i ? `done` : t === i ? `current` : `pending`, {
            gate: e.phase,
            label: e.label,
            steps: a,
            skipped: s,
            ...c ? {
                state: c
            } : {},
            verdict: null,
            summary: null,
            focus: null
        }
    })
}

function $r(e, t) {
    if (e.state === `cancelled`) return e.stopped_at ? .index ? ? null;
    if (e.state === `failed` && typeof e.failed_step == `string`) {
        let n = t.findIndex(t => t.steps ? .includes(e.failed_step));
        return n >= 0 ? n + 1 : null
    }
    return null
}

function ei(e, t, n, r, i, a) {
    return e.state ? e.state : e.skipped ? `skipped` : i.state === `completed` ? `done` : a == null ? i.state === `failed` || i.state === `cancelled` ? `pending` : e.gate === r ? `current` : n.length > 0 ? `done` : `pending` : t < a ? `done` : t === a ? i.state === `failed` ? `failed` : `stopped` : `pending`
}
var ti = new Set([`blocked`, `approval_pending`]);

function ni(e, t, n) {
    let r = e || t.state || ``;
    return ti.has(r) ? !0 : n ? !!t.awaiting_step_confirm || !!t.awaiting_action_confirm || r === `ready` && !!t.awaiting_action : !1
}

function ri(e, t, n) {
    let r = e.verdict ? ? (n.some(e => e.status === `blocker`) ? `blocker` : n.some(e => e.status === `attention`) ? `attention` : n.length ? `ok` : null);
    return t === `done` && r === `blocker` ? `blocker` : t === `done` && r === `attention` ? `attention` : t === `current` && r === `blocker` ? `blocker current` : t === `pending` ? `todo` : t
}

function ii({
    wf: e,
    run: t,
    pending: n,
    conversationId: r,
    collapsed: i = !1,
    onRejectRow: a,
    rejectRowDisabled: o
}) {
    let s = t && typeof e.run_id == `string` && t.runId === e.run_id ? t : void 0,
        c = Zr(e, s),
        l = ni(s ? .state, e, !s || s.state === e.state),
        u = typeof e.run_id == `string` ? e.run_id : s ? .runId ? ? null,
        d = k(e => e.pinned ? ? {}),
        f = k(e => e.runs ? ? {}),
        p = k(e => e.togglePin),
        m = s ? .sequence && s.sequence.length > 0 ? s.sequence : Array.isArray(e.sequence) ? e.sequence : [];
    if (m.length === 0 && typeof e.gate ? .gate == `string` && e.gate.gate) {
        let t = Array.isArray(e.gate.rows) ? e.gate.rows : [];
        m = [{
            gate: e.gate.gate,
            label: e.gate.label ? ? e.gate.gate,
            steps: t.map(e => e && typeof e == `object` && typeof e.step == `string` ? e.step : ``).filter(Boolean)
        }]
    }
    let h = m.length === 0 && Array.isArray(e.phases) && e.phases.length > 0;
    if (h && (m = Qr(e.phases, s ? .state ? ? e.state)), !u || m.length === 0) return null;
    let g = c ? s ? .dimensions : (e.dimensions && typeof e.dimensions == `object` ? e.dimensions : s ? .dimensions) ? ? void 0,
        _ = t => !c && e.gate ? .gate === t && Array.isArray(e.gate.rows) && e.gate.rows.length > 0 ? e.gate.rows.map(e => Jr(e)).filter(e => !!e) : [],
        v = Xr(e, {
            runs: f,
            pinned: d
        }, i) ? ? (h && !i ? m.find(e => e.state === `current`) ? .gate ? ? null : null),
        y = m.length,
        b = $r(e, m);
    return (0, J.jsx)(`ul`, {
        className: `kd-plan kd-spine`,
        id: `kai-spine-${u}`,
        "aria-label": `Run steps`,
        "data-open-gate": v ? ? void 0,
        children: m.map((t, i) => {
            let s = Yr(t, g),
                f = s.length > 0 ? s : _(t.gate),
                m = ei(t, i + 1, f, v, e, b),
                h = t.summary ? ? (m === `skipped` ? `Not applicable to this company` : null),
                x = f.length > 0 || !!h && m !== `pending`,
                S = x && v === t.gate,
                C = d[u] === t.gate,
                w = `${ri(t,m,f)}${m===`current`&&l?` wait`:``}`,
                T = m === `current` && !w.includes(`blocker`) ? `` : qr[w.split(` `)[0]] ? ? ``;
            return (0, J.jsxs)(`li`, {
                className: `kd-plan-i ${w}${S?` open`:``}${x?` can`:``}`,
                "data-gate": t.gate,
                "data-state": m,
                "data-verdict": t.verdict ? ? void 0,
                "data-waiting": m === `current` && l ? `true` : void 0,
                "data-pinned": C ? `true` : void 0,
                children: [(0, J.jsx)(`span`, {
                    className: `kd-tk`,
                    "aria-hidden": `true`,
                    children: T
                }), (0, J.jsxs)(`span`, {
                    className: `kd-plan-b`,
                    children: [x ? (0, J.jsxs)(`button`, {
                        type: `button`,
                        className: `kd-plan-t cp-ck-rowbtn`,
                        "aria-expanded": S,
                        "aria-controls": `kai-spine-${u}-${t.gate}`,
                        onClick: () => p(u, t.gate),
                        title: C ? `Following the run again on click` : `Keep this step open`,
                        children: [(0, J.jsxs)(`span`, {
                            children: [i + 1, `. `, t.label]
                        }), (0, J.jsx)(`span`, {
                            className: `kd-cv`,
                            "aria-hidden": `true`,
                            children: S ? `▴` : `▾`
                        })]
                    }) : (0, J.jsx)(`span`, {
                        className: `kd-plan-t`,
                        children: (0, J.jsxs)(`span`, {
                            children: [i + 1, `. `, t.label]
                        })
                    }), !S && h && m !== `pending` && (0, J.jsx)(`span`, {
                        className: `kd-sub`,
                        children: h
                    }), S && (0, J.jsx)(`div`, {
                        className: `kd-det`,
                        id: `kai-spine-${u}-${t.gate}`,
                        children: f.length > 0 ? f.map(e => (0, J.jsx)(Mr, {
                            row: e,
                            open: e.status === `attention` || e.status === `blocker`,
                            onToggle: () => void 0,
                            onRejectRow: a && e.step ? a : void 0,
                            rejectRowDisabled: o,
                            gesture: !c && e.status === `blocker` && (e.one_gesture && typeof e.one_gesture == `object` || e.ready_gesture || e.split_note) ? (0, J.jsxs)(J.Fragment, {
                                children: [e.one_gesture && typeof e.one_gesture == `object` && (0, J.jsx)(Kr, {
                                    row: e,
                                    pending: n,
                                    conversationId: r,
                                    runId: u
                                }), e.ready_gesture && (0, J.jsx)(Kr, {
                                    kind: `ready`,
                                    row: e,
                                    pending: n,
                                    conversationId: r,
                                    runId: u
                                }), !e.ready_gesture && typeof e.split_note == `string` && e.split_note && (0, J.jsx)(`div`, {
                                    className: `kd-det-out kd-det-split-note`,
                                    children: e.split_note
                                })]
                            }) : void 0
                        }, e.step ? ? String(e.label ? ? Math.random()))) : (0, J.jsxs)(`div`, {
                            className: `kd-det-r info`,
                            children: [(0, J.jsx)(`span`, {
                                className: `kd-det-ic`,
                                "aria-hidden": `true`,
                                children: `i`
                            }), (0, J.jsx)(`div`, {
                                className: `kd-det-b`,
                                children: (0, J.jsx)(`div`, {
                                    className: `kd-det-s`,
                                    children: h ? ? `Step ${i+1} of ${y}`
                                })
                            })]
                        })
                    })]
                })]
            }, t.gate)
        })
    })
}
var ai = {
    payroll: `Payroll run`,
    compliance_cop: `Compliance Cop`
};

function oi(e) {
    return e ? ai[e] ? ? e.replace(/_/g, ` `) : `Run`
}

function si(e) {
    let t = typeof e.count == `number` && e.count > 0 ? e.count : 0;
    if (!t) return ``;
    let n = (Array.isArray(e.employee_numbers) ? e.employee_numbers : []).filter(e => typeof e == `string` && !!e).slice(0, 8),
        r = t > n.length ? ` …` : ``;
    return `${t} employee${t===1?``:`s`} set aside for the next batch${n.length?` · ${n.join(`, `)}${r}`:``}`
}

function ci({
    wf: e
}) {
    let t = e ? .deferred,
        n = t && typeof t == `object` ? si(t) : ``;
    return n ? (0, J.jsx)(`div`, {
        className: `cp-pending-msg cp-wf-deferred`,
        "data-deferred": t ? .count,
        children: n
    }) : null
}
var li = {
        run_calculation: {
            employees: `employees in the calculation request`,
            dispatched: `dispatched for calculation in this run`,
            pending_after: `still pending approval after calculation`
        },
        approve_run: {
            committed: `approved in this run`,
            pending: `still pending approval`
        },
        payslips: {
            released: `payslips queued now`,
            released_already: `already released before this run`,
            still_queued: `still queued`
        }
    },
    ui = {
        payslips_watch: {
            generated: `payslips generated`,
            eligible: `eligible for a payslip`,
            on_hold: `on hold`,
            failed: `failed`
        },
        errors_gate: {
            total_failed: `calculation errors`,
            employees_checked: `employees checked`
        }
    },
    di = {
        payroll_complete: {
            total: `employees in the month`,
            approved: `approved`,
            on_hold: `on salary hold`,
            pending: `neither approved nor on hold`
        },
        entitlement: {
            violations: `audit violations`,
            warnings: `audit warnings`
        },
        package_review: {
            generated: `statutory files generated`,
            expected: `files expected`
        }
    };

function fi(e) {
    if (!e) return null;
    let t = new Date(`${e}T00:00:00`);
    return Number.isNaN(t.getTime()) ? null : t
}

function pi(e, t = new Date) {
    let n = new Date(t.getFullYear(), t.getMonth(), t.getDate());
    return Math.round((e.getTime() - n.getTime()) / 864e5)
}

function mi(e) {
    if (!e.due_date) return ``;
    let t = fi(e.due_date);
    if (!t) return `due ${e.due_date}`;
    let n = t.toLocaleDateString(`en-IN`, {
            day: `numeric`,
            month: `short`
        }),
        r = pi(t);
    return r < 0 ? `due ${n} · overdue by ${-r} day${-r===1?``:`s`}` : r === 0 ? `due ${n} · today` : `due ${n} · in ${r} day${r===1?``:`s`}`
}

function hi({
    wf: e
}) {
    let t = e.compliance_package ? .exports;
    return !Array.isArray(t) || t.length === 0 ? null : (0, J.jsx)(`div`, {
        className: `cp-files`,
        role: `list`,
        "aria-label": `Statutory files`,
        children: t.map(e => {
            let t = e.link ? W(e.link.url) : null,
                n = lr(e.status),
                r = e.status === `success`,
                i = `${e.label??e.kind}${e.period?` · ${e.period}`:``}`;
            return (0, J.jsxs)(`div`, {
                className: `cp-file cp-file-${r?`ok`:e.status===`failed`?`failed`:`pending`}`,
                role: `listitem`,
                "data-kind": e.kind,
                "data-status": e.status,
                children: [(0, J.jsx)(`span`, {
                    className: `cp-file-ic`,
                    "aria-hidden": `true`,
                    children: r ? `✓` : e.status === `failed` ? `✗` : `○`
                }), (0, J.jsxs)(`span`, {
                    className: `cp-file-body`,
                    children: [(0, J.jsx)(`span`, {
                        className: `cp-file-t`,
                        children: i
                    }), (0, J.jsxs)(`span`, {
                        className: `cp-file-s`,
                        children: [n, !r && e.reason ? ` — ${e.reason}` : ``, typeof e.challans == `number` ? ` · ${e.challans} challan${e.challans===1?``:`s`}` : ``, r && !e.link ? ` — download not available to you` : ``, e.due_date ? (0, J.jsx)(`span`, {
                            title: e.due_label,
                            children: ` · ${mi(e)}`
                        }) : ``]
                    })]
                }), t && (0, J.jsx)(`span`, {
                    className: `cp-file-dl`,
                    children: (0, J.jsx)(sr, {
                        actions: [{
                            label: e.link ? .label ? ? `Download`,
                            aria_label: `${e.link?.label??`Download`} — ${i}`,
                            url: e.link ? .url,
                            new_tab: !!e.link ? .new_tab
                        }]
                    })
                })]
            }, e.kind)
        })
    })
}

function gi(e) {
    let t = e => e ? `${e.index!=null&&e.total!=null?`Step ${e.index} of ${e.total} · `:``}${e.label??e.gate??``}`.trim() : ``;
    switch (e.state) {
        case `completed`:
            return `Every step of the run is complete.`;
        case `cancelled`:
            {
                let n = t(e.stopped_at);
                return n ? `Run stopped at ${n} — reviewed, not accepted.` : `Run stopped before it finished.`
            }
        case `failed`:
            {
                let t = typeof e.failed_step == `string` ? e.failed_step : ``,
                    n = (t && e.dimensions ? e.dimensions[t] : void 0) ? .label ? ? (t ? t.replace(/_/g, ` `) : ``);
                return n ? `Run failed at ${n} — this step did not complete.` : `Run failed — a step did not complete.`
            }
        case `rejected`:
            return `Run rejected.`;
        case `expired`:
            return `Run expired before it was approved.`;
        default:
            return `Run ${e.state??`ended`}.`
    }
}

function Z(e) {
    return e.toLocaleString(`en-IN`, {
        maximumFractionDigits: 2
    })
}

function _i(e, t, n) {
    let r = e.dimensions ? .[t] ? .figures,
        i = r && typeof r == `object` ? r[n] : void 0;
    return typeof i == `number` ? i : null
}

function vi(e, t, n) {
    return `${Z(e)} ${e===1?t:n}`
}

function yi({
    rows: e
}) {
    return (0, J.jsx)(`div`, {
        className: `cp-score`,
        "data-testid": `cp-scorecard`,
        children: e.map(e => (0, J.jsxs)(`div`, {
            className: `cp-score-row t-${e.tone}`,
            "data-row": e.key,
            "data-tone": e.tone,
            children: [(0, J.jsxs)(`div`, {
                className: `cp-score-top`,
                children: [(0, J.jsx)(`span`, {
                    className: `cp-score-l`,
                    children: e.label
                }), (0, J.jsx)(`span`, {
                    className: `cp-score-v`,
                    children: e.value
                })]
            }), e.pct != null && (0, J.jsx)(`div`, {
                className: `cp-score-bar`,
                "aria-hidden": `true`,
                children: (0, J.jsx)(`i`, {
                    style: {
                        width: `${Math.min(100,Math.max(0,e.pct))}%`
                    }
                })
            }), (0, J.jsx)(`div`, {
                className: `cp-score-s`,
                children: e.sub
            })]
        }, e.key))
    })
}

function bi(e, t) {
    return (0, J.jsxs)(J.Fragment, {
        children: [Z(e), (0, J.jsxs)(`span`, {
            className: `cp-score-of`,
            children: [` / `, Z(t)]
        })]
    })
}

function xi({
    wf: e
}) {
    let t = _i(e, `payroll_complete`, `total`),
        n = _i(e, `payroll_complete`, `approved`),
        r = _i(e, `payroll_complete`, `on_hold`),
        i = _i(e, `payroll_complete`, `pending`),
        a = _i(e, `entitlement`, `violations`),
        o = _i(e, `entitlement`, `warnings`),
        s = _i(e, `package_review`, `generated`),
        c = _i(e, `package_review`, `expected`),
        l = [];
    if (t != null && n != null) {
        let e = n + (r ? ? 0),
            a = i ? ? Math.max(0, t - e),
            o = [];
        r && o.push(vi(r, `on salary hold`, `on salary hold`)), a && o.push(vi(a, `neither approved nor on hold`, `neither approved nor on hold`)), l.push({
            key: `payroll`,
            label: `Payroll approved`,
            value: (0, J.jsxs)(J.Fragment, {
                children: [Z(n), (0, J.jsxs)(`span`, {
                    className: `cp-score-of`,
                    children: [` / `, Z(t)]
                })]
            }),
            sub: o.length ? o.join(` · `) : t === 0 ? `no employees in the month` : `every employee approved`,
            tone: a > 0 || t === 0 ? `warn` : `ok`,
            pct: t > 0 ? Math.round(e / t * 100) : 0
        })
    }
    if (a != null || o != null) {
        let e = a != null && o != null,
            t = e && a === 0 && o === 0;
        l.push({
            key: `audit`,
            label: `Audit findings`,
            value: t ? `None` : (0, J.jsxs)(J.Fragment, {
                children: [a != null && (0, J.jsx)(`span`, {
                    className: a > 0 ? `cp-score-bad` : void 0,
                    children: vi(a, `violation`, `violations`)
                }), a != null && o != null && (0, J.jsx)(`span`, {
                    className: `cp-score-of`,
                    children: ` · `
                }), o != null && (0, J.jsx)(`span`, {
                    className: o > 0 ? `cp-score-warn` : void 0,
                    children: vi(o, `warning`, `warnings`)
                })]
            }),
            sub: e ? `from the month's compliance audit` : `partial audit figures — see the steps above`,
            tone: (a ? ? 0) > 0 ? `bad` : (o ? ? 0) > 0 ? `warn` : e ? `ok` : `warn`,
            pct: null
        })
    }
    return s != null && c != null && l.push({
        key: `files`,
        label: `Statutory files`,
        value: (0, J.jsxs)(J.Fragment, {
            children: [Z(s), (0, J.jsxs)(`span`, {
                className: `cp-score-of`,
                children: [` / `, Z(c)]
            })]
        }),
        sub: c === 0 ? `nothing due for this company` : s >= c ? `every file generated` : `${vi(c-s,`file`,`files`)} not generated — see the list below`,
        tone: c === 0 || s >= c ? `ok` : s === 0 ? `bad` : `warn`,
        pct: c > 0 ? Math.round(s / c * 100) : 0
    }), l.length === 0 ? null : (0, J.jsx)(yi, {
        rows: l
    })
}

function Q(e, t, n, r) {
    let i = t === `out` ? e.action_outputs ? .[n] : e.dimensions ? .[n] ? .metrics,
        a = i && typeof i == `object` ? i[r] : void 0;
    return typeof a == `number` ? a : null
}

function Si({
    wf: e
}) {
    let t = Q(e, `out`, `run_calculation`, `employees`),
        n = Q(e, `out`, `run_calculation`, `dispatched`),
        r = Q(e, `out`, `run_calculation`, `pending_after`),
        i = Q(e, `out`, `approve_run`, `committed`),
        a = Q(e, `out`, `approve_run`, `pending`),
        o = Q(e, `met`, `payslips_watch`, `generated`),
        s = Q(e, `met`, `payslips_watch`, `eligible`),
        c = Q(e, `met`, `payslips_watch`, `on_hold`),
        l = Q(e, `met`, `payslips_watch`, `failed`),
        u = Q(e, `out`, `payslips`, `still_queued`),
        d = Q(e, `out`, `payslips`, `released_already`),
        f = Q(e, `met`, `errors_gate`, `total_failed`),
        p = Q(e, `met`, `errors_gate`, `employees_checked`),
        m = [];
    if (t != null && n != null) {
        let e = [`${Z(n)} of ${Z(t)} in the calculation request`];
        r && e.push(`${Z(r)} still pending approval after calculation`), m.push({
            key: `calculation`,
            label: `Sent for calculation`,
            value: bi(n, t),
            sub: e.join(` · `),
            tone: t > 0 && n >= t && !r ? `ok` : `warn`,
            pct: t > 0 ? Math.round(n / t * 100) : 0
        })
    }
    if (i != null && m.push({
            key: `approval`,
            label: `Approved`,
            value: a ? bi(i, i + a) : Z(i),
            sub: a ? `${Z(a)} still pending approval` : i > 0 ? `approved in this run` : `no employee approved in this run`,
            tone: a || i === 0 ? `warn` : `ok`,
            pct: a != null && i + a > 0 ? Math.round(i / (i + a) * 100) : null
        }), o != null && s != null) {
        let e = [];
        o < s && e.push(`${Z(s-o)} eligible without a payslip`), c && e.push(`${Z(c)} on hold`), l && e.push(`${Z(l)} failed`), u && e.push(`${Z(u)} still queued`), d && e.push(`${Z(d)} already released before this run`), m.push({
            key: `payslips`,
            label: `Payslips`,
            value: bi(o, s),
            sub: e.length ? e.join(` · `) : s === 0 ? `no employee eligible for a payslip` : `every eligible employee has a payslip`,
            tone: l ? `bad` : s === 0 || o < s || u ? `warn` : `ok`,
            pct: s > 0 ? Math.round(o / s * 100) : 0
        })
    }
    if (f != null) {
        let e = p == null ? `` : ` · ${Z(p)} checked`;
        m.push({
            key: `errors`,
            label: `Calculation check`,
            value: f === 0 ? `None` : vi(f, `error`, `errors`),
            sub: f === 0 ? `No calculation errors${e}` : `${vi(f,`calculation error`,`calculation errors`)}${e}`,
            tone: f > 0 ? `bad` : `ok`,
            pct: p != null && p > 0 ? Math.round(Math.max(0, p - f) / p * 100) : null
        })
    }
    return m.length === 0 ? null : (0, J.jsx)(yi, {
        rows: m
    })
}

function Ci({
    wf: e
}) {
    if (e.workflow === `compliance_cop`) {
        let t = xi({
            wf: e
        });
        if (t) return t
    }
    if (e.workflow === `payroll`) {
        let t = Si({
            wf: e
        });
        if (t) return t
    }
    let t = [];
    for (let [n, r] of Object.entries(li)) {
        let i = e.action_outputs ? .[n];
        if (!(!i || typeof i != `object`))
            for (let [e, n] of Object.entries(r)) {
                let r = i[e];
                typeof r == `number` && t.push([n, r])
            }
    }
    for (let [n, r] of Object.entries(ui)) {
        let i = e.dimensions ? .[n] ? .metrics;
        if (!(!i || typeof i != `object`))
            for (let [e, n] of Object.entries(r)) {
                let r = i[e];
                typeof r == `number` && t.push([n, r])
            }
    }
    for (let [n, r] of Object.entries(di)) {
        let i = e.dimensions ? .[n] ? .figures;
        if (!(!i || typeof i != `object`))
            for (let [e, n] of Object.entries(r)) {
                let r = i[e];
                typeof r == `number` && t.push([n, r])
            }
    }
    return t.length === 0 ? null : (0, J.jsx)(`div`, {
        className: `sp-kpi-grid`,
        children: t.map(([e, t]) => (0, J.jsxs)(`div`, {
            className: `sp-kpi`,
            children: [(0, J.jsx)(`div`, {
                className: `sp-kpi-v`,
                children: Z(t)
            }), (0, J.jsx)(`div`, {
                className: `sp-kpi-l`,
                children: e
            })]
        }, e))
    })
}

function wi({
    summary: e
}) {
    let t = e,
        n = Array.isArray(t.sequence) ? t.sequence : [],
        r = t.state === `completed` ? `done` : t.state === `failed` ? `failed` : `stopped`,
        i = de(t.month, t.year);
    return (0, J.jsxs)(`div`, {
        className: `cp-pending cp-ck cp-ck-history cp-run-summary cp-run-${r}`,
        "data-run-id": t.run_id,
        "data-state": t.state,
        children: [(0, J.jsxs)(`div`, {
            className: `sp-drill-head`,
            children: [(0, J.jsx)(`div`, {
                className: `sp-drill-ic`,
                "aria-hidden": `true`,
                children: t.state === `completed` ? `✓` : t.state === `failed` ? `✗` : `■`
            }), (0, J.jsxs)(`div`, {
                children: [(0, J.jsxs)(`div`, {
                    className: `sp-drill-t`,
                    children: [oi(t.workflow), i ? ` · ${i}` : ``, ` `, t.state === `completed` ? `complete` : t.state === `failed` ? `failed` : `stopped`]
                }), (0, J.jsx)(`div`, {
                    className: `sp-drill-s`,
                    children: gi(t)
                })]
            })]
        }), (0, J.jsx)(ci, {
            wf: t
        }), (n.length > 0 || Array.isArray(t.phases) && t.phases.length > 0) && (0, J.jsx)(ii, {
            wf: t,
            conversationId: null,
            collapsed: !0
        }), (0, J.jsx)(hi, {
            wf: t
        }), (0, J.jsx)(Ci, {
            wf: t
        })]
    })
}

function Ti(e) {
    if (!e || typeof e != `object`) return `Done.`;
    let t = e;
    if (t.workflow) return `Approved — the workflow is continuing.`;
    if (t.result && typeof t.result == `object`) return Ti(t.result);
    let n = t.error;
    if (n) {
        if (typeof n == `string`) return n;
        if (typeof n == `object`) {
            let e = n;
            if (typeof e.message == `string`) return e.message;
            if (typeof e.code == `string`) return e.code
        }
        return `That action could not be completed.`
    }
    if (t.status === `requires_confirmation` || t.status === `requires_approval`) return `This still needs confirmation — nothing has run yet.`;
    if (t.executed === !1) {
        let e = typeof t.message == `string` ? t.message : ``;
        return `Validated only — nothing was changed. Complete this in the Kredily app.${e?` ${e}`:``}`
    }
    return typeof t.message == `string` ? t.message : typeof t.text == `string` ? t.text : `Done.`
}

function Ei(e) {
    if (!e || typeof e != `object`) return [];
    let t = e;
    if (Array.isArray(t.actions)) {
        let e = _(se).safeParse(t.actions);
        return e.success ? e.data : []
    }
    return t.result && typeof t.result == `object` ? Ei(t.result) : []
}

function Di(e) {
    if (!e) return `this action`;
    let t = e.replace(/_/g, ` `).trim();
    return t.charAt(0).toUpperCase() + t.slice(1)
}

function Oi(e) {
    let t = [],
        n = e ? .dimensions ? ? {},
        r = n.post_run_variance ? .figures ? ? {},
        i = e => `${e<0?`−`:``}₹${Math.abs(e).toLocaleString(`en-IN`,{maximumFractionDigits:0})}`;
    typeof r.employees == `number` && t.push([`employees`, r.employees.toLocaleString(`en-IN`)]), typeof r.net == `number` && t.push([`net pay`, i(r.net)]), typeof r.net_delta == `number` && t.push([`vs previous month`, `${r.net_delta>0?`+`:``}${i(r.net_delta)}`]), typeof r.high == `number` && t.push([`high findings`, r.high.toLocaleString(`en-IN`)]), typeof r.attention == `number` && t.push([`attention findings`, r.attention.toLocaleString(`en-IN`)]);
    let a = n.errors_gate ? .metrics ? ? {};
    return typeof a.total_failed == `number` && t.push([`calculation errors`, a.total_failed.toLocaleString(`en-IN`)]), typeof a.employees_checked == `number` && t.push([`employees checked`, a.employees_checked.toLocaleString(`en-IN`)]), t
}

function ki({
    item: e,
    conversationId: t,
    run: n,
    runId: r
}) {
    let i = Dt(),
        a = kt(),
        o = k(e => e.appendServerTurn),
        s = k(e => e.retirePending),
        c = k(e => e.requestDrain),
        l = k(e => e.threadKey),
        [u, d] = (0, G.useState)(null),
        [f, p] = (0, G.useState)([]),
        m = (t, n, r, i = !1) => {
            N(t) && re(w, e.confirmation ? .summary ? .tool ? ? e.approval ? .tool), n === l && !i && c();
            let u = t && typeof t == `object` ? t.turn : void 0;
            if (u && o(u, n, r)) {
                d(`Approved.`);
                return
            }
            let f = t && typeof t == `object` ? t : {};
            r && f.approved === !0 && !f.error && s && s(r), d(Ti(t));
            let m = Ei(t);
            m.length > 0 && (p(m), a(m))
        },
        h = e.status === `requires_approval` || !!e.approval ? .approval_token,
        g = e.confirmation ? .summary,
        _ = typeof g ? .batch_count == `number` ? g.batch_count : 0,
        v = _ > 1 ? ` This covers ${_} items.` : ``,
        y = typeof e.confirmation ? .user_message == `string` ? e.confirmation.user_message.trim() : ``,
        b = (typeof e.approval ? .user_message == `string` ? e.approval.user_message.trim() : ``) || y || (h ? `${Di(g?.tool)} needs approval before it can run.${v}` : `${Di(g?.tool)} — confirm to run this.${v}`),
        x = Wr(e, t, r ? ? (typeof n ? .run_id == `string` ? n.run_id : null)),
        S = k(e => e.streaming),
        C = x.busy || i.isPending || S,
        T = () => {
            g ? .tool && x.confirm((e, t, n) => {
                n || m(e, t, void 0, !0)
            })
        },
        ee = () => {
            let n = e.approval ? .approval_token;
            if (!n) return;
            let r = l;
            i.mutate({
                approval_token: n,
                conversation_id: t
            }, {
                onSuccess: e => m(e, r, n),
                onError: e => d(e.message)
            })
        },
        E = h && !!n ? .run_id && n.state === `approval_pending`,
        D = E ? Oi(n) : [];
    return (0, J.jsxs)(`div`, {
        className: `cp-pending${h?` cp-pending-critical`:``}${E?` cp-ck cp-ck-live`:``}`,
        "data-run-id": E ? n ? .run_id : void 0,
        children: [E ? (0, J.jsxs)(`div`, {
            className: `kd-ready`,
            children: [(0, J.jsx)(`div`, {
                className: `kd-ready-t`,
                children: n ? .gate ? .label ? `${n.gate.label} — waiting for your approval` : `Waiting for your approval`
            }), (0, J.jsx)(`div`, {
                className: `kd-ready-n`,
                children: b
            }), (0, J.jsx)(ci, {
                wf: n
            }), D.length > 0 && (0, J.jsxs)(J.Fragment, {
                children: [(0, J.jsx)(`div`, {
                    className: `sp-kpi-grid`,
                    children: D.map(([e, t]) => (0, J.jsxs)(`div`, {
                        className: `sp-kpi`,
                        children: [(0, J.jsx)(`div`, {
                            className: `sp-kpi-v`,
                            children: t
                        }), (0, J.jsx)(`div`, {
                            className: `sp-kpi-l`,
                            children: e
                        })]
                    }, e))
                }), (0, J.jsx)(`div`, {
                    className: `kd-ready-s`,
                    children: `from the calculation review`
                })]
            })]
        }) : (0, J.jsx)(`div`, {
            className: `cp-pending-msg`,
            children: b
        }), u === null && x.outcome === null ? (0, J.jsx)(`div`, {
            className: `cp-pending-actions`,
            children: h ? (0, J.jsx)(`button`, {
                type: `button`,
                className: `cp-btn cp-btn-primary`,
                disabled: C,
                onClick: ee,
                children: C ? `Approving…` : `Approve & run`
            }) : (0, J.jsx)(`button`, {
                type: `button`,
                className: `cp-btn cp-btn-primary`,
                disabled: C,
                onClick: T,
                children: C ? `Running…` : `Confirm & run`
            })
        }) : (0, J.jsxs)(J.Fragment, {
            children: [(0, J.jsx)(`div`, {
                className: `cp-pending-outcome`,
                children: u ? ? x.outcome
            }), (0, J.jsx)(sr, {
                actions: f
            })]
        })]
    })
}

function Ai(e) {
    return e ? e === `payroll` ? `payroll` : oi(e) : `workflow`
}
var ji = new Set([`completed`, `cancelled`, `failed`, `rejected`, `expired`]);

function Mi(e) {
    return !e.state || e.state === `approval_pending` ? !1 : ji.has(e.state) ? e.state === `failed` : !!(e.awaiting_step_confirm || e.awaiting_action_confirm || e.state === `blocked` || e.state === `ready` && e.awaiting_action)
}
var Ni = {
    needs_formal_approval: `needs its own formal approval`,
    after_async_step: `runs after a background job finishes`,
    payload_not_known_yet: `depends on an earlier step's result`,
    not_an_action: `is a check, not a change`,
    will_be_skipped: `will be skipped`,
    already_executed: `already ran`
};

function Pi(e) {
    return Ni[e] ? ? `will be confirmed separately`
}

function Fi(e, t) {
    return e.error === `stale_checkpoint` ? `This card is for an earlier step — the run has moved on. Use the run’s live card in this thread.` : e.error === `binding_required` ? `This step is confirmed from its own card in the onboarding panel — open it there and confirm.` : typeof e.message == `string` ? e.message : t
}

function Ii({
    summary: e,
    checkpoint: t,
    pending: n
}) {
    let [r, i] = (0, G.useState)(e), [a, o] = (0, G.useState)(e), [s, c] = (0, G.useState)(null), [l, u] = (0, G.useState)(!1), d = k(e => e.appendServerTurn), f = k(e => e.threadKey), p = k(e => e.pinned ? ? {}), m = k(e => e.conversationId), h = k(e => e.runs ? ? {}), g = k(e => r.workflow === `payroll` || r.workflow === `compliance_cop` ? e.runs ? .[r.workflow] : void 0), _ = k(e => e.requestDrain), v = (0, G.useRef)(0);
    (0, G.useLayoutEffect)(() => {
        v.current += 1
    }, [e]), e !== a && (o(e), i(e), c(null), u(!1));
    let y = ze(),
        b = (0, G.useRef)(!1),
        x = k(e => e.send),
        S = k(e => e.streaming),
        C = Zr(r, g);
    if (l || C || !Mi(r)) {
        let e = !ce.has(r.state ? ? ``) && typeof r.run_id == `string` ? (0, J.jsx)(ii, {
            wf: r,
            run: g,
            pending: n,
            conversationId: m
        }) : null;
        return (0, J.jsxs)(J.Fragment, {
            children: [t ? (0, J.jsx)(Hr, {
                gate: t.gate,
                sequence: t.sequence,
                runMode: t.payroll_mode,
                runId: t.run_id,
                mode: `history`
            }) : null, !l && !C && e ? (0, J.jsx)(ci, {
                wf: r
            }) : null, e]
        })
    }
    let w = () => {
            if (!r.run_id || b.current) return;
            b.current = !0, c(null);
            let e = v.current,
                t = typeof r.gate ? .gate == `string` && r.gate.gate ? r.gate.gate : void 0,
                n = typeof r.post_action_block ? .review_digest == `string` && r.post_action_block.review_digest ? r.post_action_block.review_digest : void 0,
                a = f;
            y.mutate({
                run_id: r.run_id,
                action: `advance`,
                ...t ? {
                    checkpoint: t
                } : {},
                ...n ? {
                    review_digest: n
                } : {}
            }, {
                onSuccess: t => {
                    if (b.current = !1, _(), e !== v.current) return;
                    let n = t;
                    if (n && n.ok === !1) {
                        c(Fi(n.workflow ? ? {}, `Could not continue — try again from the workflow screen.`));
                        return
                    }
                    if (n ? .turn && d(n.turn, a)) {
                        u(!0);
                        return
                    }
                    let r = n ? .workflow;
                    r ? i(r) : c(`Could not continue — try again from the workflow screen.`)
                },
                onError: () => {
                    b.current = !1, e === v.current && c(`Could not continue — try again from the workflow screen.`)
                }
            })
        },
        T = e => {
            if (!r.run_id || b.current || E) return;
            let t = typeof r.gate ? .gate == `string` && r.gate.gate ? r.gate.gate : void 0;
            if (!t) return;
            b.current = !0, c(null);
            let n = v.current,
                i = f;
            y.mutate({
                run_id: r.run_id,
                action: `reject`,
                checkpoint: t,
                reason: ``,
                ...e ? .length ? {
                    steps: e
                } : {}
            }, {
                onSuccess: e => {
                    if (b.current = !1, _(), n !== v.current) return;
                    let t = e;
                    if (t ? .turn && d(t.turn, i)) {
                        u(!0);
                        return
                    }
                    c(Fi(t ? .workflow ? ? {}, `Could not record that — try again.`))
                },
                onError: () => {
                    b.current = !1, n === v.current && c(`Could not record that — try again.`)
                }
            })
        },
        ee = e => {
            if (!r.run_id || b.current) return;
            let t = e.map(e => ({
                step: e.step,
                digest: e.digest
            }));
            if (t.length === 0) return;
            b.current = !0, c(null);
            let n = v.current;
            y.mutate({
                run_id: r.run_id,
                action: `approve_steps`,
                steps: t
            }, {
                onSuccess: e => {
                    if (b.current = !1, _(), n !== v.current) return;
                    let t = e,
                        r = t ? .workflow ? ? {};
                    if (t ? .ok) {
                        w();
                        return
                    }
                    c((typeof r.message == `string` ? r.message : null) ? ? `Could not approve those steps — try continuing one at a time.`)
                },
                onError: () => {
                    b.current = !1, n === v.current && c(`Could not approve those steps — try continuing one at a time.`)
                }
            })
        },
        E = y.isPending || S,
        D = de(r.month, r.year),
        te = `${Ai(r.workflow)}${D?` · ${D}`:``} — ${r.state}`,
        O = null,
        ne = null;
    if (r.awaiting_action_confirm) {
        let e = r.awaiting_action_confirm,
            t = r.batch_preview ? ? [],
            n = t.filter(e => e.will_run && e.batchable && e.digest),
            i = t.filter(e => e.will_run && !(e.batchable && e.digest)),
            a = Object.entries(r.grant_refusals ? ? {});
        O = (0, J.jsxs)(J.Fragment, {
            children: [(0, J.jsx)(`div`, {
                className: `cp-pending-msg`,
                children: e.user_message ? ? `${e.label??`This step`} needs your confirmation.`
            }), a.length > 0 && (0, J.jsx)(`div`, {
                className: `cp-pending-msg cp-wf-error`,
                children: a.some(([, e]) => e === `payload_changed`) ? `What this step would do changed since you approved it, so it is asking again.` : `A previous approval no longer applies, so this step is asking again.`
            }), n.length > 1 && (0, J.jsx)(`ul`, {
                className: `cp-pending-msg cp-wf-steps`,
                children: n.map(e => (0, J.jsxs)(`li`, {
                    children: [e.label, e.summary ? ` — ${e.summary}` : ``]
                }, e.step))
            }), i.length > 0 && (0, J.jsxs)(`div`, {
                className: `cp-pending-msg cp-wf-steps-separate`,
                children: [i.map(e => `${e.label} ${Pi(e.reason)}`).join(`; `), ` — each will ask you separately.`]
            })]
        }), ne = (0, J.jsxs)(J.Fragment, {
            children: [(0, J.jsx)(`button`, {
                type: `button`,
                className: `cp-btn cp-btn-primary`,
                disabled: E,
                onClick: w,
                children: E ? `Continuing…` : `Confirm this step`
            }), n.length > 1 && (0, J.jsx)(`button`, {
                type: `button`,
                className: `cp-btn`,
                disabled: E,
                onClick: () => ee(n),
                children: E ? `Approving…` : `Approve all ${n.length} steps`
            })]
        })
    } else if (ji.has(r.state ? ? ``) && r.state !== `failed`) return null;
    else if (r.state === `failed`) O = (0, J.jsx)(`div`, {
        className: `cp-pending-msg`,
        children: r.user_message ? ? `This run stopped. Kai has the detail above — fix the cause, then start a fresh run.`
    }), ne = null;
    else if (r.awaiting_step_confirm) {
        let e = r.step ? ? {},
            t = typeof r.gate ? .gate == `string` && !!r.gate.gate;
        O = (0, J.jsxs)(`div`, {
            className: `cp-pending-msg`,
            children: [e.label ? ? `Step reviewed`, e.detail ? ` — ${e.detail.replace(/[.\s]+$/,``)}` : ``, `.`, ` `, t ? `Accept to continue.` : `Confirm to continue.`]
        }), ne = (0, J.jsxs)(J.Fragment, {
            children: [(0, J.jsx)(`button`, {
                type: `button`,
                className: `cp-btn cp-btn-primary`,
                disabled: E,
                onClick: w,
                children: E ? `Continuing…` : r.gate ? .gate ? `Accept & continue` : `Confirm & continue`
            }), t && (0, J.jsx)(`button`, {
                type: `button`,
                className: `cp-btn`,
                disabled: E,
                onClick: () => T(),
                children: E ? `Sending…` : `Flag an issue`
            })]
        })
    } else if (r.state === `blocked`) {
        let e = r.blockers ? ? [],
            t = B(r.gate) ? ? Vr(r),
            n = Xr(r, {
                runs: h,
                pinned: p
            }),
            i = new Map((t ? .rows ? ? []).filter(e => e.step).map(e => [e.step, e]));
        O = (0, J.jsx)(`ul`, {
            className: `cp-pending-msg cp-wf-blockers`,
            children: e.length === 0 ? (0, J.jsx)(`li`, {
                children: `Blocked.`
            }) : e.map((e, t) => {
                let a = e.dimension ? i.get(e.dimension) : void 0,
                    o = !!a && !!r.sequence ? .find(e => e.gate === n) ? .steps ? .includes(e.dimension),
                    s = o && typeof a ? .detail == `string` && !!a.detail.trim(),
                    c = o && !!a ? .fix ? .url,
                    l = s ? `` : e.message ? ? (e.dimension ? _r(e.dimension) : ``);
                return (0, J.jsxs)(`li`, {
                    children: [
                        [l, e.corrective_action ? ? ``].filter(Boolean).join(l ? ` — ` : ``), !c && e.fix ? .url && (0, J.jsx)(sr, {
                            actions: [{
                                label: e.fix.label,
                                url: e.fix.url,
                                new_tab: !!e.fix.new_tab
                            }]
                        })
                    ]
                }, t)
            })
        });
        let a = r.post_action_block ? .acknowledgeable === !0,
            o = e.length > 0 && e.every(e => e.check_failed === !0);
        ne = (0, J.jsx)(`button`, {
            type: `button`,
            className: `cp-btn cp-btn-primary`,
            disabled: E,
            onClick: w,
            children: E ? a ? `Approving…` : `Re-checking…` : a ? `Approve & continue` : o ? `Retry check` : `Resume`
        })
    } else r.state === `ready` && r.awaiting_action && (O = (0, J.jsx)(`div`, {
        className: `cp-pending-msg`,
        children: r.user_message ? ? `Validations passed${r.readiness_score==null?``:` (readiness ${r.readiness_score})`}.`
    }), ne = (0, J.jsx)(`button`, {
        type: `button`,
        className: `cp-btn cp-btn-primary`,
        disabled: S,
        onClick: () => void x(r.run_id ? `Proceed and run the ${Ai(r.workflow)} now (run ${r.run_id}).` : `Proceed and run the ${Ai(r.workflow)} now.`),
        children: `Proceed`
    }));
    let re = B(r.gate) ? ? Vr(r),
        A = (0, J.jsx)(ci, {
            wf: r
        });
    return re ? (0, J.jsxs)(Hr, {
        gate: re,
        sequence: r.sequence,
        runMode: r.payroll_mode,
        runId: r.run_id,
        mode: `live`,
        period: D,
        verdict: !((g && g.runId === r.run_id ? g.progress : null) ? ? r.progress),
        rows: !1,
        onRejectRow: r.awaiting_step_confirm && re.gate ? e => T([e]) : void 0,
        rejectRowDisabled: E,
        children: [A, O, s && (0, J.jsx)(`div`, {
            className: `cp-pending-msg cp-wf-error`,
            children: s
        }), (0, J.jsx)(`div`, {
            className: `cp-pending-actions`,
            children: ne
        }), (0, J.jsx)(ii, {
            wf: r,
            run: g,
            pending: n,
            conversationId: m,
            onRejectRow: r.awaiting_step_confirm && re.gate ? e => T([e]) : void 0,
            rejectRowDisabled: E
        })]
    }) : (0, J.jsxs)(`div`, {
        className: `cp-pending cp-wf-card`,
        "data-run-id": r.run_id,
        children: [(0, J.jsxs)(`div`, {
            className: `cp-pending-tool`,
            children: [`⚙ `, te]
        }), A, O, s && (0, J.jsx)(`div`, {
            className: `cp-pending-msg cp-wf-error`,
            children: s
        }), (0, J.jsx)(`div`, {
            className: `cp-pending-actions`,
            children: ne
        }), (0, J.jsx)(ii, {
            wf: r,
            run: g,
            pending: n,
            conversationId: m
        })]
    })
}
var Li = d(() => ({
    ids: []
}));

function Ri(e) {
    let t = [...new Set(e.filter(e => !!e))],
        n = Li.getState().ids;
    t.length === n.length && t.every((e, t) => e === n[t]) || Li.setState({
        ids: t
    })
}

function zi(e, t = 0) {
    let n = e ? .closest(`.cp-body`) ? ? document.querySelector(`#view-copilot .cp-body, .cp-body`);
    if (!n) {
        t < 40 && window.setTimeout(() => zi(e, t + 1), 250);
        return
    }
    let r = n,
        i = () => {
            let e = r.scrollHeight - r.scrollTop - r.clientHeight > 300;
            r.scrollTo({
                top: r.scrollHeight,
                behavior: e || document.hidden ? `auto` : `smooth`
            })
        };
    i();
    let a = !1,
        o = r.scrollTop,
        s = () => {
            r.scrollTop < o - 4 && (a = !0), o = r.scrollTop
        };
    r.addEventListener(`scroll`, s, {
        passive: !0
    });
    let c = typeof MutationObserver < `u` ? new MutationObserver(() => {
        a || i()
    }) : null;
    c ? .observe(r, {
        childList: !0,
        subtree: !0
    }), window.setTimeout(() => {
        a || i()
    }, 350), window.setTimeout(() => {
        c ? .disconnect(), r.removeEventListener(`scroll`, s), a || i()
    }, 12e3)
}

function Bi({
    items: e
}) {
    return e.length === 0 ? null : (0, J.jsx)(`div`, {
        className: `cp-trace`,
        children: e.map((e, t) => (0, J.jsx)(`div`, {
            className: `cp-trace-row cp-trace-${e.kind}`,
            children: e.label
        }, t))
    })
}

function Vi({
    seq: e,
    conversationId: t
}) {
    let n = Te(),
        [r, i] = (0, G.useState)(null),
        [a, o] = (0, G.useState)(!1);
    if (e == null) return null;
    let s = a => {
        if (r === a) return;
        let s = r;
        i(a), o(!1), n.mutate({
            rating: a,
            conversation_id: t,
            message_seq: e
        }, {
            onError: () => {
                i(s), o(!0)
            }
        })
    };
    return (0, J.jsxs)(`div`, {
        className: `cp-fb`,
        children: [(0, J.jsx)(`button`, {
            type: `button`,
            className: `cp-fb-btn${r===`up`?` is-active`:``}`,
            title: `Helpful`,
            "aria-label": `Helpful`,
            "aria-pressed": r === `up`,
            disabled: n.isPending,
            onClick: () => s(`up`),
            children: (0, J.jsx)(Nt, {
                size: 14,
                strokeWidth: 2.2,
                "aria-hidden": `true`,
                focusable: `false`
            })
        }), (0, J.jsx)(`button`, {
            type: `button`,
            className: `cp-fb-btn${r===`down`?` is-active`:``}`,
            title: `Not helpful`,
            "aria-label": `Not helpful`,
            "aria-pressed": r === `down`,
            disabled: n.isPending,
            onClick: () => s(`down`),
            children: (0, J.jsx)(Mt, {
                size: 14,
                strokeWidth: 2.2,
                "aria-hidden": `true`,
                focusable: `false`
            })
        }), (0, J.jsx)(`span`, {
            className: `cp-fb-err`,
            role: `status`,
            children: a ? `Couldn’t save that — try again.` : ``
        })]
    })
}

function Hi({
    options: e
}) {
    let t = k(e => e.send),
        n = k(e => e.streaming);
    return e.length === 0 ? null : (0, J.jsx)(`div`, {
        className: `cp-actions`,
        role: `group`,
        "aria-label": `Suggested replies`,
        children: e.map(e => (0, J.jsx)(`button`, {
            type: `button`,
            className: `cp-action-chip cp-reply-chip`,
            disabled: n,
            onClick: () => void t(e),
            children: e
        }, e))
    })
}

function Ui({
    text: e
}) {
    let t = (e || `Working…`).split(`
`).map(e => e.trim().replace(/…$/, ``)).filter(Boolean);
    return t.length < 2 ? (0, J.jsx)(Wi, {
        status: `${t[0]??`Working`}…`
    }) : (0, J.jsx)(`div`, {
        className: `cp-msg cp-msg-ai cp-working`,
        "aria-live": `polite`,
        children: (0, J.jsx)(Ue, {
            status: `running`,
            title: `${t[t.length-1]}…`
        })
    })
}

function Wi({
    status: e
}) {
    return (0, J.jsxs)(`div`, {
        className: `cp-typing`,
        role: `status`,
        "aria-live": `polite`,
        children: [(0, J.jsx)(`span`, {
            className: `cp-typing-av`,
            "aria-hidden": `true`,
            children: `✦`
        }), (0, J.jsxs)(`span`, {
            className: `cp-typing-b`,
            children: [(0, J.jsxs)(`span`, {
                className: `cp-typing-dots`,
                "aria-hidden": `true`,
                children: [(0, J.jsx)(`i`, {}), (0, J.jsx)(`i`, {}), (0, J.jsx)(`i`, {})]
            }), (0, J.jsx)(`span`, {
                className: `cp-typing-t`,
                children: e
            })]
        })]
    })
}

function Gi(e) {
    let t = 0;
    for (let n = 0; n < e.length; n += 1) t = t * 31 + e.charCodeAt(n) >>> 0;
    return t
}

function Ki({
    name: e
}) {
    return (0, J.jsxs)(`div`, {
        "data-testid": e ? `cp-agent-label` : `cp-agent-label-generic`,
        className: `cp-agent-label`,
        style: {
            display: `flex`,
            alignItems: `center`,
            gap: 6,
            fontSize: 12,
            fontWeight: 600,
            color: `var(--wmut)`,
            marginBottom: 2
        },
        children: [(0, J.jsx)(`span`, {
            className: `cp-agent-av`,
            "data-testid": `cp-agent-avatar`,
            "aria-hidden": `true`,
            children: e ? (0, J.jsx)(h, {
                name: e,
                size: `sm`,
                colorIndex: Gi(e)
            }) : (0, J.jsx)(`span`, {
                className: `cp-agent-av-generic`,
                children: (0, J.jsx)(Pt, {
                    size: 14,
                    strokeWidth: 2
                })
            })
        }), (0, J.jsx)(`span`, {
            children: e ? `${e} · ${te}` : `Support agent`
        })]
    })
}

function qi({
    tour: e,
    viewer: t
}) {
    let n = or(),
        r = a({
            select: e => e.location.pathname
        }),
        i = W(`${y(r,t).some(t=>t.id===e.id)?r:e.route}?guide=${encodeURIComponent(e.id)}&guide_from=kai`);
    return i ? (0, J.jsx)(`div`, {
        className: `cp-actions`,
        children: (0, J.jsx)(`a`, {
            className: `gd-kai-btn`,
            href: i,
            "aria-label": `Show me: ${e.t}`,
            title: `${e.t} · ${e.mins}`,
            onClick: n(i),
            children: `▶ Show me`
        })
    }) : null
}

function Ji(e) {
    return e.role === `assistant` && !e.working && !!e.content && !e.system && !e.agent && !e.handover && !e.runId && !e.pending ? .length && !e.workflow && !e.checkpoint && !e.runSummary && !e.change && !e.importProgress && !e.actions ? .some(e => e.new_tab)
}

function Yi(e) {
    return e.kind ? e.kind === `image` : e.mime_type.startsWith(`image/`)
}

function Xi({
    m: e,
    conversationId: t,
    showReplies: n = !1,
    hideRunId: r = null,
    hideWorkflow: i = null,
    collapsed: a = !1,
    order: o,
    importLatest: s = !0,
    showMe: c = null
}) {
    let l = k(e => e.runs ? ? {}),
        u = k(e => e.retiredGestures),
        d = e.workflow,
        f = d && (d.workflow === `payroll` || d.workflow === `compliance_cop`) ? l[d.workflow] : void 0,
        p = !!r && typeof d ? .run_id == `string` && d.run_id === r || !!r && e.checkpoint ? .run_id === r || !!i && (d ? .workflow === i || e.runSummary ? .workflow === i),
        m = !!d && (p || Zr(d, f)),
        h = Li(e => e.ids),
        g = e => !!e.approval ? .approval_token && h.includes(e.approval.approval_token),
        _ = p ? [] : h.length && e.pending ? .some(g) ? e.pending.filter(e => !g(e)) : m && e.pending ? e.pending.filter(e => !O(e) || typeof d ? .run_id == `string` && u.includes(`${d.run_id}:${le(e)}`)) : e.pending;
    return e.role === `assistant` && p && (Qi(e.content) || !e.workflow && e.checkpoint) ? null : e.role === `user` ? (0, J.jsxs)(`div`, {
        className: `cp-msg cp-msg-user`,
        style: o === void 0 ? void 0 : {
            order: o
        },
        children: [e.working && (0, J.jsx)(`div`, {
            className: `cp-trace-row cp-trace-think`,
            style: {
                fontSize: 11
            },
            children: `Sending when Kai is ready…`
        }), e.attachments && e.attachments.length > 0 && (0, J.jsx)(`div`, {
            className: `cp-msg-images`,
            children: e.attachments.map(e => Yi(e) ? (0, J.jsx)(`a`, {
                href: `/ai/chat/attachments/${e.id}/`,
                target: `_blank`,
                rel: `noopener noreferrer`,
                className: `cp-msg-img-link`,
                children: (0, J.jsx)(`img`, {
                    src: `/ai/chat/attachments/${e.id}/`,
                    alt: e.filename,
                    className: `cp-msg-img`,
                    loading: `lazy`
                })
            }, e.id) : (0, J.jsxs)(`a`, {
                href: `/ai/chat/attachments/${e.id}/`,
                target: `_blank`,
                rel: `noopener noreferrer`,
                className: `cp-msg-file`,
                "data-testid": `cp-msg-file`,
                children: [(0, J.jsx)(`span`, {
                    "aria-hidden": `true`,
                    children: `📎`
                }), (0, J.jsx)(`span`, {
                    children: e.filename
                })]
            }, e.id))
        }), (0, J.jsx)(`div`, {
            className: `cp-bubble`,
            children: e.content
        })]
    }) : (0, J.jsxs)(`div`, {
        className: `cp-msg cp-msg-ai${e.agent?` cp-msg-agent`:e.system&&e.eventKind?` cp-msg-sys`:``}`,
        style: o === void 0 ? void 0 : {
            order: o
        },
        children: [e.agent && (0, J.jsx)(Ki, {
            name: e.agentName
        }), e.change && !(a && e.change.undoId === void 0 && !e.change.rows.length && !e.change.bullets ? .length) && (0, J.jsx)(tr, {
            card: e.change
        }), e.importProgress && (0, J.jsx)(ir, {
            p: e.importProgress,
            latest: s
        }), e.content && (0, J.jsx)(`div`, {
            className: `cp-bubble${e.system?` cp-bubble-system`:``}`,
            dangerouslySetInnerHTML: {
                __html: C(e.content)
            }
        }), _ ? .map((n, r) => (0, J.jsx)(ki, {
            item: n,
            conversationId: t,
            run: e.workflow,
            runId: e.workflow ? .run_id ? ? e.checkpoint ? .run_id ? ? null
        }, n.approval ? .approval_token ? ? `${n.confirmation?.summary?.tool??`p`}-${r}`)), p ? null : e.runSummary ? ? (e.workflow && ce.has(e.workflow.state ? ? ``) ? e.workflow : void 0) ? (0, J.jsx)(wi, {
            summary: e.runSummary ? ? e.workflow
        }) : e.workflow && !p && (0, J.jsx)(Ii, {
            summary: e.workflow,
            checkpoint: e.pending ? .length ? void 0 : e.checkpoint,
            pending: e.pending
        }), !p && !e.workflow && !e.pending ? .length && e.checkpoint && (0, J.jsx)(Hr, {
            gate: e.checkpoint.gate,
            sequence: e.checkpoint.sequence,
            runMode: e.checkpoint.payroll_mode,
            runId: e.checkpoint.run_id,
            mode: `history`
        }), n && (0, J.jsx)(Hi, {
            options: e.suggestedReplies ? ? []
        }), e.actions && e.actions.length > 0 && (0, J.jsx)(sr, {
            actions: e.actions
        }), c && (0, J.jsx)(qi, {
            tour: c.tour,
            viewer: c.viewer
        }), e.system && e.eventKind && ge.has(e.eventKind) && (0, J.jsx)(`div`, {
            "data-testid": `cp-back-with-kai`,
            style: {
                fontSize: 12,
                color: `var(--wmut)`,
                marginTop: 4
            },
            children: `You're back with Kai. Ask for a human again any time.`
        }), e.content && !e.system && !e.agent && !e.handover && !r && d ? .workflow !== `onboarding_e2e` && (0, J.jsx)(Vi, {
            seq: e.seq,
            conversationId: t
        })]
    })
}
var Zi = /⏸\s*Waiting for your|Waiting for your (confirmation|approval)|Use (Proceed|Approve|Resume)\b/i;

function Qi(e) {
    return !!e && Zi.test(e)
}

function $i({
    messages: e,
    trace: t,
    streaming: n,
    conversationId: r,
    hideRunId: i = null,
    hideWorkflow: a = null
}) {
    let o = (0, G.useRef)(null);
    (0, G.useEffect)(() => {
        zi(o.current)
    }, [e, t, n]);
    let s = e[e.length - 1],
        c = Yn(e => e.topics),
        l = (0, G.useMemo)(() => {
            let t = e.map(e => U(e.at)),
                n = t.map((e, n) => t.slice(n + 1).some(e => e !== void 0)),
                r;
            for (let e = 0; e < t.length; e++) t[e] === void 0 ? t[e] = n[e] && r !== void 0 ? r : we : r = t[e];
            let i = -1 / 0;
            for (let n = 0; n < t.length; n++) {
                let r = t[n] ? ? 1899999e3;
                e[n] ? .role === `user` ? i = r : r < i && (t[n] = i)
            }
            return t
        }, [e]);
    (0, G.useEffect)(() => {
        a && console.info(`[kai thread order] chat`, e.map((e, t) => ({
            id: e.id.slice(0, 8),
            role: e.role,
            at: e.at ? ? null,
            order: l[t],
            text: (e.change ? .title ? ? e.content).slice(0, 40)
        })))
    }, [l, e, a]);
    let u = !s || s.role !== `assistant` || !s.content,
        d = g(`guide.v1`),
        p = b((0, G.useContext)(f) ? .user ? ? null),
        m = (0, G.useMemo)(() => {
            if (!d || !p) return [];
            let t = p,
                r = ``;
            return e.map((i, a) => {
                if (i.role === `user`) return r = i.content, null;
                if (!r || !Ji(i) || n && a === e.length - 1) return null;
                let o = x(r, t);
                return r = ``, o ? {
                    tour: o,
                    viewer: t
                } : null
            })
        }, [d, p, e, n]);
    return (0, J.jsxs)(`div`, {
        className: `cp-thread`,
        children: [e.map((t, o) => t.working && t.role === `assistant` ? (0, J.jsx)(Ui, {
            text: t.content
        }, t.id) : (0, J.jsx)(Xi, {
            m: t,
            order: l[o],
            collapsed: !!t.change && (c.includes(Jn(t.change)) || e.slice(o + 1).some(e => e.change && Jn(e.change) === Jn(t.change))),
            conversationId: r,
            showReplies: !n && o === e.length - 1,
            importLatest: !t.importProgress || !e.slice(o + 1).some(e => (e.importProgress ? .kind ? ? `people`) === (t.importProgress ? .kind ? ? `people`) && !!e.importProgress),
            hideRunId: i,
            hideWorkflow: a,
            showMe: i ? null : m[o] ? ? null
        }, t.id)), n && (0, J.jsx)(Bi, {
            items: t
        }), n && u && (0, J.jsx)(Wi, {
            status: `Thinking…`
        }), (0, J.jsx)(`div`, {
            ref: o,
            className: `cp-end`
        })]
    })
}
var ea = new Set([`executing`, `validating`, `approved`]);

function ta(e) {
    let t = null,
        n = NaN,
        r = new Set;
    for (let i = e.length - 1; i >= 0; i--) {
        let a = e[i],
            o = a.workflow;
        if (a.role !== `assistant` || !o || typeof o.run_id != `string` || !o.run_id || r.has(o.run_id)) continue;
        r.add(o.run_id);
        let s = typeof o.updated_at == `string` ? Date.parse(o.updated_at) : NaN;
        if (!t) {
            t = o, n = s;
            continue
        }!Number.isNaN(s) && !Number.isNaN(n) && s > n && (t = o, n = s)
    }
    return t
}

function na(e, t, n, r, i, a) {
    let [o, s] = (0, G.useState)(null);
    return (0, G.useEffect)(() => {
        if (!t || typeof IntersectionObserver > `u`) return;
        let i = e.current ? .parentElement ? .querySelector(`.cp-body`) ? ? document.querySelector(`#view-copilot .cp-body`),
            a = i ? ? document,
            o = Array.from(a.querySelectorAll(`.kd-spine[id="kai-spine-${t.replace(/["\\]/g,``)}"] .kd-plan-i[data-gate]`));
        if (o.length === 0) {
            s(null);
            return
        }
        let c = new Map,
            l = () => {
                let e = o.filter(e => c.get(e)).map(e => e.dataset.gate);
                if (e.length === 0) return s(null);
                if (r && e.includes(r)) return s(r);
                if (n && e.includes(n)) return s(null);
                s(e[0])
            },
            u = new IntersectionObserver(e => {
                for (let t of e) c.set(t.target, t.isIntersecting);
                l()
            }, {
                root: i,
                threshold: [0, .5, 1]
            });
        return o.forEach(e => u.observe(e)), () => u.disconnect()
    }, [e, t, n, r, i, a]), o
}

function ra(e) {
    return e.charAt(0).toUpperCase() + e.slice(1)
}

function ia({
    messages: e
}) {
    let t = k(e => e.runs),
        n = k(e => e.pinned),
        r = (0, G.useRef)(null),
        i = ta(e),
        a = i && (i.workflow === `payroll` || i.workflow === `compliance_cop`) ? t ? .[i.workflow] : void 0,
        o = i && a && a.runId === i.run_id ? a : null,
        s = o ? .runId ? ? i ? .run_id ? ? null,
        c = o ? .progress ? ? i ? .progress ? ? null,
        l = s && n ? .[s] || null,
        u = o ? .sequence ? .length ? o.sequence : Array.isArray(i ? .sequence) ? i.sequence : [],
        d = u.map(e => e.gate).join(`|`),
        f = !o || typeof i ? .updated_at == `string` && typeof o.freshness == `string` && Date.parse(i.updated_at) >= Date.parse(o.freshness),
        p = !!i && (!o || o.state === i.state) && f && !Zr(i, o),
        m = p && i && (i.awaiting_step_confirm || i.awaiting_action_confirm) && typeof i.gate ? .gate == `string` ? i.gate.gate : null,
        h = m && m !== c ? .gate ? u.findIndex(e => e.gate === m) : -1,
        g = h >= 0 ? {
            gate: u[h].gate,
            label: u[h].label,
            index: h + 1,
            total: u.length
        } : c,
        _ = na(r, s, g ? .gate ? ? null, l, e, d);
    if (!i) return null;
    let v = o ? .state || i.state || ``;
    if (F.has(v) || !g) return null;
    let y = o ? .dimensions ? ? (i.dimensions && typeof i.dimensions == `object` ? i.dimensions : void 0),
        b = ni(o ? .state, i, !o || o.state === i.state),
        x = _ && _ !== g.gate ? u.findIndex(e => e.gate === _) : -1,
        S = x >= 0,
        C = S ? `Step ${x+1} of ${u.length} · ${u[x].label}` : g.index == null ? g.label : `Step ${g.index} of ${g.total} · ${g.label}`,
        w = (u.find(e => e.gate === g.gate) ? .steps ? ? []).map(e => y ? .[e]).filter(e => !!e && typeof e == `object`),
        T = w.length === 0 && p && i.gate ? .gate === g.gate && Array.isArray(i.gate.rows) ? i.gate.rows.filter(e => !!e && typeof e == `object`) : [],
        ee = w.length > 0 ? w : T,
        E = T.length > 0 ? { ...y ? ? {},
            ...Object.fromEntries(T.filter(e => typeof e.step == `string`).map(e => [e.step, e]))
        } : y,
        D = zr(ee),
        te = b ? `Waiting for you` : ea.has(v) ? `Working on it` : ``,
        O = S ? ra(Lr(u, x, g.index, b, E).stateWord) : [te, D === `all clear` && !b ? `` : D].filter(Boolean).join(` · `);
    return (0, J.jsxs)(`div`, {
        ref: r,
        className: `cp-stepbar`,
        "data-testid": `kai-step-bar`,
        "data-run": s ? ? void 0,
        "data-waiting": b ? `true` : void 0,
        "data-following": S ? `true` : void 0,
        children: [(0, J.jsx)(`button`, {
            type: `button`,
            className: `cp-stepbar-btn`,
            onClick: () => {
                let e = document.querySelectorAll(`[data-run-id="${s}"]`);
                e[e.length - 1] ? .scrollIntoView({
                    behavior: `smooth`,
                    block: `start`
                })
            },
            title: `Show this step in the conversation`,
            children: (0, J.jsxs)(`div`, {
                className: `sp-drill-head`,
                children: [(0, J.jsx)(`div`, {
                    className: `sp-drill-ic`,
                    "aria-hidden": `true`,
                    children: b ? `⏸` : `✦`
                }), (0, J.jsxs)(`div`, {
                    role: `status`,
                    "aria-live": S ? `off` : `polite`,
                    "aria-atomic": `true`,
                    children: [(0, J.jsx)(`div`, {
                        className: `sp-drill-t`,
                        children: C
                    }), O && (0, J.jsx)(`div`, {
                        className: `sp-drill-s`,
                        children: O
                    })]
                })]
            })
        }), u.length > 0 && (0, J.jsx)(Rr, {
            sequence: u,
            index: g.index,
            waiting: b,
            dims: E,
            focusable: !0,
            shown: S ? u[x].gate : g.gate,
            nowLabel: S ? g.label : null
        })]
    })
}
var aa = e(i(), 1),
    oa = [`onboarding`],
    sa = {
        exclude: j
    };

function ca() {
    let e = g(`copilot`),
        t = g(`onboarding.v2`),
        {
            data: n
        } = _e(t),
        r = n ? .onboarding_kai;
    return t && (e ? r ? .e2e === !0 || r ? .available === !0 : r ? .e2e === !0 || r ? .setup_grace === !0)
}

function la(e) {
    return !e || e.workflow !== `onboarding_e2e` ? null : e.e2e ? ? null
}

function ua(e, t = !0) {
    let n = ca() && e,
        r = fe(n),
        i = r.run,
        s = la(i),
        c = !!i && !xe.has(i.state),
        l = n && t && r.observed && !(c && s),
        u = Rt(l, `onboarding`);
    be(n ? i : null, r.observed, oa, sa);
    let d = o(),
        f = !!i && s !== null && (!c || s.stage === `done`),
        p = (0, G.useRef)(null);
    (0, G.useEffect)(() => {
        !f || !i || p.current === i.run_id || (p.current = i.run_id, d.invalidateQueries({
            queryKey: [`copilot`, `context`]
        }))
    }, [f, i, d]);
    let m = a({
            select: e => e.location.href
        }),
        h = (0, G.useRef)(() => {});
    h.current = () => void d.invalidateQueries({
        queryKey: [`copilot`, `context`, `onboarding`]
    });
    let g = (0, G.useRef)(m);
    return (0, G.useEffect)(() => {
        l && d.getQueryState([`copilot`, `context`, `onboarding`]) ? .dataUpdatedAt && h.current()
    }, [l, d]), (0, G.useEffect)(() => {
        if (!l) return;
        let e, t = d.getMutationCache().subscribe(t => {
            t.type !== `updated` || t.action.type !== `success` || (clearTimeout(e), e = setTimeout(() => h.current(), 400))
        });
        return () => {
            clearTimeout(e), t()
        }
    }, [l, d]), (0, G.useEffect)(() => {
        g.current !== m && (g.current = m, l && h.current())
    }, [m, l]), (0, G.useEffect)(() => {
        if (!n || !t) return;
        let e = e => {
            e.detail ? .kind === `employees_saved` && h.current()
        };
        return window.addEventListener(`kai:left-action`, e), () => window.removeEventListener(`kai:left-action`, e)
    }, [n, t]), {
        enabled: n,
        run: i,
        e2e: s,
        live: c,
        doors: u.data ? .doors ? ? null,
        doorsLoading: u.isLoading,
        observed: r.observed,
        failing: r.failing
    }
}
var da = `.xlsx,.xls`,
    fa = `/payroll/admin/people`,
    pa = new Set([`no_payroll_sheet`, `empty_proposal`, `wizard_failed`]);

function ma(e) {
    let t = e.payroll_propose;
    return ha(e) ? !1 : !!t ? .skipped && typeof t.error == `string` && pa.has(t.error)
}

function ha(e) {
    let t = e.payroll_propose ? ? {},
        n = e.intake ? ? {},
        r = t.had_salaries ? ? t.sheet_had_salaries ? ? n.has_salaries ? ? n.had_salaries;
    return typeof r == `boolean` ? r : typeof t.error == `string` && t.error !== `no_payroll_sheet`
}

function ga(e) {
    let t = e.payroll_propose;
    if (!t || !(t.skipped || t.status === `failed` || t.status === `skipped`) || !ha(e)) return null;
    let n = t,
        r = [n.message, n.status_text, n.text].find(e => typeof e == `string` && e.trim());
    return typeof r == `string` ? r.trim() : `I couldn't set up payroll from the salaries in your sheet. You can finish it in Payroll setup.`
}
var _a = `Only an Admin or HR Admin can set up payroll from a file.`,
    va = `Setting up payroll from this file did not finish. Some salary structures may already be saved — open salary structures to check before you try again.`,
    ya = `A save from a salary file was started here. Open salary structures to check what was saved before you try again.`,
    ba = `Kai could not read this salary file. Check that it opens in Excel and has an employee ID column, then try again.`,
    xa = e => `kai.e2e.payroll-file.${e}`;

function Sa(e) {
    try {
        let t = window.sessionStorage.getItem(xa(e));
        return t === `pending` || t === `done` || t === `failed` ? t : null
    } catch {
        return null
    }
}

function Ca(e, t) {
    try {
        t ? window.sessionStorage.setItem(xa(e), t) : window.sessionStorage.removeItem(xa(e))
    } catch {}
}

function wa(e) {
    let t = e => typeof e == `string` ? e : JSON.stringify(e);
    return new Set([...e.failed_tasks ? ? [], ...e.invalid_ids ? ? []].map(t)).size
}
var Ta = (e, t, n = `${t}s`) => `${e.toLocaleString(`en-IN`)} ${e===1?t:n}`;

function Ea(e) {
    if (e instanceof u) {
        if (e.status === 403) return _a;
        if ((e.status === 400 || e.status === 422) && e.message) return e.message
    }
    return ba
}

function Da(e) {
    return e.payroll_propose ? .waiting_for_salaries === !0
}

function Oa(e) {
    return e.waiting ? (0, J.jsx)(ja, { ...e
    }) : (0, J.jsx)(Ma, { ...e
    })
}
var ka = {
    bad_attachment: `Kai could not open that file. Upload the salary sheet again as an Excel file (.xlsx or .xls).`,
    no_salaries_in_file: `That file has no salary figures. Add an employee ID and an annual CTC for each employee, then upload it again.`,
    not_waiting_for_salaries: `Payroll is no longer waiting for salaries — the setup has moved on.`
};
async function Aa(e, t) {
    let n = await fetch(R, {
            method: `POST`,
            credentials: `include`,
            headers: {
                "Content-Type": `application/json`,
                "X-CSRFToken": M()
            },
            body: JSON.stringify({
                run_id: e,
                action: `payroll_file`,
                attachment_id: t
            })
        }),
        r = await n.json().catch(() => ({}));
    if (n.ok && r.ok !== !1) return Oe(e), null;
    let i = r.error && typeof r.error == `object` ? r.error : null,
        a = [r.error, r.code, i ? .code].find(e => typeof e == `string`);
    return a && ka[a] ? ka[a] : n.status === 403 ? _a : n.status === 409 ? ka.not_waiting_for_salaries : ba
}

function ja({
    runId: e,
    pickRef: t,
    conversationId: n
}) {
    let r = (0, G.useRef)(null),
        [i, a] = (0, G.useState)(!1),
        [o, s] = (0, G.useState)(!1),
        [c, l] = (0, G.useState)(null),
        u = () => r.current ? .click();
    t && (t.current = i ? null : u);
    let d = async t => {
        let r = t.target.files ? .[0];
        if (t.target.value = ``, !(!r || i)) {
            if (!/\.xlsx?$/i.test(r.name)) {
                l(`Upload the salary file as an Excel sheet (.xlsx or .xls).`);
                return
            }
            if (r.size > 5242880) {
                l(`This file is larger than 5 MB. Upload a smaller salary sheet.`);
                return
            }
            l(null), s(!1), a(!0);
            try {
                let t = await Aa(e, (await qe(r, n ? ? null)).attachment_id);
                t ? l(t) : (s(!0), I(R))
            } catch (e) {
                l(e instanceof vt ? e.message : ba)
            } finally {
                a(!1)
            }
        }
    };
    return (0, J.jsxs)(J.Fragment, {
        children: [(0, J.jsx)(`input`, {
            ref: r,
            type: `file`,
            accept: da,
            hidden: !0,
            onChange: e => void d(e),
            "data-testid": `kai-payroll-file-input`
        }), i && (0, J.jsx)(`div`, {
            className: `ko-note`,
            role: `status`,
            children: `Reading the salary file…`
        }), o && !i && (0, J.jsx)(`div`, {
            className: `ko-note`,
            role: `status`,
            children: `Got the salary file — Kai is building the salary structures for you to approve.`
        }), c && (0, J.jsx)(`div`, {
            className: `ko-err`,
            role: `alert`,
            children: c
        }), !t && (0, J.jsx)(`button`, {
            type: `button`,
            className: `cp-btn cp-btn-primary`,
            disabled: i,
            onClick: u,
            children: `Upload a salary file`
        })]
    })
}

function Ma({
    runId: e,
    onOpen: t,
    pickRef: n
}) {
    let r = (0, G.useRef)(null);
    n && (n.current = null);
    let i = E(),
        a = ee(),
        [o, s] = (0, G.useState)(() => Sa(e)),
        [c, l] = (0, G.useState)(null),
        d = (0, G.useRef)(!1),
        f = i.isPending || a.isPending,
        p = (0, J.jsx)(`a`, {
            className: `cp-btn`,
            href: fa,
            onClick: e => {
                e.preventDefault(), t(fa)
            },
            children: `Open salary structures`
        }),
        m = (e, t, n, r, i) => (0, J.jsxs)(`div`, {
            className: `ko-payfile`,
            "data-testid": `kai-payroll-file`,
            children: [(0, J.jsxs)(`div`, {
                className: `kd-stop${e?` ${e}`:``}`,
                children: [(0, J.jsx)(`div`, {
                    className: `kd-stop-k`,
                    children: t
                }), (0, J.jsx)(`div`, {
                    className: `kd-stop-t`,
                    children: n
                }), r && (0, J.jsx)(`div`, {
                    className: `kd-stop-s`,
                    children: r
                })]
            }), i && (0, J.jsx)(`div`, {
                className: `sp-drill-foot`,
                children: i
            })]
        }),
        h = a.data;
    if (h) {
        let e = h.passed_assign_structure.length,
            t = h.failed_assign_structure.length,
            n = h.structure_names ? .length;
        return m(`ok`, `Salary file applied`, `${typeof n==`number`?`Created ${Ta(n,`salary structure`)} · `:``}assigned ${Ta(e,`employee`)}`, t > 0 ? `${Ta(t,`employee`)} could not be assigned — open salary structures to fix them. The pay register is refreshing.` : `The pay register is refreshing.`, p)
    }
    if (a.isError) {
        let e = a.error;
        return m(``, `Payroll from a file`, e instanceof u && e.status === 403 ? _a : va, void 0, p)
    }
    if (o === `failed`) return m(``, `Payroll from a file`, va, void 0, p);
    if (o === `pending`) return m(``, `Payroll from a file`, ya, void 0, p);
    if (o === `done`) return m(`ok`, `Salary file applied`, `Your salary structures are saved.`, void 0, p);
    let g = () => r.current ? .click();
    n && (n.current = g);
    let _ = (0, J.jsx)(`input`, {
            ref: r,
            type: `file`,
            accept: da,
            hidden: !0,
            onChange: e => {
                let t = e.target.files ? .[0];
                if (e.target.value = ``, !(!t || f)) {
                    if (!/\.xlsx?$/i.test(t.name)) {
                        l(`Upload the salary file as an Excel sheet (.xlsx or .xls).`);
                        return
                    }
                    if (t.size > 5242880) {
                        l(`This file is larger than 5 MB. Upload a smaller salary sheet.`);
                        return
                    }
                    l(null), i.reset(), i.mutate({
                        file: t
                    })
                }
            },
            "data-testid": `kai-payroll-file-input`
        }),
        v = c ? ? (i.isError ? Ea(i.error) : null),
        y = i.data;
    if (y && !i.isPending) {
        let t = y.structures ? ? [],
            n = y.data ? ? [],
            r = wa(y),
            i = (0, J.jsx)(`button`, {
                type: `button`,
                className: `cp-btn`,
                disabled: f,
                onClick: g,
                children: `Choose another file`
            });
        return t.length === 0 || n.length === 0 ? (0, J.jsxs)(J.Fragment, {
            children: [_, m(``, `Payroll from a file`, `No salary structures could be built from this file.`, r > 0 ? `${Ta(r,`row`)} did not match an employee.` : `Check the CTC columns and employee IDs.`, i), v && (0, J.jsx)(`div`, {
                className: `ko-err`,
                role: `alert`,
                children: v
            })]
        }) : (0, J.jsxs)(J.Fragment, {
            children: [_, (0, J.jsxs)(`div`, {
                className: `ko-payfile`,
                "data-testid": `kai-payroll-file`,
                children: [(0, J.jsxs)(`div`, {
                    className: `kd-stop`,
                    children: [(0, J.jsx)(`div`, {
                        className: `kd-stop-k`,
                        children: `Review before saving`
                    }), (0, J.jsxs)(`div`, {
                        className: `kd-stop-t`,
                        children: [Ta(t.length, `salary structure`), ` for `, Ta(n.length, `employee`), r > 0 ? ` · ${Ta(r,`row`)} not matched` : ``]
                    }), (0, J.jsx)(`div`, {
                        className: `kd-stop-s`,
                        children: `Saving creates these salary structures, assigns them, and updates each matched employee's annual CTC from the file, effective the 1st of last month. Payroll settings in the file (PF, PT, ESI) are switched on. The pay register refreshes after.`
                    })]
                }), (0, J.jsxs)(`div`, {
                    className: `sp-drill-foot`,
                    children: [i, (0, J.jsx)(`button`, {
                        type: `button`,
                        className: `cp-btn cp-btn-primary`,
                        disabled: f,
                        onClick: () => {
                            f || d.current || (d.current = !0, Ca(e, `pending`), a.mutate(et(y), {
                                onSuccess: () => {
                                    Ca(e, `done`), s(`done`)
                                },
                                onError: t => {
                                    let n = t instanceof u && t.status === 403;
                                    Ca(e, n ? null : `failed`), s(n ? null : `failed`)
                                }
                            }))
                        },
                        children: a.isPending ? `Saving…` : `Save salary structures`
                    })]
                })]
            }), v && (0, J.jsx)(`div`, {
                className: `ko-err`,
                role: `alert`,
                children: v
            })]
        })
    }
    return n ? (0, J.jsxs)(J.Fragment, {
        children: [_, i.isPending && (0, J.jsx)(`div`, {
            className: `ko-note`,
            role: `status`,
            children: `Reading the file…`
        }), v && (0, J.jsx)(`div`, {
            className: `ko-err`,
            role: `alert`,
            children: v
        })]
    }) : (0, J.jsxs)(J.Fragment, {
        children: [_, m(``, `Payroll from a file`, `Add salaries from a file`, `Upload an Excel sheet with an employee ID and an annual CTC per employee. Kai shows what it will save before anything changes.`, (0, J.jsx)(`button`, {
            type: `button`,
            className: `cp-btn cp-btn-primary`,
            disabled: f,
            onClick: g,
            children: i.isPending ? `Reading the file…` : `Upload salary file`
        })), v && (0, J.jsx)(`div`, {
            className: `ko-err`,
            role: `alert`,
            children: v
        })]
    })
}
var Na = `/ai/onboarding/start-e2e/`,
    Pa = `/directory`,
    Fa = `/payroll/admin`,
    Ia = new Set([`payroll`, `cp2`, `reveal_payslip`, `defaults`, `fence`, `cp3`, `invites`, `finishing`, `done`]),
    La = `kai:fix-intake`,
    Ra = new Set([`cp1`, `defaults`, `cp3`]),
    za = `/ai/onboarding/run-activity/`,
    Ba = `/ai/chat/reject/`,
    Va = `Could not continue — try again in a moment.`,
    Ha = new Intl.NumberFormat(`en-IN`, {
        style: `currency`,
        currency: `INR`,
        maximumFractionDigits: 0
    }),
    Ua = e => typeof e == `number` ? e.toLocaleString(`en-IN`) : `—`,
    Wa = e => typeof e == `number` ? Ha.format(e) : `—`,
    $ = (e, t, n = `${t}s`) => `${Ua(e)} ${e===1?t:n}`;

function Ga({
    title: e,
    sub: t,
    icon: n
}) {
    return (0, J.jsxs)(`div`, {
        className: `sp-drill-head`,
        children: [(0, J.jsx)(`div`, {
            className: `sp-drill-ic`,
            "aria-hidden": `true`,
            children: n
        }), (0, J.jsxs)(`div`, {
            children: [(0, J.jsx)(`div`, {
                className: `sp-drill-t`,
                children: e
            }), (0, J.jsx)(`div`, {
                className: `sp-drill-s`,
                children: t
            })]
        })]
    })
}
var Ka = new Set;

function qa({
    open: e,
    pathname: t,
    onRunId: n,
    threadSlot: r = null,
    optionsSlot: i = null,
    dockSlot: a = null
}) {
    let o = ua(e, t === `/onboarding` || t.startsWith(`/onboarding/`)),
        s = o.live && o.e2e && o.run ? o.run.run_id : null;
    (0, G.useEffect)(() => {
        n(s)
    }, [s, n]);
    let c = o.e2e && o.run ? o.run.run_id : null;
    (0, G.useEffect)(() => Tt(c), [c]), V(s), (0, G.useEffect)(() => () => n(null), [n]);
    let l = s ? o.e2e ? .approval_id : null,
        u = s ? o.e2e ? .cards.cp2_approve ? .approval_id : null;
    return (0, G.useEffect)(() => Ri([l, u]), [l, u]), (0, G.useEffect)(() => () => Ri([]), []), (0, J.jsx)(Ya, {
        data: o,
        pathname: t,
        threadSlot: r,
        optionsSlot: i,
        dockSlot: a
    })
}
var Ja = (0, G.createContext)(null);

function Ya(e) {
    return (0, J.jsxs)(Ja.Provider, {
        value: e.threadSlot ? ? null,
        children: [(0, J.jsx)(Xa, { ...e
        }), (0, J.jsx)(Za, {
            data: e.data,
            pathname: e.pathname
        })]
    })
}

function Xa({
    data: e,
    pathname: t,
    threadSlot: n = null,
    optionsSlot: r = null,
    dockSlot: i = null
}) {
    let o = _t(e => e.active ? .screen ? ? null),
        s = e => r ? (0, aa.createPortal)((0, J.jsx)(`div`, {
            className: `ko-options-msg`,
            children: e
        }), r) : e,
        c = t === `/onboarding` || t.startsWith(`/onboarding/`),
        l = e.run,
        u = e.e2e,
        d = e.live && l && u ? l.run_id : null;
    (0, G.useEffect)(() => {
        d && Ka.add(d)
    }, [d]);
    let f = Be(e => e.ids),
        p = Be(e => e.dismiss),
        m = l && u && !e.live ? l.run_id : null,
        h = k(e => e.threadKey),
        g = a({
            select: e => e.location.href
        }),
        _ = (0, G.useRef)({
            id: null,
            key: h,
            href: g,
            at: 0
        });
    if ((0, G.useEffect)(() => {
            let e = _.current;
            if (e.id !== m) {
                _.current = {
                    id: m,
                    key: h,
                    href: g,
                    at: Date.now()
                };
                return
            }
            m && (h === e.key ? g !== e.href && (Date.now() - e.at > 2e3 ? p(m) : _.current = { ...e,
                href: g
            }) : p(m))
        }, [m, h, g, p]), !e.enabled) return null;
    if (!e.observed && !l) return e.failing ? (0, J.jsx)(`section`, {
        className: `ko-stage`,
        "aria-label": `Company setup with Kai`,
        children: (0, J.jsx)(`div`, {
            className: `ko-err`,
            role: `status`,
            children: `Kai can't reach your company setup right now — retrying…`
        })
    }) : null;
    if (l && u && !c) {
        if (!e.live || u.stage === `done`) return null;
        let t = ve(u) ? .steps.find(e => e.key === ve(u) ? .current) ? .label;
        return (0, J.jsxs)(`div`, {
            className: `ko-setup-line`,
            role: `status`,
            children: [`Your setup is in progress`, t ? ` · ${t}` : ``, `.`, ` `, (0, J.jsx)(`a`, {
                href: ye,
                children: `Open Onboarding →`
            })]
        })
    }
    if (l && u) {
        let t = he(l.state, u.stage),
            r = !e.live;
        if (r && (f.includes(l.run_id) || !(Ka.has(l.run_id) || t === `done` && c))) return !c || !e.doors ? .enabled ? null : s((0, J.jsx)(to, {
            doors: e.doors,
            onOnboarding: !0
        }));
        let a = r && (t === `closed` || t === `failed`) && c && !!e.doors ? .enabled;
        return (0, J.jsxs)(J.Fragment, {
            children: [(0, J.jsx)(po, {
                run: l,
                e2e: u,
                slot: n,
                dockSlot: i
            }, l.run_id), a && e.doors && s((0, J.jsx)(to, {
                doors: e.doors,
                onOnboarding: !0
            }))]
        })
    }
    return e.live || !c || !e.doors ? .enabled || o && o !== `employees_add` ? null : s((0, J.jsx)(to, {
        doors: e.doors,
        onOnboarding: !0
    }))
}

function Za({
    data: e,
    pathname: t
}) {
    let n = (0, G.useContext)(Ja),
        {
            startWithFile: r,
            phase: i,
            error: a
        } = Qa(),
        o = (0, G.useRef)(r);
    o.current = r;
    let s = t === `/onboarding` || t.startsWith(`/onboarding/`),
        c = e.enabled && e.observed && !e.live && s && e.doors ? .enabled ? e.doors.flows : void 0,
        l = (0, G.useRef)(() => !1);
    l.current = e => !!c ? .[e] ? .available, (0, G.useEffect)(() => {
        let e = e => {
            let t = e.detail;
            e.defaultPrevented || !t ? .file || !l.current(t.flow) || (e.preventDefault(), o.current(t.file, {
                flow: t.flow,
                source: `upload`
            }))
        };
        return window.addEventListener(De, e), () => window.removeEventListener(De, e)
    }, []);
    let u = a ? (0, J.jsx)(`div`, {
        className: `ko-err`,
        role: `alert`,
        children: a
    }) : null;
    return (0, J.jsxs)(J.Fragment, {
        children: [(0, J.jsx)($a, {
            phase: i
        }), u && (n ? (0, aa.createPortal)(u, n) : u)]
    })
}

function Qa(e, t) {
    let n = r(),
        i = o(),
        a = k(e => e.adoptConversation),
        s = k(e => e.appendServerTurn),
        c = k(e => e.requestDrain),
        u = k(e => e.threadKey),
        d = k(e => e.conversationId),
        [f, p] = (0, G.useState)(!1),
        [m, h] = (0, G.useState)(null),
        [g, _] = (0, G.useState)(null),
        v = async (r, o, u, d) => {
            let f = await l(Na, {
                method: `POST`,
                body: JSON.stringify({ ...r ? {
                        attachment_id: r
                    } : {},
                    conversation_id: o,
                    ...u.flow ? ? t ? {
                        flow: u.flow ? ? t
                    } : {},
                    source : u.source ? ? `upload`,
                    ...u.fromRunId ? {
                        from_run_id: u.fromRunId
                    } : {},
                    ...e ? {
                        replace_run_id: e
                    } : {},
                    ...e && u.replaceLive ? {
                        replace_live: !0
                    } : {}
                })
            });
            if (f ? .ok === !1) {
                _(f.workflow ? .error === `run_in_progress` ? `A setup is already running — it shows here in a moment.` : f.workflow ? .error === `cap_hit` ? `You've used all the sheet uploads for this free setup. Kredily support can raise the limit.` : f.workflow ? .error === `no_employees` && typeof f.workflow.message == `string` ? String(f.workflow.message) : `Could not start the setup — try again.`);
                return
            }
            f ? .conversation_id && a(f.conversation_id), f ? .turn && s(f.turn, d), c(), ke.getState().clear(), I(R), i.invalidateQueries({
                queryKey: [`copilot`, `context`]
            }), i.invalidateQueries({
                queryKey: [`onboarding`]
            }), n.state.location.pathname !== `/onboarding` && !jt() && n.history.push(ye)
        },
        y = async (e, t = {}) => {
            let n = e.target.files ? .[0];
            e.target.value = ``, n && await b(n, t)
        },
        b = async (e, t = {}) => {
            if (f) return;
            let n = Ze(e);
            if (n) {
                _(n);
                return
            }
            p(!0), h(`upload`), _(null);
            let r = u;
            try {
                let n = await qe(e, d);
                h(`start`), await v(n.attachment_id, n.conversation_id ? ? d, t, r)
            } catch (e) {
                _(so(e))
            } finally {
                p(!1), h(null)
            }
        };
    return {
        onFile: y,
        startWithFile: b,
        startWithout: async e => {
            if (!f) {
                p(!0), _(null);
                try {
                    await v(null, d, e, u)
                } catch (e) {
                    _(so(e))
                } finally {
                    p(!1)
                }
            }
        },
        startWithAttachment: async (e, t, n) => {
            if (!f) {
                p(!0), h(`start`), _(null);
                try {
                    await v(e, t ? ? d, n, u)
                } catch (e) {
                    _(so(e))
                } finally {
                    p(!1), h(null)
                }
            }
        },
        busy: f,
        phase: m,
        error: g
    }
}

function $a({
    phase: e
}) {
    let t = (0, G.useContext)(Ja);
    if (!e) return null;
    let n = e === `upload` ? 0 : 1,
        r = (0, J.jsx)(Je, {
            title: `Getting your sheet ready…`,
            items: [`Reading your file`, `Matching columns`, `Opening it for you`].map((e, t) => ({
                label: e,
                state: t < n ? `done` : t === n ? `run` : `todo`
            }))
        });
    return t ? (0, aa.createPortal)(r, t) : r
}
var eo = `Tell me about my team — I will describe the people and you record them for the setup.`;

function to({
    doors: e
}) {
    return e.flows ? (0, J.jsx)(ro, {
        flows: e.flows,
        payrollNeeded: e.payroll_setup_needed === !0
    }) : (0, J.jsx)(no, {
        doors: e
    })
}

function no({
    doors: e
}) {
    let t = k(e => e.send),
        n = k(e => e.streaming),
        r = (0, G.useRef)(null),
        {
            onFile: i,
            busy: a,
            phase: o,
            error: s
        } = Qa(),
        c = new Set(e.sources),
        l = W(e.template_url ? ? void 0);
    return (0, J.jsxs)(`section`, {
        className: `ko-stage`,
        "aria-label": `Set up your company with Kai`,
        children: [(0, J.jsx)(Ga, {
            title: `Set up your company with Kai`,
            sub: `Three ways in. Kai reads what you have, adds your people and suggests salary structures — you check each part before it's saved.`,
            icon: `✦`
        }), (0, J.jsxs)(`div`, {
            className: `ko-doors`,
            children: [c.has(`upload`) && (0, J.jsxs)(J.Fragment, {
                children: [(0, J.jsx)(`input`, {
                    ref: r,
                    type: `file`,
                    accept: je,
                    hidden: !0,
                    onChange: i,
                    "data-testid": `ko-upload-input`
                }), (0, J.jsxs)(`button`, {
                    type: `button`,
                    className: `ko-door`,
                    disabled: a,
                    onClick: () => r.current ? .click(),
                    children: [(0, J.jsx)(`span`, {
                        className: `ko-door-ic`,
                        "aria-hidden": `true`,
                        children: (0, J.jsx)(ao, {
                            name: `upload`
                        })
                    }), (0, J.jsxs)(`span`, {
                        children: [(0, J.jsx)(`span`, {
                            className: `ko-door-t`,
                            children: `Upload what you have`
                        }), (0, J.jsx)(`span`, {
                            className: `ko-door-s`,
                            children: `An export from your last HR or payroll tool, or any employee sheet`
                        })]
                    })]
                })]
            }), c.has(`template`) && l && (0, J.jsxs)(`a`, {
                className: `ko-door`,
                href: l,
                children: [(0, J.jsx)(`span`, {
                    className: `ko-door-ic`,
                    "aria-hidden": `true`,
                    children: (0, J.jsx)(ao, {
                        name: `download`
                    })
                }), (0, J.jsxs)(`span`, {
                    children: [(0, J.jsx)(`span`, {
                        className: `ko-door-t`,
                        children: `Download the template`
                    }), (0, J.jsx)(`span`, {
                        className: `ko-door-s`,
                        children: `Fill it in, then drop it here`
                    })]
                })]
            }), c.has(`interview`) && (0, J.jsxs)(`button`, {
                type: `button`,
                className: `ko-door`,
                disabled: a || n,
                onClick: () => void t(eo),
                children: [(0, J.jsx)(`span`, {
                    className: `ko-door-ic`,
                    "aria-hidden": `true`,
                    children: (0, J.jsx)(ao, {
                        name: `chat`
                    })
                }), (0, J.jsxs)(`span`, {
                    children: [(0, J.jsx)(`span`, {
                        className: `ko-door-t`,
                        children: `Tell me about your team`
                    }), (0, J.jsx)(`span`, {
                        className: `ko-door-s`,
                        children: `Describe your people in the chat; Kai builds the sheet`
                    })]
                })]
            })]
        }), (0, J.jsx)($a, {
            phase: o
        }), s && (0, J.jsx)(`div`, {
            className: `ko-err`,
            role: `alert`,
            children: s
        })]
    })
}

function ro({
    flows: e,
    payrollNeeded: t
}) {
    let n = r(),
        i = (0, G.useRef)(null),
        a = (0, G.useRef)({}),
        {
            onFile: o,
            startWithout: s,
            startWithAttachment: c,
            busy: l,
            phase: u,
            error: d
        } = Qa(),
        f = e.full ? .available ? e.full : null,
        p = e.payroll ? .available ? e.payroll : null,
        m = e.quick ? .available ? e.quick : null,
        [h, g] = (0, G.useState)(`home`),
        _ = h === `full` && !f || (h === `quick` || h === `describe`) && !m || h === `payroll` && !p ? `home` : h,
        v = () => {
            try {
                sessionStorage.setItem(`kai:start-describe`, `1`)
            } catch {}
            n.history.push(`${ye}&step=employees`), window.setTimeout(() => window.dispatchEvent(new Event(`kai:start-describe`)), 400), m && new Set(m.sources).has(`describe`) && (g(`describe`), s({
                flow: `quick`,
                source: `describe`
            }))
        },
        y = e => {
            a.current = e, i.current ? .click()
        },
        b = (0, G.useRef)(() => !1);
    b.current = e => {
        if (e === `describe` && m && new Set(m.sources).has(`describe`)) return g(`quick`), v(), !0;
        if (e === `template`) {
            let e = W(m ? .template_url ? ? f ? .template_url ? ? void 0);
            if (!e) return !1;
            let t = document.createElement(`a`);
            return t.href = e, t.click(), !0
        }
        return e === `payroll` && p ? (g(`payroll`), !0) : !1
    };
    let x = (0, G.useRef)(() => !1);
    x.current = (e, t) => {
        let n = m && new Set(m.sources).has(`upload`) ? {
            flow: `quick`,
            source: `upload`
        } : f ? {
            flow: `full`,
            source: `upload`
        } : p ? {
            flow: `payroll`,
            source: `upload`
        } : null;
        return n ? (c(e, t, n), !0) : !1
    }, (0, G.useEffect)(() => {
        let e = e => {
            let t = e.detail;
            t ? .attachmentId && x.current(t.attachmentId, t.conversationId ? ? null) && e.preventDefault()
        };
        return window.addEventListener(`kai:attach-sheet`, e), () => window.removeEventListener(`kai:attach-sheet`, e)
    }, []), (0, G.useEffect)(() => {
        let e = e => {
            let t = e.detail ? .kind;
            t && b.current(t) && e.preventDefault()
        };
        return window.addEventListener(`kai:pick-option`, e), () => window.removeEventListener(`kai:pick-option`, e)
    }, []);
    let S = (0, G.useRef)(() => null);
    S.current = () => p ? new Set(p.sources).has(`intent`) ? (s({
        flow: `payroll`,
        source: `intent`
    }), `Starting payroll for them. I will work out the salaries and show them here for you to check.`) : (g(`payroll`), `Set up payroll is open in this panel. Upload their salary sheet there to go on.`) : null, (0, G.useEffect)(() => {
        let e = e => {
            let t = S.current();
            t && (e.preventDefault(), e.detail ? .reply ? .(t))
        };
        return window.addEventListener(`kai:people-to-payroll`, e), () => window.removeEventListener(`kai:people-to-payroll`, e)
    }, []);
    let C = (0, J.jsx)(`input`, {
            ref: i,
            type: `file`,
            accept: je,
            hidden: !0,
            onChange: e => void o(e, a.current),
            "data-testid": `ko-upload-input`
        }),
        w = (0, J.jsx)(`button`, {
            type: `button`,
            className: `ko-back`,
            disabled: l,
            onClick: () => g(`home`),
            children: `‹ Back`
        });
    if (_ === `full` && f) {
        let e = W(f.template_url ? ? void 0);
        return (0, J.jsxs)(`section`, {
            className: `ko-stage`,
            "aria-label": `Set up my whole company`,
            children: [w, (0, J.jsx)(Ga, {
                title: `Set up my whole company`,
                sub: `One sheet with your people and their salaries. Kai sets up the company, adds your employees and proposes payroll — you confirm each part.`,
                icon: `✦`
            }), (0, J.jsxs)(`div`, {
                className: `ko-doors`,
                children: [C, (0, J.jsx)(oo, {
                    ic: `upload`,
                    t: `Upload your master sheet`,
                    s: `Employee details, departments and salaries in one sheet`,
                    disabled: l,
                    onClick: () => y({
                        flow: `full`,
                        source: `upload`
                    })
                }), e && (0, J.jsx)(oo, {
                    ic: `download`,
                    t: `Download the master template`,
                    s: `Fill it in, then upload it here`,
                    href: e
                })]
            }), (0, J.jsx)($a, {
                phase: u
            }), d && (0, J.jsx)(`div`, {
                className: `ko-err`,
                role: `alert`,
                children: d
            })]
        })
    }
    if (_ === `quick` && m) {
        let e = new Set(m.sources),
            n = W(m.template_url ? ? void 0);
        return (0, J.jsxs)(`section`, {
            className: `ko-stage`,
            "aria-label": `Quick Setup`,
            children: [w, (0, J.jsx)(Ga, {
                title: `Quick Setup`,
                sub: `Add your people fast.${t?` The first time, Kai also sets up payroll.`:``}`,
                icon: `✦`
            }), (0, J.jsxs)(`div`, {
                className: `ko-doors`,
                children: [C, e.has(`template`) && n && (0, J.jsxs)(J.Fragment, {
                    children: [(0, J.jsx)(oo, {
                        ic: `download`,
                        t: `Use our template`,
                        s: `Download it and fill in your people`,
                        href: n
                    }), (0, J.jsx)(oo, {
                        ic: `upload`,
                        t: `Upload the filled template`,
                        s: `No column matching needed`,
                        disabled: l,
                        onClick: () => y({
                            flow: `quick`,
                            source: `template`
                        })
                    })]
                }), e.has(`upload`) && (0, J.jsx)(oo, {
                    ic: `upload`,
                    t: `Upload my own sheet`,
                    s: `Any employee sheet — you check how its columns match`,
                    disabled: l,
                    onClick: () => y({
                        flow: `quick`,
                        source: `upload`
                    })
                })]
            }), (0, J.jsx)($a, {
                phase: u
            }), d && (0, J.jsx)(`div`, {
                className: `ko-err`,
                role: `alert`,
                children: d
            })]
        })
    }
    if (_ === `describe`) return (0, J.jsxs)(`section`, {
        className: `ko-stage`,
        "aria-label": `Describe my people`,
        children: [(0, J.jsx)(Xe, {
            steps: [{
                key: `employees`,
                state: `current`
            }, ...t ? [{
                key: `payroll`,
                state: `next`
            }] : []],
            busy: l,
            onStartOver: () => g(`quick`)
        }), (0, J.jsxs)(H, {
            tone: `ask`,
            label: `Who should I add?`,
            children: [(0, J.jsx)(`b`, {
                className: `ko-msg-t`,
                children: `Who should I add?`
            }), (0, J.jsx)(`span`, {
                className: `ko-msg-s`,
                children: `Tell me each person, like “Add Sasi Kumar, sasi@acme.com, Sales”. They show up in the table on the left. Check them there, then Save to add them.`
            })]
        }), d && (0, J.jsx)(`div`, {
            className: `ko-err`,
            role: `alert`,
            children: d
        })]
    });
    if (_ === `payroll` && p) {
        let e = new Set(p.sources),
            t = W(p.template_url ? ? void 0);
        return (0, J.jsxs)(`section`, {
            className: `ko-stage`,
            "aria-label": `Set up payroll`,
            children: [w, (0, J.jsx)(Ga, {
                title: `Set up payroll`,
                sub: `Salary structures for your existing team. Kai proposes them, you check the settings and approve.`,
                icon: `✦`
            }), p.has_people === !1 ? (0, J.jsxs)(J.Fragment, {
                children: [(0, J.jsxs)(H, {
                    tone: `ask`,
                    label: `Add your people first`,
                    children: [(0, J.jsx)(`b`, {
                        className: `ko-msg-t`,
                        children: `Add your people first`
                    }), (0, J.jsx)(`span`, {
                        className: `ko-msg-s`,
                        children: `Payroll is set up for employees already in Kredily. Add them with Quick Setup, then come back to set up payroll.`
                    })]
                }), m && (0, J.jsx)(`div`, {
                    className: `ko-doors`,
                    children: (0, J.jsx)(oo, {
                        go: !0,
                        ic: `people`,
                        t: `Quick Setup`,
                        s: `Add your people fast`,
                        onClick: () => g(`quick`)
                    })
                })]
            }) : (0, J.jsxs)(`div`, {
                className: `ko-doors`,
                children: [C, t && (0, J.jsx)(oo, {
                    ic: `download`,
                    t: `Download your salary template`,
                    s: `Your salary components as columns, ready to fill in`,
                    href: t
                }), (e.size === 0 || e.has(`upload`)) && (0, J.jsx)(oo, {
                    ic: `upload`,
                    t: `Upload payroll sheet`,
                    s: `Emp ID, email or phone with CTC or salary components`,
                    disabled: l,
                    onClick: () => y({
                        flow: `payroll`,
                        source: `upload`
                    })
                }), e.has(`intent`) && (0, J.jsx)(oo, {
                    ic: `reuse`,
                    t: `Continue with uploaded payroll data`,
                    s: `Use the salary data you already uploaded`,
                    disabled: l,
                    onClick: () => void s({
                        flow: `payroll`,
                        source: `intent`
                    })
                })]
            }), (0, J.jsx)($a, {
                phase: u
            }), d && (0, J.jsx)(`div`, {
                className: `ko-err`,
                role: `alert`,
                children: d
            })]
        })
    }
    return !f && !m && !p ? null : (0, J.jsxs)(`section`, {
        className: `ko-stage`,
        "aria-label": `Set up with Kai`,
        children: [(0, J.jsx)(Ga, {
            title: `Set up with Kai`,
            sub: `Pick how much Kai sets up. Nothing is saved until you say so.`,
            icon: `✦`
        }), (0, J.jsxs)(`div`, {
            className: `ko-doors`,
            children: [f && (0, J.jsx)(oo, {
                go: !0,
                ic: `company`,
                t: `Set up my whole company`,
                s: `Employees · Company · Payroll`,
                onClick: () => g(`full`)
            }), m && (0, J.jsx)(oo, {
                go: !0,
                ic: `people`,
                t: `Quick Setup`,
                s: `Add your people fast`,
                onClick: () => g(`quick`)
            }), p && (0, J.jsx)(oo, {
                go: !0,
                ic: `payroll`,
                t: `Set up payroll`,
                s: `Salary structures for your existing team`,
                onClick: () => g(`payroll`)
            })]
        })]
    })
}
var io = {
    upload: (0, J.jsx)(`path`, {
        d: `M12 16V4m0 0-4.5 4.5M12 4l4.5 4.5M5 15v3a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2v-3`
    }),
    download: (0, J.jsx)(`path`, {
        d: `M12 4v12m0 0-4.5-4.5M12 16l4.5-4.5M5 15v3a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2v-3`
    }),
    chat: (0, J.jsx)(`path`, {
        d: `M5 6.5A2.5 2.5 0 0 1 7.5 4h9A2.5 2.5 0 0 1 19 6.5v6a2.5 2.5 0 0 1-2.5 2.5H11l-4 4v-4h0.5A2.5 2.5 0 0 1 5 12.5z`
    }),
    reuse: (0, J.jsx)(`path`, {
        d: `M4 12a8 8 0 0 1 13.7-5.6L20 8.5M20 4v4.5h-4.5M20 12a8 8 0 0 1-13.7 5.6L4 15.5M4 20v-4.5h4.5`
    }),
    company: (0, J.jsx)(`path`, {
        d: `M4 20V6l7-3v17M11 9h9v11M4 20h16M7 8h1M7 12h1M7 16h1M14 12h2M14 16h2`
    }),
    people: (0, J.jsx)(`path`, {
        d: `M9 11a3 3 0 1 0 0-6 3 3 0 0 0 0 6Zm-5 9a5 5 0 0 1 10 0M16 11a2.5 2.5 0 1 0 0-5M17 20h3a4.5 4.5 0 0 0-4-4.5`
    }),
    payroll: (0, J.jsx)(`path`, {
        d: `M4 7h16v10H4zM4 10h16M8 14h3`
    })
};

function ao({
    name: e
}) {
    let t = io[e];
    return t ? (0, J.jsx)(`svg`, {
        viewBox: `0 0 24 24`,
        fill: `none`,
        stroke: `currentColor`,
        strokeWidth: 1.8,
        strokeLinecap: `round`,
        strokeLinejoin: `round`,
        "aria-hidden": `true`,
        children: t
    }) : null
}

function oo({
    ic: e,
    t,
    s: n,
    pri: r,
    go: i,
    href: a,
    disabled: o,
    onClick: s
}) {
    let c = (0, J.jsxs)(J.Fragment, {
            children: [(0, J.jsx)(`span`, {
                className: `ko-door-ic`,
                "aria-hidden": `true`,
                children: (0, J.jsx)(ao, {
                    name: e
                })
            }), (0, J.jsxs)(`span`, {
                className: `ko-door-b`,
                children: [(0, J.jsx)(`span`, {
                    className: `ko-door-t`,
                    children: t
                }), (0, J.jsx)(`span`, {
                    className: `ko-door-s`,
                    children: n
                })]
            }), i && (0, J.jsx)(`span`, {
                className: `ko-door-go`,
                "aria-hidden": `true`,
                children: `›`
            })]
        }),
        l = `ko-door${r?` pri`:``}`;
    return a ? (0, J.jsx)(`a`, {
        className: l,
        href: a,
        children: c
    }) : (0, J.jsx)(`button`, {
        type: `button`,
        className: l,
        disabled: o,
        onClick: s,
        children: c
    })
}

function so(e) {
    if (e instanceof vt) return e.message;
    if (e instanceof u) {
        if (e.status === 403) return `Company setup with Kai is not switched on for this company yet.`;
        if (e.status === 429) return `Kai is busy — try again in a minute.`;
        if (e.status === 404) return `That file is no longer attached — upload it again.`;
        if (e.status === 409) return `This setup moved on while you were choosing — refresh and try again.`;
        let t = e.details ? .message;
        return typeof t == `string` && t ? t : `Could not start the setup — try again.`
    }
    return `Could not start the setup — try again.`
}
var co = {
        company_confirm: `company`,
        company_skip: `company`,
        employees_saved: `employees`,
        payroll_approved: `payroll`,
        invites_sent: `invites`,
        invites_skipped: `invites`
    },
    lo = {
        map: `Check the column matches first, then add them.`,
        review_errors: `A few rows need fixing first, then add them.`,
        sheet_opening: `Your sheet is still opening. Try again in a moment.`,
        save_failed: `Saving didn't work. Try again.`
    },
    uo = 1e3;

function fo(e) {
    return (0, G.useMemo)(() => {
        if (!e) return;
        let t = `kai-onboarding-seen:${e}`;
        try {
            let e = Number(localStorage.getItem(t));
            if (Number.isFinite(e) && e > 0) return e;
            let n = Date.now();
            return localStorage.setItem(t, String(n)), n
        } catch {
            return Date.now()
        }
    }, [e])
}

function po({
    run: e,
    e2e: t,
    slot: n,
    dockSlot: i
}) {
    let a = r(),
        s = Be(e => e.dismiss),
        c = e => {
            s(e);
            let t = a.state.location.pathname;
            t === `/onboarding` || t.startsWith(`/onboarding/`) || a.history.push(`/onboarding`)
        },
        d = o(),
        f = ze(),
        p = k(e => e.appendServerTurn),
        m = k(e => e.requestDrain),
        h = k(e => e.threadKey),
        g = k(e => e.conversationId),
        {
            data: _
        } = _e(!0),
        v = (0, G.useRef)(!1),
        y = (0, G.useRef)(null),
        b = (0, G.useRef)(null),
        x = Qa(e.run_id, t.flow ? ? void 0),
        S = D(),
        C = Qa(),
        w = (0, G.useRef)(() => !1);
    w.current = () => Date.now() > 0 || ve(t) ? .steps.some(e => e.key === `payroll`) ? !1 : (C.startWithout({
        flow: `payroll`,
        source: `describe`,
        fromRunId: e.run_id
    }), !0), (0, G.useEffect)(() => {
        let e = e => {
            w.current() && e.preventDefault()
        };
        return window.addEventListener(`kai:people-to-payroll`, e), () => window.removeEventListener(`kai:people-to-payroll`, e)
    }, []);
    let ee = (0, G.useRef)(null),
        E = (0, G.useRef)(x);
    E.current = x, (0, G.useEffect)(() => {
        let e = e => {
            let n = e.detail ? .file;
            !n || t.flow !== `payroll` || (e.preventDefault(), E.current.startWithFile(n))
        };
        return window.addEventListener(Ve, e), () => window.removeEventListener(Ve, e)
    }, [t.flow]);
    let [te, O] = (0, G.useState)(null), ne = (0, G.useRef)(!1);
    ne.current = !xe.has(e.state), (0, G.useEffect)(() => {
        let e = e => {
            let t = e.detail;
            e.defaultPrevented || !t ? .file || !ne.current || (e.preventDefault(), O({
                file: t.file,
                flow: t.flow
            }))
        };
        return window.addEventListener(De, e), () => window.removeEventListener(De, e)
    }, []);
    let [re, A] = (0, G.useState)(null), [ae, oe] = (0, G.useState)(null), [se, ce] = (0, G.useState)(null), le = !!se && se.run_id === e.run_id && Date.parse(se.observed_at) >= Date.parse(e.observed_at), j = le ? se : e, M = le && se.e2e ? se.e2e : t, N = he(j.state, M.stage), P = M.cards, F = ve(M), de = ke(e => e.show), fe = _ ? .auto_navigate !== !1, pe = N === `blocked` || N === `failed` || N === `closed` || N === `paused`, me = Qe(M, F, N === `done`), {
        items: L,
        add: ge,
        addChange: be,
        observe: Se
    } = Et(j.run_id), [Ce, z] = (0, G.useState)(null), B = (0, G.useRef)(!1), [we, Te] = (0, G.useState)(!1), V = M.approval_id || P.cp2_approve ? .approval_id || ``, Oe = wt({
        runId: j.run_id,
        approvalId: V
    }), [Ae, Me] = (0, G.useState)(null), [Fe, Ie] = (0, G.useState)(null), Re = (0, G.useRef)(V);
    (0, G.useEffect)(() => {
        Re.current !== V && (Re.current = V, z(e => e === `payroll` ? null : e), Te(!1))
    }, [V]);
    let He = (0, G.useRef)(N);
    (0, G.useEffect)(() => {
        He.current !== N && (He.current = N, A(null), oe(null), z(null), Te(!1))
    }, [N]);
    let We = (P.reveal_ids ? .cards ? ? []).map(e => e.name ? ? ``).filter(Boolean),
        Ke = (e, t) => {
            if (e === `company`) {
                if (t === `skipped`) return {
                    text: `Company setup skipped. You can do it later in Settings.`
                };
                let e = P.company ? .applied;
                return e && !e.applied && !e.already_set ? {
                    text: `Company setup couldn't be saved${e.not_saved?`: ${e.not_saved}`:``}. You can finish it in Settings.`,
                    tone: `warn`
                } : {
                    text: `Company setup saved.${e?.not_saved?` Not saved: ${e.not_saved}.`:``}`,
                    tone: `ok`
                }
            }
            if (e === `employees`) {
                if (M.flow === `payroll`) return null;
                if (t === `skipped`) return {
                    text: `No employees added.`
                };
                let e = ho(P),
                    n = We.length ? `: ${ut(We)}` : ``;
                return {
                    text: `${typeof e==`number`?mt(e):`Employees`} added${n}.`,
                    tone: `ok`
                }
            }
            if (e === `payroll`) {
                if (t === `skipped` || P.payroll_propose ? .skipped || at(M)) return null;
                let e = P.cp2_approve ? .assigned;
                return {
                    text: `Salaries added${typeof e==`number`?` for ${mt(e)}`:``}.`,
                    tone: `ok`
                }
            }
            if (t === `skipped`) return {
                text: `Invites skipped. Employees can't sign in until you invite them.`
            };
            let n = P.waves ? .sent;
            return typeof n == `number` && n > 0 ? {
                text: `Login invites sent to ${ct(n)}.`,
                tone: `ok`
            } : {
                text: `Invites not sent.`,
                tone: `warn`
            }
        };
    (0, G.useEffect)(() => {
        Se(me, Ke)
    }, [me.map(e => `${e.key}:${e.state}`).join(`,`)]), (0, G.useEffect)(() => {
        let e = e => {
                let t = e.detail;
                if (!t || t.runId && t.runId !== j.run_id) return;
                let n = co[t.kind];
                t.summary && ge({
                    text: t.summary,
                    tone: `you`,
                    ...typeof t.at == `number` ? {
                        at: t.at
                    } : {},
                    ...t.change ? {
                        change: t.change
                    } : {},
                    ...t.kind === `edit` && /\b(wasn't|weren't) added\b/.test(t.summary) ? {
                        failedRows: !0
                    } : {}
                }), n && z(n)
            },
            t = e => {
                let t = e.detail;
                t ? .changeId && be(t.section ? ? ``, t.changeId)
            },
            n = e => {
                let t = e.detail;
                B.current = !0, !(!t || t.done) && (z(e => e === `employees` ? null : e), ge({
                    text: lo[t.reason ? ? ``] ? ? `The employees aren't ready yet. Check the left, then add them.`
                }))
            };
        return window.addEventListener(`kai:left-action`, e), window.addEventListener(`kai:undo-available`, t), window.addEventListener(`kai:commit-employees-result`, n), () => {
            window.removeEventListener(`kai:commit-employees-result`, n), window.removeEventListener(`kai:left-action`, e), window.removeEventListener(`kai:undo-available`, t)
        }
    }, [j.run_id, ge, be]);
    let qe = (0, G.useRef)(F);
    qe.current = F, (0, G.useEffect)(() => {
        let e = e => {
            let t = e.detail,
                n = t ? .step,
                r = qe.current ? .steps.find(e => e.key === n),
                i = a.state.location;
            !r || i.pathname === `/onboarding` && i.search ? .tab === `aisetup` || (Ft(ue(r)), t ? .highlight && window.setTimeout(() => window.dispatchEvent(new CustomEvent(`kai:focus-step`, {
                detail: t
            })), 900))
        };
        return window.addEventListener(`kai:focus-step`, e), () => window.removeEventListener(`kai:focus-step`, e)
    }, []);
    let Ye = e => {
            if (M.flow === `payroll` && e === `payroll` && N === `done`) return null;
            let t = Do(e, P, We);
            if (!t ? .next) return t;
            if (N === `closed` || N === `failed`) return { ...t,
                next: void 0
            };
            let n = F ? .steps.find(e => e.key === t.next.step);
            return n && (n.state === `done` || n.state === `skipped`) ? { ...t,
                next: void 0
            } : t
        },
        Ze = e => {
            window.dispatchEvent(new CustomEvent(`kai:focus-step`, {
                detail: {
                    step: e
                }
            }));
            let t = F ? .steps.find(t => t.key === e);
            if (!t || e === `invites` || !fe) return;
            let n = a.state.location;
            n.pathname === `/onboarding` && n.search ? .step === e || Ft(ue(t))
        },
        $e = (e, t) => {
            v.current = !1, m();
            let n = e;
            return n && n.ok === !1 ? (z(null), A(Io(n.workflow ? ? {}, t)), !1) : (n ? .turn && p(n.turn, h), I(R), !0)
        },
        et = e => t => {
            v.current = !1, z(null), A(t instanceof u ? Ro(t, e) : e)
        },
        tt = e => {
            v.current || !M.parked_step || (v.current = !0, A(null), e && (z(e), Ze(e)), f.mutate({
                run_id: j.run_id,
                action: `advance`,
                ...M.gate ? {
                    checkpoint: M.gate
                } : {},
                parked_step: M.parked_step,
                ...M.args_hash ? {
                    args_hash: M.args_hash
                } : {}
            }, {
                onSuccess: e => void $e(e, Va),
                onError: et(Va)
            }))
        },
        nt = () => {
            if (v.current) return;
            A(null), z(`employees`), Ze(`employees`), B.current = !1;
            let e = new CustomEvent(`kai:commit-employees`, {
                cancelable: !0,
                detail: {
                    runId: j.run_id
                }
            });
            if (!window.dispatchEvent(e)) return;
            let t = !1,
                n = e => {
                    let n = e.detail;
                    (e.type === `kai:commit-employees-ack` || n ? .kind === `employees_saved`) && (t = !0)
                };
            window.addEventListener(`kai:commit-employees-ack`, n), window.addEventListener(`kai:left-action`, n), window.setTimeout(() => {
                window.removeEventListener(`kai:commit-employees-ack`, n), window.removeEventListener(`kai:left-action`, n), !t && !B.current && tt(`employees`)
            }, uo)
        },
        ot = async e => {
            if (!v.current) {
                if (A(null), Ze(`company`), e && (!e.action || e.action === `advance`)) {
                    v.current = !0, z(`company`), f.mutate({
                        run_id: j.run_id,
                        action: `advance`,
                        ...e.gate ? {
                            checkpoint: e.gate
                        } : {},
                        ...e.parked_step ? {
                            parked_step: e.parked_step
                        } : {},
                        ...e.args_hash ? {
                            args_hash: e.args_hash
                        } : {}
                    }, {
                        onSuccess: e => void $e(e, Va),
                        onError: et(Va)
                    });
                    return
                }
                if (!st.getState().draft) {
                    oe(`Your company details are open. Check them, then press Confirm.`);
                    return
                }
                v.current = !0, z(`company`);
                try {
                    await yt(j.run_id).catch(() => void 0);
                    let e = st.getState().draft,
                        t = await l(za, {
                            method: `POST`,
                            body: JSON.stringify({
                                run_id: j.run_id,
                                action: `company_confirm`,
                                company: e ? dt(e) : null
                            })
                        });
                    if (t && t.ok === !1) {
                        z(null), A(typeof t.message == `string` && t.message ? t.message : `Could not save the company setup — try again.`);
                        return
                    }
                    pt(j.run_id), Pe(`company_confirm`, `Company setup confirmed`, j.run_id), I(R)
                } catch (e) {
                    z(null), A(e instanceof u ? Ro(e, `Could not save the company setup — try again.`) : `Could not save the company setup — try again.`)
                } finally {
                    v.current = !1
                }
            }
        },
        lt = async e => {
            if (!v.current) {
                v.current = !0, A(null), z(e);
                try {
                    let t = await l(R, {
                        method: `POST`,
                        body: JSON.stringify({
                            run_id: j.run_id,
                            action: `skip_step`,
                            step: e
                        })
                    });
                    if (t && t.ok === !1) {
                        z(null), A(typeof t.message == `string` && t.message ? t.message : `Couldn't skip this step — try again.`);
                        return
                    }
                    I(R)
                } catch (e) {
                    z(null), A(e instanceof u ? Ro(e, `Couldn't skip this step — try again.`) : `Couldn't skip this step — try again.`)
                } finally {
                    v.current = !1
                }
            }
        },
        ft = () => {
            v.current || (v.current = !0, A(null), f.mutate({
                run_id: j.run_id,
                action: `cancel`
            }, {
                onSuccess: e => {
                    k.getState().startConversation(), Be.getState().dismiss(j.run_id), S.mutate(), $e(e, `Could not start over — try again.`)
                },
                onError: et(`Could not start over — try again.`)
            }))
        };
    (0, G.useEffect)(() => {
        let e = e => {
            let t = e.detail ? .message;
            z(e => e === `payroll` ? null : e), A(t || `Could not set up payroll — try again.`)
        };
        return window.addEventListener(`kai:setup-payroll-failed`, e), () => window.removeEventListener(`kai:setup-payroll-failed`, e)
    }, []);
    let ht = async () => {
            if (V) {
                if (!window.dispatchEvent(new CustomEvent(`kai:setup-payroll`, {
                        cancelable: !0,
                        detail: {
                            runId: j.run_id
                        }
                    }))) {
                    z(`payroll`), Ze(`payroll`);
                    return
                }
                A(null), z(`payroll`), Ze(`payroll`), await Oe.approve() ? (Me(V), Pe(`payroll_approved`, `Salaries approved`, j.run_id)) : z(null)
            }
        },
        gt = () => {
            if (v.current || !M.approval_id) return;
            v.current = !0, A(null);
            let e = M.approval_id;
            Te(!0), (async () => {
                try {
                    let t = await l(Ba, {
                        method: `POST`,
                        body: JSON.stringify({
                            approval_token: e,
                            conversation_id: g,
                            reason: ``
                        })
                    });
                    v.current = !1, m(), t ? .turn && p(t.turn, h), d.invalidateQueries({
                        queryKey: [`onboarding`]
                    })
                } catch (t) {
                    if (v.current = !1, Te(!1), t instanceof u && (t.status === 409 || t.status === 404)) {
                        oe(t.code === `CONFLICT` && t.message ? t.message : `That was already decided — refreshing.`), /already approved/i.test(t.message) && Ie(e), I(R), d.invalidateQueries({
                            queryKey: [`onboarding`]
                        });
                        return
                    }
                    et(`Could not record that — try again.`)(t)
                }
            })()
        },
        vt = Ne(e => e.goingPayroll),
        St = Ne(e => e.notAdded);
    Ne(e => e.importAdded);
    let Ct = async () => {
            if (Ne.getState().goingPayroll) return {
                ok: !0,
                message: `Already opening payroll. This panel shows how it goes.`
            };
            Ge({
                goingPayroll: !0
            }), A(null);
            try {
                let e = await l(za, {
                        method: `POST`,
                        body: JSON.stringify({
                            run_id: j.run_id,
                            action: `payroll_go`
                        })
                    }),
                    t = ie.safeParse(e ? .run);
                return t.success && ce(t.data), {
                    ok: !0,
                    message: ``
                }
            } catch (e) {
                let t = e instanceof u ? Ro(e) : `Could not open payroll — try again.`;
                return A(t), Ge({
                    goingPayroll: !1
                }), {
                    ok: !1,
                    message: t
                }
            }
        },
        Tt = async e => {
            if (!v.current) {
                v.current = !0, A(null);
                try {
                    let t = await l(za, {
                            method: `POST`,
                            body: JSON.stringify({
                                run_id: j.run_id,
                                action: e
                            })
                        }),
                        n = ie.safeParse(t ? .run);
                    n.success && ce(n.data)
                } catch (e) {
                    A(e instanceof u ? Ro(e) : `Could not record that — try again.`)
                } finally {
                    v.current = !1
                }
            }
        },
        Dt = (0, G.useRef)(null),
        kt = () => {
            if (Ze(`payroll`), M.flow === `payroll`) {
                ee.current ? .click();
                return
            }
            Dt.current ? Dt.current() : document.querySelector(`[data-testid="kai-payroll-file"]`) ? .scrollIntoView({
                behavior: `smooth`,
                block: `nearest`
            })
        },
        At = async () => {
            if (!v.current) {
                v.current = !0, A(null), z(`payroll`);
                try {
                    let e = await l(za, {
                        method: `POST`,
                        body: JSON.stringify({
                            run_id: j.run_id,
                            action: `payroll_later`
                        })
                    });
                    if (e && e.ok === !1) {
                        z(null), A(typeof e.message == `string` && e.message ? e.message : `Couldn't leave payroll for later — try again.`);
                        return
                    }
                    let t = ie.safeParse(e ? .run);
                    t.success && ce(t.data), I(R);
                    for (let e of [2e3, 5e3]) window.setTimeout(() => I(R), e)
                } catch (e) {
                    z(null), A(e instanceof u ? Ro(e, `Couldn't leave payroll for later — try again.`) : `Couldn't leave payroll for later — try again.`)
                } finally {
                    v.current = !1
                }
            }
        },
        [jt, Mt] = (0, G.useState)(!1),
        Nt = () => {
            Mt(!0), document.querySelector(`#view-copilot textarea.cp-input, textarea.cp-input`) ? .focus()
        },
        Pt = () => {
            try {
                sessionStorage.setItem(La, j.run_id)
            } catch {}
            a.history.push(`${ye}&step=employees`), window.dispatchEvent(new CustomEvent(La, {
                detail: j.run_id
            }))
        };

    function Ft(e) {
        let t = W(e ? ? void 0);
        t && a.history.push(t)
    }
    let It = e => {
            de(e);
            let t = F ? .steps.find(t => t.key === e.step),
                n = a.state.location;
            t && !(n.pathname === `/onboarding` && n.search ? .step === t.key) && Ft(ue(t))
        },
        Lt = F ? .current ? F.steps.find(e => e.key === F.current) : void 0,
        Rt = !!V && Ae === V,
        zt = !!V && (Fe === V || Oe.alreadyApproved && !Rt),
        K = f.isPending || Oe.busy || we || x.busy,
        Bt = e => K || Ce === e,
        Vt = M.parked_step ? /^wave_(\d)$/.exec(M.parked_step) : null,
        Ht = M.approval_pending || !!P.cp2_approve ? .approval_pending,
        Ut = !pe && Ht && !!V,
        Wt = k(e => e.messages.some(e => e.working)),
        Gt = _t(e => e.active ? .screen === `employees_map` ? e.active.adapters.picker ? ? null : null),
        Kt = !pe && !M.approval_pending && M.parked_step === `employees` && N === `cp1`,
        qt = !pe && !M.approval_pending && !!Vt && Ra.has(N),
        Jt = !pe && !M.approval_pending && M.parked_step === `defaults` && N === `defaults`,
        Yt = !pe && !M.approval_pending && !!M.parked_step && Ra.has(N) && !Kt && !qt && !Jt,
        Xt = !pe && Lt ? .key === `company` && Lt.state === `current` && !P.company ? .applying && (!!Lt.confirm || P.company ? .status === `parked`),
        Zt = !pe && !!P.reveal_ids ? .needs_ack && !Ia.has(N),
        Qt = N === `reveal_payslip` && !!P.reveal_payslip ? .needs_ack,
        $t = N === `fence` && !!P.fence ? .needs_ack,
        en = !!P.payroll_match && !(P.payroll_match.matched ? ? 0) && (P.payroll_match.held ? .length ? ? 0) > 0,
        tn = M.flow === `payroll` && !!P.payroll_match && !en,
        nn = !!P.reveal_ids ? .awaiting_go && N !== `failed` && N !== `closed` && N !== `paused`,
        rn = N === `blocked` && !tn && !nn ? it(M) : null;
    (0, G.useEffect)(() => (Ge({
        awaitingGo: nn
    }), () => Ge({
        awaitingGo: !1
    })), [nn]), (0, G.useEffect)(() => (nn || Ge({
        goingPayroll: !1
    }), () => Ge({
        goingPayroll: !1
    })), [nn]);
    let an = N === `closed` || N === `failed`;
    (0, G.useEffect)(() => (Ge({
        runEnded: an
    }), () => Ge({
        runEnded: !1
    })), [an]), (0, G.useEffect)(() => {
        Ee(e.run_id)
    }, [e.run_id]), (0, G.useEffect)(() => {
        (an || N === `done`) && Ot(e.run_id)
    }, [an, N, e.run_id]);
    let on = M.flow !== `payroll` && !!F ? .current && F.current !== `employees` && !nn;
    (0, G.useEffect)(() => (Ge({
        pastEmployees: on
    }), () => Ge({
        pastEmployees: !1
    })), [on]);
    let sn = (0, G.useRef)(Ct);
    sn.current = Ct, (0, G.useEffect)(() => {
        let e = e => {
            e.preventDefault();
            let t = e.detail ? .done;
            sn.current().then(e => t ? .(e.ok, e.message))
        };
        return window.addEventListener(`kai:payroll-go`, e), () => window.removeEventListener(`kai:payroll-go`, e)
    }, []);
    let cn = (0, G.useRef)(() => !1);
    cn.current = e => Ut ? (Rt || Ce === `payroll` ? e(`Already approving payroll. This panel shows how it goes.`) : P.payroll ? .reproposing ? e(`The salaries are still being recalculated. Approve once they update.`) : K ? e(`Kai is still working on the last step. Press Approve in this panel in a moment.`) : (ht(), e(`Approving payroll. This panel shows how it goes.`)), !0) : !1, (0, G.useEffect)(() => {
        let e = e => {
            let t = e.detail ? .reply ? ? (() => {});
            cn.current(t) && e.preventDefault()
        };
        return window.addEventListener(`kai:payroll-approve`, e), () => window.removeEventListener(`kai:payroll-approve`, e)
    }, []);
    let ln = !pe && !tn && Da(P),
        q = rn === `payroll` || ln ? rt(M) : null,
        un = nn || ln || Ut || Kt || qt || Jt || Yt || Xt || Zt || Qt || $t,
        dn = F ? .current ? (F.needs_attention ? ? []).filter(e => e.step === F.current) : [],
        fn = fo(dn.length > 0 && F ? .current ? `${j.run_id}:${F.current}` : null),
        pn = fo(rn === `intake` || rn === `other` ? `${j.run_id}:blocker:${rn}` : null),
        mn = fo(N === `paused` || N === `failed` || N === `closed` ? `${j.run_id}:stopped:${N}` : null),
        hn = fo(N !== `done` && !q && ga(P) ? `${j.run_id}:payroll-ended` : null),
        gn = e => !!F ? .steps.find(t => t.key === e) ? .skippable,
        _n = k(e => e.messages.some(e => e.importProgress ? .kind === `salaries` && !e.importProgress.settled)),
        vn = !un && !pe && N !== `done` ? _o(M, Rt || Ce === `payroll` || _n) : null,
        yn = Ce === `employees` && Kt || Ce === `invites` && qt || Ce === `company` && Xt,
        bn = !!P.cp1_confirm && ![`intake`, `cp1`, `importing`].includes(String(N));
    (0, G.useEffect)(() => {
        if (!bn) return;
        let e = P.cp1_confirm;
        k.setState(t => ({
            messages: t.messages.map(t => {
                let n = t.importProgress;
                if (!n || n.settled || n.kind === `salaries`) return t;
                let r = (e.created ? ? 0) + (e.updated ? ? 0) + (e.failed ? ? 0);
                if (r && n.total !== r) return t;
                let i = Math.max(n.added, e.created ? ? 0),
                    a = Math.max(n.updated ? ? 0, e.updated ? ? 0),
                    o = Math.max(n.failed, e.failed ? ? 0);
                return { ...t,
                    importProgress: { ...n,
                        settled: !0,
                        added: i,
                        updated: a,
                        failed: o,
                        done: n.total
                    }
                }
            })
        }))
    }, [bn]);
    let xn = k(e => e.messages.filter(e => e.importProgress && !e.importProgress.settled && e.importProgress.kind !== `salaries` && e.id.startsWith(`kai-import-`)).map(e => e.id).join(`,`));
    (0, G.useEffect)(() => {
        if (!bn || !xn) return;
        let e = !1,
            t = xn.split(`,`),
            n = async () => {
                for (let n of t) try {
                    let t = await T(`/onboarding-status`, {
                        onboarding_task_id: n.slice(11)
                    });
                    if (e || !t ? .processed) continue;
                    let r = t.row_statuses ? ? [],
                        i = r.filter(e => e.status === `C` || e.status === `W`).length,
                        a = r.filter(e => e.status === `U`).length,
                        o = r.filter(e => e.status === `F`).length;
                    k.setState(e => ({
                        messages: e.messages.map(e => e.id === n && e.importProgress ? { ...e,
                            importProgress: { ...e.importProgress,
                                settled: !0,
                                added: i,
                                updated: a,
                                failed: o,
                                total: t.total_count || r.length,
                                done: t.total_count || r.length
                            }
                        } : e)
                    }))
                } catch {}
            };
        n();
        let r = window.setInterval(() => void n(), 4e3);
        return () => {
            e = !0, window.clearInterval(r)
        }
    }, [bn, xn]);
    let Sn = !!vn || K || Wt || yn || N === `importing` || Ut && (Rt || Ce === `payroll`),
        Y = rn === `intake`,
        Cn = (() => {
            let e = P.cp1_confirm ? .failed_rows;
            return Array.isArray(e) ? e.flatMap(e => {
                if (!e || typeof e != `object`) return [];
                let t = e;
                return [{
                    row: typeof t.row == `number` ? t.row : null,
                    name: typeof t.name == `string` ? t.name : null,
                    reasons: typeof t.reason == `string` && t.reason ? [t.reason] : []
                }]
            }) : []
        })(),
        wn = Y && !(Number(P.intake ? .received) > 0) && !(Number(P.intake ? .held) > 0) && Cn.length === 0,
        Tn = Y && Cn.length === 0 ? L.filter(e => e.failedRows).map(e => e.text) : [],
        En = [...P.payroll_match ? .candidates ? ? [], ...Array.isArray(P.payroll_propose ? .employees) ? P.payroll_propose.employees : []],
        Dn = [];
    for (let e of En) {
        let t = typeof e ? .name == `string` ? e.name.trim() : ``;
        t && !Dn.some(e => e.name === t) && Dn.push({
            name: t,
            designation: typeof e ? .designation == `string` ? e.designation : ``
        })
    }
    let On = F ? .steps.map(e => Date.parse(e.finished_at ? ? ``)).filter(e => Number.isFinite(e)) ? ? [],
        kn = (() => {
            let e = Date.parse(P.done ? .finished_at ? ? ``);
            return Number.isFinite(e) ? e : On.length ? Math.max(...On) + 1 : void 0
        })(),
        An = N === `done` ? `company,employees,payroll,invites` : [...new Set(L.filter(e => e.tone === `ok` && e.step).map(e => e.step))].sort().join(`,`);
    (0, G.useEffect)(() => {
        Yn.setState({
            topics: An ? An.split(`,`) : []
        })
    }, [An]), (0, G.useEffect)(() => () => Yn.setState({
        topics: []
    }), []), (0, G.useEffect)(() => {
        console.info(`[kai thread order] setup`, L.map(e => {
            let t = e.tone === `ok` && e.step ? Date.parse(F ? .steps.find(t => t.key === e.step) ? .finished_at ? ? ``) : NaN;
            return {
                id: e.id.slice(0, 12),
                step: e.step ? ? null,
                tone: e.tone ? ? null,
                at: e.at,
                finished_at: Number.isFinite(t) ? new Date(t).toISOString() : null,
                order: U(Number.isFinite(t) ? t : e.at),
                text: e.text.slice(0, 40)
            }
        }))
    }, [L.map(e => e.id).join(`,`) + `|` + (F ? .steps.map(e => e.finished_at ? ? ``).join(`,`) ? ? ``)]);
    let jn = k(e => e.streaming ? null : e.error),
        X = e => i ? (0, aa.createPortal)(e, i) : e,
        Mn = (0, J.jsxs)(J.Fragment, {
            children: [M.flow === `payroll` && N !== `done` && !Ut && Dn.length > 0 && (0, J.jsx)(`div`, {
                className: `ko-pin`,
                children: (0, J.jsxs)(H, {
                    tone: `ask`,
                    label: `Add salaries`,
                    children: [(0, J.jsx)(`b`, {
                        className: `ko-msg-t`,
                        children: `Who should I set a salary for?`
                    }), (0, J.jsxs)(`p`, {
                        className: `ko-para`,
                        children: [`Tell me the person (name, Emp ID or email) and the amount, like “Sasi 6 lakh” or “EMP43 10 LPA”.`, M.source === `describe` ? ` They show up in the table on the left. When the list is right, say “proceed” and I’ll work out the breakdown.` : ` I’ll confirm each one before saving. You can also upload a salary sheet.`]
                    })]
                })
            }), M.flow !== `payroll` && !Xt && !Gt && N !== `intake` && typeof P.intake ? .received == `number` && P.intake.received > 0 && (0, J.jsx)(`div`, {
                className: `ko-pin`,
                children: (0, J.jsx)(H, {
                    tone: `ok`,
                    label: `What I found in your sheet`,
                    children: (0, J.jsx)(Mo, {
                        c: P
                    })
                })
            }), (0, J.jsxs)(`section`, {
                className: `ko-stage ko-thread`,
                "data-stage": N,
                "aria-label": `Setup with Kai`,
                "aria-busy": K || void 0,
                children: [ko(L).map((e, t) => {
                    if (Y && e.failedRows || e.undo || M.flow === `payroll` && (e.step === `employees` || /^Employees added\b/.test(e.text))) return null;
                    if (e.tone === `ok` && e.step) {
                        if (L.slice(0, t).some(t => t.tone === `ok` && t.step === e.step)) return null;
                        let n = Ye(e.step),
                            r = Date.parse(F ? .steps.find(t => t.key === e.step) ? .finished_at ? ? ``);
                        if (n) return (0, J.jsx)(`div`, {
                            className: `ko-change-in`,
                            style: {
                                order: U(Number.isFinite(r) ? r : e.at)
                            },
                            children: (0, J.jsx)(tr, {
                                card: n
                            })
                        }, e.id)
                    }
                    if (/^You confirmed the company setup \((.*)\)$/.exec(e.text)) return null;
                    if (e.tone === `you` && e.change) {
                        let t = e.change,
                            n = t.who ? `${t.who}'s ${t.field}` : `the ${t.field}`,
                            r = t.step === `employees` ? `I'll use it when I add them.` : t.step === `payroll` ? `I'll use it for the salaries.` : t.step === `company` ? `I'll save it with your company details.` : ``;
                        return (0, J.jsx)(`div`, {
                            className: `ko-change-in`,
                            style: {
                                order: U(e.at)
                            },
                            children: (0, J.jsx)(Ue, {
                                status: `done`,
                                title: ``,
                                text: `Got it. ${t.verb===`add`?`You added ${t.after} to your ${t.field}`:t.verb===`remove`?`You removed ${t.before} from your ${t.field}`:t.verb===`rename`?`You renamed ${t.before} to ${t.after}`:/^(on|off)$/i.test(t.after)?`You turned ${t.field} ${t.after.toLowerCase()}`:`You changed ${n}`}. ${r}`.trim(),
                                diff: t.verb === `remove` ? {
                                    before: t.before ? ? ``,
                                    after: `Removed`
                                } : { ...t.before ? {
                                        before: t.before
                                    } : {},
                                    after: t.after
                                },
                                note: `Changed by you`
                            })
                        }, e.id)
                    }
                    return e.tone === `you` || e.text === lo.map && t < L.length - 1 || t > 0 && L[t - 1].text === e.text || /^Salaries (?:added|saved) for \d+ (?:employee|person|people)/i.test(e.text) ? null : (0, J.jsx)(`div`, {
                        className: `ko-change-in`,
                        style: {
                            order: U(e.at)
                        },
                        children: (0, J.jsx)(H, {
                            tone: e.tone === `warn` ? `warn` : void 0,
                            label: `Kai`,
                            children: e.text.replace(/\s*✓\s*$/, ``)
                        })
                    }, e.id)
                }), me.filter(e => e.state === `done` && !L.some(t => t.tone === `ok` && t.step === e.key) && Ke(e.key, e.state) ? .tone === `ok`).map(e => {
                    if (M.flow === `payroll` && e.key === `employees`) return null;
                    let t = Ye(e.key),
                        n = Date.parse(F ? .steps.find(t => t.key === e.key) ? .finished_at ? ? ``);
                    return t ? (0, J.jsx)(`div`, {
                        className: `ko-change-in`,
                        style: {
                            order: U(Number.isFinite(n) ? n : void 0)
                        },
                        children: (0, J.jsx)(tr, {
                            card: t
                        })
                    }, `result-${e.key}`) : null
                }), M.flagged && (0, J.jsx)(`div`, {
                    className: `ko-note`,
                    children: `Kredily support will take a look at this setup — you can keep going.`
                }), N === `paused` && (0, J.jsxs)(H, {
                    tone: `warn`,
                    label: `Paused`,
                    order: U(mn),
                    children: [(0, J.jsx)(`b`, {
                        className: `ko-msg-t`,
                        children: `Kredily support paused this setup`
                    }), (0, J.jsx)(`span`, {
                        className: `ko-msg-s`,
                        children: M.parked_message ? ? `Nothing changes until they resume it. Your data is untouched.`
                    })]
                }), rn === `intake` && (0, J.jsxs)(H, {
                    tone: `err`,
                    label: `Sheet problem`,
                    order: U(pn),
                    actions: (0, J.jsxs)(J.Fragment, {
                        children: [(0, J.jsx)(`input`, {
                            ref: y,
                            type: `file`,
                            accept: je,
                            hidden: !0,
                            onChange: x.onFile,
                            "data-testid": `ko-replace-input`
                        }), (0, J.jsx)(`button`, {
                            type: `button`,
                            className: `cp-btn cp-btn-primary`,
                            disabled: K,
                            onClick: () => y.current ? .click(),
                            children: `Upload a new sheet`
                        }), !wn && (0, J.jsx)(`button`, {
                            type: `button`,
                            className: `cp-btn`,
                            disabled: K,
                            onClick: Pt,
                            children: `Fix the rows`
                        })]
                    }),
                    children: [(0, J.jsx)(`b`, {
                        className: `ko-msg-t`,
                        children: `I couldn't add anyone from this sheet`
                    }), (0, J.jsx)(`span`, {
                        className: `ko-msg-s`,
                        children: wn ? `This sheet has no rows or couldn't be read — upload another file.` : M.parked_message ? ? P.intake ? .message ? ? `None of the ${Ua(P.intake?.received)} rows could be added. Fix the ${$(P.intake?.held,`row`)} below and upload the sheet again.`
                    }), Cn.length > 0 ? (0, J.jsx)(No, {
                        rows: Cn,
                        total: Cn.length
                    }) : (0, J.jsx)(No, {
                        rows: P.intake ? .held_rows ? ? [],
                        total: P.intake ? .held
                    }), Tn.map((e, t) => (0, J.jsx)(`span`, {
                        className: `ko-msg-s`,
                        children: e
                    }, t)), x.phase && (0, J.jsx)($a, {
                        phase: x.phase
                    }), x.error && (0, J.jsx)(`div`, {
                        className: `ko-err`,
                        role: `alert`,
                        children: x.error
                    })]
                }), rn === `other` && (0, J.jsx)(H, {
                    tone: `warn`,
                    label: `Setup paused`,
                    order: U(pn),
                    children: (0, J.jsx)(`span`, {
                        children: M.parked_message ? ? `This step needs you. Check the setup screen.`
                    })
                }), (N === `failed` || N === `closed`) && (0, J.jsx)(H, {
                    tone: `warn`,
                    label: `Setup stopped`,
                    order: U(mn),
                    children: (0, J.jsx)(`span`, {
                        children: M.parked_message ? ? (N === `closed` ? Lo(j.state) : `The setup stopped. What was saved stays. Upload the sheet again to finish.`)
                    })
                }), Xt && X((0, J.jsx)(H, {
                    tone: `ask`,
                    label: `Company setup`,
                    actions: Ce === `company` ? (0, J.jsx)(`span`, {
                        className: `ko-msg-done`,
                        children: `Saving…`
                    }) : (0, J.jsxs)(J.Fragment, {
                        children: [(0, J.jsx)(`button`, {
                            type: `button`,
                            className: `cp-btn cp-btn-primary`,
                            disabled: Bt(`company`),
                            onClick: () => void ot(Lt ? .confirm),
                            children: `Confirm`
                        }), gn(`company`) && (0, J.jsx)(Le, {
                            label: `Skip for now`,
                            question: `Skip company setup? You can do it later in Settings.`,
                            disabled: Bt(`company`),
                            onSkip: () => void lt(`company`)
                        }), (0, J.jsx)(`button`, {
                            type: `button`,
                            className: `cp-btn ko-viewall`,
                            onClick: () => Ao(`company`, `company:departments`),
                            children: `View all →`
                        })]
                    }),
                    children: (0, J.jsx)(Mo, {
                        c: P,
                        ask: !0
                    })
                })), Gt && !an && M.flow !== `payroll` && X((0, J.jsx)(yo, {
                    picker: Gt
                })), Kt && !Gt && X((0, J.jsx)(bo, {
                    cards: P,
                    attention: (F ? .needs_attention ? ? []).filter(e => e.step === `employees`),
                    answered: Ce === `employees`,
                    locked: Bt(`employees`),
                    onAdd: nt
                })), Zt && (0, J.jsxs)(H, {
                    tone: `ok`,
                    label: `ID cards`,
                    actions: (0, J.jsx)(`button`, {
                        type: `button`,
                        className: `cp-btn cp-btn-primary`,
                        disabled: K,
                        onClick: () => void Tt(`reveal_seen`),
                        children: `Continue`
                    }),
                    children: [(0, J.jsxs)(`span`, {
                        children: [`Their ID cards are ready.`, typeof P.intake ? .held == `number` && P.intake.held > 0 && St ? .length !== 0 ? ` ${$(P.intake.held,`row`)} from the sheet still ${P.intake.held===1?`needs`:`need`} fixing.` : ``]
                    }), (0, J.jsx)(Po, {
                        cards: P.reveal_ids ? .cards ? ? []
                    })]
                }), nn && X((0, J.jsx)(H, {
                    tone: `ask`,
                    label: `Employees`,
                    actions: (0, J.jsx)(`button`, {
                        type: `button`,
                        className: `cp-btn cp-btn-primary`,
                        disabled: K || vt,
                        onClick: () => void Ct(),
                        "data-testid": `ko-go-payroll`,
                        children: vt ? `Starting payroll…` : `Go to payroll →`
                    }),
                    children: (0, J.jsx)(`span`, {
                        children: (() => {
                            let e = St ? St.length : Number(P.cp1_confirm ? .failed ? ? 0) + (typeof P.intake ? .held == `number` ? P.intake.held : 0);
                            return e > 0 ? `Your people are added. ${$(e,`person`,`people`)} ${e===1?`was`:`were`} not added. Fix them on the left, or go to payroll without them.` : `Your people are added. Go to payroll when you're ready.`
                        })()
                    })
                })), Ut && X((0, J.jsxs)(H, {
                    tone: `ask`,
                    label: `Approve payroll`,
                    actions: zt ? (0, J.jsx)(`span`, {
                        className: `ko-msg-done`,
                        children: `Already approved`
                    }) : Rt || Ce === `payroll` ? (0, J.jsx)(`span`, {
                        className: `ko-msg-done`,
                        children: Rt ? `Approved. Saving…` : `Approving…`
                    }) : (0, J.jsxs)(J.Fragment, {
                        children: [(0, J.jsx)(`button`, {
                            type: `button`,
                            className: `cp-btn cp-btn-primary`,
                            disabled: K || !!P.payroll ? .reproposing,
                            onClick: () => void ht(),
                            children: P.payroll ? .reproposing ? `Recalculating…` : `Approve`
                        }), (0, J.jsx)(`button`, {
                            type: `button`,
                            className: `cp-btn`,
                            disabled: K,
                            onClick: gt,
                            children: `Reject`
                        })]
                    }),
                    children: [P.cp2_approve ? .interrupted === !0 && (0, J.jsx)(`span`, {
                        className: `ko-msg-s`,
                        role: `status`,
                        children: String(P.cp2_approve.interrupted_message || `Your last approval didn't finish. Please approve again.`)
                    }), (0, J.jsx)(`span`, {
                        children: `Here are the salaries I worked out. Approve to save them.`
                    }), (0, J.jsx)(vo, {
                        c: P
                    }), typeof P.payroll_propose ? .failed_employees == `number` && P.payroll_propose.failed_employees > 0 && (() => {
                        let e = P.payroll_propose.failed_employees,
                            t = (P.payroll_propose.failed_names ? ? []).filter(Boolean),
                            n = (t[0] ? ? ``).split(` `)[0],
                            r = t.length ? xt(t, 2) : mt(e);
                        return (0, J.jsxs)(`div`, {
                            className: `ko-why-row`,
                            role: `note`,
                            children: [(0, J.jsx)(`span`, {
                                className: `ko-dot a`,
                                "aria-hidden": `true`
                            }), (0, J.jsxs)(`span`, {
                                children: [(0, J.jsx)(`b`, {
                                    children: r
                                }), ` `, e === 1 ? `has` : `have`, ` no salary yet. Add it in the table or tell me, e.g. “`, n || `Name`, ` 6 lakh”.`]
                            })]
                        })
                    })(), P.payroll_propose ? .file_note && (0, J.jsxs)(`div`, {
                        className: `ko-why-row`,
                        role: `note`,
                        children: [(0, J.jsx)(`span`, {
                            className: `ko-dot a`,
                            "aria-hidden": `true`
                        }), (0, J.jsx)(`span`, {
                            children: P.payroll_propose.file_note
                        })]
                    }), P.payroll_propose ? .revising_note && (0, J.jsxs)(`div`, {
                        className: `ko-why-row`,
                        role: `note`,
                        children: [(0, J.jsx)(`span`, {
                            className: `ko-dot a`,
                            "aria-hidden": `true`
                        }), (0, J.jsx)(`span`, {
                            children: P.payroll_propose.revising_note
                        })]
                    }), Oe.notice && (0, J.jsx)(`span`, {
                        className: `ko-msg-s`,
                        role: `status`,
                        children: Oe.notice
                    }), Oe.error && (0, J.jsx)(`span`, {
                        className: `ko-err`,
                        role: `alert`,
                        children: Oe.error
                    })]
                })), Qt && (0, J.jsxs)(H, {
                    tone: `ok`,
                    label: `Sample payslip`,
                    actions: (0, J.jsx)(`button`, {
                        type: `button`,
                        className: `cp-btn cp-btn-primary`,
                        disabled: K,
                        onClick: () => void Tt(`payslip_seen`),
                        children: `Looks right`
                    }),
                    children: [(0, J.jsx)(`span`, {
                        children: P.reveal_payslip ? .payslip ? `Here's how one payslip will look.` : `A sample payslip shows once salaries are in.`
                    }), P.reveal_payslip ? .payslip && (0, J.jsx)(Fo, {
                        slip: P.reveal_payslip.payslip
                    })]
                }), Jt && X((0, J.jsx)(H, {
                    tone: `ask`,
                    label: `Attendance and leave rules`,
                    actions: (0, J.jsx)(`button`, {
                        type: `button`,
                        className: `cp-btn cp-btn-primary`,
                        disabled: K,
                        onClick: () => tt(),
                        children: `Set them`
                    }),
                    children: (0, J.jsxs)(`span`, {
                        children: [`Set the standard attendance and leave rules`, P.defaults ? .work_week ? ` (${P.defaults.work_week} work week)` : ``, `? You can change them any time in Attendance and Leave settings.`]
                    })
                })), $t && P.fence && X((0, J.jsx)(H, {
                    tone: `ask`,
                    label: `Office location`,
                    actions: (0, J.jsxs)(J.Fragment, {
                        children: [P.fence.geofencing_enabled && P.fence.deep_link && (0, J.jsx)(`button`, {
                            type: `button`,
                            className: `cp-btn cp-btn-primary`,
                            disabled: K,
                            onClick: () => Ft(P.fence ? .deep_link),
                            children: P.fence.has_fence ? `Edit office location` : `Set office location`
                        }), P.fence.has_fence && (0, J.jsx)(`button`, {
                            type: `button`,
                            className: `cp-btn`,
                            disabled: K,
                            onClick: () => void Tt(`fence_done`),
                            children: `Done`
                        }), (0, J.jsx)(`button`, {
                            type: `button`,
                            className: `cp-btn`,
                            disabled: K,
                            onClick: () => void Tt(`fence_skipped`),
                            children: P.fence.geofencing_enabled ? `Later` : `Continue`
                        })]
                    }),
                    children: (0, J.jsx)(`span`, {
                        children: P.fence.geofencing_enabled ? P.fence.has_fence ? `Your office location for attendance is set. Employees inside it can mark attendance from their phones.` : `Want employees to mark attendance from the office only? Set your office location now, or later.` : `Office-location attendance is not in your plan. You can ask about it later.`
                    })
                })), qt && X((0, J.jsx)(xo, {
                    cards: P,
                    wave: Number(Vt ? .[1]),
                    names: We,
                    answered: Ce === `invites`,
                    locked: Bt(`invites`),
                    canSkip: gn(`invites`),
                    onSend: () => tt(`invites`),
                    onSkip: () => void lt(`invites`)
                })), Yt && X((0, J.jsx)(H, {
                    tone: `ask`,
                    label: `Continue`,
                    actions: (0, J.jsx)(`button`, {
                        type: `button`,
                        className: `cp-btn cp-btn-primary`,
                        disabled: K,
                        onClick: () => tt(),
                        children: `Continue`
                    }),
                    children: (0, J.jsx)(`span`, {
                        children: `Ready for the next step?`
                    })
                })), vn && (0, J.jsx)(Je, {
                    title: vn.title,
                    items: vn.items,
                    progress: vn.progress
                }), F && N !== `done` && !Y && F.current !== `employees` && F.current !== `payroll` && dn.length > 0 && (0, J.jsxs)(H, {
                    tone: `warn`,
                    label: `Needs a look`,
                    order: U(fn),
                    children: [(0, J.jsx)(`b`, {
                        className: `ko-msg-t`,
                        children: `A few things need a look`
                    }), dn.map(e => (0, J.jsxs)(`div`, {
                        className: `ko-note`,
                        children: [(0, J.jsx)(`span`, {
                            children: e.text
                        }), (0, J.jsx)(`button`, {
                            type: `button`,
                            className: `cp-btn`,
                            onClick: () => It(e),
                            children: `Show me`
                        })]
                    }, e.id))]
                }), q && !x.busy && X((0, J.jsxs)(H, {
                    tone: ln ? `ask` : `warn`,
                    label: `Payroll`,
                    actions: (0, J.jsxs)(J.Fragment, {
                        children: [M.flow === `payroll` && (0, J.jsx)(`input`, {
                            ref: ee,
                            type: `file`,
                            accept: je,
                            hidden: !0,
                            onChange: x.onFile,
                            "data-testid": `ko-payroll-replace-input`
                        }), (0, J.jsx)(`button`, {
                            type: `button`,
                            className: `cp-btn cp-btn-primary`,
                            disabled: K,
                            onClick: kt,
                            children: `Upload a salary file`
                        }), (0, J.jsx)(`button`, {
                            type: `button`,
                            className: `cp-btn`,
                            disabled: K,
                            onClick: Nt,
                            children: `Tell Kai the salaries`
                        }), (ln || gn(`payroll`)) && (0, J.jsx)(Le, {
                            label: `Do payroll later`,
                            question: `Leave payroll for later? You can add salaries from Payroll anytime.`,
                            disabled: Bt(`payroll`),
                            onSkip: () => void(ln ? At() : lt(`payroll`))
                        })]
                    }),
                    children: [(0, J.jsx)(`b`, {
                        className: `ko-msg-t`,
                        children: q.hadSalaries === !1 ? `Your sheet has no salaries yet` : q.hadSalaries === !0 ? `I couldn't read the salaries in your sheet${q.detail?`: ${q.detail}`:`.`}` : `Payroll needs salaries to continue`
                    }), (0, J.jsxs)(`span`, {
                        className: `ko-msg-s`,
                        children: [q.hadSalaries === !1 ? `Add them from a salary file, or tell me each salary here.` : q.hadSalaries === null && q.detail ? q.detail : `Upload a salary file, or tell me each salary here.`, q.corrective && q.corrective !== q.detail ? ` ${q.corrective}` : ``, bt(M) ? ` Your employees are already added. Only payroll is left.` : ``]
                    }), jt && (0, J.jsx)(`span`, {
                        className: `ko-msg-s`,
                        role: `status`,
                        children: `Type each salary below, like “Tara 6 lakh CTC”.`
                    })]
                })), rn !== `intake` && M.flow === `payroll` && (x.phase || x.error) && X((0, J.jsxs)(`div`, {
                    className: `ko-msg`,
                    role: `status`,
                    children: [x.phase && (0, J.jsx)($a, {
                        phase: x.phase
                    }), x.error && (0, J.jsx)(`div`, {
                        className: `ko-err`,
                        role: `alert`,
                        children: x.error
                    })]
                })), (ma(P) || !!q) && M.flow !== `payroll` && (0, J.jsx)(Oa, {
                    runId: j.run_id,
                    onOpen: Ft,
                    pickRef: q ? Dt : void 0,
                    waiting: ln || !!q,
                    conversationId: j.conversation_id
                }), N !== `done` && !q && ga(P) && (0, J.jsx)(H, {
                    tone: `warn`,
                    label: `Payroll`,
                    order: U(hn),
                    children: (0, J.jsx)(`span`, {
                        children: ga(P)
                    })
                }), N === `done` && (0, J.jsx)(Eo, {
                    order: U(kn),
                    e2e: M,
                    names: We,
                    onGo: Ft,
                    onMore: () => c(j.run_id)
                }), te && X((0, J.jsxs)(H, {
                    tone: `ask`,
                    label: `New sheet on the left`,
                    actions: (0, J.jsxs)(J.Fragment, {
                        children: [(0, J.jsx)(`button`, {
                            type: `button`,
                            className: `cp-btn cp-btn-primary`,
                            disabled: K,
                            onClick: () => void x.startWithFile(te.file, {
                                flow: te.flow,
                                source: `upload`,
                                replaceLive: !0
                            }),
                            children: `Start new setup`
                        }), (0, J.jsx)(`button`, {
                            type: `button`,
                            className: `cp-btn`,
                            disabled: K,
                            onClick: () => {
                                O(null), F ? .current && Ze(F.current)
                            },
                            children: `Keep current`
                        })]
                    }),
                    children: [(0, J.jsxs)(`span`, {
                        children: [`You uploaded `, (0, J.jsx)(`b`, {
                            children: te.file.name
                        }), ` on the left. Start a new setup with it? The current setup (`, Ut ? `salaries waiting for your Approve` : F ? .steps.find(e => e.key === F.current) ? .label ? ? `in progress`, `) will be dropped.`]
                    }), x.phase && (0, J.jsx)($a, {
                        phase: x.phase
                    }), x.error && (0, J.jsx)(`div`, {
                        className: `ko-err`,
                        role: `alert`,
                        children: x.error
                    })]
                })), ae && (0, J.jsx)(`div`, {
                    className: `ko-note`,
                    role: `status`,
                    children: ae
                }), (re || jn) && (0, J.jsx)(H, {
                    tone: `err`,
                    label: `Something went wrong`,
                    children: (0, J.jsx)(`span`, {
                        role: `alert`,
                        children: re ? ? jn
                    })
                }), (0, J.jsx)(`div`, {
                    ref: b,
                    className: `cp-end`
                })]
            })]
        });
    return (0, G.useEffect)(() => {
        zi(b.current)
    }, [`${L.length}|${N}|${un}|${vn?.items.map(e=>e.state).join(``)??``}|${re??``}`]), (0, J.jsxs)(J.Fragment, {
        children: [(0, J.jsx)(`div`, {
            className: `ko-stage ko-bar-wrap`,
            children: (0, J.jsx)(Xe, {
                steps: me,
                busy: K,
                working: Sn,
                onStartOver: N === `done` ? void 0 : ft,
                ended: N === `closed` ? j.state === `rejected` ? `Payroll declined` : `Setup ended` : N === `failed` ? `Setup stopped` : void 0
            })
        }), n ? (0, aa.createPortal)(Mn, n) : Mn]
    })
}

function mo(e) {
    if (!e) return {
        saved: 0,
        pending: 0
    };
    let t = e.locations.map(e => typeof e == `string` ? e : String(e ? .name ? ? ``)).filter(Boolean),
        n = t.filter(t => {
            let n = (e.location_details ? ? []).find(e => (e ? .name ? ? ``).toLowerCase() === t.toLowerCase());
            return !!n && !!(n.address_line_1 ? ? ``).trim()
        }).length;
    return {
        saved: n,
        pending: t.length - n
    }
}

function ho(e) {
    let t = e.cp1_confirm,
        n = typeof t ? .created == `number` ? t.created + (t.updated ? ? 0) : void 0,
        r = e.reveal_ids ? .count,
        i = Object.values(Ne.getState().importAdded).reduce((e, t) => e + t, 0) || void 0;
    if (!(n === void 0 && r === void 0 && i === void 0)) return Math.max(n ? ? 0, r ? ? 0, i ? ? 0)
}
var go = new Set([`defaults`, `fence`, `invites`, `cp3`, `finishing`, `done`]);

function _o(e, t) {
    let n = e.cards,
        r = e.stage,
        i = (e, t) => e.map((e, n) => ({
            label: e,
            state: n < t ? `done` : n === t ? `run` : `todo`
        }));
    if (n.company ? .applying) return {
        title: `Saving company details…`,
        items: i([`Departments and designations`, `Locations`, `Work week and leave rules`], 0)
    };
    if (r === `intake`) {
        let e = n.intake;
        return {
            title: `Reading your sheet…`,
            items: i([`Reading your file`, `Matching columns`, `Checking rows`, `Ready`], e ? .filename ? typeof e.received == `number` ? typeof e.will_import == `number` || typeof e.held == `number` ? 3 : 2 : 1 : 0)
        }
    }
    if (r === `importing` || n.cp1_confirm ? .status === `active`) return null;
    if (n.payroll ? .reproposing) return {
        title: `Recalculating salaries…`,
        items: []
    };
    let a = e.approval_pending || !!n.cp2_approve ? .approval_pending;
    return !go.has(r) && (t || !a && (n.cp2_approve ? .status === `active` || n.cp2_approve ? .status === `done`)) ? {
        title: `Saving salaries…`,
        items: i([`Payroll settings`, `Salary structures`, `Assigning to people`], 1)
    } : !(go.has(r) || at(e) || n.payroll_propose ? .skipped) && (r === `payroll` || n.payroll_propose ? .status === `active`) ? {
        title: `Working out salaries…`,
        items: i([`Reading salaries`, `Working out each salary`], 1)
    } : r === `defaults` ? {
        title: `Setting attendance and leave rules…`,
        items: []
    } : r === `invites` || r === `cp3` || n.waves ? .status === `active` ? {
        title: `Sending invites…`,
        items: i([`Preparing emails`, `Sending`, `Checking delivery`], 1)
    } : r === `finishing` ? {
        title: `Finishing up…`,
        items: []
    } : null
}

function vo({
    c: e
}) {
    let t = gt(e).filter(e => e.ctc !== null),
        n = e.payroll ? .settings ? ? {},
        r = n.pf_enabled === !1 ? `Off` : typeof n.pf_formula == `string` ? n.pf_formula === `Fixed Amount` && typeof n.pf_fixed_amount == `number` ? `Fixed ${ot(n.pf_fixed_amount)} a month` : String(n.pf_formula) : null,
        i = Number(n.pay_cycle_start ? ? n.pay_cycle_start_date),
        a = Number.isFinite(i) && i > 0 ? i === 1 ? `1st to end of month` : `${i}th to ${i-1}th of next month` : null,
        o = t.reduce((e, t) => e + t.ctc, 0),
        s = t.length && t.length <= 4 ? t.map(e => [e.name, `${ot(e.ctc)} a year · ${ot(Math.round(e.ctc/12))} a month`]) : t.length ? [
            [`People`, `${Ua(t.length)} with salaries`],
            [`Total`, `${ht(o)} a year`]
        ] : [];
    return r && s.push([`PF`, `${r}${n.pt_enabled===!0?` · PT on`:``}`]), a && s.push([`Pay cycle`, a]), s.length ? (0, J.jsx)(`dl`, {
        className: `kar-facts`,
        children: s.map(([e, t]) => (0, J.jsxs)(`div`, {
            children: [(0, J.jsx)(`dt`, {
                children: e
            }), (0, J.jsx)(`dd`, {
                children: t
            })]
        }, e))
    }) : (0, J.jsx)(`span`, {
        className: `ko-msg-s`,
        children: ft(e)
    })
}

function yo({
    picker: e
}) {
    let [t, n] = (0, G.useState)(null), r = e.fields(), i = r.filter(e => e.tag === `exact`).length, a = r.filter(e => e.tag === `guess`), o = a.slice(0, 2);
    return (0, J.jsxs)(H, {
        tone: `ask`,
        label: `Check columns`,
        actions: (0, J.jsx)(`button`, {
            type: `button`,
            className: `cp-btn cp-btn-primary`,
            onClick: () => {
                let t = e.confirm();
                n(t.ok ? null : t.message)
            },
            children: `Columns look right`
        }),
        children: [(0, J.jsxs)(`span`, {
            children: [(0, J.jsx)(`b`, {
                children: `Check my column matches.`
            }), ` `, i ? `${i} exact` : ``, i && a.length ? ` · ` : ``, a.length ? `${a.length} ${a.length===1?`is my guess`:`are my guesses`}` : i ? `` : `Pick the columns on the left.`]
        }), o.length > 0 && (0, J.jsxs)(`div`, {
            className: `ko-why`,
            children: [o.map(e => (0, J.jsxs)(`div`, {
                className: `ko-why-row`,
                children: [(0, J.jsx)(`span`, {
                    className: `ko-dot a`,
                    "aria-hidden": `true`
                }), (0, J.jsxs)(`span`, {
                    children: [(0, J.jsx)(`b`, {
                        children: e.column
                    }), ` → `, e.label]
                })]
            }, e.field)), a.length > o.length && (0, J.jsx)(`div`, {
                className: `ko-why-row`,
                children: (0, J.jsxs)(`span`, {
                    children: [`+`, a.length - o.length, ` more on the left`]
                })
            })]
        }), t && (0, J.jsx)(`span`, {
            className: `ko-msg-s`,
            children: t
        })]
    })
}

function bo({
    cards: e,
    attention: t,
    answered: n,
    locked: r,
    onAdd: i
}) {
    let [a, o] = (0, G.useState)(!1), s = Ae(e => e.check), c = lt(e), l = e.intake ? .received ? ? e.cp1_confirm ? .received ? ? (c.length || null), u = s ? s.total : l, d = s ? s.held : typeof e.intake ? .held == `number` ? e.intake.held : t.filter(e => e.severity === `error`).length, f = s ? s.ready : typeof u == `number` ? Math.max(0, u - d) : null, p = e => !s ? .noteRows || typeof e.target ? .row == `number` && s.noteRows.includes(e.target.row), m = new Set(t.filter(e => e.severity !== `error` && p(e)).map(e => e.target ? .row ? ? e.id)).size, h = new Map;
    if (s)
        for (let e of s.groups) h.set(e.why, {
            error: !0,
            rows: e.rows.map(String)
        });
    for (let e of t) {
        if (s && (e.severity === `error` || !p(e))) continue;
        let t = e.text.replace(/^(?:Not added\.\s*|Added —\s*)?Row\s+\d+\s*/i, ``);
        t = (/^·/.test(t) ? t.replace(/^·\s*[^:]{0,80}:\s*/, ``) : t.replace(/^[:·]\s*/, ``)).replace(/\s*—\s*left blank;.*$/i, ``).trim();
        let n = h.get(t) ? ? {
                error: e.severity === `error`,
                rows: []
            },
            r = typeof e.target ? .row == `number` ? e.target.row : Number(/Row (\d+)/.exec(e.text) ? .[1]);
        r && s && n.rows.push(String(r)), h.set(t, n)
    }
    let g = f === null ? 0 : Math.min(f, Math.max(0, Number(e.intake ? .will_update) || 0)),
        _ = f === null ? `Add your employees` : g === 0 ? `Add ${mt(f)}` : g === f ? `Update ${mt(f)}` : `Add ${f-g}, update ${g}`;
    return (0, J.jsxs)(H, {
        tone: `ask`,
        label: `Add employees`,
        actions: n ? (0, J.jsx)(`span`, {
            className: `ko-msg-done`,
            children: `Adding…`
        }) : (0, J.jsxs)(J.Fragment, {
            children: [(0, J.jsx)(`button`, {
                type: `button`,
                className: `cp-btn cp-btn-primary`,
                disabled: r || f === 0,
                onClick: i,
                children: _
            }), h.size > 0 && (0, J.jsx)(`button`, {
                type: `button`,
                className: `cp-btn`,
                "aria-expanded": a,
                onClick: () => o(e => !e),
                children: a ? `Hide` : `What’s wrong? ▾`
            })]
        }),
        children: [(0, J.jsxs)(`span`, {
            children: [f !== null && typeof u == `number` ? (0, J.jsxs)(J.Fragment, {
                children: [(0, J.jsxs)(`b`, {
                    children: [f, ` of `, u]
                }), ` `, f === 1 ? `is` : `are`, ` ready to add.`]
            }) : (0, J.jsx)(J.Fragment, {
                children: `Ready to add your employees.`
            }), d > 0 && ` ${$(d,`row`)} can’t be added yet`, d > 0 && m > 0 ? ` and` : ``, m > 0 && ` ${m} ${m===1?`has`:`have`} a blank field you can fill later`, d > 0 || m > 0 ? `.` : ` All rows look fine.`, (e.intake ? .will_update ? ? 0) > 0 && ` ${$(e.intake?.will_update??0,`person`,`people`)} ${e.intake?.will_update===1?`is`:`are`} already added and will be updated.`]
        }), a && (0, J.jsxs)(`div`, {
            className: `ko-why`,
            children: [
                [...h.entries()].slice(0, 2).map(([e, t]) => (0, J.jsxs)(`button`, {
                    type: `button`,
                    className: `ko-why-row ko-why-go`,
                    disabled: !t.rows.length,
                    onClick: () => He(Number(t.rows[0])),
                    children: [(0, J.jsx)(`span`, {
                        className: `ko-dot ${t.error?`r`:`a`}`,
                        "aria-hidden": `true`
                    }), (0, J.jsxs)(`span`, {
                        children: [(0, J.jsx)(`b`, {
                            children: e
                        }), t.rows.length ? ` · row${t.rows.length>1?`s`:``} ${t.rows.slice(0,6).join(`, `)}${t.rows.length>6?`…`:``}` : ``]
                    })]
                }, e)), h.size > 2 && (() => {
                    let e = [...h.values()].slice(2).find(e => e.rows.length);
                    return (0, J.jsx)(`button`, {
                        type: `button`,
                        className: `ko-why-row ko-why-go ko-why-more`,
                        disabled: !e,
                        onClick: () => e && He(Number(e.rows[0])),
                        children: (0, J.jsxs)(`span`, {
                            children: [`+`, h.size - 2, ` more `, h.size - 2 == 1 ? `reason` : `reasons`, ` on the left →`]
                        })
                    })
                })()
            ]
        })]
    })
}

function xo({
    cards: e,
    wave: t,
    names: n,
    answered: r,
    locked: i,
    canSkip: a,
    onSend: o,
    onSkip: s
}) {
    let c = e.waves ? .waves.find(e => e.wave === t),
        l = c ? .count ? ? e.waves ? .total ? ? null,
        u = Ct(c ? .names),
        d = $e(e),
        f = u.length ? ut(u) : d.length && (e.waves ? .single_wave || d.length === l) ? ut(d) : n.length && n.length === l ? ut(n) : typeof l == `number` ? ct(l) : `your team`,
        p = !e.waves ? .single_wave && !(c ? .final ? ? e.waves ? .final_wave === t);
    return (0, J.jsxs)(H, {
        tone: `ask`,
        label: `Send invites`,
        actions: r ? (0, J.jsx)(`span`, {
            className: `ko-msg-done`,
            children: `Sending…`
        }) : (0, J.jsxs)(J.Fragment, {
            children: [(0, J.jsx)(`button`, {
                type: `button`,
                className: `cp-btn cp-btn-primary`,
                disabled: i,
                onClick: o,
                children: typeof l == `number` && l > 0 ? `Send ${l} ${l===1?`invite`:`invites`}` : `Send invites`
            }), a && (0, J.jsx)(Le, {
                label: `Skip for now`,
                question: `Skip invites? Employees can't sign in until you invite them.`,
                disabled: i,
                onSkip: s
            })]
        }),
        children: [(0, J.jsx)(`span`, {
            children: `Send a login email so they can sign in to Kredily.`
        }), (0, J.jsx)(`dl`, {
            className: `kar-facts`,
            children: (0, J.jsxs)(`div`, {
                children: [(0, J.jsx)(`dt`, {
                    children: `Sending to`
                }), (0, J.jsx)(`dd`, {
                    children: f
                })]
            })
        }), p && (0, J.jsx)(`span`, {
            className: `ko-msg-s`,
            children: `I'll ask about the rest of your team next.`
        }), typeof e.waves ? .resend_count == `number` && e.waves.resend_count > 0 && (0, J.jsxs)(`span`, {
            className: `ko-msg-s`,
            children: [$(e.waves.resend_count, `earlier invite`), ` will be sent again.`]
        })]
    })
}
var So = {
        company: `Company`,
        employees: `Employees`,
        payroll: `Payroll`,
        invites: `Invites`,
        defaults: `Attendance & leave`
    },
    Co = e => (0, J.jsx)(`svg`, {
        viewBox: `0 0 24 24`,
        width: `16`,
        height: `16`,
        fill: `none`,
        stroke: `currentColor`,
        strokeWidth: `1.8`,
        strokeLinecap: `round`,
        strokeLinejoin: `round`,
        children: (0, J.jsx)(`path`, {
            d: e
        })
    }),
    wo = {
        company: Co(`M4 21V5a1 1 0 0 1 1-1h9a1 1 0 0 1 1 1v16M15 9h4a1 1 0 0 1 1 1v11M3 21h18M8 8h3M8 12h3M8 16h3`),
        employees: Co(`M16 19v-1a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v1M9 10a3 3 0 1 0 0-6 3 3 0 0 0 0 6M22 19v-1a4 4 0 0 0-3-3.9M16 4.1a3 3 0 0 1 0 5.8`),
        payroll: Co(`M7 4h10M7 8h10M7 4c3.5 0 5 1.8 5 4s-1.5 4-5 4h-.5L14 20`),
        invites: Co(`M4 6h16v12H4zM4 7l8 6 8-6`),
        defaults: Co(`M8 3v3M16 3v3M4 8h16M5 5h14a1 1 0 0 1 1 1v13a1 1 0 0 1-1 1H5a1 1 0 0 1-1-1V6a1 1 0 0 1 1-1z`)
    };

function To(e) {
    let t = e.company ? .structure;
    if (!t) return;
    let n = [
        [`department`, t.departments.length],
        [`designation`, t.designations.length],
        [`grade`, t.grades.length],
        [`location`, t.locations.length]
    ].filter(([, e]) => e > 0).map(([e, t]) => $(t, e));
    return n.length ? n.join(` · `) : void 0
}

function Eo({
    e2e: e,
    names: t,
    onGo: n,
    onMore: r,
    order: i
}) {
    let a = e.cards,
        o = at(e),
        s = e.guide ? .needs_attention ? ? [],
        c = [],
        l = e.guide ? .steps.find(e => e.key === `company`);
    l ? .state === `skipped` ? c.push({
        k: `company`,
        t: `Company setup skipped`,
        d: `Skipped`,
        later: !0
    }) : (l ? .state === `done` || a.company ? .status === `done`) && c.push({
        k: `company`,
        t: `Company setup saved`,
        d: To(a)
    });
    let u = ho(a);
    typeof u == `number` && u > 0 && c.push({
        k: `employees`,
        t: `${mt(u)} added`,
        d: t.length ? `${t.slice(0,3).join(`, `)}${t.length>3?` +${t.length-3} more`:``}` : mt(u),
        ...typeof a.intake ? .held == `number` && a.intake.held > 0 ? {
            s: ` · ${$(a.intake.held,`row`)} still to fix`
        } : {}
    });
    let d = gt(a).filter(e => e.ctc !== null);
    typeof a.cp2_approve ? .assigned == `number` && a.cp2_approve.assigned > 0 ? c.push({
        k: `payroll`,
        t: `Payroll set up for ${mt(a.cp2_approve.assigned)}`,
        d: d.length ? `${d.slice(0,3).map(e=>`${e.name} ${ot(e.ctc)}`).join(` · `)}${d.length>3?` +${d.length-3} more`:``}` : `For ${mt(a.cp2_approve?.assigned??0)}`
    }) : o ? c.push({
        k: `payroll`,
        t: `Payroll left for later`,
        d: `Left for later`,
        later: !0
    }) : (a.payroll_propose ? .skipped || e.guide ? .steps.find(e => e.key === `payroll`) ? .state === `skipped`) && c.push({
        k: `payroll`,
        t: `Payroll not set up yet`,
        d: `Not set up yet`,
        later: !0
    }), typeof a.defaults ? .applied == `number` && a.defaults.applied > 0 && c.push({
        k: `defaults`,
        t: `Standard attendance and leave rules set`,
        d: `Standard rules set`
    });
    let f = e.guide ? .steps.find(e => e.key === `invites`),
        p = a.waves ? .sent,
        m = !1;
    if (typeof p == `number` && p > 0) {
        let e = a.waves ? .total;
        c.push({
            k: `invites`,
            t: `Login invites sent to ${ct(p)}`,
            d: `Sent to ${ct(p)}${typeof e==`number`&&p<e?` · ${ct(e-p)} not invited yet`:``}`
        })
    } else(a.waves || f) && (m = !0, c.push({
        k: `invites`,
        t: f ? .state === `skipped` ? `Invites skipped` : `Invites not sent`,
        d: f ? .state === `skipped` ? `Skipped` : `Not sent yet`,
        later: !0
    }));
    let h = St(a);
    if (h) {
        c.length = 0;
        for (let e of h.lines) c.push({
            k: e.key,
            t: e.text,
            later: e.later,
            d: e.detail ? ? e.sub
        });
        m = h.lines.some(e => e.sendNow)
    }
    let g = !(h ? .peopleAdded || typeof u == `number` && u > 0);
    g && (m = !1);
    let _ = W(e.finish_url ? ? a.done ? .finish_url ? ? void 0),
        v = !_ && a.done ? .finish_action === `open_directory`,
        y = e.flow === `payroll`,
        b = a.done ? .title,
        x = a.cp2_approve ? .assigned,
        S = gt(a).filter(e => e.ctc !== null),
        C = typeof x == `number` && x > 0 ? x : S.length,
        w = y ? C > 0 && !o ? `Salaries saved for ${ct(C)}` : typeof b == `string` && b.trim() || `Payroll setup finished` : typeof x == `number` && x > 0 && !o ? `Your company is ready for payroll` : c.some(e => e.later) ? `Setup done, ${c.filter(e=>e.later).length===1?`1 thing`:`${c.filter(e=>e.later).length} things`} left` : `Setup complete`,
        T = y && S.length > 4,
        ee = T ? [...S.slice(0, 8).map(e => ({
            label: e.name,
            value: `${ot(e.ctc)} a year`
        })), ...S.length > 8 ? [{
            label: `+${S.length-8} more`
        }] : []] : [],
        E = T ? void 0 : y && S.length ? `Saved yearly salaries for ${xt(S.map(e=>`${e.name} (${ot(e.ctc)})`),4)}.` : void 0,
        D = $e(a),
        te = e => e.slice(0, 4).map((t, n) => (0, J.jsxs)(`span`, {
            children: [n > 0 && (n === Math.min(e.length, 4) - 1 && e.length <= 4 ? ` and ` : `, `), (0, J.jsx)(`b`, {
                children: t.name
            }), ` `, ot(t.ctc)]
        }, t.name)),
        O = y ? [] : c.map(e => {
            if (e.later) return (0, J.jsx)(J.Fragment, {
                children: e.t.replace(/\.$/, ``)
            });
            if (e.k === `company`) {
                let t = (e.d ? ? ``).split(/ · |, /).map(e => e.trim().replace(/\blocations?\b/, e => e.endsWith(`s`) ? `offices` : `office`)).filter(Boolean);
                return (0, J.jsx)(J.Fragment, {
                    children: t.length ? xt(t, 9) : `Set up`
                })
            }
            if (e.k === `employees`) return t.length ? (0, J.jsx)(J.Fragment, {
                children: Oo(t, 3)
            }) : (0, J.jsx)(J.Fragment, {
                children: e.d ? ? e.t
            });
            if (e.k === `payroll`) return S.length > 3 ? (0, J.jsxs)(J.Fragment, {
                children: [Ua(S.length), ` people · `, ht(S.reduce((e, t) => e + t.ctc, 0)), ` a year`]
            }) : S.length ? (0, J.jsxs)(J.Fragment, {
                children: [te(S), ` a year`]
            }) : (0, J.jsx)(J.Fragment, {
                children: e.d ? ? e.t
            });
            if (e.k === `invites`) {
                let n = D.length ? D : [];
                return (0, J.jsxs)(J.Fragment, {
                    children: [`Sent to `, n.length > 0 && t.length > 0 && n.length === t.length ? n.length === 2 ? `both` : `everyone` : n.length ? Oo(n, 3) : (e.d ? ? ``).replace(/^Sent to /, ``) || `your team`]
                })
            }
            return (0, J.jsx)(J.Fragment, {
                children: e.t
            })
        });
    return (0, J.jsx)(`div`, {
        className: `ko-change-in ko-finish`,
        style: i === void 0 ? void 0 : {
            order: i
        },
        children: (0, J.jsxs)(Ue, {
            status: `done`,
            title: w,
            icon: wo[y ? `payroll` : `company`],
            rows: ee,
            text: E,
            children: [!y && c.length > 0 && (0, J.jsx)(`ul`, {
                className: `ko-f5`,
                children: c.map((e, t) => (0, J.jsxs)(`li`, {
                    className: e.later ? `later` : void 0,
                    children: [(0, J.jsx)(`span`, {
                        className: `ko-f5-ic`,
                        "aria-hidden": `true`,
                        children: e.later ? `–` : `✓`
                    }), (0, J.jsx)(`b`, {
                        children: So[e.k] ? ? e.k
                    }), (0, J.jsx)(`span`, {
                        className: `ko-f5-d`,
                        children: e.later ? e.d ? ? `Left for later` : O[t]
                    })]
                }, `${e.k}-${t}`))
            }), s.length > 0 && (0, J.jsxs)(`div`, {
                className: `ko-later`,
                children: [(0, J.jsx)(`span`, {
                    className: `ko-later-h`,
                    children: `To do later`
                }), (0, J.jsx)(`ul`, {
                    className: `ko-todo`,
                    children: s.map(t => {
                        let r = e.guide ? .steps.find(e => e.key === t.step);
                        return (0, J.jsxs)(`li`, {
                            children: [(0, J.jsx)(`span`, {
                                className: `ko-todo-dot`,
                                "aria-hidden": `true`
                            }), (0, J.jsx)(`span`, {
                                className: `ko-todo-t`,
                                children: t.text.split(` — `)[0].replace(/\.$/, ``)
                            }), r && (0, J.jsx)(`a`, {
                                className: `ko-todo-go`,
                                href: ue(r),
                                onClick: e => {
                                    e.preventDefault(), n(ue(r))
                                },
                                children: `Open`
                            })]
                        }, t.id)
                    })
                })]
            }), (0, J.jsxs)(`div`, {
                className: `ko-msg-a`,
                children: [g && !y && (0, J.jsx)(`a`, {
                    className: `cp-btn cp-btn-primary`,
                    href: Pa,
                    onClick: e => {
                        e.preventDefault(), n(Pa)
                    },
                    children: `Add employees ›`
                }), _ && !(g && !y) && (0, J.jsx)(`a`, {
                    className: `cp-btn cp-btn-primary`,
                    href: Fa,
                    onClick: e => {
                        e.preventDefault(), n(Fa)
                    },
                    children: `Go to Payroll →`
                }), v && !g && (0, J.jsx)(`a`, {
                    className: `cp-btn cp-btn-primary`,
                    href: Pa,
                    onClick: e => {
                        e.preventDefault(), n(Pa)
                    },
                    children: `See your people ›`
                }), m && (0, J.jsx)(`a`, {
                    className: `cp-btn`,
                    href: Pa,
                    onClick: e => {
                        e.preventDefault(), n(Pa)
                    },
                    children: `Send invites now`
                }), (0, J.jsx)(`button`, {
                    type: `button`,
                    className: `cp-btn`,
                    onClick: r,
                    children: `Add more people`
                })]
            })]
        })
    })
}

function Do(e, t, n) {
    let r = (e, t = 5) => e.length > t ? [...e.slice(0, t), {
        label: `+${e.length-t} more`
    }] : e;
    if (e === `company`) {
        let e = t.company ? .structure,
            n = mo(e),
            r = e ? e.departments.reduce((e, t) => e + t.sub_departments.length, 0) : 0;
        e && [
            [`Departments`, e.departments.length],
            [`Sub-departments`, r],
            [`Designations`, e.designations.length],
            [`Grades`, e.grades.length],
            [`Locations`, e.locations.length]
        ].filter(([, e]) => e > 0).map(([e, t]) => ({
            label: e,
            after: Ua(t)
        }));
        let i = [];
        e && (e.departments.length && i.push({
            b: $(e.departments.length, `department`),
            ...r ? {
                t: `, ${$(r,`sub-department`)}`
            } : {}
        }), e.designations.length && i.push({
            b: $(e.designations.length, `designation`)
        }), e.grades.length && i.push({
            b: $(e.grades.length, `grade`)
        }), n.saved && i.push({
            b: $(n.saved, `location`)
        }));
        let a = e ? [
                [e.departments.length, `Departments`],
                [e.designations.length, `Roles`],
                [n.saved, `Offices`]
            ].map(([e, t]) => ({
                v: e,
                l: t
            })) : void 0,
            o = `Your company structure is saved.${n.pending?` ${$(n.pending,`office`)} ${n.pending===1?`needs`:`need`} an address before ${n.pending===1?`it is`:`they are`} created — add ${n.pending===1?`it`:`them`} under Departments & locations.`:``} Next we add your people.`,
            s = t.company ? .applied;
        return s && !s.applied && !s.already_set ? {
            tone: `warn`,
            title: `Company details not saved`,
            rows: [],
            para: `Nothing from your company setup was saved${s.not_saved?` (${s.not_saved})`:``}. You can finish it in Settings. Next we add your people.`,
            next: {
                label: `Add employees →`,
                step: `employees`
            }
        } : {
            tone: `ok`,
            title: `Company details saved`,
            rows: [],
            para: s ? .not_saved ? `${o} Not saved: ${s.not_saved}.` : o,
            tiles: a,
            next: {
                label: `Add employees →`,
                step: `employees`
            }
        }
    }
    if (e === `employees`) {
        let e = t.reveal_ids ? .cards ? ? [],
            r = e.length ? e.map(e => ({
                label: e.name ? ? `Employee`,
                ...e.designation ? {
                    after: e.designation
                } : {}
            })) : n.map(e => ({
                label: e
            })),
            i = ho(t),
            a = r.map(e => e.label),
            o = typeof i == `number` ? i : a.length,
            s = typeof t.payroll_propose ? .failed_employees == `number` ? t.payroll_propose.failed_employees : 0,
            c = typeof t.cp2_approve ? .assigned == `number` ? Math.min(o, t.cp2_approve.assigned) : t.payroll_propose ? .had_salaries === !1 ? 0 : Math.max(0, o - s);
        return {
            tone: `ok`,
            title: `Employees added`,
            rows: [],
            para: a.length ? `${xt(a,3)} ${a.length===1?`is`:`are`} in. ID cards are ready.` : typeof i == `number` ? `${mt(i)} added. ID cards are ready.` : `Your employees are added.`,
            tiles: [{
                v: o,
                l: `Added`
            }, {
                v: c,
                l: `With salary`
            }, {
                v: o - c,
                l: `No salary`
            }],
            next: {
                label: c > 0 ? `Review salaries →` : `Add salaries →`,
                step: `payroll`,
                tab: `salaries`
            }
        }
    }
    if (e === `payroll`) {
        let e = gt(t).filter(e => e.ctc !== null),
            n = t.cp2_approve ? .assigned;
        e.map(e => ({
            label: e.name,
            after: `${ot(e.ctc)} a year`
        }));
        let r = e.reduce((e, t) => e + t.ctc, 0),
            i = typeof n == `number` && n > 0 ? n : e.length,
            a = typeof n == `number` && n < e.length ? e.length - n : 0;
        return {
            tone: a ? `warn` : `ok`,
            title: a ? `Salaries saved for ${i} of ${e.length}` : `Salaries saved`,
            rows: [],
            para: a ? `${ct(a)} could not be set up. Set their salary in Payroll → People & Salaries.` : e.length && e.length <= 3 ? `Salary structures are set: ${xt(e.map(e=>`${e.name} ${ot(e.ctc)}`),3)} a year. Ready for the first payroll.` : `Salary structures are set, ready for the first payroll.`,
            tiles: [{
                v: i,
                l: `People`
            }, ...r > 0 ? [{
                v: ht(r),
                l: `Total a year`
            }] : []]
        }
    }
    let i = t.waves ? .sent,
        a = $e(t);
    a.length ? r(a.map(e => ({
        label: e,
        note: `invited`
    }))) : typeof i == `number` && `${ct(i)}`;
    let o = typeof i == `number` ? i : a.length,
        s = typeof t.waves ? .total == `number` && t.waves.total > o ? t.waves.total - o : 0;
    return {
        tone: `ok`,
        title: `Invites sent`,
        rows: [],
        para: a.length && a.length <= 3 ? `A login email went to ${xt(a,3)}. They can sign in now.` : `A login email went out. They can sign in now.`,
        tiles: [{
            v: o,
            l: `Sent`
        }, {
            v: s,
            l: `Not sent`
        }]
    }
}

function Oo(e, t = 3) {
    let n = e.slice(0, t),
        r = e.length - n.length;
    return n.map((e, t) => (0, J.jsxs)(`span`, {
        children: [t > 0 && (t === n.length - 1 && !r ? ` and ` : `, `), (0, J.jsx)(`b`, {
            children: e
        }), t === n.length - 1 && r > 0 ? ` and ${r} more` : ``]
    }, `${e}-${t}`))
}

function ko(e) {
    let t = e => {
            let t = e.tone === `you` ? e.change : void 0;
            return !t || t.verb === `rename` ? null : t.verb ? `${t.step??``}|${t.field}|item|${t.verb===`add`?t.after:t.before??``}` : `${t.step??``}|${t.who??``}|${t.field}`
        },
        n = new Map,
        r = new Map;
    e.forEach((e, i) => {
        let a = t(e);
        a && (n.set(a, i), r.has(a) || r.set(a, e))
    });
    let i = [];
    return e.forEach((e, a) => {
        let o = t(e);
        if (!o) {
            i.push(e);
            return
        }
        if (n.get(o) !== a || e.change.verb && r.get(o) ? .change ? .verb !== e.change.verb) return;
        if (e.change.verb) {
            i.push(e);
            return
        }
        let s = r.get(o) ? .change ? .before;
        (s ? ? ``) !== e.change.after && i.push({ ...e,
            change: { ...e.change,
                ...s === void 0 ? {} : {
                    before: s
                }
            }
        })
    }), i
}
var Ao = (e, t) => window.dispatchEvent(new CustomEvent(`kai:focus-step`, {
    detail: {
        step: e,
        ...t ? {
            highlight: t
        } : {}
    }
}));

function jo({
    label: e,
    items: t,
    section: n
}) {
    let [r, i] = (0, G.useState)(!1);
    if (!t.length) return null;
    let a = t.length > 20,
        o = r && !a ? t : t.slice(0, 3),
        s = t.length - o.length;
    return (0, J.jsxs)(`div`, {
        className: `ko-cg`,
        children: [(0, J.jsx)(`div`, {
            className: `ko-cg-l`,
            children: e
        }), (0, J.jsxs)(`div`, {
            className: `ko-cg-c`,
            children: [o.map((e, t) => (0, J.jsx)(`button`, {
                type: `button`,
                className: `ko-cgc`,
                onClick: () => Ao(`company`, `company:${n}`),
                children: e
            }, `${e}-${t}`)), s > 0 && (0, J.jsx)(`button`, {
                type: `button`,
                className: `ko-cgc more`,
                onClick: () => a ? Ao(`company`, `company:${n}`) : i(!0),
                children: a ? `View all ${t.length}` : `+${s}`
            })]
        })]
    })
}

function Mo({
    c: e,
    ask: t = !1
}) {
    let n = st(e => e.draft ? .structure),
        r = t && n ? n : e.company ? .structure,
        i = e.intake ? .will_import ? ? e.intake ? .received,
        a = lt(e),
        o = e.payroll_propose ? .had_salaries,
        s = typeof i == `number` ? i : a.length,
        c = typeof e.intake ? .held == `number` ? e.intake.held : 0,
        l = typeof e.intake ? .received == `number` && e.intake.received > s ? e.intake.received : s,
        u = typeof e.payroll_propose ? .failed_employees == `number` && s ? s - e.payroll_propose.failed_employees : null,
        d = o === !1 ? `, no salaries yet` : o === !0 ? u !== null && u < s ? `, ${Ua(u)} with salaries` : c > 0 ? `, with salaries` : l === 2 ? ` with salaries for both` : ` with their salaries` : ``,
        f = c > 0 ? `; ${Ua(c)} ${c===1?`needs`:`need`} fixing before ${c===1?`it`:`they`} can be added` : ``,
        p = r ? r.departments.map(e => e.sub_departments.length ? `${e.name} › ${e.sub_departments[0]}` : e.name) : [],
        m = [
            [l, `People`, `employees`, ``],
            [r ? .departments.length ? ? 0, `Depts`, `company`, `departments`],
            [r ? .designations.length ? ? 0, `Roles`, `company`, `designations`],
            [r ? .locations.length ? ? 0, `Offices`, `company`, `locations`]
        ].filter(([e, t]) => t === `People` || e > 0);
    return (0, J.jsxs)(J.Fragment, {
        children: [(0, J.jsx)(`b`, {
            className: `ko-msg-t`,
            children: `Here's what I found in your sheet`
        }), t ? (0, J.jsxs)(`span`, {
            className: `ko-msg-s`,
            children: [(0, J.jsx)(`b`, {
                children: ct(l)
            }), d, r ? `, plus your company structure` : ``, f, `.`]
        }) : (0, J.jsxs)(`p`, {
            className: `ko-para`,
            children: [`I read your sheet and found `, (0, J.jsx)(`b`, {
                children: ct(l)
            }), d, r ? `, plus your company structure` : ``, f, `.`]
        }), m.length > 1 && (0, J.jsx)(`div`, {
            className: `kar-tiles ko-ft`,
            style: {
                gridTemplateColumns: `repeat(${m.length}, 1fr)`
            },
            children: m.map(([e, t, n, r]) => (0, J.jsxs)(`button`, {
                type: `button`,
                className: `kar-tile`,
                onClick: () => Ao(n, r ? `company:${r}` : void 0),
                children: [(0, J.jsx)(`b`, {
                    children: Ua(e)
                }), (0, J.jsx)(`small`, {
                    children: t
                })]
            }, t))
        }), !t && (0, J.jsx)(jo, {
            label: `Departments`,
            items: p,
            section: `departments`
        }), !t && (0, J.jsx)(jo, {
            label: `Offices`,
            items: r ? .locations ? ? [],
            section: `locations`
        })]
    })
}

function No({
    rows: e,
    total: t
}) {
    if (e.length === 0) return null;
    let n = typeof t == `number` ? t - e.length : 0;
    return (0, J.jsxs)(`div`, {
        className: `ko-held`,
        role: `list`,
        "aria-label": `Held rows`,
        children: [e.map((e, t) => (0, J.jsxs)(`div`, {
            className: `ko-held-r`,
            role: `listitem`,
            children: [(0, J.jsx)(`b`, {
                children: e.name || (typeof e.row == `number` ? `Row ${e.row} of your sheet` : `A row`)
            }), (0, J.jsx)(`span`, {
                children: e.reasons.join(` · `) || `Could not be imported`
            })]
        }, `${e.row??``}-${t}`)), n > 0 && (0, J.jsxs)(`div`, {
            className: `ko-held-more`,
            children: [`+ `, $(n, `more row`), ` — fix them in the sheet the same way`]
        })]
    })
}

function Po({
    cards: e
}) {
    return e.length === 0 ? null : (0, J.jsx)(`div`, {
        className: `ko-ids`,
        children: e.slice(0, 4).map((e, t) => (0, J.jsxs)(`div`, {
            className: `ko-id`,
            children: [(0, J.jsx)(`b`, {
                children: e.name ? ? `—`
            }), (0, J.jsx)(`span`, {
                children: [e.designation, e.department].filter(Boolean).join(` · `) || `—`
            }), e.id && (0, J.jsx)(`i`, {
                children: e.id
            })]
        }, `${e.id??``}-${t}`))
    })
}

function Fo({
    slip: e
}) {
    return (0, J.jsxs)(`div`, {
        className: `ko-slip`,
        children: [(0, J.jsxs)(`div`, {
            className: `ko-slip-h`,
            children: [(0, J.jsx)(`b`, {
                children: e.employee ? .name ? ? `A payslip`
            }), (0, J.jsx)(`span`, {
                children: [e.employee ? .structure, e.month].filter(Boolean).join(` · `)
            })]
        }), (0, J.jsxs)(`div`, {
            className: `ko-slip-r`,
            children: [(0, J.jsx)(`span`, {
                children: `Earnings`
            }), (0, J.jsx)(`span`, {
                children: Wa(e.total_earnings)
            })]
        }), (0, J.jsxs)(`div`, {
            className: `ko-slip-r`,
            children: [(0, J.jsx)(`span`, {
                children: `Deductions`
            }), (0, J.jsx)(`span`, {
                children: Wa(e.total_deductions)
            })]
        }), (0, J.jsxs)(`div`, {
            className: `ko-slip-r tot`,
            children: [(0, J.jsx)(`span`, {
                children: `Net pay`
            }), (0, J.jsx)(`span`, {
                children: Wa(e.net_pay)
            })]
        })]
    })
}

function Io(e, t) {
    switch (e.error) {
        case `stale_parked_step`:
        case `stale_checkpoint`:
            return `That question is out of date — the setup has already moved on.`;
        case `binding_required`:
            return `Please answer this from its own message — refresh the page and try again.`;
        case `payload_changed`:
            return `Your sheet changed since I asked — I checked it again. Have another look and confirm.`;
        case `paused`:
            return `Kredily support paused this setup; nothing changes until they resume it.`;
        case `checkpoint_required`:
            return `This step needs your answer — the question will show here in a moment.`;
        default:
            return typeof e.message == `string` && e.message ? e.message : t
    }
}

function Lo(e) {
    let t = `Everything already saved stays; upload the sheet again to finish the rest.`;
    return e === `rejected` ? `You declined the payroll setup. Everything already saved stays. You can finish payroll from the Payroll screen on the left, or start again with Set up payroll.` : e === `cancelled` ? `You stopped the setup. ${t}` : e === `expired` ? `It sat untouched for a month. ${t}` : `This setup is no longer running. ${t}`
}

function Ro(e, t = `Something went wrong — try again.`) {
    if (e.status >= 500) return t;
    let n = e.details;
    return typeof n ? .message == `string` && n.message ? n.message : typeof n ? .error == `string` && n.error ? n.error : e.message || t
}

function zo() {
    let e = _e(),
        t = me(),
        n = e.data ? .payroll_mode;
    if (!n ? .available) return null;
    let r = n.mode === `auto`;
    return (0, J.jsxs)(`button`, {
        type: `button`,
        className: `cp-set-row${r?` is-active`:``}`,
        title: `Run payroll automatically — ${r?`on`:`off`}`,
        "aria-label": `Run payroll automatically`,
        "aria-pressed": r,
        disabled: t.isPending,
        onClick: () => t.mutate(r ? `copilot` : `auto`),
        children: [(0, J.jsxs)(`span`, {
            className: `cp-set-text`,
            children: [(0, J.jsx)(`span`, {
                className: `cp-set-name`,
                children: `Run payroll automatically`
            }), (0, J.jsx)(`span`, {
                className: `cp-set-sub`,
                children: r ? `Kai accepts every step and returns to you at Mark as Paid` : `Kai pauses at every step for your Accept`
            })]
        }), (0, J.jsx)(`span`, {
            className: `cp-set-switch`,
            "aria-hidden": `true`,
            children: (0, J.jsx)(`span`, {
                className: `cp-set-knob`
            })
        })]
    })
}
var Bo = [`How many people are on leave today?`, `Show me this month’s attendance summary`, `What’s pending in payroll right now?`];

function Vo() {
    return (0, J.jsx)(`svg`, {
        viewBox: `0 0 20 20`,
        width: `16`,
        height: `16`,
        fill: `none`,
        stroke: `currentColor`,
        strokeWidth: `1.8`,
        children: (0, J.jsx)(`path`, {
            d: `M5 5l10 10M15 5L5 15`
        })
    })
}

function Ho() {
    return (0, J.jsxs)(`svg`, {
        viewBox: `0 0 20 20`,
        width: `16`,
        height: `16`,
        fill: `none`,
        stroke: `currentColor`,
        strokeWidth: `1.8`,
        children: [(0, J.jsx)(`circle`, {
            cx: `10`,
            cy: `10`,
            r: `7`
        }), (0, J.jsx)(`path`, {
            d: `M10 6v4l3 2`
        })]
    })
}

function Uo() {
    return (0, J.jsx)(`svg`, {
        viewBox: `0 0 20 20`,
        width: `16`,
        height: `16`,
        fill: `none`,
        stroke: `currentColor`,
        strokeWidth: `1.8`,
        children: (0, J.jsx)(`path`, {
            d: `M4 12V10a6 6 0 0 1 12 0v2M4 12h2v4H4zM14 12h2v4h-2zM16 16a3 3 0 0 1-3 2h-2`
        })
    })
}

function Wo() {
    return (0, J.jsx)(`svg`, {
        viewBox: `0 0 20 20`,
        width: `16`,
        height: `16`,
        fill: `none`,
        stroke: `currentColor`,
        strokeWidth: `1.8`,
        children: (0, J.jsx)(`path`, {
            d: `M10 4v12M4 10h12`
        })
    })
}

function Go() {
    return (0, J.jsx)(`svg`, {
        viewBox: `0 0 20 20`,
        width: `16`,
        height: `16`,
        fill: `none`,
        stroke: `currentColor`,
        strokeWidth: `1.8`,
        children: (0, J.jsx)(`path`, {
            d: `M12 4h4v4M8 16H4v-4M16 4l-5 5M4 16l5-5`,
            strokeLinecap: `round`,
            strokeLinejoin: `round`
        })
    })
}

function Ko() {
    return (0, J.jsx)(`svg`, {
        viewBox: `0 0 20 20`,
        width: `16`,
        height: `16`,
        fill: `none`,
        stroke: `currentColor`,
        strokeWidth: `1.8`,
        children: (0, J.jsx)(`path`, {
            d: `M16 8h-4V4M4 12h4v4M12 8l5-5M8 12l-5 5`,
            strokeLinecap: `round`,
            strokeLinejoin: `round`
        })
    })
}

function qo() {
    return (0, J.jsxs)(`svg`, {
        viewBox: `0 0 20 20`,
        width: `16`,
        height: `16`,
        fill: `none`,
        stroke: `currentColor`,
        strokeWidth: `1.8`,
        children: [(0, J.jsx)(`rect`, {
            x: `2.5`,
            y: `3.5`,
            width: `15`,
            height: `13`,
            rx: `2.5`
        }), (0, J.jsx)(`path`, {
            d: `M12.5 3.5v13M6.5 7.5l2.5 2.5-2.5 2.5`,
            strokeLinecap: `round`,
            strokeLinejoin: `round`
        })]
    })
}

function Jo() {
    return (0, J.jsxs)(`svg`, {
        viewBox: `0 0 20 20`,
        width: `16`,
        height: `16`,
        fill: `none`,
        stroke: `currentColor`,
        strokeWidth: `1.8`,
        children: [(0, J.jsx)(`rect`, {
            x: `2.5`,
            y: `3.5`,
            width: `15`,
            height: `13`,
            rx: `2.5`
        }), (0, J.jsx)(`path`, {
            d: `M12.5 3.5v13M9 7.5L6.5 10 9 12.5`,
            strokeLinecap: `round`,
            strokeLinejoin: `round`
        })]
    })
}

function Yo() {
    return (0, J.jsxs)(`svg`, {
        viewBox: `0 0 20 20`,
        width: `16`,
        height: `16`,
        fill: `none`,
        stroke: `currentColor`,
        strokeWidth: `1.6`,
        children: [(0, J.jsx)(`circle`, {
            cx: `10`,
            cy: `10`,
            r: `2.5`
        }), (0, J.jsx)(`path`, {
            d: `M10.05 1.7a1.3 1.3 0 0 0-1.3 1.3v.2a1 1 0 0 1-.6.9l-.1.05a1 1 0 0 1-1.1-.2l-.15-.15a1.3 1.3 0 1 0-1.85 1.85l.15.15a1 1 0 0 1 .2 1.1l-.05.1a1 1 0 0 1-.9.6h-.2a1.3 1.3 0 0 0 0 2.6h.2a1 1 0 0 1 .9.6l.05.1a1 1 0 0 1-.2 1.1l-.15.15a1.3 1.3 0 1 0 1.85 1.85l.15-.15a1 1 0 0 1 1.1-.2l.1.05a1 1 0 0 1 .6.9v.2a1.3 1.3 0 0 0 2.6 0v-.2a1 1 0 0 1 .6-.9l.1-.05a1 1 0 0 1 1.1.2l.15.15a1.3 1.3 0 1 0 1.85-1.85l-.15-.15a1 1 0 0 1-.2-1.1l.05-.1a1 1 0 0 1 .9-.6h.2a1.3 1.3 0 0 0 0-2.6h-.2a1 1 0 0 1-.9-.6l-.05-.1a1 1 0 0 1 .2-1.1l.15-.15a1.3 1.3 0 1 0-1.85-1.85l-.15.15a1 1 0 0 1-1.1.2l-.1-.05a1 1 0 0 1-.6-.9v-.2a1.3 1.3 0 0 0-1.3-1.3Z`,
            strokeLinejoin: `round`
        })]
    })
}

function Xo(e, t) {
    if (!(!e || t === `full`)) return {
        width: `min(${e.w}px, calc(100vw - 32px))`,
        height: `min(${e.h}px, calc(100vh - 120px))`,
        maxHeight: `min(${e.h}px, calc(100vh - 120px))`
    }
}
var Zo = {
        drawer: `Expand`,
        wide: `Full screen`,
        full: `Exit full screen`
    },
    Qo = {
        overlay: `Dock to the side — keep the screen visible`,
        dock: `Pop out — floating panel`
    };

function $o(e) {
    if (!e || typeof e != `object`) return !1;
    let t = e,
        n = Array.isArray(t.kpis) ? t.kpis.length : 0,
        r = Array.isArray(t.evidence ? .rows) ? t.evidence.rows.length : 0;
    return n > 0 || r > 0
}

function es() {
    let {
        messages: e,
        trace: t,
        streaming: n,
        error: r,
        conversationId: i,
        threadKey: o
    } = k(), s = k(e => e.send), c = k(e => e.open), l = k(e => e.setOpen), u = k(e => e.startConversation), d = k(e => e.openConversation), p = k(e => e.adoptConversation), m = k(e => e.requestHuman), h = k(e => e.humanHandling), g = Ft((0, G.useContext)(f) ? .user ? .actualRole), _ = k(e => e.size), y = k(e => e.cycleSize), b = k(e => e.custom), x = k(e => e.setCustomSize), S = k(e => e.placementChoice), C = k(e => e.narrow), w = k(e => e.dockWidth), T = k(e => e.setPlacementChoice), ee = k(e => e.setDockWidth), E = (0, G.useRef)(null), D = e => {
        let t = E.current;
        if (!t || _ === `full`) return;
        e.preventDefault();
        let n = e.currentTarget;
        n.setPointerCapture(e.pointerId);
        let r = t.getBoundingClientRect(),
            i = r.right,
            a = r.bottom,
            o = {
                w: r.width,
                h: r.height
            },
            s = (e, t, n) => Math.min(Math.max(e, t), n),
            c = Math.min(window.innerWidth * Se, i - 16),
            l = Math.min(window.innerHeight * Se, a - 16),
            u = e => {
                let n = s(i - e.clientX, z.w, Math.max(z.w, c)),
                    r = s(a - e.clientY, z.h, Math.max(z.h, l));
                o = {
                    w: Math.round(n),
                    h: Math.round(r)
                }, t.style.width = `${o.w}px`, t.style.height = `${o.h}px`, t.style.maxHeight = `${o.h}px`, t.classList.toggle(`cp-wide`, o.w >= 640)
            },
            d = () => {
                n.removeEventListener(`pointermove`, u), n.removeEventListener(`pointerup`, d), n.removeEventListener(`pointercancel`, d), x(o)
            };
        n.addEventListener(`pointermove`, u), n.addEventListener(`pointerup`, d), n.addEventListener(`pointercancel`, d)
    }, te = Xo(b, _), O = e => {
        if (!E.current) return;
        e.preventDefault();
        let t = e.currentTarget;
        t.setPointerCapture(e.pointerId);
        let n = w,
            r = e => {
                n = Ce(window.innerWidth - 14 - e.clientX), document.documentElement.style.setProperty(`--kai-dock`, `${n}px`), document.body.classList.toggle(`kai-dock-wide`, n >= 640)
            },
            i = () => {
                t.removeEventListener(`pointermove`, r), t.removeEventListener(`pointerup`, i), t.removeEventListener(`pointercancel`, i), ee(n)
            };
        t.addEventListener(`pointermove`, r), t.addEventListener(`pointerup`, i), t.addEventListener(`pointercancel`, i)
    }, ne = (0, G.useRef)(null), [re, A] = (0, G.useState)(0), ie = e => Array.from(e.dataTransfer ? .types ? ? []).includes(`Files`), ae = e => {
        ie(e) && (e.preventDefault(), A(e => e + 1))
    }, oe = e => {
        ie(e) && A(e => Math.max(0, e - 1))
    }, se = e => {
        ie(e) && e.preventDefault()
    }, ce = e => {
        ie(e) && (e.preventDefault(), A(0), ne.current ? .addFiles(e.dataTransfer.files))
    }, [le, j] = (0, G.useState)(!1), [M, N] = (0, G.useState)(!1), [ue, F] = (0, G.useState)(!1), de = (0, G.useRef)(!1), I = Lt(le), fe = a({
        select: e => e.location.pathname
    }), pe = a({
        select: e => e.location.searchStr
    }), me = Bt({
        narrow: C,
        placementChoice: S
    }, fe), he = me === `dock`, L = Rt(c, on(fe));
    P(), _n();
    let ge = !L.isError && L.data && L.data.state !== `degraded` ? L.data : null,
        R = ge && (ge.actions.length > 0 || ge.chips.length > 0 || ge.articles.length > 0 || ge.continue ? .target || $o(ge.rail) && ge.message.trim()) ? ge : null,
        _e = !R && !(c && L.isPending && L.fetchStatus !== `paused`);
    R && (de.current = !0);
    let ve = de.current && c && L.isLoading,
        {
            module: ye,
            allUrl: be
        } = cn(_e);
    At(e), Xt(e, fe, o, pe);
    let xe = e.length === 0,
        B = ca(),
        [we, Te] = (0, G.useState)(null),
        Ee = fe === `/onboarding` || fe.startsWith(`/onboarding/`),
        De = !!we || B && Ee,
        V = !!we || B && Ee,
        Oe = ta(e),
        ke = !!we && Oe ? .run_id === we || B && Oe ? .workflow === `onboarding_e2e`,
        Ae = It(xe && _e),
        [je, Me] = (0, G.useState)(null),
        Ne = nt(e, we),
        Pe = Ne.list,
        Fe = Ne.hidden ? (0, J.jsx)(`div`, {
            className: `ko-divider`,
            children: `New setup started`
        }) : null,
        Ie = B ? (0, J.jsx)(`div`, {
            ref: Me,
            className: `ko-thread-slot`,
            style: {
                display: `contents`
            }
        }) : null,
        [Le, Re] = (0, G.useState)(null),
        ze = B ? (0, J.jsx)(`div`, {
            ref: Re,
            className: `ko-options-slot`
        }) : null,
        [Be, Ve] = (0, G.useState)(null);
    return (0, J.jsxs)(`div`, {
        ref: E,
        className: `cp-panel${he?` cp-dock`:_===`drawer`?``:` cp-${_}`}`,
        style: he ? void 0 : te,
        role: `dialog`,
        "aria-label": `AI Copilot`,
        ...v(`kai.panel`),
        onDragEnter: ae,
        onDragLeave: oe,
        onDragOver: se,
        onDrop: ce,
        "data-dragging": re > 0 ? `true` : void 0,
        children: [re > 0 && (0, J.jsx)(`div`, {
            className: `cp-drop`,
            "data-testid": `cp-drop-overlay`,
            "aria-hidden": `true`,
            children: (0, J.jsxs)(`div`, {
                className: `cp-drop-in`,
                children: [(0, J.jsx)(`div`, {
                    className: `cp-drop-t`,
                    children: `Drop a file for Kai`
                }), (0, J.jsx)(`div`, {
                    className: `cp-drop-s`,
                    children: `Spreadsheets, PDFs and images`
                })]
            })
        }), he && (0, J.jsx)(`div`, {
            className: `cp-dock-rsz`,
            title: `Drag to resize`,
            "aria-hidden": `true`,
            "data-testid": `cp-dock-grip`,
            onPointerDown: O
        }), !he && _ !== `full` && (0, J.jsx)(`div`, {
            className: `sp-rsz`,
            title: `Drag to resize`,
            "aria-hidden": `true`,
            "data-testid": `cp-resize-grip`,
            onPointerDown: D
        }), (0, J.jsxs)(`header`, {
            className: `cp-head`,
            children: [(0, J.jsxs)(`div`, {
                className: `cp-head-title`,
                children: [(0, J.jsx)(`span`, {
                    className: `cp-orb-sm`,
                    children: `✦`
                }), ` KAI`, (0, J.jsx)(vn, {})]
            }), (0, J.jsxs)(`div`, {
                className: `cp-head-tools`,
                children: [(0, J.jsx)(`button`, {
                    type: `button`,
                    className: `cp-icon${ue?` is-active`:``}`,
                    title: `Kai settings`,
                    "aria-label": `Kai settings`,
                    "aria-expanded": ue,
                    onClick: () => F(e => !e),
                    children: (0, J.jsx)(Yo, {})
                }), !C && (0, J.jsx)(`button`, {
                    type: `button`,
                    className: `cp-icon${he?` is-active`:``}`,
                    title: Qo[me],
                    "aria-label": Qo[me],
                    "aria-pressed": he,
                    onClick: () => T(he ? `overlay` : `dock`),
                    children: he ? (0, J.jsx)(Jo, {}) : (0, J.jsx)(qo, {})
                }), !he && (0, J.jsx)(`button`, {
                    type: `button`,
                    className: `cp-icon`,
                    title: Zo[_],
                    "aria-label": Zo[_],
                    onClick: y,
                    children: _ === `full` ? (0, J.jsx)(Ko, {}) : (0, J.jsx)(Go, {})
                }), !h && g && (0, J.jsx)(`button`, {
                    type: `button`,
                    className: `cp-icon`,
                    title: `Talk to a human`,
                    "aria-label": `Talk to a human`,
                    disabled: n || M,
                    onClick: () => {
                        N(!0), m().finally(() => N(!1))
                    },
                    children: (0, J.jsx)(Uo, {})
                }), !V && (0, J.jsxs)(J.Fragment, {
                    children: [(0, J.jsx)(`button`, {
                        type: `button`,
                        className: `cp-icon`,
                        title: `History`,
                        onClick: () => j(e => !e),
                        children: (0, J.jsx)(Ho, {})
                    }), (0, J.jsx)(`button`, {
                        type: `button`,
                        className: `cp-icon`,
                        title: `New chat`,
                        onClick: () => {
                            u(), j(!1)
                        },
                        children: (0, J.jsx)(Wo, {})
                    })]
                }), (0, J.jsx)(`button`, {
                    type: `button`,
                    className: `cp-icon`,
                    title: `Close`,
                    onClick: () => l(!1),
                    children: (0, J.jsx)(Vo, {})
                })]
            })]
        }), ue && (0, J.jsxs)(`div`, {
            className: `cp-settings`,
            role: `group`,
            "aria-label": `Kai settings`,
            children: [(0, J.jsx)(`div`, {
                className: `cp-settings-hd`,
                children: `Panel settings`
            }), (0, J.jsx)(yn, {}), (0, J.jsx)(zo, {}), (0, J.jsx)(On, {
                pathname: fe
            })]
        }), !le && !xe && !ke && (0, J.jsx)(ia, {
            messages: e
        }), !le && B && (0, J.jsx)(qa, {
            open: c,
            pathname: fe,
            onRunId: Te,
            threadSlot: je,
            optionsSlot: Le,
            dockSlot: Be
        }), c && !le && xe && !i && !V && (0, J.jsx)(Mn, {
            onResume: e => void d(e)
        }), le ? (0, J.jsxs)(`div`, {
            className: `cp-history`,
            children: [I.isLoading && (0, J.jsx)(`div`, {
                className: `cp-history-empty`,
                children: `Loading…`
            }), I.data && I.data.length === 0 && (0, J.jsx)(`div`, {
                className: `cp-history-empty`,
                children: `No past conversations.`
            }), I.data ? .map(e => (0, J.jsxs)(`button`, {
                type: `button`,
                className: `cp-history-row`,
                onClick: () => {
                    d(e.id), j(!1)
                },
                children: [(0, J.jsx)(`span`, {
                    className: `cp-history-title`,
                    children: e.title || `Untitled conversation`
                }), X(e.lifecycle) && (0, J.jsx)(`span`, {
                    className: `cp-history-status cp-hs-${e.lifecycle}`,
                    children: X(e.lifecycle)
                })]
            }, e.id)), I.hasNextPage && (0, J.jsx)(`button`, {
                type: `button`,
                className: `cp-history-row`,
                disabled: I.isFetchingNextPage,
                onClick: () => void I.fetchNextPage(),
                children: (0, J.jsx)(`span`, {
                    className: `cp-history-title`,
                    children: I.isFetchingNextPage ? `Loading…` : `Load older conversations`
                })
            })]
        }) : R ? (0, J.jsxs)(`div`, {
            className: `cp-body`,
            children: [!De && (0, J.jsx)(qn, {
                ctx: R,
                onChip: s
            }), ze, Fe, !xe && (0, J.jsx)($i, {
                messages: Pe,
                trace: t,
                streaming: n,
                conversationId: i,
                hideRunId: we,
                hideWorkflow: B ? `onboarding_e2e` : null
            }), Ie]
        }) : ve ? (0, J.jsxs)(`div`, {
            className: `cp-body`,
            children: [(0, J.jsxs)(`div`, {
                className: `cp-landing-skel`,
                role: `status`,
                "aria-label": `Loading your workspace summary`,
                children: [(0, J.jsx)(`div`, {
                    className: `cp-skel-block`
                }), (0, J.jsx)(`div`, {
                    className: `cp-skel-row`
                }), (0, J.jsx)(`div`, {
                    className: `cp-skel-row`
                })]
            }), ze, Fe, !xe && (0, J.jsx)($i, {
                messages: Pe,
                trace: t,
                streaming: n,
                conversationId: i,
                hideRunId: we,
                hideWorkflow: B ? `onboarding_e2e` : null
            }), Ie]
        }) : xe && !we && !(B && Ee) ? (0, J.jsxs)(`div`, {
            className: `cp-empty`,
            children: [(0, J.jsx)(`div`, {
                className: `cp-empty-orb`,
                children: `✦`
            }), (0, J.jsx)(`h3`, {
                children: ye.headline ? ? `Ask your workforce anything`
            }), (0, J.jsx)(`p`, {
                children: ye.tagline ? ? `Grounded in your live HR, attendance and payroll data.`
            }), (Ae.data ? .length ? ? 0) > 0 && (0, J.jsxs)(`div`, {
                className: `cp-attention`,
                role: `group`,
                "aria-label": `Work in progress`,
                children: [(0, J.jsx)(`div`, {
                    className: `cp-guides-hd`,
                    children: `Waiting on you`
                }), Ae.data.map(e => (0, J.jsxs)(`button`, {
                    type: `button`,
                    className: `cp-suggest-chip cp-attention-chip`,
                    onClick: () => s(`Resume the ${e.workflow.replace(/_/g,` `)} workflow (run ${e.run_id}).`),
                    children: [`⚙ `, e.workflow.replace(/_/g, ` `), ` — `, e.state.replace(/_/g, ` `), e.blockers ? .length ? ` · ${e.blockers.length} blocker${e.blockers.length>1?`s`:``}` : ``]
                }, e.run_id))]
            }), (0, J.jsx)(`div`, {
                className: `cp-suggest`,
                children: (ye.chips.length ? ye.chips : Bo).map(e => (0, J.jsx)(`button`, {
                    type: `button`,
                    className: `cp-suggest-chip`,
                    onClick: () => s(e),
                    children: e
                }, e))
            }), ye.articles.some(e => en(e.url)) && (0, J.jsxs)(`div`, {
                className: `cp-guides`,
                children: [(0, J.jsx)(`div`, {
                    className: `cp-guides-hd`,
                    children: `Guides for this screen`
                }), ye.articles.map(e => en(e.url) && (0, J.jsxs)(`a`, {
                    className: `cp-guide`,
                    href: en(e.url),
                    target: `_blank`,
                    rel: `noopener noreferrer`,
                    children: [(0, J.jsx)(`span`, {
                        className: `cp-guide-ic`,
                        "aria-hidden": `true`,
                        children: `📄`
                    }), (0, J.jsx)(`span`, {
                        children: e.title
                    })]
                }, e.url)), (0, J.jsx)(`a`, {
                    className: `cp-guides-all`,
                    href: be,
                    target: `_blank`,
                    rel: `noopener noreferrer`,
                    children: `Open the full help center →`
                })]
            })]
        }) : B ? (0, J.jsxs)(`div`, {
            className: `cp-body`,
            children: [ze, Fe, (0, J.jsx)($i, {
                messages: Pe,
                trace: t,
                streaming: n,
                conversationId: i,
                hideRunId: we,
                hideWorkflow: `onboarding_e2e`
            }), Ie]
        }) : (0, J.jsx)($i, {
            messages: Pe,
            trace: t,
            streaming: n,
            conversationId: i,
            hideRunId: we,
            hideWorkflow: B ? `onboarding_e2e` : null
        }), (0, J.jsx)(kn, {}), r && !n && !B && (0, J.jsx)(`div`, {
            className: `cp-error`,
            children: r
        }), B && !le && (0, J.jsx)(`div`, {
            ref: Ve,
            className: `ko-dock-slot`
        }), (0, J.jsx)(Dn, {
            ref: ne,
            onSend: s,
            busy: n,
            conversationId: i,
            threadKey: o,
            onUpload: qe,
            onConversation: p
        })]
    })
}

function ts(e) {
    return e === `/onboarding` || e.startsWith(`/onboarding/`)
}

function ns() {
    let e = ts(a({
            select: e => e.location.pathname
        }) ? ? ``),
        t = k(e => e.open),
        n = k(e => e.toggle);
    return (0, G.useEffect)(() => {
        Re()
    }, []), (0, J.jsxs)(`div`, {
        id: `view-copilot`,
        children: [t && (0, J.jsx)(es, {}), (0, J.jsx)(`button`, {
            type: `button`,
            className: `cp-launch${t?` cp-launch-open`:``}${e&&!t?` cp-launch-lift`:``}`,
            "aria-label": t ? `Close AI Copilot` : `Ask AI`,
            ...v(`shell.kai`),
            onClick: n,
            children: t ? (0, J.jsx)(`svg`, {
                viewBox: `0 0 20 20`,
                width: `22`,
                height: `22`,
                fill: `none`,
                stroke: `currentColor`,
                strokeWidth: `1.8`,
                children: (0, J.jsx)(`path`, {
                    d: `M5 5l10 10M15 5L5 15`
                })
            }) : (0, J.jsx)(`svg`, {
                viewBox: `0 0 20 20`,
                width: `22`,
                height: `22`,
                fill: `none`,
                stroke: `currentColor`,
                strokeWidth: `1.7`,
                children: (0, J.jsx)(`path`, {
                    d: `M10 2l1.8 5L17 8.8 11.8 11 10 16l-1.8-5L3 8.8 8.2 7z`
                })
            })
        })]
    })
}
export {
    en as a, Bt as c, Qt as i, Ft as l, En as n, cn as o, Tn as r, Ht as s, ns as t
};