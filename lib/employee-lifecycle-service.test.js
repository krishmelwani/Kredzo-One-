'use strict';

const test = require('node:test');
const assert = require('node:assert/strict');
const lc = require('./employee-lifecycle-service');
const { loadCurrentEmployee, createEmployee } = require('./supabase-store');
const { bulkImportEmployeesWithInvitations } = require('./employee-invitation-service');
const { updateEmployeeEmploymentStatus } = require('./profile-sections-store');

const CO_A = '11111111-1111-4111-8111-111111111111';
const CO_B = '99999999-9999-4999-8999-999999999999';
const CEO_A = '22222222-2222-4222-8222-222222222222';
const CEO_AUTH = 'bbbbbbb1-bbbb-4bbb-8bbb-bbbbbbbbbbb1';
const EMP_1 = '33333333-3333-4333-8333-333333333333';
const EMP_2 = '44444444-4444-4444-8444-444444444444';
const EMP_3 = '55555555-5555-4555-8555-555555555555';
const EMP_4 = '55555555-5555-4555-8555-555555555556';
const EMP_5 = '55555555-5555-4555-8555-555555555557';
const EMP_6 = '55555555-5555-4555-8555-555555555558';
const EMP_B = '66666666-6666-4666-8666-666666666666';
const AUTH_1 = 'aaaaaaa1-aaaa-4aaa-8aaa-aaaaaaaaaaa1';
const AUTH_2 = 'aaaaaaa2-aaaa-4aaa-8aaa-aaaaaaaaaaa2';
const AUTH_NEW = 'aaaaaaa9-aaaa-4aaa-8aaa-aaaaaaaaaaa9';
const AUTH_SHARED = 'aaaaaaa3-aaaa-4aaa-8aaa-aaaaaaaaaaa3';

function createMockDb(initial = {}) {
  const tables = {
    companies: [...(initial.companies || [])],
    employees: [...(initial.employees || [])],
    departments: [...(initial.departments || [])],
    designations: [...(initial.designations || [])],
    employee_invitations: [...(initial.employee_invitations || [])],
    payroll_payslips: [...(initial.payroll_payslips || [])],
  };
  const authCalls = { created: [], banned: [], unbanned: [], signedOut: [], deleted: [] };
  const storageCalls = { listed: [], removed: [] };
  const rpcCalls = [];
  const storageRemoveError = initial.storageRemoveError || null;
  const storageObjects = initial.storageObjects || {};
  const authDeleteError = initial.authDeleteError || null;
  const rpcError = initial.rpcError || null;
  const insertError = initial.insertError || null;
  let seq = 1;

  function matches(row, filters) {
    return filters.every(([op, col, val]) => {
      if (op === 'eq') return row[col] === val;
      if (op === 'neq') return row[col] !== val;
      if (op === 'ilike') return String(row[col] || '').toLowerCase() === String(val || '').toLowerCase();
      if (op === 'in') return val.includes(row[col]);
      if (op === 'is') return val === null ? row[col] == null : row[col] === val;
      return true;
    });
  }

  function makeQuery(tableName) {
    const state = { op: 'select', filters: [], patch: null, insertRow: null, limitN: null, mode: 'many' };
    const q = {
      select() { return q; },
      insert(row) { state.op = 'insert'; state.insertRow = row; return q; },
      update(patch) { state.op = 'update'; state.patch = patch; return q; },
      eq(col, val) { state.filters.push(['eq', col, val]); return q; },
      neq(col, val) { state.filters.push(['neq', col, val]); return q; },
      ilike(col, val) { state.filters.push(['ilike', col, val]); return q; },
      in(col, vals) { state.filters.push(['in', col, vals]); return q; },
      is(col, val) { state.filters.push(['is', col, val]); return q; },
      order() { return q; },
      limit(n) { state.limitN = n; return q; },
      single() { state.mode = 'single'; return execute(); },
      maybeSingle() { state.mode = 'maybe'; return execute(); },
      then(resolve, reject) { return execute().then(resolve, reject); },
    };

    async function execute() {
      const list = tables[tableName] || (tables[tableName] = []);
      if (state.op === 'insert') {
        if (insertError && tableName === 'employees') {
          return { data: null, error: insertError };
        }
        const rec = { id: state.insertRow.id || `77777777-7777-4777-8777-${String(seq++).padStart(12, '0')}`, ...state.insertRow };
        list.push(rec);
        return { data: state.mode === 'many' ? [rec] : { ...rec }, error: null };
      }
      if (state.op === 'update') {
        const updated = [];
        for (const row of list) {
          if (matches(row, state.filters)) {
            Object.assign(row, state.patch);
            updated.push({ ...row });
          }
        }
        if (state.mode === 'single') return { data: updated[0] || null, error: null };
        if (state.mode === 'maybe') return { data: updated[0] || null, error: null };
        return { data: updated, error: null };
      }
      let out = list.filter((r) => matches(r, state.filters)).map((r) => ({ ...r }));
      if (state.limitN !== null) out = out.slice(0, state.limitN);
      if (state.mode === 'single') return { data: out[0] || null, error: out[0] ? null : { message: 'Not found' } };
      if (state.mode === 'maybe') return { data: out[0] || null, error: null };
      return { data: out, error: null };
    }
    return q;
  }

  return {
    tables,
    authCalls,
    storageCalls,
    rpcCalls,
    from(t) { return makeQuery(t); },
    async rpc(fnName, args) {
      rpcCalls.push({ fnName, args });
      if (rpcError) return { data: null, error: rpcError };
      if (fnName !== 'permanently_delete_employees') return { data: null, error: { code: '42883', message: 'not found' } };
      const { p_company_id, p_employee_ids, p_actor_employee_id, p_actor_auth_user_id } = args;
      assert.ok(p_actor_employee_id, 'RPC must receive p_actor_employee_id');
      assert.ok(p_actor_auth_user_id, 'RPC must receive p_actor_auth_user_id');
      const toDelete = tables.employees.filter((e) => p_employee_ids.includes(e.id) && e.company_id === p_company_id);
      const storagePaths = toDelete.flatMap((e) => e.employee_logo ? [e.employee_logo] : []);
      const authUserIds = toDelete.map((e) => e.auth_user_id).filter(Boolean);
      tables.employees = tables.employees.filter((e) => !(p_employee_ids.includes(e.id) && e.company_id === p_company_id));
      tables.payroll_payslips = tables.payroll_payslips.filter((p) => !p_employee_ids.includes(p.employee_id));
      return {
        data: {
          deleted_count: toDelete.length,
          deleted_ids: toDelete.map((e) => e.id),
          auth_user_ids: authUserIds,
          storage_paths: storagePaths,
        },
        error: null,
      };
    },
    storage: {
      from() {
        return {
          async list(prefix) {
            storageCalls.listed.push(prefix);
            return { data: storageObjects[prefix] || [], error: null };
          },
          async remove(paths) {
            storageCalls.removed.push(...paths);
            return storageRemoveError ? { data: null, error: storageRemoveError } : { data: paths, error: null };
          },
        };
      },
    },
    auth: {
      admin: {
        async createUser(attrs) {
          authCalls.created.push(attrs);
          return { data: { user: { id: AUTH_NEW, email: attrs.email } }, error: null };
        },
        async updateUserById(uid, attrs) {
          if (attrs.ban_duration === 'none') authCalls.unbanned.push({ uid, attrs });
          else authCalls.banned.push({ uid, attrs });
          return { data: { user: { id: uid } }, error: null };
        },
        async signOut(uid, scope) { authCalls.signedOut.push({ uid, scope }); return { data: null, error: null }; },
        async deleteUser(uid) {
          authCalls.deleted.push(uid);
          return authDeleteError ? { data: null, error: authDeleteError } : { data: null, error: null };
        },
      },
    },
  };
}

const CEO_ACTOR = { id: CEO_A, company_id: CO_A, auth_user_id: CEO_AUTH, roleKey: 'ceo', isAdmin: true, isCeo: true, isManager: false };
const BASIC_ACTOR = { id: EMP_1, company_id: CO_A, auth_user_id: AUTH_1, roleKey: 'employee', isAdmin: false, isCeo: false, isManager: false };

test('Free Plan defaults to exactly 6 seats regardless of team_size and excludes inactive/exited', async () => {
  assert.equal(lc.FREE_PLAN_SEAT_LIMIT, 6);
  assert.equal(lc.mapStatusLabel('prejoinee'), 'Pre-joinee');

  const db = createMockDb({
    companies: [{ id: CO_A, team_size: '500+' }], // max_employees absent -> MUST still be 6, NOT 1000!
    employees: [
      { id: CEO_A, company_id: CO_A, employment_status: 'active' },
      { id: EMP_1, company_id: CO_A, employment_status: 'active' },
      { id: EMP_2, company_id: CO_A, employment_status: 'prejoinee' },
      { id: EMP_3, company_id: CO_A, employment_status: 'inactive' },
      { id: EMP_4, company_id: CO_A, employment_status: 'exited' },
    ],
  });
  const s = await lc.getCompanySeatSummary(db, CO_A);
  assert.equal(s.maxEmployees, 6);
  assert.equal(s.activeCount, 2);
  assert.equal(s.prejoineeCount, 1);
  assert.equal(s.inactiveCount, 1);
  assert.equal(s.exitedCount, 1);
  assert.equal(s.seatsUsed, 3);
  assert.equal(s.availableSeats, 3);
  assert.equal(s.overLimit, false);
});

test('Free Plan rejects the 7th employee and preserves custom purchased limits', async () => {
  const freeDb = createMockDb({
    companies: [{ id: CO_A, team_size: '500+', max_employees: 6 }],
    employees: [
      { id: CEO_A, company_id: CO_A, employee_number: 'E1', official_email: 'ceo@free.test', employment_status: 'active' },
      { id: EMP_1, company_id: CO_A, employee_number: 'E2', official_email: 'e2@free.test', employment_status: 'active' },
      { id: EMP_2, company_id: CO_A, employee_number: 'E3', official_email: 'e3@free.test', employment_status: 'active' },
      { id: EMP_3, company_id: CO_A, employee_number: 'E4', official_email: 'e4@free.test', employment_status: 'active' },
      { id: EMP_4, company_id: CO_A, employee_number: 'E5', official_email: 'e5@free.test', employment_status: 'prejoinee' },
      { id: EMP_5, company_id: CO_A, employee_number: 'E6', official_email: 'e6@free.test', employment_status: 'prejoinee' },
    ],
  });

  const seventh = await createEmployee(freeDb, CEO_ACTOR, { first_name: 'Seventh', official_email: 'e7@free.test' });
  assert.equal(seventh.ok, false);
  assert.equal(seventh.status, 409);
  assert.equal(seventh.code, 'SEAT_LIMIT_REACHED');

  const paidDb = createMockDb({
    companies: [{ id: CO_A, team_size: '1-10', max_employees: 12 }],
    employees: [
      { id: CEO_A, company_id: CO_A, employment_status: 'active' },
    ],
  });
  const paidSummary = await lc.getCompanySeatSummary(paidDb, CO_A);
  assert.equal(paidSummary.maxEmployees, 12);
  assert.equal(paidSummary.availableSeats, 11);
});

test('createEmployee cleans up orphaned Auth user if employees INSERT fails (e.g. concurrent seat limit race)', async () => {
  const db = createMockDb({
    companies: [{ id: CO_A, max_employees: 6 }],
    employees: [{ id: CEO_A, company_id: CO_A, employment_status: 'active' }],
    insertError: { code: '23514', message: 'EMPLOYEE_SEAT_LIMIT_REACHED: Company employee limit reached (6/6 seats used).' },
  });

  const res = await createEmployee(
    db,
    CEO_ACTOR,
    { first_name: 'Race', official_email: 'race@free.test', password: 'Password1' },
    { serviceClient: db }
  );
  assert.equal(res.ok, false);
  assert.equal(res.status, 409);
  assert.equal(res.code, 'SEAT_LIMIT_REACHED');
  assert.equal(db.authCalls.created.length, 1);
  assert.deepEqual(db.authCalls.deleted, [AUTH_NEW]);
});

test('deactivateEmployees handles single, multi, Select All, missing service key honestly, and releases seats', async () => {
  const db = createMockDb({
    companies: [{ id: CO_A, max_employees: 6 }],
    employees: [
      { id: CEO_A, company_id: CO_A, first_name: 'Boss', official_email: 'boss@a.test', employment_status: 'active', admin_role: 'ceo', auth_user_id: CEO_AUTH },
      { id: EMP_1, company_id: CO_A, first_name: 'Alice', official_email: 'alice@a.test', employment_status: 'active', auth_user_id: AUTH_1 },
      { id: EMP_2, company_id: CO_A, first_name: 'Bob', official_email: 'bob@a.test', employment_status: 'active', auth_user_id: AUTH_2 },
      { id: EMP_3, company_id: CO_A, first_name: 'Carol', official_email: 'carol@a.test', employment_status: 'prejoinee', auth_user_id: null },
      { id: EMP_B, company_id: CO_B, first_name: 'OtherCo', official_email: 'x@b.test', employment_status: 'active', auth_user_id: null },
    ],
    employee_invitations: [
      { id: 'inv-1', company_id: CO_A, employee_id: EMP_3, status: 'pending' },
    ],
    payroll_payslips: [
      { id: 'ps-1', company_id: CO_A, employee_id: EMP_1, net_pay: 50000 },
    ],
  });

  // 1. Missing service key MUST NOT pretend Auth account was disabled
  const noKey = await lc.deactivateEmployees({
    sb: db,
    serviceSb: null,
    actorUser: CEO_ACTOR,
    body: { uuids: [EMP_1] },
  });
  assert.equal(noKey.partialFailure, true);
  assert.equal(noKey.status, 207);
  assert.equal(noKey.authRevoked, 0);
  assert.equal(noKey.authErrors.length, 1);
  assert.equal(noKey.authErrors[0].code, 'SERVICE_KEY_REQUIRED');
  assert.equal(db.tables.employees.find((e) => e.id === EMP_1).employment_status, 'inactive');

  // 2. With service key: cross-company + self skipped, Bob deactivated & Auth banned/signed out
  const multi = await lc.deactivateEmployees({
    sb: db,
    serviceSb: db,
    actorUser: CEO_ACTOR,
    body: { uuids: [CEO_A, EMP_2, EMP_B] },
  });
  assert.equal(multi.ok, true);
  assert.equal(multi.updated, 1);
  assert.equal(multi.skipped.length, 2);
  assert.equal(multi.authRevoked, 1);
  assert.equal(db.tables.employees.find((e) => e.id === EMP_B).employment_status, 'active');
  assert.equal(db.tables.payroll_payslips.length, 1);
  assert.equal(db.authCalls.banned.length, 1);
  assert.equal(db.authCalls.signedOut.length, 1);

  // 3. Select All on Active tab with Pre-joinee filter matches correctly
  const all = await lc.deactivateEmployees({
    sb: db,
    serviceSb: db,
    actorUser: CEO_ACTOR,
    body: { select_all: true, exclude_uuids: [], filters: { employee_status_display: ['Pre-joinee'] }, search: '', show_inactive: false },
  });
  assert.equal(all.updated, 1);
  assert.equal(db.tables.employee_invitations[0].status, 'revoked');
  assert.equal(all.seatSummary.seatsUsed, 1);
  assert.equal(all.seatSummary.availableSeats, 5);
});

test('single-employee reactivation checks available seats and unbans Auth user on success', async () => {
  const db = createMockDb({
    companies: [{ id: CO_A, max_employees: 6 }],
    employees: [
      { id: CEO_A, company_id: CO_A, employment_status: 'active', admin_role: 'ceo' },
      { id: EMP_1, company_id: CO_A, employment_status: 'active' },
      { id: EMP_2, company_id: CO_A, employment_status: 'active' },
      { id: EMP_3, company_id: CO_A, employment_status: 'active' },
      { id: EMP_4, company_id: CO_A, employment_status: 'active' },
      { id: EMP_5, company_id: CO_A, employment_status: 'active' },
      { id: EMP_6, company_id: CO_A, employment_status: 'inactive', auth_user_id: AUTH_1 },
    ],
  });

  // 6/6 used -> reactivation MUST be blocked
  const blocked = await updateEmployeeEmploymentStatus(db, CEO_ACTOR, EMP_6, 'active', db);
  assert.equal(blocked.ok, false);
  assert.equal(blocked.status, 409);
  assert.equal(blocked.code, 'SEAT_LIMIT_REACHED');

  // Self-deactivation blocked
  const selfBlock = await updateEmployeeEmploymentStatus(db, CEO_ACTOR, CEO_A, 'inactive', db);
  assert.equal(selfBlock.ok, false);
  assert.equal(selfBlock.status, 403);

  // Deactivate EMP_5 -> 5/6 used -> reactivation succeeds & unbans Auth user
  await updateEmployeeEmploymentStatus(db, CEO_ACTOR, EMP_5, 'inactive', db);
  const reactivated = await updateEmployeeEmploymentStatus(db, CEO_ACTOR, EMP_6, 'active', db);
  assert.equal(reactivated.ok, true);
  assert.equal(db.tables.employees.find((e) => e.id === EMP_6).employment_status, 'active');
  assert.equal(db.authCalls.unbanned.length, 1);
});

test('loadCurrentEmployee immediately blocks inactive and exited employees', async () => {
  const db = createMockDb({
    employees: [
      { id: EMP_1, company_id: CO_A, auth_user_id: AUTH_1, employment_status: 'inactive' },
      { id: EMP_2, company_id: CO_A, auth_user_id: AUTH_2, employment_status: 'exited' },
    ],
  });
  const res1 = await loadCurrentEmployee(db, AUTH_1);
  assert.equal(res1.ok, false);
  assert.equal(res1.status, 403);
  assert.equal(res1.code, 'ACCOUNT_INACTIVE');

  const res2 = await loadCurrentEmployee(db, AUTH_2);
  assert.equal(res2.ok, false);
  assert.equal(res2.code, 'ACCOUNT_INACTIVE');
});

test('bulkImport enforces Free Plan 6-seat limit and uses released seats cleanly', async () => {
  const db = createMockDb({
    companies: [{ id: CO_A, name: 'Limit Co', max_employees: 6 }],
    employees: [
      { id: CEO_A, company_id: CO_A, employee_number: 'E1', official_email: 'ceo@limit.test', employment_status: 'active' },
      { id: EMP_1, company_id: CO_A, employee_number: 'E2', official_email: 'e2@limit.test', employment_status: 'active' },
      { id: EMP_2, company_id: CO_A, employee_number: 'E3', official_email: 'e3@limit.test', employment_status: 'active' },
      { id: EMP_3, company_id: CO_A, employee_number: 'E4', official_email: 'e4@limit.test', employment_status: 'active' },
      { id: EMP_4, company_id: CO_A, employee_number: 'E5', official_email: 'e5@limit.test', employment_status: 'active' },
    ],
  });

  // 5/6 used -> bulk import 3 valid employees -> only 1 created (as prejoinee), 2 rejected!
  const csv = [
    'first_name,last_name,official_email,employee_id',
    'New1,User,new1@limit.test,E10',
    'New2,User,new2@limit.test,E11',
    'New3,User,new3@limit.test,E12',
  ].join('\n');

  const imp = await bulkImportEmployeesWithInvitations({
    sb: db,
    serviceSb: db,
    actorUser: CEO_ACTOR,
    fileBuffer: Buffer.from(csv, 'utf8'),
    appOrigin: 'https://app.kredflow.test',
    mailer: null,
  });
  assert.equal(imp.ok, true);
  assert.equal(imp.created, 1);
  assert.equal(imp.failed, 2);
  assert.ok(imp.errors[0].reason.includes('limit reached'));
});

test('isSafeEmployeeStoragePath prevents traversal, company logo removal, and cross-company deletion', () => {
  const idSet = new Set([EMP_1]);
  assert.equal(lc.isSafeEmployeeStoragePath(`${CO_A}/${EMP_1}/avatar.png`, CO_A, idSet), true);
  assert.equal(lc.isSafeEmployeeStoragePath(`${CO_A}/${EMP_1}/docs/pan.pdf`, CO_A, idSet), true);
  assert.equal(lc.isSafeEmployeeStoragePath(`${CO_A}/company-logo/logo.png`, CO_A, idSet), false);
  assert.equal(lc.isSafeEmployeeStoragePath(`${CO_B}/${EMP_1}/avatar.png`, CO_A, idSet), false);
  assert.equal(lc.isSafeEmployeeStoragePath(`${CO_A}/${EMP_2}/avatar.png`, CO_A, idSet), false);
  assert.equal(lc.isSafeEmployeeStoragePath(`${CO_A}/${EMP_1}/../${EMP_2}/avatar.png`, CO_A, idSet), false);
});

test('permanentlyDeleteEmployees passes p_actor_auth_user_id, purges nested Storage files, blocks active/prejoinee/self/cross-company, and skips shared Auth', async () => {
  const db = createMockDb({
    companies: [{ id: CO_A, max_employees: 6 }],
    employees: [
      { id: CEO_A, company_id: CO_A, auth_user_id: CEO_AUTH, first_name: 'Boss', official_email: 'boss@a.test', employment_status: 'active', admin_role: 'ceo' },
      { id: EMP_1, company_id: CO_A, first_name: 'Inactive1', official_email: 'i1@a.test', employment_status: 'inactive', auth_user_id: AUTH_1, employee_logo: `${CO_A}/${EMP_1}/profile-photo.png` },
      { id: EMP_2, company_id: CO_A, first_name: 'Active1', official_email: 'a1@a.test', employment_status: 'active', auth_user_id: AUTH_2 },
      { id: EMP_4, company_id: CO_A, first_name: 'Pre1', official_email: 'p1@a.test', employment_status: 'prejoinee' },
      { id: EMP_3, company_id: CO_A, first_name: 'SharedAuth', official_email: 's1@a.test', employment_status: 'inactive', auth_user_id: AUTH_SHARED },
      { id: EMP_B, company_id: CO_B, first_name: 'OtherCo', official_email: 'b@b.test', employment_status: 'inactive', auth_user_id: AUTH_SHARED },
    ],
    storageObjects: {
      [`${CO_A}/${EMP_1}`]: [
        { name: 'profile-photo.png', id: 'obj-1', metadata: { size: 120 } },
        { name: 'docs', id: null, metadata: null },
      ],
      [`${CO_A}/${EMP_1}/docs`]: [
        { name: 'pan.pdf', id: 'obj-2', metadata: { size: 300 } },
      ],
    },
    payroll_payslips: [
      { id: 'ps-1', company_id: CO_A, employee_id: EMP_1, net_pay: 45000 },
    ],
  });

  // Basic employee blocked
  const deny = await lc.permanentlyDeleteEmployees({ sb: db, serviceSb: db, actorUser: BASIC_ACTOR, body: { uuids: [EMP_1], confirm: true } });
  assert.equal(deny.ok, false);
  assert.equal(deny.status, 403);

  // Missing confirmation blocked
  const noConfirm = await lc.permanentlyDeleteEmployees({ sb: db, serviceSb: db, actorUser: CEO_ACTOR, body: { uuids: [EMP_1] } });
  assert.equal(noConfirm.ok, false);
  assert.equal(noConfirm.code, 'CONFIRMATION_REQUIRED');

  // Missing service key honestly returns 503
  const noSvc = await lc.permanentlyDeleteEmployees({ sb: db, serviceSb: null, actorUser: CEO_ACTOR, body: { uuids: [EMP_1], confirm: true } });
  assert.equal(noSvc.ok, false);
  assert.equal(noSvc.status, 503);

  // Active & prejoinee employees blocked from permanent deletion
  const activeBlocked = await lc.permanentlyDeleteEmployees({ sb: db, serviceSb: db, actorUser: CEO_ACTOR, body: { uuids: [EMP_2, EMP_4], confirm: true } });
  assert.equal(activeBlocked.ok, false);
  assert.equal(activeBlocked.code, 'NO_ELIGIBLE_EMPLOYEES');
  assert.equal(activeBlocked.errors.length, 2);

  // Delete inactive EMP_1 (exact path + nested orphan file) + EMP_3 (shared auth with EMP_B!)
  const del = await lc.permanentlyDeleteEmployees({
    sb: db,
    serviceSb: db,
    actorUser: CEO_ACTOR,
    body: { uuids: [EMP_1, EMP_3], confirm: true, include_payroll: true },
  });
  assert.equal(del.deletedCount, 2);
  assert.equal(db.rpcCalls[0].args.p_actor_auth_user_id, CEO_AUTH);
  assert.deepEqual(
    db.storageCalls.removed.sort(),
    [`${CO_A}/${EMP_1}/docs/pan.pdf`, `${CO_A}/${EMP_1}/profile-photo.png`].sort()
  );
  assert.deepEqual(db.authCalls.deleted, [AUTH_1]);
  assert.equal(del.partialFailure, true);
  assert.equal(del.authErrors.length, 1);
  assert.equal(db.tables.employees.some((e) => e.id === EMP_B), true);
  assert.equal(db.tables.payroll_payslips.length, 0);
});

test('permanentlyDeleteEmployees reports partialFailure honestly when Storage removal fails', async () => {
  const db = createMockDb({
    companies: [{ id: CO_A, max_employees: 6 }],
    employees: [
      { id: CEO_A, company_id: CO_A, auth_user_id: CEO_AUTH, employment_status: 'active', admin_role: 'ceo' },
      { id: EMP_1, company_id: CO_A, employment_status: 'inactive', employee_logo: `${CO_A}/${EMP_1}/avatar.png` },
    ],
    storageRemoveError: { message: 'Storage bucket unavailable' },
  });
  const res = await lc.permanentlyDeleteEmployees({
    sb: db,
    serviceSb: db,
    actorUser: CEO_ACTOR,
    body: { uuids: [EMP_1], confirm: true },
  });
  assert.equal(res.ok, false);
  assert.equal(res.partialFailure, true);
  assert.equal(res.status, 207);
  assert.equal(res.storageErrors.length, 1);
});
