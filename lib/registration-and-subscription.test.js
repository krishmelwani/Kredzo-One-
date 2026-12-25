'use strict';

const test = require('node:test');
const assert = require('node:assert/strict');
const {
  OTP_VERIFICATION_ENABLED,
  validatePassword,
  validateRegistrationPayload,
} = require('./registration-service');
const {
  FREE_FOREVER_PLAN_KEY,
  FREE_FOREVER_ENABLED_FEATURES,
  PREMIUM_GATE_DEFS,
  defaultFreeForeverSubscription,
  buildGatesMap,
  buildEntitlementsPayload,
  buildGatesPayload,
  buildOverviewPayload,
  checkFreeForeverApiAccess,
} = require('./subscription-service');

function validPayload(overrides = {}) {
  return {
    first_name: 'Asha',
    last_name: 'Verma',
    email: 'asha.verma@acme.example',
    country_code: '+91',
    phone: '9876543210',
    password: 'Password1',
    confirm_password: 'Password1',
    team_size: '11–20',
    consent: true,
    ...overrides,
  };
}

test('OTP is temporarily disabled and phone is never marked verified', () => {
  assert.equal(OTP_VERIFICATION_ENABLED, false);
  const res = validateRegistrationPayload(validPayload());
  assert.equal(res.ok, true);
  assert.equal(res.data.otp_required, false);
  assert.equal(res.data.phone_verified, false);
  assert.equal(res.data.team_size, '11-20');
});

test('validatePassword enforces >=8 chars, >=1 uppercase, and >=1 number', () => {
  assert.equal(validatePassword('Abcdef1').ok, false); // too short
  assert.equal(validatePassword('abcdefg1').ok, false); // no uppercase
  assert.equal(validatePassword('Abcdefgh').ok, false); // no number
  assert.equal(validatePassword('Abcdefg1').ok, true);
});

test('validateRegistrationPayload rejects invalid inputs cleanly', () => {
  assert.equal(validateRegistrationPayload(validPayload({ first_name: '' })).code, 'VALIDATION_ERROR');
  assert.equal(validateRegistrationPayload(validPayload({ last_name: '   ' })).code, 'VALIDATION_ERROR');
  assert.equal(validateRegistrationPayload(validPayload({ email: 'not-an-email' })).code, 'VALIDATION_ERROR');
  assert.equal(validateRegistrationPayload(validPayload({ country_code: '+999' })).code, 'VALIDATION_ERROR');
  assert.equal(validateRegistrationPayload(validPayload({ phone: '123' })).code, 'VALIDATION_ERROR');
  assert.equal(validateRegistrationPayload(validPayload({ password: 'weak', confirm_password: 'weak' })).code, 'WEAK_PASSWORD');
  assert.equal(validateRegistrationPayload(validPayload({ confirm_password: 'Password2' })).code, 'PASSWORD_MISMATCH');
  assert.equal(validateRegistrationPayload(validPayload({ team_size: '1-5' })).code, 'VALIDATION_ERROR');
  assert.equal(validateRegistrationPayload(validPayload({ consent: false })).code, 'CONSENT_REQUIRED');
});

test('Free Forever enables exact 4 core feature groups and locks all 22 SPA premium gates', () => {
  assert.deepEqual(FREE_FOREVER_ENABLED_FEATURES, [
    'core_hrms_payroll_attendance_leave',
    'statutory_pf_esi_pt_tds',
    'employee_self_service_mobile',
    'web_mobile_clock_in',
  ]);
  assert.equal(PREMIUM_GATE_DEFS.length, 22);

  const freeSub = defaultFreeForeverSubscription('comp-1');
  const gates = buildGatesMap(freeSub);
  assert.equal(Object.keys(gates).length, 22);
  for (const def of PREMIUM_GATE_DEFS) {
    assert.equal(gates[def.key].locked, true, `Expected gate ${def.key} to be locked on Free Forever`);
  }

  const paidSub = { ...freeSub, plan_key: 'elite', is_free_forever: false, price_monthly: 4999 };
  const paidGates = buildGatesMap(paidSub);
  for (const def of PREMIUM_GATE_DEFS) {
    assert.equal(paidGates[def.key].locked, false, `Expected gate ${def.key} to be unlocked on paid plan`);
  }
});

test('checkFreeForeverApiAccess allows core HRMS/payroll/statutory/self-service/clock-in and blocks premium modules', () => {
  const freeSub = defaultFreeForeverSubscription('comp-1');

  // Allowed core routes
  const allowed = [
    '/kapi/v1/company/dashboard/bootstrap/',
    '/kapi/v1/me/personal/',
    '/kapi/v1/employees/',
    '/kapi/v1/attendance/attendanceLog/clockIn/',
    '/kapi/v1/attendance/attendanceLog/clockOut/',
    '/kapi/v1/leave/requests/',
    '/kapi/v1/holiday/list/',
    '/kapi/v1/payroll/payslips/',
    '/kapi/v1/statutory/pf/',
    '/kapi/v1/subscription/overview/',
    '/kapi/v1/subscription/entitlements/',
  ];
  for (const p of allowed) {
    assert.equal(checkFreeForeverApiAccess(freeSub, p).allowed, true, `Expected ${p} to be allowed`);
  }

  // Blocked premium routes (including uppercase & query string evasion tests)
  const blocked = [
    '/kapi/v1/timesheet/projects/',
    '/kapi/v1/TimeSheet/projects/?page=1',
    '/kapi/v1/biometric/devices/',
    '/kapi/v1/assets/list/',
    '/kapi/v1/pms/goals/',
    '/kapi/v1/learn/courses/',
    '/kapi/v1/hiring/jobs/',
    '/kapi/v1/bgv/checks/',
    '/kapi/v1/wi/dashboard/',
    '/kapi/v1/expense/claims/',
    '/kapi/v1/loans/requests/',
    '/kapi/v1/letters/templates/',
    '/kapi/v1/insurance/policies/',
    '/kapi/v1/surveys/active/',
    '/kapi/v1/idstudio/cards/',
    '/kapi/v1/attendance/off-day-work/',
    '/kapi/v1/attendance/attendanceLog/requestAnomaly/',
    '/kapi/v1/attendance/attendanceLog/admin_overtime_log/',
    '/kapi/v1/attendance/rule_set/updateRosterRule/',
  ];
  for (const p of blocked) {
    const res = checkFreeForeverApiAccess(freeSub, p);
    assert.equal(res.allowed, false, `Expected ${p} to be blocked on Free Forever`);
    assert.equal(res.status, 403);
    assert.equal(res.code, 'PLAN_UPGRADE_REQUIRED');
  }

  // Paid plan unlocks blocked routes
  const paidSub = { ...freeSub, plan_key: 'enterprise', is_free_forever: false };
  assert.equal(checkFreeForeverApiAccess(paidSub, '/kapi/v1/timesheet/projects/').allowed, true);
  assert.equal(checkFreeForeverApiAccess(paidSub, '/kapi/v1/biometric/devices/').allowed, true);
});

test('subscription API payload builders return Free Forever contract with 6-seat enforcement and no expiry', () => {
  const freeSub = defaultFreeForeverSubscription('comp-1');

  const overview = buildOverviewPayload(freeSub, 4);
  assert.equal(overview.status, 'success');
  assert.equal(overview.data.is_free_forever, true);
  assert.equal(overview.data.subscription.plan_key, FREE_FOREVER_PLAN_KEY);
  assert.equal(overview.data.subscription.status, 'active');
  assert.equal(overview.data.subscription.end, null);
  assert.equal(overview.data.subscription.seats_purchased, 6);
  assert.equal(overview.data.seats.seats_total, 6);
  assert.equal(overview.data.seats.seats_used, 4);
  assert.equal(overview.data.seats.seats_available, 2);
  assert.equal(overview.data.seats.seat_enforced_plan, true);
  assert.equal(overview.data.seats.over_limit, false);

  const ent = buildEntitlementsPayload(freeSub, { maxEmployees: 6, seatsUsed: 6 });
  assert.equal(ent.status, 'success');
  assert.equal(ent.data.plan.tier, 'free');
  assert.equal(ent.data.plan.price_monthly, 0);
  assert.equal(ent.data.seats.seats_total, 6);
  assert.equal(ent.data.seats.seats_available, 0);
  assert.equal(ent.data.seats.seat_enforced_plan, true);
  assert.equal(ent.data.entitlements.length, 26); // 4 core + 22 premium
  assert.equal(ent.data.entitlements.filter((e) => e.effective_allowed).length, 4);
  assert.equal(ent.data.entitlements.filter((e) => !e.effective_allowed).length, 22);

  const gatesPayload = buildGatesPayload(freeSub);
  assert.equal(gatesPayload.status, 'success');
  assert.equal(gatesPayload.data.gating.enforcement, true);
  assert.equal(Object.keys(gatesPayload.data.gates).length, 22);
});
