'use strict';

const test = require('node:test');
const assert = require('node:assert/strict');
const profileSections = require('./profile-sections-store');
const hrmsOps = require('./hrms-operations-store');

const COMPANY_ID = '11111111-1111-4111-8111-111111111111';
const EMP_ID = '22222222-2222-4222-8222-222222222222';
const OTHER_EMP_ID = '33333333-3333-4333-8333-333333333333';

function makeActor(overrides = {}) {
  return {
    id: EMP_ID,
    company_id: COMPANY_ID,
    roleKey: 'employee',
    isAdmin: false,
    isCeo: false,
    isManager: false,
    ...overrides,
  };
}

function makeFakeSb(handlers) {
  return {
    from(table) {
      const state = { table, op: 'select', payload: null, filters: [] };
      const chain = {
        select(cols) { state.cols = cols; return chain; },
        insert(p) { state.op = 'insert'; state.payload = p; return chain; },
        update(p) { state.op = 'update'; state.payload = p; return chain; },
        upsert(p) { state.op = 'upsert'; state.payload = p; return chain; },
        delete() { state.op = 'delete'; return chain; },
        eq(k, v) { state.filters.push([k, v]); return chain; },
        gte() { return chain; },
        lte() { return chain; },
        in() { return chain; },
        ilike() { return chain; },
        or() { return chain; },
        order() { return chain; },
        limit() { return chain; },
        single() { return Promise.resolve(handlers(state)); },
        maybeSingle() { return Promise.resolve(handlers(state)); },
        then(resolve, reject) { return Promise.resolve(handlers(state)).then(resolve, reject); },
      };
      return chain;
    },
    rpc(name, args) {
      return Promise.resolve(handlers({ table: `rpc:${name}`, op: 'rpc', payload: args, filters: [] }));
    },
  };
}

test('updatePersonalProfile enforces self-only for basic employee and updates phone on employees table', async () => {
  const emp = makeActor();
  const calls = [];
  const sb = makeFakeSb((st) => {
    calls.push(st);
    if (st.table === 'employees' && st.op === 'select') {
      return {
        data: { id: EMP_ID, company_id: COMPANY_ID, first_name: 'Asha', middle_name: '', last_name: 'Rao', official_email: 'asha@acme.test', phone: '111', employee_logo_type: 'square' },
        error: null,
      };
    }
    if (st.table === 'employees' && st.op === 'update') {
      return {
        data: { id: EMP_ID, company_id: COMPANY_ID, first_name: 'Asha', middle_name: '', last_name: 'Rao', official_email: 'asha@acme.test', phone: st.payload.phone, employee_logo_type: 'square' },
        error: null,
      };
    }
    return { data: null, error: null };
  });

  const denied = await profileSections.updatePersonalProfile(sb, emp, OTHER_EMP_ID, { phone_number: '999' });
  assert.equal(denied.ok, false);
  assert.equal(denied.status, 403);

  const ok = await profileSections.updatePersonalProfile(sb, emp, EMP_ID, { phone_number: '+91-9876543210' });
  assert.equal(ok.ok, true);
  assert.equal(ok.body.data.personal.phone_number, '+91-9876543210');
  const upd = calls.find((c) => c.table === 'employees' && c.op === 'update');
  assert.ok(upd);
  assert.equal(upd.payload.phone, '+91-9876543210');
});

test('updatePersonalProfile honestly reports 403 when RLS blocks basic employee sensitive details write', async () => {
  const emp = makeActor();
  const sb = makeFakeSb((st) => {
    if (st.table === 'employees' && st.op === 'select') {
      return { data: { id: EMP_ID, company_id: COMPANY_ID, first_name: 'Asha', last_name: 'Rao', official_email: 'asha@acme.test' }, error: null };
    }
    if (st.table === 'employee_sensitive_details' && st.op === 'upsert') {
      return { data: null, error: { code: '42501', message: 'new row violates row-level security policy' } };
    }
    return { data: null, error: null };
  });

  const res = await profileSections.updatePersonalProfile(sb, emp, EMP_ID, { date_of_birth: '1995-04-02' });
  assert.equal(res.ok, false);
  assert.equal(res.status, 403);
  assert.equal(res.code, 'SENSITIVE_SELF_WRITE_RESTRICTED');
});

test('updateWorkBasic blocks basic employee and allows HR Admin with company scoping', async () => {
  const emp = makeActor();
  const hr = makeActor({ roleKey: 'hr_admin', isAdmin: true });
  const denied = await profileSections.updateWorkBasic(makeFakeSb(() => ({ data: null, error: null })), emp, EMP_ID, { work_location: 'Mumbai' });
  assert.equal(denied.ok, false);
  assert.equal(denied.status, 403);

  const calls = [];
  const sb = makeFakeSb((st) => {
    calls.push(st);
    if (st.table === 'employees' && st.op === 'select') {
      return { data: { id: EMP_ID, employee_number: 'E-1', employment_type: 'full_time', employment_status: 'active', date_of_join: '2024-01-01', work_location: 'Mumbai', departments: { name: 'Eng' }, designations: { name: 'SDE' } }, error: null };
    }
    return { data: [], error: null };
  });
  const ok = await profileSections.updateWorkBasic(sb, hr, EMP_ID, { work_location: 'Mumbai' });
  assert.equal(ok.ok, true);
  assert.equal(ok.body.data.work.work_location, 'Mumbai');
  const sel = calls.find((c) => c.table === 'employees' && c.op === 'select');
  assert.ok(sel.cols.includes('departments!employees_department_id_fkey(name)'));
});

test('Holiday CRUD enforces RBAC, validates YYYY-MM-DD, and returns SPA Zod-compatible payload', async () => {
  const emp = makeActor();
  const hr = makeActor({ roleKey: 'hr_admin', isAdmin: true });

  const denied = await hrmsOps.createHoliday(makeFakeSb(() => ({ data: null, error: null })), emp, { title: 'Test', date: '2026-01-26' });
  assert.equal(denied.ok, false);
  assert.equal(denied.status, 403);

  const badDate = await hrmsOps.createHoliday(makeFakeSb(() => ({ data: null, error: null })), hr, { title: 'Test', date: '26/01/2026' });
  assert.equal(badDate.ok, false);
  assert.equal(badDate.status, 400);

  const sb = makeFakeSb((st) => {
    if (st.table === 'holidays' && st.op === 'select') {
      return { data: [{ id: '44444444-4444-4444-8444-444444444444', holiday_date: '2026-01-26', name: 'Republic Day', location: 'Bengaluru, Mumbai', is_optional: false }], error: null };
    }
    return { data: null, error: null };
  });
  const list = await hrmsOps.listHolidaysPayload(sb, emp, 2026);
  assert.equal(list.ok, true);
  assert.equal(list.body.data.year, 2026);
  assert.equal(list.body.data.kpis.total, 1);
  assert.equal(list.body.data.kpis.mandatory, 1);
  assert.equal(list.body.data.holidays[0].title, 'Republic Day');
  assert.deepEqual(list.body.data.holidays[0].location_names, ['Bengaluru', 'Mumbai']);
});

test('Biometric device routes remain strictly CEO-only and block HR Admin', async () => {
  const hr = makeActor({ roleKey: 'hr_admin', isAdmin: true });
  const ceo = makeActor({ roleKey: 'ceo', isAdmin: true, isCeo: true });
  const sb = makeFakeSb(() => ({ data: [], error: null }));

  const blocked = await hrmsOps.listBiometricDevices(sb, hr);
  assert.equal(blocked.ok, false);
  assert.equal(blocked.status, 403);

  const allowed = await hrmsOps.listBiometricDevices(sb, ceo);
  assert.equal(allowed.ok, true);
});

test('Payroll cycles restrict access strictly to roles with payroll_access', async () => {
  const hrExec = makeActor({ roleKey: 'hr_executive', isAdmin: true });
  const fin = makeActor({ roleKey: 'finance_admin', isAdmin: true });
  const sb = makeFakeSb(() => ({ data: [], error: null }));

  const blocked = await hrmsOps.listPayrollCycles(sb, hrExec);
  assert.equal(blocked.ok, false);
  assert.equal(blocked.status, 403);

  const allowed = await hrmsOps.listPayrollCycles(sb, fin);
  assert.equal(allowed.ok, true);
});

test('decideTimesheetLog blocks basic employees from approving timesheet entries', async () => {
  const emp = makeActor();
  const mgr = makeActor({ isManager: true });
  const logId = '55555555-5555-4555-8555-555555555555';
  const sb = makeFakeSb((st) => ({ data: { id: logId, status: st.payload.status }, error: null }));

  const blocked = await hrmsOps.decideTimesheetLog(sb, emp, logId, 'approved');
  assert.equal(blocked.ok, false);
  assert.equal(blocked.status, 403);

  const ok = await hrmsOps.decideTimesheetLog(sb, mgr, logId, 'approved');
  assert.equal(ok.ok, true);
  assert.equal(ok.log.status, 'approved');
});
