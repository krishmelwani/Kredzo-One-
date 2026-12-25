import {
    i as e
} from "./chunk-aKtaBQYM.js";
import {
    t
} from "./react-DxZHKUKd.js";
import {
    M as n,
    j as r
} from "./useAuth-DkEkuI-s.js";
import {
    n as i
} from "./flags-cTElMGO7.js";
import "./flags-NQsAO1qb.js";
import {
    d as a,
    f as o,
    g as s,
    h as c,
    l,
    m as u,
    o as d,
    r as f,
    s as ee
} from "./schemas-0EXweDvc.js";
import {
    t as p
} from "./anchors-DJ8cImQy.js";
var m = f(p),
    te = o({
        anchor: s([m, d(m).min(1)]).optional(),
        to: c().startsWith(`/`).optional(),
        search: u(c(), c()).optional(),
        t: c().min(1),
        b: c().min(1),
        act: l(`click`).optional(),
        place: f([`bottom`, `right`, `left`, `top`]).optional(),
        pad: a().optional(),
        kai: c().optional(),
        required: ee().optional(),
        ifMissing: o({
            t: c().min(1),
            b: c().min(1),
            kai: c().optional()
        }).optional(),
        say: c().optional(),
        cam: s([l(`wide`), o({
            zoom: a()
        })]).optional()
    });
o({
    id: c().min(1),
    role: f([`admin`, `manager`, `employee`]),
    group: f([`start`, `setup`, `daily`]),
    route: c().startsWith(`/`),
    requires: s([c(), d(c()).min(1)]).optional(),
    cap: c().optional(),
    mins: c(),
    t: c().min(1),
    d: c(),
    doneT: c(),
    doneB: c(),
    next: c().optional(),
    video: c().optional(),
    journeyTaskId: a().int().positive().optional(),
    steps: d(te).min(1).max(6)
});
var h = [{
        id: `welcome`,
        role: `admin`,
        group: `start`,
        route: `/dashboard`,
        mins: `1 min`,
        t: `Find your way around`,
        d: `Where setup, modules, search, Kai and help live.`,
        doneT: `You know your way around`,
        doneB: `Next, add your employees. Everything else builds on them.`,
        next: `add-employees`,
        steps: [{
            t: `Welcome to Kredily 3.0`,
            b: `A one-minute look at where everything lives. Press Esc to leave at any point; you can pick it up again later.`,
            say: `Welcome to Kredily 3.0. Here is a one minute look at where everything lives.`
        }, {
            to: `/dashboard`,
            anchor: [`dashboard.setupNext`, `dashboard.setup`],
            place: `bottom`,
            t: `Your setup path`,
            b: `These steps take you from sign-up to your first payroll. Each one opens the right screen. This is your next one.`,
            say: `Your dashboard starts with a setup path. Its steps take you from sign up to your first payroll, and each one opens the right screen.`
        }, {
            anchor: `shell.sidebar`,
            place: `right`,
            t: `Every module lives here`,
            b: `People, time, pay and hiring run top to bottom. Use the menu button to see their names.`,
            say: `Every module lives in the sidebar. People, time, pay and hiring, from top to bottom.`
        }, {
            anchor: `shell.search`,
            place: `bottom`,
            t: `Search anything`,
            b: `Employees, payslips, settings. Press ⌘K from any screen.`,
            say: `Search finds employees, payslips and settings from any screen.`
        }, {
            anchor: `shell.kai`,
            place: `left`,
            t: `Kai, your assistant`,
            b: `Ask a question or hand over the work: import employees, check payroll, draft a letter.`,
            say: `This is Kaai, your assistant. Ask a question, or hand over the work.`
        }, {
            anchor: `shell.guide`,
            place: `bottom`,
            t: `Stuck? Open the Guide`,
            b: `Tours, short videos and help for whatever screen you are on.`,
            say: `And whenever you are stuck, the Guide has tours and short videos for the screen you are on.`
        }]
    }, {
        id: `add-employees`,
        role: `admin`,
        group: `setup`,
        route: `/onboarding`,
        requires: `onboarding.v2`,
        journeyTaskId: 4,
        mins: `2 min`,
        video: `v-add-employees`,
        t: `Add your employees`,
        d: `Import the spreadsheet you already have, or let Kai do it.`,
        doneT: `You know how to add employees`,
        doneB: `Upload your sheet now. Attendance, leave and payroll all build on this list.`,
        next: `attendance-rules`,
        steps: [{
            to: `/onboarding`,
            search: {
                tab: `aisetup`,
                step: `employees`
            },
            anchor: `onboarding.intro`,
            place: `bottom`,
            ifMissing: {
                t: `Your employees are already added`,
                b: `Use Add more people on Onboarding to upload more, or hand the file to Kai.`,
                kai: `Add more employees from my employee export`
            },
            t: `Start with one spreadsheet`,
            b: `Upload the employee export you already have. Names are enough to begin; salary, PAN and bank details can come later.`,
            say: `Adding your team takes one spreadsheet. Open Onboarding, and start with the employee export you already have. Names are enough to begin. Salary, PAN and bank details can come later.`,
            cam: `wide`
        }, {
            anchor: `onboarding.upload`,
            place: `top`,
            t: `Drop your file here`,
            b: `Excel or CSV, in any column order. Kredily reads the headers and maps them to the right fields for you to confirm.`,
            say: `Drop the file here. Excel or C S V, in any column order. Kredily reads your headers and maps them to the right fields, and you confirm the mapping.`,
            cam: {
                zoom: 1.25
            }
        }, {
            anchor: `onboarding.template`,
            place: `left`,
            t: `No file yet? Use the template`,
            b: `Download it, fill in a few rows and upload. Exports from Zoho People, greytHR, Keka and Darwinbox work as they are.`,
            say: `No file yet? Download the template and fill in a few rows. Exports from Zoho People, grey t H R, Keka and Darwinbox work as they are.`,
            cam: {
                zoom: 1.35
            }
        }, {
            anchor: [`kai.primaryAction`, `shell.kai`, `kai.panel`],
            place: `left`,
            kai: `Set up my company from my employee export`,
            t: `Or hand it to Kai`,
            b: `Give Kai the same file and it sets up employees, payroll and attendance in one run, stopping for your approval.`,
            say: `Or hand the same file to Kaai. It sets up employees, payroll and attendance in one run, and stops for your approval.`,
            cam: `wide`
        }, {
            t: `Review, then save`,
            b: `After you confirm the mapping, every employee appears in a table you can edit. Save, and payroll setup is next.`,
            say: `After the mapping, every employee appears in a table you can edit. Save and continue, and payroll setup is next.`,
            cam: {
                zoom: 1.3
            }
        }]
    }, {
        id: `attendance-rules`,
        role: `admin`,
        group: `setup`,
        route: `/attendance`,
        requires: `attendance.v2`,
        cap: `attendanceAdmin`,
        journeyTaskId: 6,
        mins: `1 min`,
        video: `v-attendance-leave`,
        t: `Set work week and attendance rules`,
        d: `Shift timings, week-offs and who follows which rule.`,
        doneT: `You know where attendance rules live`,
        doneB: `Edit the default rule now: set your shift timing and week-offs.`,
        next: `leave-policy`,
        steps: [{
            to: `/attendance`,
            anchor: `attendance.rulesTab`,
            act: `click`,
            place: `bottom`,
            t: `Open Attendance Rules`,
            b: `Shift timings and week-offs live in their own tab. Click it.`,
            say: `Next, tell Kredily how your team works. In Attendance, open Attendance Rules.`,
            cam: `wide`
        }, {
            to: `/attendance`,
            search: {
                tab: `rules`
            },
            anchor: `attendance.rulesList`,
            place: `right`,
            t: `One rule per kind of team`,
            b: `Office staff, shifts, field teams. Each rule holds its own timings and week-offs. Start by editing the default one.`,
            say: `You keep one rule for each kind of team. Office staff, shifts, field teams. Each rule holds its own timings and week offs.`,
            cam: {
                zoom: 1.2
            }
        }, {
            anchor: `attendance.ruleHead`,
            place: `bottom`,
            t: `What this rule says`,
            b: `The header shows the shift timing and how many employees follow this rule.`,
            say: `Pick a rule to see its shift timing, and how many employees follow it.`,
            cam: {
                zoom: 1.15
            }
        }, {
            anchor: `attendance.ruleTabs`,
            place: `bottom`,
            t: `Timings first, the rest later`,
            b: `Work through the tabs left to right. On day one most companies only set shift timing and week-offs.`,
            say: `Work through the tabs from left to right. On day one, most companies only set shift timing and week offs.`,
            cam: {
                zoom: 1.15
            }
        }, {
            anchor: `attendance.newRule`,
            place: `right`,
            t: `Add a rule when you need one`,
            b: `Create another rule for a night shift or a field team, then assign employees to it.`,
            say: `When you need another, for a night shift or a field team, add a rule and assign employees to it.`,
            cam: `wide`
        }]
    }, {
        id: `leave-policy`,
        role: `admin`,
        group: `setup`,
        route: `/leave`,
        requires: `leave.v2`,
        cap: `leaveAdmin`,
        journeyTaskId: 9,
        mins: `1 min`,
        video: `v-attendance-leave`,
        t: `Configure your leave policy`,
        d: `Set up your leave rules, then assign them.`,
        doneT: `You know how leave policies work`,
        doneB: `Review your leave rules now, then assign them to your team.`,
        next: `salary-structure`,
        steps: [{
            to: `/leave`,
            anchor: `leave.rulesTab`,
            act: `click`,
            place: `bottom`,
            t: `Open Leave Rules`,
            b: `Your leave rules decide who gets which leave. Click Leave Rules.`,
            say: `Leave works the same way. In Leave, open Leave Rules.`,
            cam: `wide`
        }, {
            to: `/leave`,
            search: {
                view: `rules`
            },
            anchor: `leave.ruleCards`,
            place: `right`,
            t: `One rule per leave type`,
            b: `Each rule defines one leave type: how it accrues, carry forward and encashment. Edit a rule to match your policy.`,
            say: `Each rule defines one leave type. How it accrues, carry forward, and encashment. Edit a rule to match your policy.`,
            cam: {
                zoom: 1.2
            }
        }, {
            anchor: `leave.newRule`,
            place: `bottom`,
            t: `Different rules for a group?`,
            b: `Create a new leave rule for interns, contractors or another location, then assign it only to them.`,
            say: `If interns, contractors or another location need different rules, create a new leave rule and assign it only to them.`,
            cam: {
                zoom: 1.3
            }
        }, {
            anchor: `leave.assignTab`,
            place: `bottom`,
            t: `Assign it`,
            b: `Open Assignments, then pick the rules and the employees they cover.`,
            say: `Then assign it. Open Assignments, and pick the rules and the employees they cover.`,
            cam: {
                zoom: 1.3
            }
        }]
    }, {
        id: `salary-structure`,
        role: `admin`,
        group: `setup`,
        route: `/payroll`,
        requires: `payroll.v2`,
        cap: `payrollAccess`,
        journeyTaskId: 10,
        mins: `1 min`,
        t: `Add salary structures`,
        d: `The CTC breakup every payslip is calculated from.`,
        doneT: `You know how salary structures work`,
        doneB: `Create your first structure, or upload a salary sheet and let AI propose them.`,
        next: `first-payroll`,
        steps: [{
            to: `/payroll/admin/hub`,
            anchor: `payroll.peopleTab`,
            act: `click`,
            place: `bottom`,
            t: `Open People & Salaries`,
            b: `Salary set-up lives here. Click it.`,
            say: `Salaries are set up under People and Salaries.`
        }, {
            to: `/payroll/admin/people`,
            anchor: `payroll.structureList`,
            place: `right`,
            t: `Your salary structures`,
            b: `A structure is a CTC breakup: basic, HRA, allowances, PF and ESI. Everyone on a structure is paid by the same formula.`,
            say: `A structure is a C T C breakup. Basic, H R A, allowances, P F and E S I. Everyone on a structure is paid by the same formula.`
        }, {
            anchor: `payroll.structureDetail`,
            place: `left`,
            t: `See the breakup first`,
            b: `Pick a structure to see each component, how it is calculated and what it does to take-home.`,
            say: `Pick a structure to see each component, and what it does to take home pay.`
        }, {
            anchor: `payroll.newStructure`,
            place: `right`,
            t: `Create your own`,
            b: `Name it and pick regular or contractor, then set each component and its formula.`,
            say: `To create your own, name it, pick regular or contractor, and set each component and its formula.`
        }]
    }, {
        id: `first-payroll`,
        role: `admin`,
        group: `setup`,
        route: `/payroll`,
        requires: `payroll.v2`,
        cap: `payrollAccess`,
        mins: `2 min`,
        video: `v-first-payroll`,
        t: `Run your first payroll`,
        d: `From readiness to payslips, stage by stage.`,
        doneT: `You are ready to run payroll`,
        doneB: `Clear the items Kredily flagged, then start the run. Nothing is paid until you approve.`,
        steps: [{
            to: `/payroll/admin/hub`,
            anchor: `payroll.hero`,
            place: `right`,
            required: !0,
            t: `This month at a glance`,
            b: `The cycle, how far the run has got and the net payout. Start here every month.`,
            say: `Payroll day. The hub shows this month at a glance. The cycle, how far the run has got, and the net payout.`,
            cam: `wide`
        }, {
            anchor: `payroll.alerts`,
            place: `bottom`,
            t: `Fix these first`,
            b: `Kredily lists what would change pay or break compliance, like a missing PAN. Clear these before you run.`,
            say: `Before you run, Kredily lists anything that would change pay or break compliance, like a missing PAN. Clear these first.`,
            cam: {
                zoom: 1.15
            }
        }, {
            anchor: `payroll.runTab`,
            act: `click`,
            place: `bottom`,
            t: `Open Run Payroll`,
            b: `The run itself has its own tab. Click it.`,
            say: `Then open Run Payroll.`,
            cam: {
                zoom: 1.3
            }
        }, {
            to: `/payroll/admin/run`,
            anchor: `payroll.runStages`,
            place: `bottom`,
            required: !0,
            t: `Five stages, in order`,
            b: `Pre-check, inputs, calculate, approve, disburse. Stop and come back at any stage; nothing is paid until you approve.`,
            say: `A run has five stages, in order. Pre check, inputs, calculate, approve, and disburse. You can stop and come back at any stage. Nothing is paid until you approve.`,
            cam: {
                zoom: 1.15
            }
        }, {
            anchor: `payroll.runInputs`,
            place: `bottom`,
            t: `Check this month's inputs`,
            b: `Attendance and leave, variable pay, revisions, tax overrides, holds. Review each tab that applies to you.`,
            say: `Check this month's inputs. Attendance and leave, variable pay, revisions, and holds. Review each tab that applies to you.`,
            cam: {
                zoom: 1.15
            }
        }, {
            anchor: [`kai.primaryAction`, `shell.kai`, `kai.panel`],
            place: `left`,
            kai: `Run this month's payroll`,
            t: `Or let Kai run it`,
            b: `Kai checks every stage, stops at anything that changes pay and waits for your approval before it commits or releases payslips.`,
            say: `Or let Kaai run it. Kaai checks every stage, stops at anything that changes pay, and waits for your approval before payslips go out.`,
            cam: `wide`
        }]
    }, {
        id: `mgr-approvals`,
        role: `manager`,
        group: `start`,
        route: `/dashboard`,
        requires: [`dashboard.v2`, `attendance.v2`, `leave.v2`],
        mins: `1 min`,
        t: `Approve your team's requests`,
        d: `Attendance and leave approvals, with the evidence in front of you.`,
        doneT: `You know where approvals live`,
        doneB: `Open Approvals and clear what is waiting. Your team is notified the moment you decide.`,
        steps: [{
            to: `/dashboard`,
            anchor: `mgr.teamToday`,
            place: `bottom`,
            t: `Your team today`,
            b: `Who is in, who is on leave and what is waiting for you.`,
            say: `As a manager, your dashboard shows your team today. Who is in, who is on leave, and what is waiting for you.`
        }, {
            to: `/attendance`,
            anchor: `attendance.mgrApprovalsTab`,
            act: `click`,
            place: `bottom`,
            t: `Requests wait here`,
            b: `Regularisations, overtime and work-from-home requests. Click Approvals.`,
            say: `Attendance requests wait under Approvals.`
        }, {
            to: `/attendance`,
            search: {
                tab: `approvals`
            },
            anchor: [`attendance.approvalCard`, `attendance.mgrApprovals`],
            place: `top`,
            t: `Everything on one card`,
            b: `The request, the reason and the evidence behind it. Approve or reject right here.`,
            say: `Each card shows the request, the reason, and the evidence behind it. Approve or reject right there.`
        }, {
            to: `/leave`,
            anchor: `leave.mgrApprovalsTab`,
            place: `bottom`,
            t: `Leave works the same way`,
            b: `Open Approvals to see who else is away on those dates before you decide.`,
            say: `Leave works the same way, and shows who else is away on those dates before you decide.`
        }]
    }, {
        id: `emp-basics`,
        role: `employee`,
        group: `start`,
        route: `/dashboard`,
        requires: [`dashboard.v2`, `leave.v2`, `payroll.v2`],
        mins: `1 min`,
        t: `Your first day on Kredily`,
        d: `Your dashboard, applying for leave, your payslip, and how to clock in where your company allows it.`,
        doneT: `That is everything for day one`,
        doneB: `Leave, payslips and the rest are a click away from your dashboard. Open the Guide whenever you are unsure.`,
        steps: [{
            to: `/dashboard`,
            anchor: `emp.clockIn`,
            place: `left`,
            t: `Clock in from here`,
            b: `One click when you start, one when you finish. The Kredily app on your phone does the same.`,
            say: `Welcome to Kredily 3.0. Clock in from your dashboard when you start work, and clock out when you finish.`
        }, {
            anchor: `emp.quickAccess`,
            place: `top`,
            t: `Everything you can do`,
            b: `Attendance, leave, payslips, expenses and your ID card are one click away.`,
            say: `Attendance, leave, payslips, expenses and your I D card are one click away.`
        }, {
            to: `/leave`,
            anchor: `leave.apply`,
            place: `right`,
            t: `Apply for leave in seconds`,
            b: `Pick the type and dates. You see your balance and the effect before you submit.`,
            say: `To apply for leave, pick the type and the dates. You see your balance before you submit.`
        }, {
            to: `/payroll/employee/hub`,
            anchor: `payroll.myPayslip`,
            place: `bottom`,
            t: `Your payslip, every month`,
            b: `See your take-home and download the PDF. Tax and declarations are in the next tabs.`,
            say: `Your payslip is here every month. See your take home, and download the P D F.`
        }, {
            anchor: [`shell.kai`, `kai.panel`],
            place: `left`,
            t: `Ask Kai anything`,
            b: `"How many leaves do I have?" "When is salary credited?" Kai answers from your own records.`,
            say: `And you can ask Kaai anything. It answers from your own records.`
        }]
    }],
    g = e => h.find(t => t.id === e);

function _(e) {
    return e.anchor ? Array.isArray(e.anchor) ? e.anchor : [e.anchor] : []
}

function ne(e, t) {
    for (let n = Math.min(t, e.steps.length - 1); n >= 0; n--) {
        let {
            to: t,
            search: r
        } = e.steps[n];
        if (t) return r ? {
            to: t,
            search: r
        } : {
            to: t
        }
    }
}

function re(e) {
    if (!e) return null;
    let t = e.search ? Object.keys(e.search).sort().map(t => `${t}=${e.search[t]}`).join(`&`) : ``;
    return t ? `${e.to}?${t}` : e.to
}

function ie(e, t, n) {
    return t === e.to ? Object.entries(e.search ? ? {}).every(([e, t]) => String(n ? .[e] ? ? ``) === t) : !1
}

function ae(e) {
    return e.requires ? Array.isArray(e.requires) ? e.requires : [e.requires] : []
}

function v(e, t) {
    return e === `admin` ? t === `admin` || t === `ceo` : e === t
}
var y = f([`admin`, `manager`, `employee`, `all`]);
o({
    id: c().min(1),
    n: a().int().positive(),
    role: y,
    dur: c().optional(),
    t: c().min(1),
    d: c(),
    tours: d(c()).optional(),
    src: c().url().nullable(),
    youtubeId: c().regex(/^[\w-]{6,20}$/).nullable(),
    poster: c().optional(),
    chapters: d(o({
        at: a().min(0),
        t: c()
    })).optional()
}), o({
    id: c().min(1),
    route: c().startsWith(`/`),
    role: y,
    anchor: f(p),
    tour: c().optional(),
    requires: c().optional(),
    t: c().min(1),
    b: c().min(1)
}), o({
    id: c().min(1),
    date: c().regex(/^\d{4}-\d{2}-\d{2}$/),
    tag: f([`New`, `Improved`]),
    t: c().min(1),
    b: c().min(1),
    try: s([o({
        tour: c()
    }), o({
        go: c().startsWith(`/`)
    }), o({
        center: f([`home`, `tours`, `videos`, `news`])
    })]),
    role: y
}), o({
    ic: c(),
    t: c().min(1),
    b: c().min(1),
    cta: c().min(1),
    go: c().startsWith(`/`),
    tour: c().optional(),
    video: c().optional()
});
var b = [{
        id: `v-add-employees`,
        n: 1,
        role: `admin`,
        dur: `1:17`,
        t: `Add your employees`,
        d: `Import the spreadsheet you already have.`,
        tours: [`add-employees`],
        src: `https://storage.googleapis.com/bkt-kredily-app-downloads-as1-01/films/kredily-kai-onboarding-overview-nov-2026-4k.mp4`,
        youtubeId: null,
        poster: `https://i.ytimg.com/vi/61L-vLAj4Lk/hqdefault.jpg`
    }, {
        id: `v-attendance-leave`,
        n: 2,
        role: `admin`,
        dur: `1:52`,
        t: `Set up attendance and leave`,
        d: `Work week, shift rules and your leave policy.`,
        tours: [`attendance-rules`, `leave-policy`],
        src: null,
        youtubeId: `yTTQ6mwvop0`,
        poster: `https://i.ytimg.com/vi/yTTQ6mwvop0/hqdefault.jpg`
    }, {
        id: `v-first-payroll`,
        n: 3,
        role: `admin`,
        dur: `1:55`,
        t: `Run your first payroll`,
        d: `From readiness to payslips, stage by stage.`,
        tours: [`first-payroll`],
        src: null,
        youtubeId: `PZ4HULfqgs0`,
        poster: `https://i.ytimg.com/vi/PZ4HULfqgs0/hqdefault.jpg`
    }, {
        id: `v-salary-structure`,
        n: 4,
        role: `admin`,
        dur: `1:19`,
        t: `Add salary structures`,
        d: `The CTC breakup behind every payslip.`,
        tours: [`salary-structure`],
        src: null,
        youtubeId: `H8RpGJiKyaw`,
        poster: `https://i.ytimg.com/vi/H8RpGJiKyaw/hqdefault.jpg`
    }, {
        id: `v-invite-team`,
        n: 5,
        role: `admin`,
        t: `Invite your HR team and set roles`,
        d: `Give admins and managers their own access.`,
        src: null,
        youtubeId: null
    }, {
        id: `v-compliance`,
        n: 6,
        role: `admin`,
        dur: `1:42`,
        t: `File PF, ESI, PT and TDS`,
        d: `What Kredily prepares and what you upload.`,
        src: null,
        youtubeId: `jGWJphu6UIQ`,
        poster: `https://i.ytimg.com/vi/jGWJphu6UIQ/hqdefault.jpg`
    }, {
        id: `v-mgr-approvals`,
        n: 7,
        role: `manager`,
        t: `Approve attendance and leave`,
        d: `Clear your team's requests in a minute.`,
        tours: [`mgr-approvals`],
        src: null,
        youtubeId: null
    }, {
        id: `v-emp-first-day`,
        n: 8,
        role: `employee`,
        t: `Your first day: clock in, leave, payslip`,
        d: `The video to share with your team.`,
        tours: [`emp-basics`],
        src: null,
        youtubeId: null
    }, {
        id: `v-emp-expense`,
        n: 9,
        role: `employee`,
        dur: `1:51`,
        t: `Claim an expense`,
        d: `Snap the bill, submit, get paid with salary.`,
        src: null,
        youtubeId: `6WmDifwFgpU`,
        poster: `https://i.ytimg.com/vi/6WmDifwFgpU/hqdefault.jpg`
    }, {
        id: `v-emp-tax`,
        n: 10,
        role: `employee`,
        t: `Declare your taxes`,
        d: `Regime, declarations and proofs.`,
        src: null,
        youtubeId: null
    }, {
        id: `v-kai-payroll`,
        n: 11,
        role: `admin`,
        t: `Let Kai run payroll`,
        d: `What Kai does alone and where it stops for you.`,
        src: null,
        youtubeId: null
    }, {
        id: `v-overview`,
        n: 12,
        role: `all`,
        t: `Kredily in 3 minutes`,
        d: `The whole product, quickly.`,
        src: null,
        youtubeId: null
    }, {
        id: `v-film-hiring-os`,
        n: 13,
        role: `all`,
        dur: `10:03`,
        t: `Hiring OS full tour`,
        d: `From plan to offer, as the recruiter and as the hiring manager.`,
        src: null,
        youtubeId: `Pt-svV0LDv8`,
        poster: `https://i.ytimg.com/vi/Pt-svV0LDv8/hqdefault.jpg`
    }, {
        id: `v-film-exit`,
        n: 14,
        role: `admin`,
        dur: `10:01`,
        t: `E-Exit full tour`,
        d: `From resignation to full and final settlement.`,
        src: null,
        youtubeId: `tCbdYaQBzM0`,
        poster: `https://i.ytimg.com/vi/tCbdYaQBzM0/hqdefault.jpg`
    }, {
        id: `v-film-timesheet`,
        n: 15,
        role: `all`,
        dur: `9:26`,
        t: `Timesheet full tour`,
        d: `Admin, employee, manager and finance: log, approve and bill client hours.`,
        src: null,
        youtubeId: `WT9vsd_JHFg`,
        poster: `https://i.ytimg.com/vi/WT9vsd_JHFg/hqdefault.jpg`
    }, {
        id: `v-film-performance`,
        n: 16,
        role: `all`,
        dur: `9:25`,
        t: `Performance management full tour`,
        d: `One annual review, from setup and goals to calibration, increments and sign-off.`,
        src: null,
        youtubeId: `phhARj4WfbQ`,
        poster: `https://i.ytimg.com/vi/phhARj4WfbQ/hqdefault.jpg`
    }],
    oe = [{
        id: `hs-search`,
        route: `/dashboard`,
        role: `all`,
        anchor: `shell.searchKbd`,
        requires: `search.v2`,
        t: `Jump anywhere with ⌘K`,
        b: `Search employees, payslips and settings from any screen.`
    }, {
        id: `hs-ai-structures`,
        route: `/payroll`,
        role: `admin`,
        anchor: `payroll.aiSetup`,
        tour: `salary-structure`,
        t: `Salary structures, built by AI`,
        b: `Upload a salary sheet and Kredily proposes the structures for you to approve.`
    }, {
        id: `hs-att-quick`,
        route: `/attendance`,
        role: `admin`,
        anchor: `attendance.quickAction`,
        tour: `attendance-rules`,
        t: `One menu for the daily jobs`,
        b: `Jump to approvals or rules, or open today's log, without hunting through tabs.`
    }, {
        id: `hs-leave-smart`,
        route: `/leave`,
        role: `employee`,
        anchor: `leave.aiTips`,
        t: `Kredily spots the long weekends`,
        b: `Your tips show the one leave day that turns a holiday into a long break.`
    }],
    se = [{
        id: `n-guide`,
        date: `2026-11-28`,
        tag: `New`,
        t: `Guided tours and the Guide Center`,
        b: `Short tours on the real screen, how-to videos and help for every role, one click from the top bar.`,
        try: {
            center: `tours`
        },
        role: `all`
    }, {
        id: `n-assets`,
        date: `2026-10-27`,
        tag: `Improved`,
        t: `Assets hub: five quick actions`,
        b: `Add, issue, return, request and audit assets straight from the hub.`,
        try: {
            go: `/assets`
        },
        role: `admin`
    }, {
        id: `n-kai-setup`,
        date: `2026-10-03`,
        tag: `New`,
        t: `Kai sets up your company from one export`,
        b: `Give Kai your employee sheet. It creates employees, salary structures and attendance, and stops for your approval.`,
        try: {
            tour: `add-employees`
        },
        role: `admin`
    }, {
        id: `n-att-agent`,
        date: `2026-08-22`,
        tag: `New`,
        t: `Attendance requests that clear themselves`,
        b: `Requests with matching punch and location evidence can be approved together; the rest come to you with a reason.`,
        try: {
            tour: `mgr-approvals`
        },
        role: `manager`
    }],
    ce = {
        directory: {
            ic: `👥`,
            t: `No employees yet`,
            b: `Import your spreadsheet and everyone is here in a couple of minutes.`,
            cta: `Add employees`,
            go: `/onboarding`,
            tour: `add-employees`,
            video: `v-add-employees`
        },
        leave: {
            ic: `🌴`,
            t: `No leave requests yet`,
            b: `Requests appear here once your team has a leave policy and starts applying.`,
            cta: `Set up a leave policy`,
            go: `/leave`,
            tour: `leave-policy`,
            video: `v-attendance-leave`
        },
        payroll: {
            ic: `💸`,
            t: `You have not run payroll yet`,
            b: `Add employees and their salaries, then your first run takes a few minutes.`,
            cta: `Start a payroll run`,
            go: `/payroll/admin/run`,
            tour: `first-payroll`,
            video: `v-first-payroll`
        },
        attendanceApprovals: {
            ic: `✅`,
            t: `Nothing waiting for approval`,
            b: `Regularisation and attendance requests from your team land here.`,
            cta: `View attendance`,
            go: `/attendance`,
            tour: `mgr-approvals`,
            video: `v-mgr-approvals`
        },
        expense: {
            ic: `🧾`,
            t: `No expense claims yet`,
            b: `Claims appear here once your team starts submitting bills.`,
            cta: `Open expenses`,
            go: `/expense`,
            video: `v-emp-expense`
        },
        letters: {
            ic: `✉️`,
            t: `No letters yet`,
            b: `Offer, appointment and experience letters you generate are kept here.`,
            cta: `Open letters`,
            go: `/letters`
        },
        assets: {
            ic: `💻`,
            t: `No assets yet`,
            b: `Add your laptops, phones and ID cards, then issue them to people.`,
            cta: `Open assets`,
            go: `/assets`
        }
    };

function x(e) {
    return !!e && (!!e.src || !!e.youtubeId)
}
var S = e => e ? b.find(t => t.id === e) : void 0,
    C = e(t(), 1);

function w(e) {
    return {
        role: e.role,
        capabilities: e.capabilities ? ? null,
        isAttendanceAdmin: e.isAttendanceAdmin,
        isLeaveAdmin: e.isLeaveAdmin
    }
}

function T(e, t) {
    return !e || t !== `employee` || e.role === `employee` ? e : {
        role: `employee`,
        capabilities: {},
        isAttendanceAdmin: !1,
        isLeaveAdmin: !1
    }
}

function le(e) {
    let t = r(e => e.role),
        n = e ? .role,
        i = e ? .capabilities,
        a = e ? .isAttendanceAdmin,
        o = e ? .isLeaveAdmin;
    return (0, C.useMemo)(() => n ? T(w({
        role: n,
        capabilities: i,
        isAttendanceAdmin: a,
        isLeaveAdmin: o
    }), t) : null, [n, i, a, o, t])
}

function E(e) {
    return T(e, r.getState().role)
}

function ue(e, t) {
    return e ? e === `attendanceAdmin` ? !!t.isAttendanceAdmin : e === `leaveAdmin` ? !!t.isLeaveAdmin : !!t.capabilities ? .[e] : !0
}

function D(e, t) {
    return e ? i(`guide.v1`) ? !t || !v(e.role, t.role) ? `role` : ae(e).some(e => !i(e)) ? `requires` : ue(e.cap, t) ? null : `cap` : `flag_off` : `unknown`
}
var O = (e, t) => D(e, t) === null;

function k(e) {
    return h.filter(t => O(t, e))
}

function A(e, t, n) {
    return !t || e !== `all` && !v(e, t.role) ? !1 : n ? O(g(n), t) : !0
}

function j(e, t) {
    return e.tours ? .length ? e.tours.some(n => A(e.role, t, n)) : A(e.role, t)
}

function M(e, t) {
    let n = e.split(/[?#]/)[0];
    return n === t || n.startsWith(t.endsWith(`/`) ? t : `${t}/`)
}

function de(e, t) {
    return k(t).filter(t => M(e, t.route))
}
var fe = {
    dashboard: `the dashboard`,
    attendance: `Attendance`,
    leave: `Leave`,
    payroll: `Payroll`,
    onboarding: `Onboarding`,
    directory: `the Directory`,
    expense: `Expenses`,
    letters: `Letters`,
    assets: `Assets`
};

function pe(e) {
    return fe[e.replace(/^\/+/, ``).split(/[?#/]/)[0] ? ? ``] ? ? null
}

function me(e) {
    if (!e) return !1;
    let t = r.getState().role;
    return t === e.role ? !0 : e.role === `ceo` && t === `admin` || e.role === `admin` && t === `ceo`
}
var N = 200,
    P = [],
    F = null;

function he(e) {
    F = e
}

function I(e, t = {}) {
    let n = {
        ev: e,
        data: t,
        t: Date.now()
    };
    if (P.push(n), F) try {
        F(n)
    } catch {}
    P.length > N && P.splice(0, P.length - N)
}
var ge = `[role="dialog"][data-state="open"], [role="dialog"][aria-modal="true"]:not([data-state="closed"]):not([aria-hidden="true"])`,
    _e = `[data-radix-popper-content-wrapper]`,
    ve = `data-guide-surface`;

function L() {
    return typeof document > `u` ? !1 : Array.from(document.querySelectorAll(ge)).some(e => !e.closest(_e) && !e.closest(`[data-guide-surface]`) && (typeof e.checkVisibility == `function` ? e.checkVisibility() : !0))
}

function ye(e) {
    return (0, C.useSyncExternalStore)((0, C.useCallback)(t => {
        if (!e || typeof document > `u`) return () => {};
        let n = new MutationObserver(t);
        return n.observe(document.body, {
            childList: !0,
            subtree: !0,
            attributes: !0,
            attributeFilter: [`role`, `aria-modal`, `data-state`, `aria-hidden`]
        }), () => n.disconnect()
    }, [e]), (0, C.useCallback)(() => e ? L() : !1, [e]), () => !1)
}
var R = o({
        done: d(c()),
        progress: u(c(), a().int().min(0)),
        left: o({
            id: c(),
            idx: a().int().min(0)
        }).nullable(),
        dismissed: d(c()),
        seen_hotspots: d(c()),
        seen_news_at: c().nullable(),
        intro_views: u(c(), a().int().min(0)).default({})
    }),
    z = () => ({
        done: [],
        progress: {},
        left: null,
        dismissed: [],
        seen_hotspots: [],
        seen_news_at: null,
        intro_views: {}
    });

function be(e, t = globalThis.location ? .host ? ? ``) {
    return `guide:v1:${t}:${e}`
}

function B(e) {
    return Ce(e)
}

function xe(e, t) {
    we(e, t)
}
var V = (e, t) => Array.from(new Set([...e, ...t]));

function H(e, t, n = null, r = {}) {
    let i = { ...t.progress,
        ...e.progress
    };
    n && t.progress[n] !== void 0 && (i[n] = t.progress[n]);
    let a = V(e.done, t.done);
    for (let e of a) e !== n && delete i[e];
    let o = n ? null : r.aLeftWins ? e.left : e.left ? ? t.left;
    return {
        done: a,
        progress: i,
        left: o && a.includes(o.id) ? null : o,
        dismissed: V(e.dismissed, t.dismissed),
        seen_hotspots: V(e.seen_hotspots, t.seen_hotspots),
        seen_news_at: [e.seen_news_at, t.seen_news_at].filter(e => !!e).sort().pop() ? ? null,
        intro_views: Se(e.intro_views, t.intro_views)
    }
}

function Se(e, t) {
    let n = { ...t
    };
    for (let [t, r] of Object.entries(e)) n[t] = Math.max(r, n[t] ? ? 0);
    return n
}

function Ce(e) {
    try {
        let t = globalThis.localStorage.getItem(e);
        if (!t) return z();
        let n = R.safeParse(JSON.parse(t));
        return n.success ? n.data : z()
    } catch {
        return z()
    }
}

function we(e, t) {
    try {
        globalThis.localStorage.setItem(e, JSON.stringify(t))
    } catch {}
}

function U(e) {
    let t = e => Object.fromEntries(Object.keys(e).sort().map(t => [t, e[t]]));
    return JSON.stringify({
        done: [...e.done].sort(),
        progress: t(e.progress),
        left: e.left ? {
            id: e.left.id,
            idx: e.left.idx
        } : null,
        dismissed: [...e.dismissed].sort(),
        seen_hotspots: [...e.seen_hotspots].sort(),
        seen_news_at: e.seen_news_at,
        intro_views: t(e.intro_views)
    })
}

function W(e, t) {
    return e.introShown.includes(t) || (e.intro_views[t] ? ? 0) < 3
}

function G(e, t, n) {
    let r = e.steps.map((e, t) => t).filter(e => e === t || !n.includes(e));
    return {
        n: r.indexOf(t) + 1,
        m: r.length,
        hasPrev: r[0] < t,
        live: r
    }
}

function K(e, t) {
    return D(e, t)
}
var q = () => ({
        tourId: null,
        idx: 0,
        dir: 1,
        phase: `step`,
        gen: 0,
        run: 0,
        shown: 0,
        skipped: [],
        explain: !1
    }),
    J = () => ({
        center: {
            open: !1,
            tab: `home`,
            q: ``
        },
        video: null,
        introShown: [],
        synced: !1
    }),
    Te = 0,
    Y = null,
    X = e => ({
        done: e.done,
        progress: e.progress,
        left: e.left,
        dismissed: e.dismissed,
        seen_hotspots: e.seen_hotspots,
        seen_news_at: e.seen_news_at,
        intro_views: e.intro_views
    });

function Z(e, t) {
    typeof window < `u` && window.dispatchEvent(new CustomEvent(e, {
        detail: t
    }))
}
var Q = n((e, t) => {
    let n = () => {
            Y && = (clearTimeout(Y), null);
            let e = t();
            e.userKey && xe(e.userKey, X(e))
        },
        i = () => {
            Y && clearTimeout(Y), Y = setTimeout(n, 300)
        },
        a = () => {
            let r = t(),
                i = r.tourId ? g(r.tourId) : void 0;
            if (!i) return;
            if (i.steps.some(e => _(e).length > 0) && r.shown === 0 && !r.explain) {
                t().end(`unavailable`);
                return
            }
            let {
                [i.id]: a, ...o
            } = r.progress;
            e({
                phase: `finish`,
                gen: r.gen + 1,
                done: r.done.includes(i.id) ? r.done : [...r.done, i.id],
                progress: o,
                left: null
            }), I(`guide_tour_completed`, {
                tour: i.id,
                steps: i.steps.length
            }), n()
        };
    return { ...z(),
        ...q(),
        ...J(),
        userKey: null,
        role: null,
        viewer: null,
        load: (t, n) => e({ ...q(),
            ...J(),
            ...B(t),
            userKey: t,
            role: n.role,
            viewer: n
        }),
        reset: () => {
            Y && = (clearTimeout(Y), null), e({ ...z(),
                ...q(),
                ...J(),
                userKey: null,
                role: null,
                viewer: null
            })
        },
        start: (n, i, a) => {
            let o = t(),
                s = g(n),
                c = r.getState(),
                l = K(s, E(o.viewer)),
                u = l === `role` && c.role === `employee` && !!o.role && o.role !== `employee` && !K(s, o.viewer);
            if (u && (l = null), !l && L() && (l = `modal`), !s || l) return I(`guide_tour_blocked`, {
                tour: n,
                why: l ? ? `unknown`,
                from: i
            }), !1;
            u && o.role && c.setRole(o.role);
            let d = typeof a == `number` ? Math.min(Math.max(a, 0), s.steps.length - 1) : 0;
            return e({
                tourId: s.id,
                idx: d,
                dir: 1,
                phase: `step`,
                gen: o.gen + 1,
                run: ++Te,
                shown: 0,
                skipped: [],
                explain: !1,
                left: null,
                center: { ...o.center,
                    open: !1
                },
                video: null
            }), I(`guide_tour_started`, {
                tour: s.id,
                from: i,
                role: s.role
            }), Z(`guide:tour-started`, {
                id: s.id
            }), !0
        },
        show: (n, r) => {
            let o = t(),
                s = o.tourId ? g(o.tourId) : void 0;
            if (!s) return;
            let c = s.steps.length,
                l = e => o.skipped.includes(e),
                u = n,
                d = r;
            for (; u >= 0 && u < c && l(u);) u += d;
            if (u < 0)
                for (d = 1, u = 0; u < c && l(u);) u += 1;
            if (u >= c) {
                a();
                return
            }
            e({
                idx: u,
                dir: d,
                gen: o.gen + 1,
                progress: { ...o.progress,
                    [s.id]: u
                }
            }), i()
        },
        next: () => t().show(t().idx + 1, 1),
        back: () => {
            let e = t(),
                n = e.tourId ? g(e.tourId) : void 0;
            n && G(n, e.idx, e.skipped).hasPrev && t().show(e.idx - 1, -1)
        },
        skip: n => {
            let r = t();
            !r.tourId || r.idx !== n || (e({
                skipped: r.skipped.includes(n) ? r.skipped : [...r.skipped, n]
            }), t().show(n + r.dir, r.dir))
        },
        explainAll: () => {
            let n = t();
            !n.tourId || n.phase !== `step` || (e({
                explain: !0,
                skipped: []
            }), t().show(n.idx, 1))
        },
        end: r => {
            let i = t(),
                a = i.tourId ? g(i.tourId) : void 0;
            if (!a) return;
            let o = { ...q(),
                gen: i.gen + 1
            };
            i.phase !== `finish` && (r === `unavailable` ? I(`guide_tour_unavailable`, {
                tour: a.id,
                step: i.idx
            }) : (o.left = r === `later` && i.idx === 0 ? null : {
                id: a.id,
                idx: i.idx
            }, r === `later` && !i.dismissed.includes(a.id) && (o.dismissed = [...i.dismissed, a.id]), I(`guide_tour_left`, {
                tour: a.id,
                step: i.idx,
                reason: r
            }))), e(o), n(), Z(`guide:tour-ended`, {
                id: a.id,
                reason: r
            })
        },
        noteShown: () => e(e => ({
            shown: e.shown + 1
        })),
        flush: () => n(),
        resume: () => {
            let e = t().left;
            return e ? (I(`guide_tour_resumed`, {
                tour: e.id,
                step: e.idx
            }), t().start(e.id, `resume`, e.idx)) : !1
        },
        openCenter: (n, r = `topbar`, i) => {
            t().tourId && t().end(`guide`);
            let a = t();
            e({
                center: {
                    open: !0,
                    tab: n ? ? a.center.tab,
                    q: ``
                }
            }), I(`guide_center_opened`, {
                from: r,
                view: i ? ? (typeof window > `u` ? `` : window.location.pathname),
                tab: n ? ? a.center.tab,
                role: a.role
            })
        },
        closeCenter: () => e(e => ({
            center: { ...e.center,
                open: !1,
                q: ``
            }
        })),
        setTab: t => e(e => ({
            center: { ...e.center,
                tab: t
            }
        })),
        setQuery: t => e(e => ({
            center: { ...e.center,
                q: t
            }
        })),
        openVideo: (n, r = `center`) => {
            let i = S(n);
            !i || !j(i, E(t().viewer)) || (e({
                video: n
            }), I(`guide_video_opened`, {
                video: n,
                from: r
            }))
        },
        closeVideo: () => e({
            video: null
        }),
        claimIntro: (r, i) => {
            let a = t();
            return a.introShown.includes(r) ? !0 : a.introShown.length >= 3 || !W(a, r) ? !1 : (e({
                introShown: [...a.introShown, r],
                intro_views: { ...a.intro_views,
                    [r]: (a.intro_views[r] ? ? 0) + 1
                }
            }), I(`guide_intro_shown`, {
                tour: r,
                view: i ? ? ``
            }), n(), !0)
        },
        dismissIntro: (r, i) => {
            let a = t();
            a.dismissed.includes(r) || (e({
                dismissed: [...a.dismissed, r]
            }), I(`guide_intro_dismissed`, {
                tour: r,
                view: i ? ? ``
            }), n())
        },
        dismissResume: () => {
            let r = t();
            if (!r.left) return;
            let i = r.left.id;
            e({
                left: null,
                dismissed: r.dismissed.includes(i) ? r.dismissed : [...r.dismissed, i]
            }), I(`guide_resume_dismissed`, {
                tour: i
            }), n()
        },
        seeHotspot: r => {
            let i = t();
            i.seen_hotspots.includes(r) || (e({
                seen_hotspots: [...i.seen_hotspots, r]
            }), n())
        },
        hydrate: (r, i = !0) => {
            let a = t();
            if (!a.userKey) return null;
            let o = H(r, X(a), a.tourId, {
                aLeftWins: i
            });
            return e({ ...o,
                synced: !0
            }), n(), o
        },
        markSynced: () => e({
            synced: !0
        }),
        adopt: r => {
            let i = t();
            if (!i.userKey) return;
            let a = X(i),
                o = H(r, a, i.tourId, {
                    aLeftWins: !0
                });
            U(o) !== U(a) && (e({ ...o
            }), U(o) !== U(r) && n())
        },
        markNewsSeen: r => {
            let i = t();
            i.seen_news_at && i.seen_news_at >= r || (e({
                seen_news_at: r
            }), n())
        }
    }
});

function Ee() {
    let e = Q(e => e.viewer),
        t = r(e => e.role);
    return (0, C.useMemo)(() => T(e, t), [e, t])
}
var De = /(how (do|can|to|should)|show me|where (is|do|can|are)|tour|walk me|teach me|guide|tutorial|video)/,
    Oe = new Set([`your`, `with`, `from`, `that`, `this`, `have`, `every`, `where`]),
    ke = 500;

function Ae(e) {
    let t = `${e.t} ${e.d}`.toLowerCase().replace(/[^a-z ]/g, ` `).split(/\s+/).filter(e => e.length > 3 && !Oe.has(e));
    return Array.from(new Set(t))
}

function $(e, t) {
    let n = ` ${String(e??``).slice(0,ke).toLowerCase()} `;
    if (!De.test(n)) return null;
    let r = null,
        i = 0;
    for (let e of k(t)) {
        let t = Ae(e).filter(e => n.includes(e.replace(/s$/, ``))).length;
        t > i && (i = t, r = e)
    }
    return i >= 1 ? r : null
}

function je(e, t = `api`, n) {
    return Q.getState().start(e, t, n)
}

function Me(e, t = `api`) {
    return x(S(e)) ? (Q.getState().openVideo(e, t), !0) : !1
}
var Ne = (e, t) => {
    let n = S(e);
    return x(n) && j(n, t)
};

function Pe(e) {
    return h.find(t => t.journeyTaskId === e) ? .id
}
export {
    ce as A, re as B, O as C, j as D, le as E, S as F, ie as I, ne as L, se as M, b as N, w as O, x as P, v as R, pe as S, M as T, g as V, I as _, $ as a, A as b, G as c, R as d, U as f, ye as g, ve as h, Ne as i, oe as j, k, Q as l, B as m, je as n, K as o, be as p, Pe as r, W as s, Me as t, Ee as u, he as v, de as w, me as x, E as y, _ as z
};