import {
    n as e
} from "./client-CDgxSnfv.js";
var t = `/kapi/v1/hiring`;

function n(e) {
    return e ? .data ? ? []
}

function r(e) {
    let t = new URLSearchParams;
    for (let [n, r] of Object.entries(e)) r != null && r !== `` && t.set(n, String(r));
    let n = t.toString();
    return n ? `?${n}` : ``
}
var i = class extends Error {},
    a = {
        async getJobs(n) {
            return (await e(`${t}/jobs/${r(n??{})}`)).data
        },
        async getJobPicker() {
            return (await e(`${t}/jobs/picker/`)).data
        },
        async getPublicCareers() {
            return (await e(`${t}/public/jobs/`)).data
        },
        async getJob(n) {
            return (await e(`${t}/jobs/${n}/`)).data
        },
        async createJob(n) {
            return (await e(`${t}/jobs/`, {
                method: `POST`,
                body: JSON.stringify(n)
            })).data
        },
        async updateJob(n, r) {
            return (await e(`${t}/jobs/${n}/`, {
                method: `PUT`,
                body: JSON.stringify(r)
            })).data
        },
        async deleteJob(n) {
            await e(`${t}/jobs/${n}/`, {
                method: `DELETE`
            })
        },
        async changeJobStatus(n, r) {
            return (await e(`${t}/jobs/${n}/`, {
                method: `PUT`,
                body: JSON.stringify({
                    status: r
                })
            })).data
        },
        async getCandidates(n) {
            return (await e(`${t}/candidates/${r(n??{})}`)).data
        },
        async getCandidate(n) {
            return (await e(`${t}/candidates/${n}/`)).data
        },
        async createCandidate(n) {
            return (await e(`${t}/candidates/`, {
                method: `POST`,
                body: JSON.stringify(n)
            })).data
        },
        async importCandidatesCsv(n, r) {
            let i = new FormData;
            return i.append(`job_id`, n), i.append(`file`, r), (await e(`${t}/candidates/csv-import/`, {
                method: `POST`,
                body: i
            })).data
        },
        async fetchCandidateCsvTemplate() {
            let e;
            try {
                e = await fetch(`${t}/candidates/csv-template/`, {
                    credentials: `include`,
                    headers: {
                        Accept: `text/csv, application/json`
                    }
                })
            } catch {
                throw new i(`Could not reach the server to download the template. Check your connection and try again.`)
            }
            if (!e.ok) throw new i(e.status === 401 || e.status === 403 ? `Your account cannot download the template. Sign in again, or ask a hiring admin.` : `Could not download the template (error ${e.status}). Try again, or contact support.`);
            let n = e.headers.get(`content-type`) ? ? ``;
            if (!n.includes(`csv`) && !n.includes(`octet-stream`)) throw new i(`Could not download the template: the server sent an unexpected response. Try again, or contact support.`);
            try {
                return await e.blob()
            } catch {
                throw new i(`The template download was interrupted. Try again.`)
            }
        },
        async updateCandidate(n, r) {
            return (await e(`${t}/candidates/${n}/`, {
                method: `PUT`,
                body: JSON.stringify(r)
            })).data
        },
        async deleteCandidate(n) {
            await e(`${t}/candidates/${n}/`, {
                method: `DELETE`
            })
        },
        async getNotes(n) {
            return (await e(`${t}/candidates/${n}/notes/`)).data
        },
        async addNote(n, r) {
            return (await e(`${t}/candidates/${n}/notes/`, {
                method: `POST`,
                body: JSON.stringify({
                    body: r
                })
            })).data
        },
        async moveStage(n, r) {
            return (await e(`${t}/candidates/${n}/stage/`, {
                method: `POST`,
                body: JSON.stringify({
                    stage: r
                })
            })).data
        },
        async bulkMoveStage(n, r) {
            return (await e(`${t}/candidates/bulk-stage/`, {
                method: `POST`,
                body: JSON.stringify({
                    candidate_ids: n,
                    stage: r
                })
            })).data
        },
        async getBoard(n) {
            return (await e(`${t}/pipeline/board/${r(n??{})}`)).data
        },
        async getStats() {
            return (await e(`${t}/pipeline/stats/`)).data
        },
        async getInterviews(n) {
            return (await e(`${t}/interviews/${r(n??{})}`)).data
        },
        async getInterviewerPicker() {
            return (await e(`${t}/interviews/interviewers/`)).data
        },
        async scheduleInterview(n) {
            return (await e(`${t}/interviews/`, {
                method: `POST`,
                body: JSON.stringify(n)
            })).data
        },
        async cancelInterview(n) {
            return (await e(`${t}/interviews/${n}/cancel/`, {
                method: `POST`
            })).data
        },
        async getScorecards(n) {
            return (await e(`${t}/scorecards/${r(n??{})}`)).data
        },
        async submitScorecard(n) {
            return (await e(`${t}/scorecards/`, {
                method: `POST`,
                body: JSON.stringify(n)
            })).data
        },
        async getOffers(n) {
            return (await e(`${t}/offers/${r(n??{})}`)).data
        },
        async createOffer(n) {
            return (await e(`${t}/offers/`, {
                method: `POST`,
                body: JSON.stringify(n)
            })).data
        },
        async transitionOffer(n, r, i) {
            return (await e(`${t}/offers/${n}/status/`, {
                method: `POST`,
                body: JSON.stringify({
                    status: r,
                    ...i ? ? {}
                })
            })).data
        },
        async getApprovals(n) {
            return (await e(`${t}/approvals/list/${r(n??{})}`)).data
        },
        async getMyPendingApprovals() {
            return (await e(`${t}/approvals/pending/`)).data
        },
        async decideApproval(n, r, i) {
            return (await e(`${t}/approvals/${n}/action/`, {
                method: `POST`,
                body: JSON.stringify({
                    action: r,
                    comment: i
                })
            })).data
        },
        async getApprovalConfig(n) {
            let r = await e(`${t}/approvals/config/?entityType=${n}`),
                i = r.data;
            return i && typeof i == `object` && i.enabled === void 0 ? { ...i,
                enabled: !0
            } : r.data
        },
        async updateApprovalConfig(n, r) {
            return (await e(`${t}/approvals/config/`, {
                method: `PUT`,
                body: JSON.stringify({
                    entityType: n,
                    ...r
                })
            })).data
        },
        async getDashboard() {
            return (await e(`${t}/dashboard/`)).data
        },
        async getActivity(n) {
            return (await e(`${t}/activity/${r(n??{})}`)).data
        },
        async getTeam(n) {
            return (await e(`${t}/team/${r(n??{})}`)).data
        },
        async getTeamDirectory(n) {
            return (await e(`${t}/team/directory/${r(n??{})}`)).data
        },
        async addTeamMember(n) {
            return (await e(`${t}/team/`, {
                method: `POST`,
                body: JSON.stringify(n)
            })).data
        },
        async updateTeamMember(n, r) {
            return (await e(`${t}/team/${n}/`, {
                method: `PUT`,
                body: JSON.stringify(r)
            })).data
        },
        async removeTeamMember(n) {
            await e(`${t}/team/${n}/`, {
                method: `DELETE`
            })
        },
        async getAutomationConfig() {
            return (await e(`${t}/automations/config/`)).data
        },
        async updateAutomationConfig(n) {
            return (await e(`${t}/automations/config/`, {
                method: `PUT`,
                body: JSON.stringify({
                    toggles: n
                })
            })).data
        },
        async getPlans(n) {
            return (await e(`${t}/plans/${r(n??{})}`)).data
        },
        async getPlan(n) {
            return (await e(`${t}/plans/${n}/`)).data
        },
        async createPlan(n) {
            return (await e(`${t}/plans/`, {
                method: `POST`,
                body: JSON.stringify(n)
            })).data
        },
        async updatePlan(n, r) {
            return (await e(`${t}/plans/${n}/`, {
                method: `PUT`,
                body: JSON.stringify(r)
            })).data
        },
        async deletePlan(n) {
            await e(`${t}/plans/${n}/`, {
                method: `DELETE`
            })
        },
        async submitPlan(n) {
            return (await e(`${t}/plans/${n}/submit/`, {
                method: `POST`
            })).data
        },
        async getPools(n) {
            return (await e(`${t}/talent-pools/${r(n??{})}`)).data
        },
        async getPool(n) {
            return (await e(`${t}/talent-pools/${n}/`)).data
        },
        async createPool(n) {
            return (await e(`${t}/talent-pools/`, {
                method: `POST`,
                body: JSON.stringify(n)
            })).data
        },
        async updatePool(n, r) {
            return (await e(`${t}/talent-pools/${n}/`, {
                method: `PUT`,
                body: JSON.stringify(r)
            })).data
        },
        async deletePool(n) {
            await e(`${t}/talent-pools/${n}/`, {
                method: `DELETE`
            })
        },
        async addCandidatesToPool(n, r) {
            return (await e(`${t}/talent-pools/${n}/add-candidates/`, {
                method: `POST`,
                body: JSON.stringify({
                    candidateIds: r
                })
            })).data
        },
        async removeCandidateFromPool(n, r) {
            return (await e(`${t}/talent-pools/${n}/remove-candidate/`, {
                method: `POST`,
                body: JSON.stringify({
                    candidateId: r
                })
            })).data
        },
        async bulkEmailPool(n, r) {
            return (await e(`${t}/talent-pools/${n}/bulk-email/`, {
                method: `POST`,
                body: JSON.stringify({
                    templateId: r
                })
            })).data
        },
        async getEmailTemplates() {
            return (await e(`${t}/email-templates/`)).data
        },
        async getEmailTemplate(n) {
            return (await e(`${t}/email-templates/${n}/`)).data
        },
        async createEmailTemplate(n) {
            return (await e(`${t}/email-templates/`, {
                method: `POST`,
                body: JSON.stringify(n)
            })).data
        },
        async updateEmailTemplate(n, r) {
            return (await e(`${t}/email-templates/${n}/`, {
                method: `PUT`,
                body: JSON.stringify(r)
            })).data
        },
        async deleteEmailTemplate(n) {
            await e(`${t}/email-templates/${n}/`, {
                method: `DELETE`
            })
        },
        async previewEmailTemplate(n) {
            return (await e(`${t}/email-templates/${n}/preview/`, {
                method: `POST`
            })).data
        },
        async sendCandidateEmail(n) {
            return (await e(`${t}/emails/send-candidate/`, {
                method: `POST`,
                body: JSON.stringify(n)
            })).data
        },
        async getEmailLogs(n) {
            return (await e(`${t}/emails/logs/${r(n??{})}`)).data
        },
        async getAnalyticsOverview() {
            return (await e(`${t}/analytics/overview/`)).data
        },
        async getPipelineConversion() {
            return (await e(`${t}/analytics/pipeline-conversion/`)).data
        },
        async getSourceEffectiveness() {
            return (await e(`${t}/analytics/source-effectiveness/`)).data
        },
        async getRecruiterPerformance() {
            return (await e(`${t}/analytics/recruiter-performance/`)).data
        },
        async getTimeToHire() {
            return (await e(`${t}/analytics/time-to-hire/`)).data
        },
        async getInterviewMetrics() {
            return (await e(`${t}/analytics/interview-metrics/`)).data
        },
        async getDeclineReasons() {
            return (await e(`${t}/analytics/decline-reasons/`)).data
        },
        async getCostPerHire() {
            return (await e(`${t}/analytics/cost-per-hire/`)).data
        },
        async getCareersViews() {
            return (await e(`${t}/analytics/careers-views/`)).data
        },
        async getSourceSpend() {
            return (await e(`${t}/analytics/source-spend/`)).data
        },
        async addSourceSpend(n) {
            return (await e(`${t}/analytics/source-spend/`, {
                method: `POST`,
                body: JSON.stringify(n)
            })).data
        },
        async deleteSourceSpend(n) {
            await e(`${t}/analytics/source-spend/${n}/`, {
                method: `DELETE`
            })
        },
        async getChannels() {
            return (await e(`${t}/channels/`)).data
        },
        async setChannel(n, r) {
            return (await e(`${t}/channels/${n}/`, {
                method: `POST`,
                body: JSON.stringify({
                    enabled: r
                })
            })).data
        },
        async rotateChannelToken(n) {
            return (await e(`${t}/channels/${n}/rotate-token/`, {
                method: `POST`
            })).data
        },
        async parseResume(n) {
            let r = new FormData;
            return r.append(`file`, n), (await e(`${t}/ai/parse-resume/`, {
                method: `POST`,
                body: r
            })).data
        },
        async getResumeUrl(n) {
            return (await e(`${t}/candidates/${n}/resume/`)).data
        },
        async uploadCandidateResume(n, r) {
            let i = new FormData;
            return i.append(`file`, r), (await e(`${t}/candidates/${n}/resume/`, {
                method: `POST`,
                body: i
            })).data
        },
        async parseCandidateResume(n) {
            return (await e(`${t}/candidates/${n}/parse-resume/`, {
                method: `POST`
            })).data
        },
        async aiAutoPilot(n) {
            return (await e(`${t}/ai/auto-pilot/`, {
                method: `POST`,
                body: JSON.stringify({
                    jobId: n
                })
            })).data
        },
        async aiSearch(n) {
            return (await e(`${t}/ai/search/`, {
                method: `POST`,
                body: JSON.stringify({
                    query: n
                })
            })).data
        },
        async aiInterviewQuestions(n) {
            return (await e(`${t}/ai/interview-questions/`, {
                method: `POST`,
                body: JSON.stringify(n)
            })).data
        },
        async aiSynthesizeFeedback(n) {
            return (await e(`${t}/ai/synthesize-feedback/`, {
                method: `POST`,
                body: JSON.stringify({
                    candidateId: n
                })
            })).data
        },
        async aiCandidateInsights(n) {
            return (await e(`${t}/ai/candidate-insights/`, {
                method: `POST`,
                body: JSON.stringify(n)
            })).data
        },
        async aiPredictDropoff(n) {
            return (await e(`${t}/ai/predict-dropoff/`, {
                method: `POST`,
                body: JSON.stringify(n ? {
                    jobId: n
                } : {})
            })).data
        },
        async aiGenerate(n) {
            return (await e(`${t}/ai/generate/`, {
                method: `POST`,
                body: JSON.stringify(n)
            })).data
        },
        async kaiWallet() {
            return (await e(`/kapi/v1/kai/wallet/`)).data
        },
        async kaiUsage(t) {
            return (await e(`/kapi/v1/kai/usage/${r(t??{})}`)).data
        }
    };
export {
    a as n, n as r, i as t
};