import {
    T as e,
    t
} from "./useQuery-DNYBQ5CA.js";
import {
    n
} from "./client-DjNKjmhe.js";

function r() {
    return t({
        queryKey: [`hiring`, `dashboard`],
        queryFn: () => n.getDashboard(),
        staleTime: 3e4
    })
}

function i(e = 20) {
    return t({
        queryKey: [`hiring`, `activity`, {
            limit: e
        }],
        queryFn: () => n.getActivity({
            limit: e
        }),
        staleTime: 15e3
    })
}

function a(e) {
    return t({
        queryKey: [`hiring`, `jobs`, e],
        queryFn: () => n.getJobs(e)
    })
}

function o(e = !0) {
    return t({
        queryKey: [`hiring`, `jobs`, `picker`],
        queryFn: () => n.getJobPicker(),
        enabled: e
    })
}

function s(e = !0) {
    return t({
        queryKey: [`hiring`, `public-careers`],
        queryFn: () => n.getPublicCareers(),
        enabled: e
    })
}

function c(r, i) {
    return t({
        queryKey: [`hiring`, `candidates`, r],
        queryFn: () => n.getCandidates(r),
        ...i ? .keepPrevious ? {
            placeholderData: e
        } : {}
    })
}

function l(r) {
    return t({
        queryKey: [`hiring`, `candidate-facets`, r.search ? ? ``, r.jobId ? ? ``],
        queryFn: async () => ({
            facets: (await n.getCandidates({
                page: 1,
                pageSize: 1,
                facets: 1,
                search: r.search,
                jobId: r.jobId
            })) ? .facets
        }),
        staleTime: 5 * 6e4,
        placeholderData: e
    })
}

function u(e) {
    return t({
        queryKey: [`hiring`, `candidate`, e],
        queryFn: () => n.getCandidate(e),
        enabled: !!e,
        retry: (e, t) => {
            let n = t.status;
            return n === 401 || n === 403 || n === 404 ? !1 : e < 2
        }
    })
}

function d(e) {
    return t({
        queryKey: [`hiring`, `notes`, e],
        queryFn: () => n.getNotes(e),
        enabled: !!e
    })
}

function f(e) {
    return t({
        queryKey: [`hiring`, `board`, e],
        queryFn: () => n.getBoard(e)
    })
}

function p(e = !0) {
    return t({
        queryKey: [`hiring`, `interviews`, `interviewers`],
        queryFn: () => n.getInterviewerPicker(),
        enabled: e
    })
}

function m(e) {
    return t({
        queryKey: [`hiring`, `interviews`, e],
        queryFn: () => n.getInterviews(e)
    })
}

function h(e) {
    return t({
        queryKey: [`hiring`, `scorecards`, e],
        queryFn: () => n.getScorecards(e)
    })
}

function g(e) {
    return t({
        queryKey: [`hiring`, `offers`, e],
        queryFn: () => n.getOffers(e)
    })
}

function _(e) {
    return t({
        queryKey: [`hiring`, `approvals`, e],
        queryFn: () => n.getApprovals(e)
    })
}

function v() {
    return t({
        queryKey: [`hiring`, `my-pending-approvals`],
        queryFn: () => n.getMyPendingApprovals(),
        refetchInterval: 3e4
    })
}

function y(e) {
    return t({
        queryKey: [`hiring`, `approval-config`, e],
        queryFn: () => n.getApprovalConfig(e)
    })
}

function b(e) {
    return t({
        queryKey: [`hiring`, `team`, e],
        queryFn: () => n.getTeam(e)
    })
}

function x(e, r = !0) {
    return t({
        queryKey: [`hiring`, `team-directory`, e],
        queryFn: () => n.getTeamDirectory(e),
        enabled: r
    })
}

function S() {
    return t({
        queryKey: [`hiring`, `automation-config`],
        queryFn: () => n.getAutomationConfig()
    })
}

function C(e) {
    return t({
        queryKey: [`hiring`, `plans`, e],
        queryFn: () => n.getPlans(e)
    })
}

function w(e) {
    return t({
        queryKey: [`hiring`, `pools`, e],
        queryFn: () => n.getPools(e)
    })
}

function T(e) {
    return t({
        queryKey: [`hiring`, `pool`, e],
        queryFn: () => n.getPool(e),
        enabled: !!e
    })
}

function E() {
    return t({
        queryKey: [`hiring`, `email-templates`],
        queryFn: () => n.getEmailTemplates()
    })
}

function D() {
    return t({
        queryKey: [`hiring`, `analytics`, `overview`],
        queryFn: () => n.getAnalyticsOverview(),
        staleTime: 6e4
    })
}

function O() {
    return t({
        queryKey: [`hiring`, `analytics`, `pipeline-conversion`],
        queryFn: () => n.getPipelineConversion(),
        staleTime: 6e4
    })
}

function k() {
    return t({
        queryKey: [`hiring`, `analytics`, `source-effectiveness`],
        queryFn: () => n.getSourceEffectiveness(),
        staleTime: 6e4
    })
}

function A() {
    return t({
        queryKey: [`hiring`, `analytics`, `recruiter-performance`],
        queryFn: () => n.getRecruiterPerformance(),
        staleTime: 6e4
    })
}

function j() {
    return t({
        queryKey: [`hiring`, `analytics`, `time-to-hire`],
        queryFn: () => n.getTimeToHire(),
        staleTime: 6e4
    })
}

function M() {
    return t({
        queryKey: [`hiring`, `analytics`, `interview-metrics`],
        queryFn: () => n.getInterviewMetrics(),
        staleTime: 6e4
    })
}

function N() {
    return t({
        queryKey: [`hiring`, `kai-wallet`],
        queryFn: () => n.kaiWallet(),
        staleTime: 6e4,
        retry: !1
    })
}

function P(e) {
    return t({
        queryKey: [`hiring`, `kai-usage`, e ? ? {}],
        queryFn: () => n.kaiUsage(e),
        staleTime: 6e4,
        retry: !1
    })
}

function F() {
    return t({
        queryKey: [`hiring`, `decline-reasons`],
        queryFn: () => n.getDeclineReasons(),
        staleTime: 6e4
    })
}

function I() {
    return t({
        queryKey: [`hiring`, `cost-per-hire`],
        queryFn: () => n.getCostPerHire(),
        staleTime: 6e4
    })
}

function L() {
    return t({
        queryKey: [`hiring`, `source-spend`],
        queryFn: () => n.getSourceSpend(),
        staleTime: 6e4
    })
}

function R(e) {
    return t({
        queryKey: [`hiring`, `channels`],
        queryFn: () => n.getChannels(),
        staleTime: 3e4,
        enabled: e ? .enabled ? ? !0
    })
}

function z() {
    return t({
        queryKey: [`hiring`, `careers-views`],
        queryFn: () => n.getCareersViews(),
        staleTime: 6e4
    })
}
var B = {
        applied: {
            l: `Applied`,
            c: `#64748b`
        },
        screened: {
            l: `Screened`,
            c: `#8b5cf6`
        },
        interview_1: {
            l: `Interview 1`,
            c: `#3b82f6`
        },
        interview_2: {
            l: `Interview 2`,
            c: `#0ea5e9`
        },
        interview_3: {
            l: `Interview 3`,
            c: `#06b6d4`
        },
        hr_round: {
            l: `HR Round`,
            c: `#14b8a6`
        },
        offer_sent: {
            l: `Offer Sent`,
            c: `#f59e0b`
        },
        offer_accepted: {
            l: `Offer Accepted`,
            c: `#10b981`
        },
        hired: {
            l: `Hired`,
            c: `#0d8a63`
        },
        rejected: {
            l: `Rejected`,
            c: `#ef4444`
        },
        offer_rejected: {
            l: `Offer Rejected`,
            c: `#ef4444`
        },
        withdrawn: {
            l: `Withdrawn`,
            c: `#94a3b8`
        },
        on_hold: {
            l: `On Hold`,
            c: `#a78bfa`
        }
    },
    V = [`applied`, `screened`, `interview_1`, `interview_2`, `hr_round`, `offer_sent`, `hired`],
    H = {
        phone: `Phone Screen`,
        video: `Video Interview`,
        onsite: `On-site`,
        technical: `Technical`,
        hr: `HR Round`
    },
    U = {
        linkedin: `LinkedIn`,
        indeed: `Indeed`,
        naukri: `Naukri`,
        careers_page: `Careers Page`,
        referral: `Referral`,
        website: `Career Site`,
        resume_upload: `Resume Upload`,
        csv_import: `CSV Import`,
        agency: `Agency`,
        other: `Other`
    },
    W = [{
        value: `compensation_gap`,
        label: `Compensation gap`
    }, {
        value: `counter_offer`,
        label: `Counter-offer`
    }, {
        value: `location`,
        label: `Location / relocation`
    }, {
        value: `accepted_elsewhere`,
        label: `Accepted elsewhere`
    }, {
        value: `role_fit`,
        label: `Role fit`
    }, {
        value: `personal`,
        label: `Personal reasons`
    }, {
        value: `other`,
        label: `Other`
    }];
export {
    g as A, b as B, m as C, N as D, P as E, s as F, j as H, A as I, h as L, C as M, T as N, v as O, w as P, k as R, p as S, a as T, x as V, I as _, B as a, E as b, y as c, f as d, u as f, R as g, z as h, U as i, O as j, d as k, _ as l, c as m, W as n, i as o, l as p, H as r, D as s, V as t, S as u, r as v, o as w, M as x, F as y, L as z
};