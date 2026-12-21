import {
    i as e
} from "./chunk-aKtaBQYM.js";
import {
    t
} from "./react-DxZHKUKd.js";
var n = e(t(), 1),
    r = {
        "dashboard.v2": `VITE_FLAG_DASHBOARD_V2`,
        "attendance.v2": `VITE_FLAG_ATTENDANCE_V2`,
        "attendance.extraTabs": `VITE_FLAG_ATTENDANCE_EXTRA_TABS`,
        "attendance.geofenceEditor": `VITE_FLAG_ATTENDANCE_GEOFENCE_EDITOR`,
        "attendance.penaltyConfig": `VITE_FLAG_ATTENDANCE_PENALTY_CONFIG`,
        "attendance.penaltyEngineV2": ``,
        "attendance.liveTrack": `VITE_FLAG_ATTENDANCE_LIVE_TRACK`,
        "attendance.rosterImportV2": `VITE_FLAG_ATTENDANCE_ROSTER_IMPORT_V2`,
        "leave.v2": `VITE_FLAG_LEAVE_V2`,
        "payroll.v2": `VITE_FLAG_PAYROLL_V2`,
        "directory.v2": `VITE_FLAG_DIRECTORY_V2`,
        "idstudio.v2": `VITE_FLAG_IDSTUDIO_V2`,
        "wi.v2": `VITE_FLAG_WI_V2`,
        "bgv.v2": `VITE_FLAG_BGV_V2`,
        "peoplexp.v2": `VITE_FLAG_PEOPLEXP_V2`,
        "pms.v2": `VITE_FLAG_PMS_V2`,
        "company-profile.v2": `VITE_FLAG_COMPANY_PROFILE_V2`,
        "my-profile.v2": `VITE_FLAG_MY_PROFILE_V2`,
        "exit.v2": `VITE_FLAG_EXIT_V2`,
        "expense.wi": `VITE_FLAG_EXPENSE_WI`,
        "onboarding.v2": `VITE_FLAG_ONBOARDING_V2`,
        copilot: `VITE_FLAG_WI_V2`,
        "statutory.v2": `VITE_FLAG_STATUTORY_V2`,
        "search.v2": `VITE_FLAG_SEARCH_V2`,
        "search.ai": `VITE_FLAG_SEARCH_AI`,
        "reports.v2": `VITE_FLAG_REPORTS_V2`,
        "hiring.v2": `VITE_FLAG_HIRING_V2`,
        "letters.v2": `VITE_FLAG_LETTERS_V2`,
        "notifications.v2": `VITE_FLAG_NOTIFICATIONS_V2`,
        "kaihub.v2": `VITE_FLAG_KAIHUB_V2`,
        "kaihub.connectors": `VITE_FLAG_KAIHUB_CONNECTORS`,
        "comms.ops": `VITE_FLAG_COMMS_OPS`,
        "localization.v2": `VITE_FLAG_LOCALIZATION_V2`,
        "insurance.v2": `VITE_FLAG_INSURANCE_V2`,
        "insurance.ai": `VITE_FLAG_INSURANCE_AI`,
        "timesheet.legacy": `VITE_FLAG_TIMESHEET_LEGACY`,
        "learn.v2": `VITE_FLAG_LEARN_V2`,
        "surveys.v2": `VITE_FLAG_SURVEYS_V2`,
        "surveys.intercept": `VITE_FLAG_SURVEYS_INTERCEPT`,
        "holiday.v2": `VITE_FLAG_HOLIDAY_V2`,
        "kredsync.v3": `VITE_FLAG_KREDSYNC_V3`,
        "assets.v2": `VITE_FLAG_ASSETS_V2`,
        "directory.all": `VITE_FLAG_DIRECTORY_ALL`,
        "directory.managers": `VITE_FLAG_DIRECTORY_MANAGERS`,
        "gating.v1": `VITE_FLAG_GATING_V1`,
        "ca.v2": `VITE_FLAG_CA_V2`,
        "ca.managed": `VITE_FLAG_CA_MANAGED`,
        "guide.v1": ``,
        "pms.legacy": `VITE_FLAG_PMS_LEGACY`,
        "referrals.v2": `VITE_FLAG_REFERRALS_V2`,
        "referrals.rewards": `VITE_FLAG_REFERRALS_REWARDS`
    },
    i = new Set([`company-profile.v2`, `my-profile.v2`, `comms.ops`]),
    a = {
        "pms.v2": {
            section: `app_settings`,
            key: `performance_management`
        },
        "leave.v2": {
            section: `app_settings`,
            key: `leave`
        },
        "attendance.v2": {
            section: `app_settings`,
            key: `attendance`
        },
        "payroll.v2": {
            section: `app_settings`,
            key: `payroll`
        },
        "directory.v2": {
            section: `app_settings`,
            key: `directory`
        },
        "company-profile.v2": {
            section: `app_settings`,
            key: `companyprofile`
        },
        "my-profile.v2": {
            section: `app_settings`,
            key: `my_profile`
        },
        "exit.v2": {
            section: `app_settings`,
            key: `exit_management`
        },
        "letters.v2": {
            section: `app_settings`,
            key: `letters_upgrade`
        },
        "notifications.v2": {
            section: `app_settings`,
            key: `notifications_upgrade`
        },
        "holiday.v2": {
            section: `app_settings`,
            key: `holiday_v2`
        },
        "kredsync.v3": {
            section: `app_settings`,
            key: `kredsync_v3`
        },
        "attendance.liveTrack": {
            section: `app_settings`,
            key: `livetrack_v2`
        },
        "attendance.penaltyEngineV2": {
            section: `app_settings`,
            key: `penalty_engine_v2`
        },
        "guide.v1": {
            section: `app_settings`,
            key: `guide`
        },
        "wi.v2": {
            section: `app_settings`,
            key: `wi`
        },
        copilot: {
            section: `app_settings`,
            key: `kai`
        },
        "expense.wi": {
            section: `app_settings`,
            key: `wi`
        },
        "bgv.v2": {
            section: `addons`,
            key: `bgv`
        },
        "peoplexp.v2": {
            section: `addons`,
            key: `peoplexp`
        },
        "timesheet.legacy": {
            section: `app_settings`,
            key: `legacy_timesheet`
        },
        "learn.v2": {
            section: `app_settings`,
            key: `learn`
        },
        "surveys.v2": {
            section: `app_settings`,
            key: `surveys`
        },
        "surveys.intercept": {
            section: `app_settings`,
            key: `surveys_intercept`
        },
        "search.v2": {
            section: `app_settings`,
            key: `kai`
        },
        "search.ai": {
            section: `app_settings`,
            key: `kai`
        },
        "reports.v2": {
            section: `app_settings`,
            key: `aireport`
        },
        "statutory.v2": {
            section: `app_settings`,
            key: `compliance`
        },
        "hiring.v2": {
            section: `app_settings`,
            key: `ats`
        },
        "kaihub.connectors": {
            section: `app_settings`,
            key: `mcp_connector`
        },
        "localization.v2": {
            section: `app_settings`,
            key: `localization`
        },
        "insurance.v2": {
            section: `app_settings`,
            key: `insurance`
        },
        "insurance.ai": {
            section: `app_settings`,
            key: `insurance_ai`
        },
        "assets.v2": {
            section: `app_settings`,
            key: `assets_v2`
        },
        "directory.all": {
            section: `app_settings`,
            key: `show_directory`,
            absent: !0
        },
        "directory.managers": {
            section: `app_settings`,
            key: `show_manager_directory`,
            absent: !0
        },
        "kaihub.v2": {
            section: `app_settings`,
            key: `kaihub`
        },
        "idstudio.v2": {
            section: `app_settings`,
            key: `idstudio`
        },
        "dashboard.v2": {
            section: `app_settings`,
            key: `dashboard`,
            absent: !0
        },
        "onboarding.v2": {
            section: `app_settings`,
            key: `onboarding`,
            absent: !0
        },
        "referrals.v2": {
            section: `app_settings`,
            key: `referral`
        },
        "referrals.rewards": {
            section: `app_settings`,
            key: `referral_rewards`
        },
        "ca.managed": {
            section: `app_settings`,
            key: `ca_managed`
        },
        "pms.legacy": {
            section: `app_settings`,
            key: `pms_legacy`
        }
    },
    o = null,
    s = null,
    c = `idle`,
    l = new Set;

function u(e) {
    c = e, l.forEach(e => {
        e()
    })
}

function d(e, t) {
    let n = {};
    for (let [r, i] of Object.entries(a)) {
        let a = i.section === `addons` ? t : e;
        n[r] = a[i.key] === void 0 ? i.absent === !0 : a[i.key] === !0
    }
    return n
}
var f = {
    appSettings: {},
    addons: {}
};
async function p() {
    try {
        let e = await fetch(`/kapi/v1/ca/flags/`, {
            credentials: `include`,
            headers: {
                Accept: `application/json`
            }
        });
        if (e.ok) {
            let t = await e.json();
            return {
                appSettings: t ? .data ? .app_settings ? ? {},
                addons: t ? .data ? .addons ? ? {}
            }
        }
        if (e.status === 401) return null;
        if (e.status === 403) return (await e.json().catch(() => null)) ? .error ? .code ? f : null
    } catch {}
    return f
}

function m() {
    if (s) return s;
    let e = o !== null,
        t = () => {
            e || u(`error`)
        };
    return e || u(`loading`), s = (async () => {
        let e = null;
        try {
            if (e = await fetch(`/kapi/v1/company/dashboard/`, {
                    credentials: `include`,
                    headers: {
                        Accept: `application/json`
                    }
                }), e.ok) {
                let t = await e.json();
                o = d(t ? .data ? .app_settings ? ? t ? .data ? .shell ? .app_settings ? ? {}, t ? .data ? .addons ? ? t ? .data ? .shell ? .addons ? ? {}), u(`loaded`);
                return
            }
        } catch {}
        if (e ? .status === 401) {
            t();
            return
        }
        let n = await p();
        n ? (o = d(n.appSettings, n.addons), u(`loaded`)) : t()
    })(), s
}

function h() {
    return o
}
var g = new Set;

function _() {
    g.forEach(e => {
        try {
            e()
        } catch {}
    })
}

function v() {
    return s = null, m().then(_, e => {
        throw _(), e
    })
}

function y(e) {
    if (i.has(e)) return !0;
    if (o && e in o) return o[e];
    if (S.has(e) || b.has(e)) return !1;
    let t = r[e];
    return x.has(e) ? {
        BASE_URL: `/`,
        DEV: !1,
        MODE: `production`,
        PROD: !0,
        SSR: !1,
        TSS_INLINE_CSS_ENABLED: `false`,
        VITE_API_BASE_URL: ``,
        VITE_FLAG_ATTENDANCE_ROSTER_IMPORT_V2: `true`,
        VITE_FLAG_ATTENDANCE_V2: `true`,
        VITE_FLAG_BGV_V2: `true`,
        VITE_FLAG_CA_V2: `true`,
        VITE_FLAG_COMPANY_PROFILE_V2: `true`,
        VITE_FLAG_DASHBOARD_V2: `true`,
        VITE_FLAG_DIRECTORY_V2: `true`,
        VITE_FLAG_EXPENSE_V2: `true`,
        VITE_FLAG_EXPENSE_WI: `true`,
        VITE_FLAG_IDSTUDIO_V2: `true`,
        VITE_FLAG_LEAVE_V2: `true`,
        VITE_FLAG_MY_PROFILE_V2: `true`,
        VITE_FLAG_ONBOARDING_V2: `true`,
        VITE_FLAG_PAYROLL_V2: `true`,
        VITE_FLAG_PEOPLEXP_V2: `true`,
        VITE_FLAG_PMS_V2: `true`,
        VITE_FLAG_WI_V2: `true`,
        VITE_GOOGLE_MAPS_API_KEY: `AIzaSyDHo5FVAz3CRduynvbuUjMPoBi4xlD9rZ0`,
        VITE_MACHAX_URL: ``,
        VITE_USE_MSW: `false`
    }[t] !== `false` : {
        BASE_URL: `/`,
        DEV: !1,
        MODE: `production`,
        PROD: !0,
        SSR: !1,
        TSS_INLINE_CSS_ENABLED: `false`,
        VITE_API_BASE_URL: ``,
        VITE_FLAG_ATTENDANCE_ROSTER_IMPORT_V2: `true`,
        VITE_FLAG_ATTENDANCE_V2: `true`,
        VITE_FLAG_BGV_V2: `true`,
        VITE_FLAG_CA_V2: `true`,
        VITE_FLAG_COMPANY_PROFILE_V2: `true`,
        VITE_FLAG_DASHBOARD_V2: `true`,
        VITE_FLAG_DIRECTORY_V2: `true`,
        VITE_FLAG_EXPENSE_V2: `true`,
        VITE_FLAG_EXPENSE_WI: `true`,
        VITE_FLAG_IDSTUDIO_V2: `true`,
        VITE_FLAG_LEAVE_V2: `true`,
        VITE_FLAG_MY_PROFILE_V2: `true`,
        VITE_FLAG_ONBOARDING_V2: `true`,
        VITE_FLAG_PAYROLL_V2: `true`,
        VITE_FLAG_PEOPLEXP_V2: `true`,
        VITE_FLAG_PMS_V2: `true`,
        VITE_FLAG_WI_V2: `true`,
        VITE_GOOGLE_MAPS_API_KEY: `AIzaSyDHo5FVAz3CRduynvbuUjMPoBi4xlD9rZ0`,
        VITE_MACHAX_URL: ``,
        VITE_USE_MSW: `false`
    }[t] === `true`
}
var b = new Set([`attendance.penaltyEngineV2`, `timesheet.legacy`, `guide.v1`]),
    x = new Set([`attendance.penaltyConfig`, `attendance.geofenceEditor`]),
    S = new Set([`pms.legacy`]);

function C(e) {
    return y(e)
}

function w(e) {
    return y(e)
}

function T(e) {
    return l.add(e), () => {
        l.delete(e)
    }
}
var E = () => c;

function D(e) {
    let t = (0, n.useSyncExternalStore)(T, E, E);
    return (0, n.useEffect)(() => {
        c === `idle` && m()
    }, []), {
        value: y(e),
        loaded: i.has(e) || t === `loaded` && o !== null && e in o,
        loading: t === `idle` || t === `loading`,
        error: t === `error`,
        refetch: v
    }
}
export {
    w as a, v as i, C as n, D as o, h as r, m as t
};