import {
    p as e
} from "./useQuery-DNYBQ5CA.js";
import {
    t
} from "./useMutation-BkznPyBG.js";
import {
    n
} from "./client-DjNKjmhe.js";

function r(e, ...t) {
    for (let n of t) e.invalidateQueries({
        queryKey: [`hiring`, n]
    })
}

function i() {
    let i = e();
    return t({
        mutationFn: e => n.createJob(e),
        onSuccess: () => r(i, `jobs`)
    })
}

function a() {
    let i = e();
    return t({
        mutationFn: ({
            id: e,
            ...t
        }) => n.updateJob(e, t),
        onSuccess: () => r(i, `jobs`)
    })
}

function o() {
    let i = e();
    return t({
        mutationFn: e => n.deleteJob(e),
        onSuccess: () => r(i, `jobs`)
    })
}

function s() {
    let i = e();
    return t({
        mutationFn: ({
            id: e,
            status: t
        }) => n.changeJobStatus(e, t),
        onSuccess: () => r(i, `jobs`)
    })
}

function c() {
    let i = e();
    return t({
        mutationFn: e => n.createCandidate(e),
        onSuccess: () => r(i, `candidates`, `board`, `dashboard`)
    })
}

function l() {
    let i = e();
    return t({
        mutationFn: ({
            jobId: e,
            file: t
        }) => n.importCandidatesCsv(e, t),
        onSuccess: () => r(i, `candidates`, `board`, `dashboard`)
    })
}

function u() {
    let i = e();
    return t({
        mutationFn: ({
            candidateId: e,
            toStage: t
        }) => n.moveStage(e, t),
        onMutate: async ({
            candidateId: e,
            toStage: t
        }) => {
            await i.cancelQueries({
                queryKey: [`hiring`, `board`]
            }), await i.cancelQueries({
                queryKey: [`hiring`, `candidate`, e]
            });
            let n = i.getQueriesData({
                queryKey: [`hiring`, `board`]
            });
            return i.setQueriesData({
                queryKey: [`hiring`, `board`]
            }, n => {
                if (!n || typeof n != `object`) return n;
                let r = n,
                    i = { ...r.columns ? ? {}
                    },
                    a = null;
                for (let [t, n] of Object.entries(i)) {
                    let r = n.findIndex(t => t.id === e);
                    if (r !== -1) {
                        a = n[r], i[t] = n.filter(t => t.id !== e);
                        break
                    }
                }
                return a && (i[t] = [...i[t] ? ? [], { ...a,
                    stage: t
                }]), { ...r,
                    columns: i
                }
            }), {
                prevBoard: n
            }
        },
        onError: (e, t, n) => {
            for (let [e, t] of n ? .prevBoard ? ? []) i.setQueryData(e, t)
        },
        onSettled: () => r(i, `board`, `candidates`, `dashboard`)
    })
}

function d() {
    let i = e();
    return t({
        mutationFn: ({
            candidateIds: e
        }) => n.bulkMoveStage(e, `rejected`),
        onSuccess: () => r(i, `candidates`, `board`)
    })
}

function f() {
    let i = e();
    return t({
        mutationFn: e => n.scheduleInterview(e),
        onSuccess: () => r(i, `interviews`, `board`)
    })
}

function p() {
    let i = e();
    return t({
        mutationFn: e => n.submitScorecard(e),
        onSuccess: () => r(i, `scorecards`, `candidate`)
    })
}

function m() {
    let i = e();
    return t({
        mutationFn: e => n.createOffer(e),
        onSuccess: () => r(i, `offers`)
    })
}

function h() {
    let i = e();
    return t({
        mutationFn: ({
            id: e,
            status: t,
            declineReason: r,
            declineReasonDetail: i
        }) => n.transitionOffer(e, t, r ? {
            declineReason: r,
            declineReasonDetail: i
        } : void 0),
        onSuccess: () => r(i, `offers`, `candidate`, `candidates`, `board`, `analytics`, `decline-reasons`, `cost-per-hire`)
    })
}

function g() {
    let i = e();
    return t({
        mutationFn: ({
            id: e,
            decision: t,
            comment: r
        }) => n.decideApproval(e, t, r),
        onSuccess: () => r(i, `approvals`, `my-pending-approvals`)
    })
}

function _() {
    let i = e();
    return t({
        mutationFn: ({
            entityType: e,
            ...t
        }) => n.updateApprovalConfig(e, t),
        onSuccess: () => r(i, `approval-config`)
    })
}

function v() {
    let i = e();
    return t({
        mutationFn: ({
            candidateId: e,
            body: t
        }) => n.addNote(e, t),
        onSuccess: () => r(i, `candidate`)
    })
}

function y() {
    let i = e();
    return t({
        mutationFn: e => n.addTeamMember(e),
        onSuccess: () => r(i, `team`, `team-directory`)
    })
}

function b() {
    let i = e();
    return t({
        mutationFn: ({
            id: e,
            ...t
        }) => n.updateTeamMember(e, t),
        onSuccess: () => r(i, `team`)
    })
}

function x() {
    let i = e();
    return t({
        mutationFn: e => n.removeTeamMember(e),
        onSuccess: () => r(i, `team`)
    })
}

function S() {
    let i = e();
    return t({
        mutationFn: e => n.updateAutomationConfig(e),
        onSuccess: () => r(i, `automation-config`)
    })
}

function C() {
    let i = e();
    return t({
        mutationFn: e => n.createPlan(e),
        onSuccess: () => r(i, `plans`)
    })
}

function w() {
    let i = e();
    return t({
        mutationFn: e => n.submitPlan(e),
        onSuccess: () => r(i, `plans`, `plan`, `approvals`, `my-pending-approvals`)
    })
}

function T() {
    let i = e();
    return t({
        mutationFn: e => n.createPool(e),
        onSuccess: () => r(i, `pools`)
    })
}

function E() {
    let i = e();
    return t({
        mutationFn: ({
            id: e,
            candidateIds: t
        }) => n.addCandidatesToPool(e, t),
        onSuccess: () => r(i, `pools`, `pool`)
    })
}

function D() {
    let i = e();
    return t({
        mutationFn: ({
            id: e,
            templateId: t
        }) => n.bulkEmailPool(e, t),
        onSuccess: () => r(i, `email-logs`, `candidates`, `candidate`, `board`, `pool`)
    })
}

function O() {
    let i = e();
    return t({
        mutationFn: e => n.createEmailTemplate(e),
        onSuccess: () => r(i, `email-templates`)
    })
}

function k() {
    let i = e();
    return t({
        mutationFn: ({
            id: e,
            ...t
        }) => n.updateEmailTemplate(e, t),
        onSuccess: () => r(i, `email-templates`, `email-template`)
    })
}

function A() {
    return t({
        mutationFn: e => n.parseResume(e)
    })
}

function j() {
    let i = e();
    return t({
        mutationFn: e => n.parseCandidateResume(e),
        onSuccess: () => r(i, `candidate`, `candidates`, `board`)
    })
}

function M() {
    return t({
        mutationFn: e => n.aiAutoPilot(e)
    })
}

function N() {
    return t({
        mutationFn: e => n.aiSearch(e)
    })
}

function P() {
    return t({
        mutationFn: e => n.aiInterviewQuestions(e)
    })
}

function F() {
    return t({
        mutationFn: e => n.aiSynthesizeFeedback(e)
    })
}

function I() {
    return t({
        mutationFn: e => n.aiCandidateInsights(e)
    })
}

function L() {
    return t({
        mutationFn: e => n.aiGenerate(e)
    })
}

function R() {
    let i = e();
    return t({
        mutationFn: ({
            id: e,
            file: t
        }) => n.uploadCandidateResume(e, t),
        onSuccess: () => r(i, `candidate`, `candidates`)
    })
}

function z() {
    return t({
        mutationFn: e => n.aiPredictDropoff(e)
    })
}

function B() {
    let i = e();
    return t({
        mutationFn: e => n.addSourceSpend(e),
        onSuccess: () => r(i, `source-spend`, `cost-per-hire`)
    })
}

function V() {
    let i = e();
    return t({
        mutationFn: e => n.deleteSourceSpend(e),
        onSuccess: () => r(i, `source-spend`, `cost-per-hire`)
    })
}

function H() {
    let i = e();
    return t({
        mutationFn: ({
            channel: e,
            enabled: t
        }) => n.setChannel(e, t),
        onSuccess: () => r(i, `channels`)
    })
}

function U() {
    let i = e();
    return t({
        mutationFn: e => n.rotateChannelToken(e),
        onSuccess: () => r(i, `channels`)
    })
}
export {
    f as A, R as B, l as C, d as D, A as E, _ as F, S as I, k as L, w as M, p as N, x as O, h as P, a as R, V as S, j as T, m as _, M as a, g as b, P as c, F as d, D as f, i as g, O as h, y as i, H as j, U as k, z as l, c as m, v as n, I as o, s as p, B as r, L as s, E as t, N as u, C as v, u as w, o as x, T as y, b as z
};