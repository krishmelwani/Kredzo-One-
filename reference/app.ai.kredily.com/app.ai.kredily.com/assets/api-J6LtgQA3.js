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
    M as r,
    j as i
} from "./useAuth-DkEkuI-s.js";
import {
    n as a
} from "./flags-cTElMGO7.js";
import "./flags-NQsAO1qb.js";
import {
    d as o,
    f as s,
    g as c,
    h as l,
    l as u,
    m as d,
    o as f,
    r as p,
    s as ee
} from "./schemas-0EXweDvc.js";
import {
    t as m
} from "./anchors-4hyAoLnb.js";
var te = p(m),
    ne = s({
        anchor: c([te, f(te).min(1)]).optional(),
        to: l().startsWith(`/`).optional(),
        search: d(l(), l()).optional(),
        t: l().min(1),
        b: l().min(1),
        act: u(`click`).optional(),
        place: p([`bottom`, `right`, `left`, `top`]).optional(),
        pad: o().optional(),
        kai: l().optional(),
        required: ee().optional(),
        ifMissing: s({
            t: l().min(1),
            b: l().min(1),
            kai: l().optional()
        }).optional(),
        say: l().optional(),
        cam: c([u(`wide`), s({
            zoom: o()
        })]).optional()
    });
s({
    id: l().min(1),
    role: p([`admin`, `manager`, `employee`]),
    group: p([`start`, `setup`, `daily`]),
    route: l().startsWith(`/`),
    requires: c([l(), f(l()).min(1)]).optional(),
    cap: l().optional(),
    mins: l(),
    t: l().min(1),
    d: l(),
    doneT: l(),
    doneB: l(),
    next: l().optional(),
    video: l().optional(),
    journeyTaskId: o().int().positive().optional(),
    steps: f(ne).min(1).max(6)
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
    }, {
        id: `pms-tour`,
        role: `admin`,
        group: `daily`,
        route: `/pms`,
        requires: `pms.v2`,
        mins: `1 min`,
        t: `Run performance reviews`,
        d: `Where review cycles, goals and calibration live in Performance management.`,
        doneT: `You know your way around Performance`,
        doneB: `Start a cycle from New cycle, and watch the full tour film for every role.`,
        video: `v-film-performance`,
        steps: [{
            to: `/pms`,
            search: {
                tab: `tower`
            },
            anchor: `pms.tabs`,
            place: `bottom`,
            t: `Everything is under these tabs`,
            b: `Control Tower, Cycles, Goals & KRAs, Calibration and more. Tabs your settings do not turn on are hidden.`
        }, {
            to: `/pms`,
            search: {
                tab: `tower`
            },
            anchor: `pms.newCycle`,
            place: `bottom`,
            t: `Start a review cycle`,
            b: `New cycle takes you to Cycles and opens the form to create one.`
        }, {
            to: `/pms`,
            search: {
                tab: `cycles`
            },
            anchor: `pms.screen`,
            place: `top`,
            t: `Cycles`,
            b: `Your review cycles are created and tracked on this tab.`
        }]
    }, {
        id: `hiring-tour`,
        role: `admin`,
        group: `daily`,
        route: `/hiring`,
        requires: `hiring.v2`,
        mins: `1 min`,
        t: `Find your way around Hiring OS`,
        d: `Jobs, candidates and the hiring pipeline, from one workspace.`,
        doneT: `You know your way around Hiring OS`,
        doneB: `Open a job to see its candidates, and watch the full tour film for the whole flow.`,
        video: `v-film-hiring-os`,
        steps: [{
            to: `/hiring/admin/overview`,
            anchor: `hiring.header`,
            place: `bottom`,
            t: `Your hiring workspace`,
            b: `Kai Search, Export and New Job are always at the top.`
        }, {
            to: `/hiring/admin/overview`,
            anchor: `hiring.sections`,
            place: `bottom`,
            t: `Six sections`,
            b: `Hub, Recruitment, Pipeline, Outreach, Insights and Settings. Each has its own tabs underneath.`
        }, {
            to: `/hiring/admin/overview`,
            anchor: `hiring.newJob`,
            place: `bottom`,
            t: `Start from a job`,
            b: `New Job takes you to Jobs, where you open a requisition. Candidates and interviews hang off each job.`
        }, {
            to: `/hiring/admin/pipeline`,
            anchor: `hiring.screen`,
            place: `top`,
            t: `Move candidates along`,
            b: `The pipeline shows where every candidate stands.`
        }]
    }, {
        id: `exit-tour`,
        role: `admin`,
        group: `daily`,
        route: `/exit`,
        requires: `exit.v2`,
        mins: `1 min`,
        t: `Manage exits end to end`,
        d: `Resignations, terminations and full-and-final in E-Exit.`,
        doneT: `You know your way around E-Exit`,
        doneB: `Open Approvals to act on what is waiting, and watch the full tour film for the whole offboarding.`,
        video: `v-film-exit`,
        steps: [{
            to: `/exit`,
            anchor: `exit.header`,
            place: `bottom`,
            t: `E-Exit`,
            b: `Resignations, terminations and full-and-final offboarding, in one place.`
        }, {
            to: `/exit`,
            anchor: `exit.tabs`,
            place: `bottom`,
            t: `Seven tabs`,
            b: `Command Center, Approvals, Termination, Logs, Interviews, Analytics and Settings.`
        }, {
            to: `/exit`,
            anchor: `exit.tiles`,
            place: `top`,
            t: `What needs you today`,
            b: `Active exits, approvals waiting, blocked clearances, overdue tasks and full-and-final, at a glance.`
        }]
    }, {
        id: `timesheet-tour`,
        role: `admin`,
        group: `daily`,
        route: `/timesheet`,
        mins: `1 min`,
        t: `Get around Timesheet`,
        d: `Tracking, approvals, projects and finance in Timesheet.`,
        doneT: `You know your way around Timesheet`,
        doneB: `Open Approvals to clear what is waiting, and watch the full tour film for every role.`,
        video: `v-film-timesheet`,
        steps: [{
            to: `/timesheet/admin`,
            anchor: `timesheet.header`,
            required: !0,
            place: `bottom`,
            t: `Timesheet`,
            b: `Hours logged against projects and tasks, for your whole company.`
        }, {
            to: `/timesheet/admin`,
            anchor: `timesheet.tabs`,
            place: `bottom`,
            t: `Seven tabs`,
            b: `Dashboard, Time Tracker, Approvals, Workspace, Finance, Reports and Settings.`
        }, {
            to: `/timesheet/admin`,
            anchor: `timesheet.screen`,
            place: `top`,
            t: `Your dashboard`,
            b: `Pending approvals wait here. Review all takes you straight to the Approvals queue.`
        }]
    }],
    g = e => h.find(t => t.id === e);

function re(e) {
    return e.anchor ? Array.isArray(e.anchor) ? e.anchor : [e.anchor] : []
}

function ie(e, t) {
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

function ae(e) {
    if (!e) return null;
    let t = e.search ? Object.keys(e.search).sort().map(t => `${t}=${e.search[t]}`).join(`&`) : ``;
    return t ? `${e.to}?${t}` : e.to
}

function oe(e, t, n) {
    return t === e.to ? Object.entries(e.search ? ? {}).every(([e, t]) => String(n ? .[e] ? ? ``) === t) : !1
}

function se(e) {
    return e.requires ? Array.isArray(e.requires) ? e.requires : [e.requires] : []
}

function _(e, t) {
    return e === `admin` ? t === `admin` || t === `ceo` : e === t
}
var v = p([`admin`, `manager`, `employee`, `all`]);
s({
    id: l().min(1),
    n: o().int().positive(),
    role: v,
    section: l().min(1).optional(),
    where: s({
        route: l().startsWith(`/`),
        tabs: f(l().min(1)).min(1).optional(),
        panels: f(l().min(1)).min(1).optional()
    }).optional(),
    dur: l().optional(),
    t: l().min(1),
    d: l(),
    tours: f(l()).optional(),
    src: l().url().nullable(),
    youtubeId: l().regex(/^[\w-]{6,20}$/).nullable(),
    poster: l().optional(),
    chapters: f(s({
        at: o().min(0),
        t: l()
    })).optional()
}), s({
    id: l().min(1),
    route: l().startsWith(`/`),
    role: v,
    anchor: p(m),
    tour: l().optional(),
    requires: l().optional(),
    t: l().min(1),
    b: l().min(1)
}), s({
    id: l().min(1),
    date: l().regex(/^\d{4}-\d{2}-\d{2}$/),
    tag: p([`New`, `Improved`]),
    t: l().min(1),
    b: l().min(1),
    try: c([s({
        tour: l()
    }), s({
        go: l().startsWith(`/`)
    }), s({
        center: p([`home`, `tours`, `videos`, `news`])
    })]),
    role: v
}), s({
    ic: l(),
    t: l().min(1),
    b: l().min(1),
    cta: l().min(1),
    go: l().startsWith(`/`),
    tour: l().optional(),
    video: l().optional()
});
var ce = [`Watch now`, `Performance management, step by step`, `Kai, the AI agent`, `Hire and onboard`, `Attendance, leave and timesheets`, `Payroll, compliance and expenses`, `Learning, culture and insights`],
    y = [{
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
        section: `Attendance, leave and timesheets`,
        where: {
            route: `/attendance`
        },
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
        section: `Payroll, compliance and expenses`,
        where: {
            route: `/payroll`
        },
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
        section: `Payroll, compliance and expenses`,
        where: {
            route: `/payroll`
        },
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
        section: `Payroll, compliance and expenses`,
        where: {
            route: `/statutory`
        },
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
        section: `Payroll, compliance and expenses`,
        where: {
            route: `/expense`
        },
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
        section: `Hire and onboard`,
        where: {
            route: `/hiring`
        },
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
        section: `Hire and onboard`,
        where: {
            route: `/exit`
        },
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
        section: `Attendance, leave and timesheets`,
        where: {
            route: `/timesheet`
        },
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
        section: `Performance management, step by step`,
        where: {
            route: `/pms`
        },
        dur: `9:25`,
        t: `Performance management full tour`,
        d: `One annual review, from setup and goals to calibration, increments and sign-off.`,
        src: null,
        youtubeId: `phhARj4WfbQ`,
        poster: `https://i.ytimg.com/vi/phhARj4WfbQ/hqdefault.jpg`
    }, {
        id: `v-yt-kai-onboarding-ov`,
        n: 17,
        role: `admin`,
        section: `Kai, the AI agent`,
        dur: `1:17`,
        t: `Kai AI sets up your company from one spreadsheet`,
        d: `Kai, Kredily's AI agent, sets up a brand-new company from one master sheet: departments, offices, people and salaries. You confirm each step, and nothing is saved until you approve.`,
        src: null,
        youtubeId: `61L-vLAj4Lk`,
        poster: `https://i.ytimg.com/vi/61L-vLAj4Lk/hqdefault.jpg`
    }, {
        id: `v-yt-kaihub-ov`,
        n: 19,
        role: `admin`,
        section: `Kai, the AI agent`,
        dur: `1:26`,
        t: `Kai Hub: steer how AI works across your company`,
        d: `One place to decide how AI works across your company, module by module.`,
        where: {
            route: `/kaihub`
        },
        src: null,
        youtubeId: `Wz-KCru389s`,
        poster: `https://i.ytimg.com/vi/Wz-KCru389s/hqdefault.jpg`
    }, {
        id: `v-yt-kai-onboarding-demo`,
        n: 20,
        role: `admin`,
        section: `Kai, the AI agent`,
        dur: `5:53`,
        t: `Kai AI full demo: empty company to payroll-ready`,
        d: `Kai, Kredily's AI agent, sets up a brand-new company from one spreadsheet: its structure, its people and their salaries. You check each part, and nothing is saved until you say so.`,
        src: null,
        youtubeId: `_zfUfaywxVs`,
        poster: `https://i.ytimg.com/vi/_zfUfaywxVs/hqdefault.jpg`
    }, {
        id: `v-yt-kai-payroll-setup-demo`,
        n: 21,
        role: `admin`,
        tours: [`salary-structure`],
        section: `Kai, the AI agent`,
        dur: `5:15`,
        t: `Kai AI payroll setup full demo: salaries in plain English`,
        d: `A company has just joined Kredily and never run payroll. Kai sets up salary structures, PF and professional tax, and you approve before anything is saved.`,
        src: null,
        youtubeId: `8ZNvv0k2ys4`,
        poster: `https://i.ytimg.com/vi/8ZNvv0k2ys4/hqdefault.jpg`
    }, {
        id: `v-yt-assets-ov`,
        n: 22,
        role: `admin`,
        section: `Hire and onboard`,
        dur: `1:34`,
        t: `Asset management: issue, track and recover devices`,
        d: `Laptops, monitors, phones and headsets. How Kredily keeps track of company assets.`,
        where: {
            route: `/assets`
        },
        src: null,
        youtubeId: `8r22B5V6Oks`,
        poster: `https://i.ytimg.com/vi/8r22B5V6Oks/hqdefault.jpg`
    }, {
        id: `v-yt-exit-overview`,
        n: 23,
        role: `admin`,
        section: `Hire and onboard`,
        dur: `2:22`,
        t: `E-Exit: resignation to full and final settlement`,
        d: `How a resignation moves through approval, clearance and full and final settlement.`,
        where: {
            route: `/exit`
        },
        src: null,
        youtubeId: `HltQ5BuU4lo`,
        poster: `https://i.ytimg.com/vi/HltQ5BuU4lo/hqdefault.jpg`
    }, {
        id: `v-yt-hiring-ov`,
        n: 24,
        role: `admin`,
        section: `Hire and onboard`,
        dur: `2:08`,
        t: `Hiring: from requisition to offer in one place`,
        d: `Open roles, applicants, interviews and offers, from the recruiter's seat.`,
        where: {
            route: `/hiring`
        },
        src: null,
        youtubeId: `LKvb5ktLLq8`,
        poster: `https://i.ytimg.com/vi/LKvb5ktLLq8/hqdefault.jpg`
    }, {
        id: `v-yt-idstudio-ov`,
        n: 25,
        role: `admin`,
        section: `Hire and onboard`,
        dur: `1:51`,
        t: `Employee ID cards and visiting cards`,
        d: `Design employee ID cards and visiting cards, check them, and roll them out from the admin's seat.`,
        where: {
            route: `/idstudio`
        },
        src: null,
        youtubeId: `UJjGFiErXdo`,
        poster: `https://i.ytimg.com/vi/UJjGFiErXdo/hqdefault.jpg`
    }, {
        id: `v-yt-letters-ov`,
        n: 26,
        role: `admin`,
        section: `Hire and onboard`,
        dur: `1:50`,
        t: `HR letters from templates, previewed every time`,
        d: `Offer letters, confirmations, address proofs. How Kredily writes employee letters, from the admin's seat.`,
        where: {
            route: `/letters`
        },
        src: null,
        youtubeId: `tLFywPWwaWA`,
        poster: `https://i.ytimg.com/vi/tLFywPWwaWA/hqdefault.jpg`
    }, {
        id: `v-yt-onboarding-ov`,
        n: 27,
        role: `admin`,
        section: `Hire and onboard`,
        dur: `1:22`,
        t: `Employee onboarding: documents, review and templates`,
        d: `A selfie, PAN, bank details and personal details. HR follows each joiner through onboarding.`,
        where: {
            route: `/onboarding`
        },
        src: null,
        youtubeId: `470LlLd1BFc`,
        poster: `https://i.ytimg.com/vi/470LlLd1BFc/hqdefault.jpg`
    }, {
        id: `v-yt-people-ov`,
        n: 28,
        role: `all`,
        section: `Hire and onboard`,
        dur: `1:44`,
        t: `Employee directory, org chart and lifecycle`,
        d: `Everyone who works for you in one directory: who they are, who they report to, and where they are in their time with you.`,
        where: {
            route: `/directory`
        },
        src: null,
        youtubeId: `vrRAk9-VO-4`,
        poster: `https://i.ytimg.com/vi/vrRAk9-VO-4/hqdefault.jpg`
    }, {
        id: `v-yt-people-demo`,
        n: 29,
        role: `all`,
        section: `Hire and onboard`,
        dur: `6:19`,
        t: `People full demo: admin, employee, manager and exit`,
        d: `Everyone who works for you, from the day they accept an offer to the day they leave. Seen as the HR admin, an employee and a manager, following a resignation all the way to full and final settlement.`,
        where: {
            route: `/directory`
        },
        src: null,
        youtubeId: `Q_KIj8ka9Bc`,
        poster: `https://i.ytimg.com/vi/Q_KIj8ka9Bc/hqdefault.jpg`
    }, {
        id: `v-yt-holidays-ov`,
        n: 31,
        role: `all`,
        section: `Attendance, leave and timesheets`,
        dur: `1:30`,
        t: `Holiday calendar for every office`,
        d: `Plan the year's holidays for every office, in one place.`,
        where: {
            route: `/holiday`
        },
        src: null,
        youtubeId: `zmzgCrC8xZ4`,
        poster: `https://i.ytimg.com/vi/zmzgCrC8xZ4/hqdefault.jpg`
    }, {
        id: `v-yt-leave-ov`,
        n: 32,
        role: `all`,
        section: `Attendance, leave and timesheets`,
        dur: `1:41`,
        t: `Leave management: requests, rules and balances`,
        d: `Every leave request in one place, with the rules and the balances behind it.`,
        where: {
            route: `/leave`
        },
        src: null,
        youtubeId: `7Ksq4Jcn8Wk`,
        poster: `https://i.ytimg.com/vi/7Ksq4Jcn8Wk/hqdefault.jpg`
    }, {
        id: `v-yt-attendance-demo`,
        n: 33,
        role: `all`,
        section: `Attendance, leave and timesheets`,
        dur: `6:05`,
        t: `Attendance full demo: HR, employee and manager`,
        d: `A full tour of Attendance as HR, as an employee, and as a manager who approves a correction, with an agent that shows its reasoning at every step. The agent recommends; people decide.`,
        where: {
            route: `/attendance`
        },
        src: null,
        youtubeId: `I5yO3Dlk6Og`,
        poster: `https://i.ytimg.com/vi/I5yO3Dlk6Og/hqdefault.jpg`
    }, {
        id: `v-yt-leave-demo`,
        n: 34,
        role: `all`,
        section: `Attendance, leave and timesheets`,
        dur: `5:15`,
        t: `Leave full demo: apply, approve and set the rules`,
        d: `Leave seen the way three people use it: the employee who asks for time off, the manager who approves it, and HR, who sets the rules behind it.`,
        where: {
            route: `/leave`
        },
        src: null,
        youtubeId: `w20rst2_Q5U`,
        poster: `https://i.ytimg.com/vi/w20rst2_Q5U/hqdefault.jpg`
    }, {
        id: `v-yt-timesheet-demo`,
        n: 35,
        role: `all`,
        section: `Attendance, leave and timesheets`,
        dur: `2:52`,
        t: `Timesheet: log, approve and bill client hours`,
        d: `Your team's hours are your revenue. How Kredily tracks them, from the first log to a paid invoice.`,
        where: {
            route: `/timesheet`
        },
        src: null,
        youtubeId: `xYdwFuc18Ek`,
        poster: `https://i.ytimg.com/vi/xYdwFuc18Ek/hqdefault.jpg`
    }, {
        id: `v-yt-insurance-ov`,
        n: 38,
        role: `all`,
        section: `Payroll, compliance and expenses`,
        dur: `1:32`,
        t: `Group health insurance: policy, benefits and roster`,
        d: `Your company's group health policy, and everyone it covers.`,
        where: {
            route: `/insurance`
        },
        src: null,
        youtubeId: `QS_6efHYOf0`,
        poster: `https://i.ytimg.com/vi/QS_6efHYOf0/hqdefault.jpg`
    }, {
        id: `v-yt-loans-ov`,
        n: 39,
        role: `all`,
        section: `Payroll, compliance and expenses`,
        dur: `1:31`,
        t: `Employee loans and salary advances`,
        d: `Salary advances and employee loans, with the agreements, schedules and ledger in one place.`,
        where: {
            route: `/loans`
        },
        src: null,
        youtubeId: `iC91w2351k4`,
        poster: `https://i.ytimg.com/vi/iC91w2351k4/hqdefault.jpg`
    }, {
        id: `v-yt-compliance-demo`,
        n: 41,
        role: `admin`,
        section: `Payroll, compliance and expenses`,
        dur: `5:19`,
        t: `Compliance full demo: PF, ESI, PT, TDS and Form 16`,
        d: `PF, ESI, professional tax and TDS each come with their own rules, forms and due dates. How the HR admin keeps up with all of them, and what an employee sees on their side.`,
        where: {
            route: `/statutory`
        },
        src: null,
        youtubeId: `9vF4aY3-MTA`,
        poster: `https://i.ytimg.com/vi/9vF4aY3-MTA/hqdefault.jpg`
    }, {
        id: `v-yt-expense-demo`,
        n: 42,
        role: `all`,
        section: `Payroll, compliance and expenses`,
        dur: `5:31`,
        t: `Expense full demo: file, approve and sign off a claim`,
        d: `Expense seen the way three people use it: the employee who files a claim, the manager who approves it, and the admin who signs it off.`,
        where: {
            route: `/expense`
        },
        src: null,
        youtubeId: `jZmDalhZFnU`,
        poster: `https://i.ytimg.com/vi/jZmDalhZFnU/hqdefault.jpg`
    }, {
        id: `v-yt-learn-ov`,
        n: 43,
        role: `all`,
        section: `Learning, culture and insights`,
        dur: `2:02`,
        t: `Learn: training your people actually finish`,
        d: `One cockpit for courses, journeys, skills, and who is falling behind.`,
        where: {
            route: `/learn`
        },
        src: null,
        youtubeId: `70cmpz5HD_s`,
        poster: `https://i.ytimg.com/vi/70cmpz5HD_s/hqdefault.jpg`
    }, {
        id: `v-yt-peoplexp-ov`,
        n: 44,
        role: `all`,
        section: `Learning, culture and insights`,
        dur: `1:52`,
        t: `PeopleXP: recognition, pulse and culture`,
        d: `Thank-yous, culture values, and how the team is feeling, made visible.`,
        where: {
            route: `/peoplexp`
        },
        src: null,
        youtubeId: `xG9B9BVHGes`,
        poster: `https://i.ytimg.com/vi/xG9B9BVHGes/hqdefault.jpg`
    }, {
        id: `v-yt-reports-ov`,
        n: 45,
        role: `admin`,
        section: `Learning, culture and insights`,
        dur: `1:31`,
        t: `HR, payroll and statutory reports`,
        d: `Every statutory and operational export, in one place, or just ask in plain English.`,
        where: {
            route: `/reports`
        },
        src: null,
        youtubeId: `tT3KPtwr8K4`,
        poster: `https://i.ytimg.com/vi/tT3KPtwr8K4/hqdefault.jpg`
    }, {
        id: `v-yt-wi-ov`,
        n: 46,
        role: `admin`,
        section: `Learning, culture and insights`,
        dur: `1:26`,
        t: `Workforce Intelligence: HR analytics with an AI copilot`,
        d: `One cockpit for everything your people data can tell you.`,
        where: {
            route: `/wi`
        },
        src: null,
        youtubeId: `MLUFTXygTH8`,
        poster: `https://i.ytimg.com/vi/MLUFTXygTH8/hqdefault.jpg`
    }, {
        id: `v-yt-pms-01`,
        n: 47,
        role: `admin`,
        section: `Performance management, step by step`,
        dur: `0:31`,
        t: `Configure performance management: presets and what to switch on`,
        d: `Choose Simple appraisal, Standard or Full, then turn each capability on or off. Anything you switch off disappears for everyone.`,
        where: {
            route: `/pms`,
            tabs: [`config`]
        },
        src: null,
        youtubeId: `1vOxwvszXZQ`,
        poster: `https://i.ytimg.com/vi/1vOxwvszXZQ/hqdefault.jpg`
    }, {
        id: `v-yt-pms-02`,
        n: 48,
        role: `all`,
        section: `Performance management, step by step`,
        dur: `0:51`,
        t: `Launch a review cycle: stages, weights and who is reviewed`,
        d: `Name the cycle, set the stages and dates, the section weights and who is eligible, then launch it.`,
        where: {
            route: `/pms`,
            tabs: [`cycles`]
        },
        src: null,
        youtubeId: `I0kB9JFkOsI`,
        poster: `https://i.ytimg.com/vi/I0kB9JFkOsI/hqdefault.jpg`
    }, {
        id: `v-yt-pms-03`,
        n: 49,
        role: `all`,
        section: `Performance management, step by step`,
        dur: `0:33`,
        t: `Goals and OKRs: weighted goals aligned to team objectives`,
        d: `Employees add goals with a target, a weight and the team objective each one supports, and check in on progress.`,
        where: {
            route: `/pms`,
            tabs: [`goals`]
        },
        src: null,
        youtubeId: `SRH41MSWYDU`,
        poster: `https://i.ytimg.com/vi/SRH41MSWYDU/hqdefault.jpg`
    }, {
        id: `v-yt-pms-04`,
        n: 50,
        role: `all`,
        section: `Performance management, step by step`,
        dur: `0:35`,
        t: `Self-review drafted from the employee's own evidence`,
        d: `The self-review opens pre-filled from goals, check-ins and feedback. The employee edits, rates and submits.`,
        where: {
            route: `/pms`,
            tabs: [`perf`, `reviews`],
            panels: [`employee`]
        },
        src: null,
        youtubeId: `Ua-FcJt9f1I`,
        poster: `https://i.ytimg.com/vi/Ua-FcJt9f1I/hqdefault.jpg`
    }, {
        id: `v-yt-pms-05`,
        n: 51,
        role: `all`,
        section: `Performance management, step by step`,
        dur: `0:38`,
        t: `Peer and 360 feedback, with raters approved by the manager`,
        d: `Nominate peers, get them approved, and give feedback any time, tied to a competency.`,
        where: {
            route: `/pms`,
            tabs: [`feedback`]
        },
        src: null,
        youtubeId: `783lz8tM8RE`,
        poster: `https://i.ytimg.com/vi/783lz8tM8RE/hqdefault.jpg`
    }, {
        id: `v-yt-pms-06`,
        n: 52,
        role: `all`,
        section: `Performance management, step by step`,
        dur: `0:25`,
        t: `Manager cockpit: reviews waiting, overdue 1:1s and goals at risk`,
        d: `Everything a manager needs to act on this week, with one-click nudges.`,
        where: {
            route: `/pms`,
            tabs: [`cockpit`]
        },
        src: null,
        youtubeId: `3SeiGjVWRVU`,
        poster: `https://i.ytimg.com/vi/3SeiGjVWRVU/hqdefault.jpg`
    }, {
        id: `v-yt-pms-07`,
        n: 53,
        role: `all`,
        section: `Performance management, step by step`,
        dur: `0:35`,
        t: `Manager review: rate with the evidence beside you`,
        d: `The manager rates each section on the cycle's scale, records potential and writes the summary.`,
        where: {
            route: `/pms`,
            tabs: [`reviews`, `team`],
            panels: [`manager`]
        },
        src: null,
        youtubeId: `KTPnvqXfb_U`,
        poster: `https://i.ytimg.com/vi/KTPnvqXfb_U/hqdefault.jpg`
    }, {
        id: `v-yt-pms-08`,
        n: 54,
        role: `all`,
        section: `Performance management, step by step`,
        dur: `0:25`,
        t: `Second-level review by the manager's manager`,
        d: `The department head approves the manager's review or adjusts the rating, with a required comment.`,
        where: {
            route: `/pms`,
            tabs: [`reviews`],
            panels: [`manager`]
        },
        src: null,
        youtubeId: `NntS8YgwfGo`,
        poster: `https://i.ytimg.com/vi/NntS8YgwfGo/hqdefault.jpg`
    }, {
        id: `v-yt-pms-09`,
        n: 55,
        role: `admin`,
        section: `Performance management, step by step`,
        dur: `0:24`,
        t: `Control Tower: track every review cycle in one place`,
        d: `HR sees completion by stage and department, and reminds every laggard at once.`,
        where: {
            route: `/pms`,
            tabs: [`tower`]
        },
        src: null,
        youtubeId: `bSAGdXT7Zv0`,
        poster: `https://i.ytimg.com/vi/bSAGdXT7Zv0/hqdefault.jpg`
    }, {
        id: `v-yt-pms-10`,
        n: 56,
        role: `all`,
        section: `Performance management, step by step`,
        dur: `0:25`,
        t: `Calibration: compare ratings and move people on the 9-box`,
        d: `See the rating distribution against the guidance curve and move people with a recorded reason.`,
        where: {
            route: `/pms`,
            tabs: [`calib`]
        },
        src: null,
        youtubeId: `zfv2Cc-DpbQ`,
        poster: `https://i.ytimg.com/vi/zfv2Cc-DpbQ/hqdefault.jpg`
    }, {
        id: `v-yt-pms-11`,
        n: 57,
        role: `admin`,
        section: `Performance management, step by step`,
        dur: `0:28`,
        t: `Talent and succession: 9-box, critical roles and successors`,
        d: `Turn ratings into a talent view, open anyone's evidence pack and tag successors for critical roles.`,
        where: {
            route: `/pms`,
            tabs: [`talent`]
        },
        src: null,
        youtubeId: `V4LfqZ-xCmw`,
        poster: `https://i.ytimg.com/vi/V4LfqZ-xCmw/hqdefault.jpg`
    }, {
        id: `v-yt-pms-12`,
        n: 58,
        role: `admin`,
        section: `Performance management, step by step`,
        dur: `0:24`,
        t: `Compensation bands: ratings into increment guidance`,
        d: `Map each rating to an increment and bonus range, and push it to Payroll.`,
        where: {
            route: `/pms`,
            tabs: [`comp`]
        },
        src: null,
        youtubeId: `vH_CnUP76Qs`,
        poster: `https://i.ytimg.com/vi/vH_CnUP76Qs/hqdefault.jpg`
    }, {
        id: `v-yt-pms-13`,
        n: 59,
        role: `all`,
        section: `Performance management, step by step`,
        dur: `0:33`,
        t: `Lock ratings and send increment letters`,
        d: `Once calibration locks the ratings, Payroll's increment letter picks them up and the letters go out.`,
        where: {
            route: `/pms`,
            tabs: [`cycles`]
        },
        src: null,
        youtubeId: `1zdERF3fzo0`,
        poster: `https://i.ytimg.com/vi/1zdERF3fzo0/hqdefault.jpg`
    }, {
        id: `v-yt-pms-14`,
        n: 60,
        role: `all`,
        section: `Performance management, step by step`,
        dur: `0:21`,
        t: `Growth plans: confidential, measurable improvement plans`,
        d: `The manager opens a growth plan with goals and dates, visible only to the employee and the people who need it.`,
        where: {
            route: `/pms`,
            tabs: [`pip`]
        },
        src: null,
        youtubeId: `paHc-fraq2U`,
        poster: `https://i.ytimg.com/vi/paHc-fraq2U/hqdefault.jpg`
    }, {
        id: `v-yt-pms-15`,
        n: 61,
        role: `all`,
        section: `Performance management, step by step`,
        dur: `0:24`,
        t: `1:1s and career profiles`,
        d: `Schedule one-on-ones with a shared agenda, and keep a career profile the manager can see.`,
        where: {
            route: `/pms`,
            tabs: [`oneonone`, `career`]
        },
        src: null,
        youtubeId: `Nn7R3VaAnus`,
        poster: `https://i.ytimg.com/vi/Nn7R3VaAnus/hqdefault.jpg`
    }, {
        id: `v-yt-pms-16`,
        n: 62,
        role: `admin`,
        section: `Performance management, step by step`,
        dur: `0:27`,
        t: `Performance analytics: distribution, fairness and departments`,
        d: `Rating distribution against the curve, leniency by manager, and department averages side by side.`,
        where: {
            route: `/pms`,
            tabs: [`analytics`]
        },
        src: null,
        youtubeId: `QnhW_ss8gXI`,
        poster: `https://i.ytimg.com/vi/QnhW_ss8gXI/hqdefault.jpg`
    }, {
        id: `v-yt-pms-17`,
        n: 63,
        role: `admin`,
        section: `Performance management, step by step`,
        dur: `0:23`,
        t: `Trust and Audit: every change logged with who, when and why`,
        d: `A permanent audit trail of overrides, reopens, calibration moves and AI-assisted drafts.`,
        where: {
            route: `/pms`,
            tabs: [`audit`]
        },
        src: null,
        youtubeId: `9fbCcStqsJM`,
        poster: `https://i.ytimg.com/vi/9fbCcStqsJM/hqdefault.jpg`
    }, {
        id: `v-yt-pms-18`,
        n: 64,
        role: `all`,
        section: `Performance management, step by step`,
        dur: `0:32`,
        t: `Sign-off: employees see and acknowledge their final rating`,
        d: `The employee sees the released rating, can acknowledge it or disagree in writing, and the cycle closes.`,
        where: {
            route: `/pms`,
            tabs: [`cycles`]
        },
        src: null,
        youtubeId: `034ar4kLdIs`,
        poster: `https://i.ytimg.com/vi/034ar4kLdIs/hqdefault.jpg`
    }],
    le = [{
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
    ue = [{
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
    de = {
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

function b(e) {
    return !!e && (!!e.src || !!e.youtubeId)
}
var x = e => e ? y.find(t => t.id === e) : void 0,
    S = e(t(), 1);

function C(e) {
    return {
        role: e.role,
        capabilities: e.capabilities ? ? null,
        isAttendanceAdmin: e.isAttendanceAdmin,
        isLeaveAdmin: e.isLeaveAdmin
    }
}

function w(e, t) {
    return !e || t !== `employee` || e.role === `employee` ? e : {
        role: `employee`,
        capabilities: {},
        isAttendanceAdmin: !1,
        isLeaveAdmin: !1
    }
}

function fe(e) {
    let t = i(e => e.role),
        n = e ? .role,
        r = e ? .capabilities,
        a = e ? .isAttendanceAdmin,
        o = e ? .isLeaveAdmin;
    return (0, S.useMemo)(() => n ? w(C({
        role: n,
        capabilities: r,
        isAttendanceAdmin: a,
        isLeaveAdmin: o
    }), t) : null, [n, r, a, o, t])
}

function T(e) {
    return w(e, i.getState().role)
}

function pe(e, t) {
    return e ? e === `attendanceAdmin` ? !!t.isAttendanceAdmin : e === `leaveAdmin` ? !!t.isLeaveAdmin : !!t.capabilities ? .[e] : !0
}

function E(e, t) {
    return e ? a(`guide.v1`) ? !t || !_(e.role, t.role) ? `role` : se(e).some(e => !a(e)) ? `requires` : pe(e.cap, t) ? null : `cap` : `flag_off` : `unknown`
}
var D = (e, t) => E(e, t) === null;

function O(e) {
    return h.filter(t => D(t, e))
}

function k(e, t, n) {
    return !t || e !== `all` && !_(e, t.role) ? !1 : n ? D(g(n), t) : !0
}

function A(e, t) {
    return e.tours ? .length ? e.tours.some(n => k(e.role, t, n)) : k(e.role, t)
}

function j(e, t) {
    let n = e.split(/[?#]/)[0];
    return n === t || n.startsWith(t.endsWith(`/`) ? t : `${t}/`)
}

function me(e, t) {
    return O(t).filter(t => j(e, t.route))
}
var he = {
    dashboard: `the dashboard`,
    attendance: `Attendance`,
    leave: `Leave`,
    payroll: `Payroll`,
    onboarding: `Onboarding`,
    directory: `the Directory`,
    expense: `Expenses`,
    letters: `Letters`,
    assets: `Assets`,
    pms: `Performance`,
    hiring: `Hiring OS`,
    exit: `E-Exit`,
    timesheet: `Timesheet`
};

function ge(e) {
    return he[e.replace(/^\/+/, ``).split(/[?#/]/)[0] ? ? ``] ? ? null
}

function _e(e) {
    if (!e) return !1;
    let t = i.getState().role;
    return t === e.role ? !0 : e.role === `ceo` && t === `admin` || e.role === `admin` && t === `ceo`
}
var M = 200,
    N = [],
    P = null;

function ve(e) {
    P = e
}

function F(e, t = {}) {
    let n = {
        ev: e,
        data: t,
        t: Date.now()
    };
    if (N.push(n), P) try {
        P(n)
    } catch {}
    N.length > M && N.splice(0, N.length - M)
}
var ye = `[role="dialog"][data-state="open"], [role="dialog"][aria-modal="true"]:not([data-state="closed"]):not([aria-hidden="true"])`,
    be = `[data-radix-popper-content-wrapper]`,
    xe = `data-guide-surface`;

function I() {
    return typeof document > `u` ? !1 : Array.from(document.querySelectorAll(ye)).some(e => !e.closest(be) && !e.closest(`[data-guide-surface]`) && (typeof e.checkVisibility == `function` ? e.checkVisibility() : !0))
}

function Se(e) {
    return (0, S.useSyncExternalStore)((0, S.useCallback)(t => {
        if (!e || typeof document > `u`) return () => {};
        let n = new MutationObserver(t);
        return n.observe(document.body, {
            childList: !0,
            subtree: !0,
            attributes: !0,
            attributeFilter: [`role`, `aria-modal`, `data-state`, `aria-hidden`]
        }), () => n.disconnect()
    }, [e]), (0, S.useCallback)(() => e ? I() : !1, [e]), () => !1)
}
var L = s({
        done: f(l()),
        progress: d(l(), o().int().min(0)),
        left: s({
            id: l(),
            idx: o().int().min(0)
        }).nullable(),
        dismissed: f(l()),
        seen_hotspots: f(l()),
        seen_news_at: l().nullable(),
        intro_views: d(l(), o().int().min(0)).default({})
    }),
    R = () => ({
        done: [],
        progress: {},
        left: null,
        dismissed: [],
        seen_hotspots: [],
        seen_news_at: null,
        intro_views: {}
    });

function Ce(e, t = globalThis.location ? .host ? ? ``) {
    return `guide:v1:${t}:${e}`
}

function z(e) {
    return Ee(e)
}

function we(e, t) {
    De(e, t)
}
var B = (e, t) => Array.from(new Set([...e, ...t]));

function V(e, t, n = null, r = {}) {
    let i = { ...t.progress,
        ...e.progress
    };
    n && t.progress[n] !== void 0 && (i[n] = t.progress[n]);
    let a = B(e.done, t.done);
    for (let e of a) e !== n && delete i[e];
    let o = n ? null : r.aLeftWins ? e.left : e.left ? ? t.left;
    return {
        done: a,
        progress: i,
        left: o && a.includes(o.id) ? null : o,
        dismissed: B(e.dismissed, t.dismissed),
        seen_hotspots: B(e.seen_hotspots, t.seen_hotspots),
        seen_news_at: [e.seen_news_at, t.seen_news_at].filter(e => !!e).sort().pop() ? ? null,
        intro_views: Te(e.intro_views, t.intro_views)
    }
}

function Te(e, t) {
    let n = { ...t
    };
    for (let [t, r] of Object.entries(e)) n[t] = Math.max(r, n[t] ? ? 0);
    return n
}

function Ee(e) {
    try {
        let t = globalThis.localStorage.getItem(e);
        if (!t) return R();
        let n = L.safeParse(JSON.parse(t));
        return n.success ? n.data : R()
    } catch {
        return R()
    }
}

function De(e, t) {
    try {
        globalThis.localStorage.setItem(e, JSON.stringify(t))
    } catch {}
}

function H(e) {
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

function U(e, t) {
    return e.introShown.includes(t) || (e.intro_views[t] ? ? 0) < 3
}

function W(e, t, n) {
    let r = e.steps.map((e, t) => t).filter(e => e === t || !n.includes(e));
    return {
        n: r.indexOf(t) + 1,
        m: r.length,
        hasPrev: r[0] < t,
        live: r
    }
}

function G(e, t) {
    return E(e, t)
}
var K = () => ({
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
    q = () => ({
        center: {
            open: !1,
            tab: `home`,
            q: ``
        },
        video: null,
        introShown: [],
        synced: !1
    }),
    Oe = 0,
    J = null,
    Y = e => ({
        done: e.done,
        progress: e.progress,
        left: e.left,
        dismissed: e.dismissed,
        seen_hotspots: e.seen_hotspots,
        seen_news_at: e.seen_news_at,
        intro_views: e.intro_views
    });

function ke(e, t) {
    typeof window < `u` && window.dispatchEvent(new CustomEvent(e, {
        detail: t
    }))
}
var X = r((e, t) => {
    let n = () => {
            J && = (clearTimeout(J), null);
            let e = t();
            e.userKey && we(e.userKey, Y(e))
        },
        r = () => {
            J && clearTimeout(J), J = setTimeout(n, 300)
        },
        a = () => {
            let r = t(),
                i = r.tourId ? g(r.tourId) : void 0;
            if (!i) return;
            if (i.steps.some(e => re(e).length > 0) && r.shown === 0 && !r.explain) {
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
            }), F(`guide_tour_completed`, {
                tour: i.id,
                steps: i.steps.length
            }), n()
        };
    return { ...R(),
        ...K(),
        ...q(),
        userKey: null,
        role: null,
        viewer: null,
        load: (t, n) => e({ ...K(),
            ...q(),
            ...z(t),
            userKey: t,
            role: n.role,
            viewer: n
        }),
        reset: () => {
            J && = (clearTimeout(J), null), e({ ...R(),
                ...K(),
                ...q(),
                userKey: null,
                role: null,
                viewer: null
            })
        },
        start: (n, r, a) => {
            let o = t(),
                s = g(n),
                c = i.getState(),
                l = G(s, T(o.viewer)),
                u = l === `role` && c.role === `employee` && !!o.role && o.role !== `employee` && !G(s, o.viewer);
            if (u && (l = null), !l && I() && (l = `modal`), !s || l) return F(`guide_tour_blocked`, {
                tour: n,
                why: l ? ? `unknown`,
                from: r
            }), !1;
            u && o.role && c.setRole(o.role);
            let d = typeof a == `number` ? Math.min(Math.max(a, 0), s.steps.length - 1) : 0;
            return e({
                tourId: s.id,
                idx: d,
                dir: 1,
                phase: `step`,
                gen: o.gen + 1,
                run: ++Oe,
                shown: 0,
                skipped: [],
                explain: !1,
                left: null,
                center: { ...o.center,
                    open: !1
                },
                video: null
            }), F(`guide_tour_started`, {
                tour: s.id,
                from: r,
                role: s.role
            }), ke(`guide:tour-started`, {
                id: s.id
            }), !0
        },
        show: (n, i) => {
            let o = t(),
                s = o.tourId ? g(o.tourId) : void 0;
            if (!s) return;
            let c = s.steps.length,
                l = e => o.skipped.includes(e),
                u = n,
                d = i;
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
            }), r()
        },
        next: () => t().show(t().idx + 1, 1),
        back: () => {
            let e = t(),
                n = e.tourId ? g(e.tourId) : void 0;
            n && W(n, e.idx, e.skipped).hasPrev && t().show(e.idx - 1, -1)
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
            let o = { ...K(),
                gen: i.gen + 1
            };
            i.phase !== `finish` && (r === `unavailable` ? F(`guide_tour_unavailable`, {
                tour: a.id,
                step: i.idx
            }) : (o.left = r === `later` && i.idx === 0 ? null : {
                id: a.id,
                idx: i.idx
            }, r === `later` && !i.dismissed.includes(a.id) && (o.dismissed = [...i.dismissed, a.id]), F(`guide_tour_left`, {
                tour: a.id,
                step: i.idx,
                reason: r
            }))), e(o), n(), ke(`guide:tour-ended`, {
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
            return e ? (F(`guide_tour_resumed`, {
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
            }), F(`guide_center_opened`, {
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
            let i = x(n);
            !i || !A(i, T(t().viewer)) || (e({
                video: n
            }), F(`guide_video_opened`, {
                video: n,
                from: r
            }))
        },
        closeVideo: () => e({
            video: null
        }),
        claimIntro: (r, i) => {
            let a = t();
            return a.introShown.includes(r) ? !0 : a.introShown.length >= 3 || !U(a, r) ? !1 : (e({
                introShown: [...a.introShown, r],
                intro_views: { ...a.intro_views,
                    [r]: (a.intro_views[r] ? ? 0) + 1
                }
            }), F(`guide_intro_shown`, {
                tour: r,
                view: i ? ? ``
            }), n(), !0)
        },
        dismissIntro: (r, i) => {
            let a = t();
            a.dismissed.includes(r) || (e({
                dismissed: [...a.dismissed, r]
            }), F(`guide_intro_dismissed`, {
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
            }), F(`guide_resume_dismissed`, {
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
            let o = V(r, Y(a), a.tourId, {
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
            let a = Y(i),
                o = V(r, a, i.tourId, {
                    aLeftWins: !0
                });
            H(o) !== H(a) && (e({ ...o
            }), H(o) !== H(r) && n())
        },
        markNewsSeen: r => {
            let i = t();
            i.seen_news_at && i.seen_news_at >= r || (e({
                seen_news_at: r
            }), n())
        }
    }
});

function Ae() {
    let e = X(e => e.viewer),
        t = i(e => e.role);
    return (0, S.useMemo)(() => w(e, t), [e, t])
}
var je = {
    tours: [],
    videos: [],
    news: [],
    total: 0
};

function Z(e) {
    return e.trim().toLowerCase().split(/\s+/).filter(e => e.length > 1)
}

function Q(e) {
    return ue.filter(t => k(t.role, e, `tour` in t.try ? t.try.tour : void 0))
}

function Me(e) {
    return Q(e).reduce((e, t) => e === null || t.date > e ? t.date : e, null)
}

function Ne(e, t) {
    return Q(e).filter(e => !t || e.date > t).length
}

function Pe(e, t, n, r) {
    let i = y.filter(t => t.where && b(t) && j(e, t.where.route) && A(t, n)),
        a = i.filter(e => !!t && e.where ? .tabs ? .includes(t) && (!e.where.panels || !!r && e.where.panels.includes(r))),
        o = i.filter(e => !e.where ? .tabs);
    return [...a, ...o]
}

function Fe(e, t) {
    let n = Z(t);
    return n.length ? e.filter(e => {
        let t = `${e.t} ${e.d}`.toLowerCase();
        return n.some(e => t.includes(e))
    }) : null
}

function Ie(e, t) {
    let n = e => {
        let n = e.toLowerCase();
        return t.filter(e => n.includes(e)).length
    };
    return e.map(e => ({
        T: e,
        s: n(`${e.t} ${e.d}`) * 2 + n(e.steps.map(e => `${e.t} ${e.b}`).join(` `))
    })).filter(e => e.s >= 1).sort((e, t) => t.s - e.s).map(e => e.T)
}

function Le(e, t) {
    let n = Z(e);
    return n.length ? t ? Ie(O(t), n) : [] : null
}

function Re(e, t) {
    let n = Z(e);
    if (!n.length || !t) return je;
    let r = e => {
            let t = e.toLowerCase();
            return n.filter(e => t.includes(e)).length
        },
        i = Ie(O(t), n),
        a = y.filter(e => b(e) && A(e, t) && r(`${e.t} ${e.d}`) > 0),
        o = Q(t).filter(e => r(`${e.t} ${e.b}`) > 0);
    return {
        tours: i,
        videos: a,
        news: o,
        total: i.length + a.length + o.length
    }
}
var $ = n();

function ze({
    route: e,
    tab: t,
    panel: n
}) {
    let r = X(e => e.viewer);
    if (!r || !t) return null;
    let i = Pe(e, t, r, n).find(e => e.where ? .tabs ? .includes(t));
    return i ? (0, $.jsxs)(`button`, {
        type: `button`,
        className: `gd-vchip`,
        "data-video": i.id,
        onClick: () => X.getState().openVideo(i.id, `screen`),
        style: {
            display: `inline-flex`,
            alignItems: `center`,
            gap: 6,
            margin: `8px 0 0`,
            padding: `5px 11px`,
            border: `1px solid var(--line, #e3e6ee)`,
            borderRadius: 999,
            background: `transparent`,
            font: `inherit`,
            fontSize: 12,
            fontWeight: 600,
            color: `inherit`,
            cursor: `pointer`
        },
        children: [(0, $.jsx)(`span`, {
            "aria-hidden": `true`,
            children: `▶`
        }), (0, $.jsxs)(`span`, {
            children: [`Watch: `, i.t]
        }), i.dur && (0, $.jsxs)(`span`, {
            style: {
                opacity: .6
            },
            children: [`· `, i.dur]
        })]
    }) : null
}
var Be = /(how (do|can|to|should)|show me|where (is|do|can|are)|tour|walk me|teach me|guide|tutorial|video)/,
    Ve = new Set([`your`, `with`, `from`, `that`, `this`, `have`, `every`, `where`]),
    He = 500;

function Ue(e) {
    let t = `${e.t} ${e.d}`.toLowerCase().replace(/[^a-z ]/g, ` `).split(/\s+/).filter(e => e.length > 3 && !Ve.has(e));
    return Array.from(new Set(t))
}

function We(e, t) {
    let n = ` ${String(e??``).slice(0,He).toLowerCase()} `;
    if (!Be.test(n)) return null;
    let r = null,
        i = 0;
    for (let e of O(t)) {
        let t = Ue(e).filter(e => n.includes(e.replace(/s$/, ``))).length;
        t > i && (i = t, r = e)
    }
    return i >= 1 ? r : null
}

function Ge(e, t = `api`, n) {
    return X.getState().start(e, t, n)
}

function Ke(e, t = `api`) {
    return b(x(e)) ? (X.getState().openVideo(e, t), !0) : !1
}
var qe = (e, t) => {
    let n = x(e);
    return b(n) && A(n, t)
};

function Je(e) {
    return h.find(t => t.journeyTaskId === e) ? .id
}
export {
    ge as A, ce as B, xe as C, T as D, ve as E, A as F, ie as G, b as H, C as I, ae as J, _ as K, O as L, me as M, j as N, k as O, fe as P, de as R, z as S, F as T, x as U, y as V, oe as W, g as Y, X as _, We as a, H as b, Me as c, Ne as d, Pe as f, W as g, U as h, qe as i, D as j, _e as k, Re as l, G as m, Ge as n, ze as o, Q as p, re as q, Je as r, Fe as s, Ke as t, Le as u, Ae as v, Se as w, Ce as x, L as y, le as z
};