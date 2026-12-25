'use strict';

const FREE_FOREVER_PLAN_KEY = 'free_forever';
const FREE_FOREVER_PLAN_NAME = 'Free Forever';
const FREE_PLAN_SEAT_LIMIT = 6;

const FREE_FOREVER_ENABLED_FEATURES = Object.freeze([
  'core_hrms_payroll_attendance_leave',
  'statutory_pf_esi_pt_tds',
  'employee_self_service_mobile',
  'web_mobile_clock_in',
]);

// Exact 22 premium gates verified in Kredily's compiled SPA (public/assets/index-BxvwRR6o.js)
const PREMIUM_GATE_DEFS = Object.freeze([
  { key: 'selfie', feature_key: 'show_selfie_attendance', need: 'payroll_os', name: 'Selfie Capture' },
  { key: 'gps', feature_key: 'gps_attendance', need: 'payroll_os', name: 'GPS Attendance' },
  { key: 'anomaly', feature_key: 'attendance_penalty_rules', need: 'professional', name: 'Anomaly Tracking' },
  { key: 'autoDeduct', feature_key: 'attendance_penalty_rules', need: 'professional', name: 'Auto Deduction' },
  { key: 'latePenalty', feature_key: 'attendance_penalty_rules', need: 'professional', name: 'Late Arrival Penalty' },
  { key: 'penaltyLogs', feature_key: 'attendance_penalty_rules', need: 'professional', name: 'Penalty & Deduction Logs' },
  { key: 'attAnalytics', feature_key: 'attendance_analytics', need: 'payroll_os', name: 'Attendance Analytics' },
  { key: 'ot', feature_key: 'attendance_overtime_rule', need: 'professional', name: 'Overtime Calculation' },
  { key: 'compOff', feature_key: 'attendance_comp_off_rule', need: 'professional', name: 'Comp-Off Auto-Credit' },
  { key: 'geo', feature_key: 'attendance_geo_fencing', need: 'enterprise', name: 'Geofencing' },
  { key: 'ip', feature_key: 'ip_restriction', need: 'enterprise', name: 'IP Address Restriction' },
  { key: 'rotational', feature_key: 'roster_management', need: 'elite', name: 'Rotational Shift · Roster' },
  { key: 'autoClock', feature_key: 'attendance_autoclock', need: 'elite', name: 'Klocky — Auto Clock-In/Out' },
  { key: 'faceAI', feature_key: 'attendance_frs_rule', need: 'seat', name: 'KredEYE — Face AI Attendance' },
  { key: 'liveTrack', feature_key: 'attendance_geotracking', need: 'seat', name: 'Live Tracking' },
  { key: 'ats', feature_key: 'ats', need: 'seat', name: 'ATS — Applicant Tracking' },
  { key: 'bgv', feature_key: 'bgv', need: 'seat', name: 'Background Verification' },
  { key: 'pms', feature_key: 'performance_management', need: 'elite', name: 'Performance Management' },
  { key: 'learn', feature_key: 'upgrade_learn', need: 'elite', name: 'Learn — LMS' },
  { key: 'assets', feature_key: 'asset_management', need: 'enterprise', name: 'Asset Management' },
  { key: 'timesheet', feature_key: 'timesheet', need: 'elite', name: 'Timesheet' },
  { key: 'wi', feature_key: 'upgrade_wi', need: 'elite', name: 'Workforce Intelligence' },
]);

// Backend API prefixes gated on Free Forever accounts (4 included core feature groups stay unlocked!)
const FREE_FOREVER_BLOCKED_API_PREFIXES = Object.freeze([
  { prefix: '/kapi/v1/timesheet', gate: 'timesheet', name: 'Timesheet' },
  { prefix: '/kapi/v1/assets', gate: 'assets', name: 'Asset Management' },
  { prefix: '/kapi/v1/pms', gate: 'pms', name: 'Performance Management' },
  { prefix: '/kapi/v1/learn', gate: 'learn', name: 'Learn — LMS' },
  { prefix: '/kapi/v1/hiring', gate: 'ats', name: 'ATS — Applicant Tracking' },
  { prefix: '/kapi/v1/bgv', gate: 'bgv', name: 'Background Verification' },
  { prefix: '/kapi/v1/wi', gate: 'wi', name: 'Workforce Intelligence' },
  { prefix: '/kapi/v1/biometric', gate: 'faceAI', name: 'KredEYE — Biometric / Face AI' },
  { prefix: '/kapi/v1/expense', gate: 'expense', name: 'Expense Management' },
  { prefix: '/kapi/v1/loans', gate: 'loans', name: 'Loans & Advances' },
  { prefix: '/kapi/v1/letters', gate: 'letters', name: 'HR Letters' },
  { prefix: '/kapi/v1/insurance', gate: 'insurance', name: 'Employee Insurance' },
  { prefix: '/kapi/v1/surveys', gate: 'surveys', name: 'Employee Surveys' },
  { prefix: '/kapi/v1/idstudio', gate: 'idstudio', name: 'ID Studio' },
  { prefix: '/kapi/v1/attendance/off-day-work', gate: 'compOff', name: 'Comp-Off / Off-Day Work' },
  { prefix: '/kapi/v1/attendance/attendanceLog/requestAnomaly', gate: 'anomaly', name: 'Anomaly Tracking' },
  { prefix: '/kapi/v1/attendance/attendanceLog/bulkUpdateAnomaly', gate: 'anomaly', name: 'Anomaly Tracking' },
  { prefix: '/kapi/v1/attendance/attendanceLog/responseAnomaly', gate: 'anomaly', name: 'Anomaly Tracking' },
  { prefix: '/kapi/v1/attendance/attendanceLog/admin_overtime_log', gate: 'ot', name: 'Overtime Calculation' },
  { prefix: '/kapi/v1/attendance/rule_set/updateRosterRule', gate: 'rotational', name: 'Rotational Shift · Roster' },
  { prefix: '/kapi/v1/attendance/rule_set/applyRosterRule', gate: 'rotational', name: 'Rotational Shift · Roster' },
  { prefix: '/kapi/v1/attendance/rule_set/rosterCell', gate: 'rotational', name: 'Rotational Shift · Roster' },
]);

function defaultFreeForeverSubscription(companyId = null) {
  return {
    id: null,
    company_id: companyId,
    plan_key: FREE_FOREVER_PLAN_KEY,
    plan_name: FREE_FOREVER_PLAN_NAME,
    price_monthly: 0,
    currency: 'INR',
    status: 'active',
    is_free_forever: true,
    starts_on: new Date().toISOString(),
    ends_on: null,
    enabled_features: [...FREE_FOREVER_ENABLED_FEATURES],
  };
}

async function getCompanySubscription(sb, companyId) {
  if (!sb || !companyId) return defaultFreeForeverSubscription(companyId);
  try {
    const { data, error } = await sb
      .from('company_subscriptions')
      .select('id, company_id, plan_key, plan_name, price_monthly, currency, status, is_free_forever, starts_on, ends_on, enabled_features')
      .eq('company_id', companyId)
      .maybeSingle();
    if (error || !data) {
      // Safe least-privilege fallback: treat missing row/table as Free Forever (never elevate to paid!)
      return defaultFreeForeverSubscription(companyId);
    }
    return {
      ...data,
      price_monthly: Number(data.price_monthly ?? 0),
      is_free_forever: data.plan_key === FREE_FOREVER_PLAN_KEY || Boolean(data.is_free_forever),
      enabled_features: Array.isArray(data.enabled_features) ? data.enabled_features : [...FREE_FOREVER_ENABLED_FEATURES],
    };
  } catch {
    return defaultFreeForeverSubscription(companyId);
  }
}

function buildGatesMap(sub) {
  const isFree = !sub || sub.is_free_forever || sub.plan_key === FREE_FOREVER_PLAN_KEY;
  const gates = {};
  for (const def of PREMIUM_GATE_DEFS) {
    gates[def.key] = {
      locked: isFree,
      need: def.need,
      reason: isFree
        ? `${def.name} is locked on the Free Forever plan. Upgrade your plan to unlock.`
        : 'included',
      price: def.need === 'seat' ? 'Add-on' : 'Upgrade',
      limit: null,
    };
  }
  return gates;
}

function resolveSeatBlock(sub, seatInfoOrUsed) {
  const isFree = !sub || sub.is_free_forever || sub.plan_key === FREE_FOREVER_PLAN_KEY;
  if (seatInfoOrUsed && typeof seatInfoOrUsed === 'object') {
    const used = Math.max(0, Number(seatInfoOrUsed.seatsUsed ?? seatInfoOrUsed.seats_used ?? 0));
    const total = Number.isInteger(seatInfoOrUsed.maxEmployees) && seatInfoOrUsed.maxEmployees > 0
      ? seatInfoOrUsed.maxEmployees
      : (isFree ? FREE_PLAN_SEAT_LIMIT : FREE_PLAN_SEAT_LIMIT);
    return {
      seats_total: total,
      seats_used: used,
      seats_available: Math.max(0, total - used),
      seat_enforced_plan: true,
      over_limit: used > total,
    };
  }
  const used = Math.max(0, Number(seatInfoOrUsed ?? 1));
  const total = FREE_PLAN_SEAT_LIMIT;
  return {
    seats_total: isFree ? total : total,
    seats_used: used,
    seats_available: Math.max(0, total - used),
    seat_enforced_plan: true,
    over_limit: used > total,
  };
}

function buildEntitlementsPayload(sub, seatInfoOrUsed = 1) {
  const isFree = !sub || sub.is_free_forever || sub.plan_key === FREE_FOREVER_PLAN_KEY;
  const seats = resolveSeatBlock(sub, seatInfoOrUsed);
  const coreEntitlements = FREE_FOREVER_ENABLED_FEATURES.map((key) => ({
    feature_key: key,
    display_name: {
      core_hrms_payroll_attendance_leave: 'Payroll, HR, Attendance & Leave',
      statutory_pf_esi_pt_tds: 'PF / ESI / PT / TDS Statutory Calculations',
      employee_self_service_mobile: 'Employee Self-Service & Mobile App',
      web_mobile_clock_in: 'Web & Mobile Clock-In',
    }[key] || key,
    allowed: true,
    effective_allowed: true,
    reason: 'Included in Free Forever plan',
    source: 'plan',
    in_grace: false,
    enforcement_mode: 'enforce',
  }));
  const premiumEntitlements = PREMIUM_GATE_DEFS.map((def) => ({
    feature_key: def.feature_key,
    display_name: def.name,
    allowed: !isFree,
    effective_allowed: !isFree,
    reason: isFree ? 'Upgrade required' : 'Included in plan',
    source: 'plan',
    in_grace: false,
    enforcement_mode: 'enforce',
  }));
  return {
    status: 'success',
    data: {
      entitlements: [...coreEntitlements, ...premiumEntitlements],
      has_doc: true,
      plan: {
        key: sub?.plan_key || FREE_FOREVER_PLAN_KEY,
        name: sub?.plan_name || FREE_FOREVER_PLAN_NAME,
        price_monthly: Number(sub?.price_monthly ?? 0),
        price_display: isFree ? '₹0/month' : `₹${Number(sub?.price_monthly ?? 0)}/month`,
        is_trial: false,
        tier: isFree ? 'free' : 'paid',
        features: [...(sub?.enabled_features || FREE_FOREVER_ENABLED_FEATURES)],
      },
      gates: buildGatesMap(sub),
      gating: { enabled: true, enforcement: true, checkout: false },
      seats,
    },
    message: 'OK',
  };
}

function buildGatesPayload(sub) {
  return {
    status: 'success',
    data: {
      gates: buildGatesMap(sub),
      gating: { enabled: true, enforcement: true, checkout: false },
    },
    message: 'OK',
  };
}

function buildOverviewPayload(sub, seatInfoOrUsed = 1) {
  const isFree = !sub || sub.is_free_forever || sub.plan_key === FREE_FOREVER_PLAN_KEY;
  const seats = resolveSeatBlock(sub, seatInfoOrUsed);
  return {
    status: 'success',
    data: {
      subscription: {
        plan_key: sub?.plan_key || FREE_FOREVER_PLAN_KEY,
        plan_name: sub?.plan_name || FREE_FOREVER_PLAN_NAME,
        status: sub?.status || 'active',
        start: sub?.starts_on || null,
        end: isFree ? null : (sub?.ends_on || null),
        seats_purchased: seats.seats_total,
        enforcement_mode: 'enforce',
      },
      seats,
      warnings: seats.over_limit
        ? [`Seat limit exceeded (${seats.seats_used}/${seats.seats_total} seats used). Deactivate an employee or upgrade your plan.`]
        : [],
      can_buy_seats: false,
      is_free_forever: isFree,
    },
    message: 'OK',
  };
}

function matchesBlockedPrefix(apiPath) {
  const clean = String(apiPath || '').split('?')[0].replace(/\/+$/, '').toLowerCase();
  for (const rule of FREE_FOREVER_BLOCKED_API_PREFIXES) {
    const p = rule.prefix.toLowerCase();
    if (clean === p || clean.startsWith(`${p}/`)) {
      return rule;
    }
  }
  return null;
}

function checkFreeForeverApiAccess(sub, apiPath) {
  const isFree = !sub || sub.is_free_forever || sub.plan_key === FREE_FOREVER_PLAN_KEY;
  if (!isFree) return { allowed: true };
  const rule = matchesBlockedPrefix(apiPath);
  if (rule) {
    return {
      allowed: false,
      status: 403,
      code: 'PLAN_UPGRADE_REQUIRED',
      gate: rule.gate,
      featureName: rule.name,
      detail: `${rule.name} is locked on the Free Forever plan (₹0/month). Upgrade your plan to unlock this feature.`,
    };
  }
  return { allowed: true };
}

module.exports = {
  FREE_FOREVER_PLAN_KEY,
  FREE_FOREVER_PLAN_NAME,
  FREE_PLAN_SEAT_LIMIT,
  FREE_FOREVER_ENABLED_FEATURES,
  PREMIUM_GATE_DEFS,
  FREE_FOREVER_BLOCKED_API_PREFIXES,
  defaultFreeForeverSubscription,
  getCompanySubscription,
  buildGatesMap,
  buildEntitlementsPayload,
  buildGatesPayload,
  buildOverviewPayload,
  matchesBlockedPrefix,
  checkFreeForeverApiAccess,
};
