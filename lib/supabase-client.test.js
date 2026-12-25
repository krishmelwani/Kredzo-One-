'use strict';

const test = require('node:test');
const assert = require('node:assert/strict');
const {
  getSupabaseConfig,
  isSupabaseConfigured,
  createServiceSupabaseClient,
  checkSupabaseStatus,
} = require('./supabase-client');
const { mapEmployeeRowToUser } = require('./supabase-store');

function withEnv(overrides, fn) {
  const saved = {};
  for (const k of Object.keys(overrides)) {
    saved[k] = process.env[k];
    if (overrides[k] === undefined) delete process.env[k];
    else process.env[k] = overrides[k];
  }
  const restore = () => {
    for (const k of Object.keys(overrides)) {
      if (saved[k] === undefined) delete process.env[k];
      else process.env[k] = saved[k];
    }
  };
  try {
    const out = fn();
    if (out && typeof out.then === 'function') {
      return out.finally(restore);
    }
    restore();
    return out;
  } catch (err) {
    restore();
    throw err;
  }
}

test('getSupabaseConfig never falls back to hardcoded credentials', () => {
  withEnv(
    {
      SUPABASE_URL: undefined,
      SUPABASE_PUBLISHABLE_KEY: undefined,
      SUPABASE_ANON_KEY: undefined,
      SUPABASE_SERVICE_ROLE_KEY: undefined,
    },
    () => {
      const cfg = getSupabaseConfig();
      assert.equal(cfg.url, '');
      assert.equal(cfg.publishableKey, '');
      assert.equal(cfg.serviceRoleKey, '');
      assert.equal(isSupabaseConfigured(), false);
      assert.equal(createServiceSupabaseClient(), null);
    }
  );
});

test('isSupabaseConfigured requires both URL and publishable/anon key', () => {
  withEnv({ SUPABASE_URL: 'https://example.supabase.co', SUPABASE_PUBLISHABLE_KEY: undefined, SUPABASE_ANON_KEY: undefined }, () => {
    assert.equal(isSupabaseConfigured(), false);
  });
  withEnv({ SUPABASE_URL: 'https://example.supabase.co/', SUPABASE_PUBLISHABLE_KEY: 'pk_test_123' }, () => {
    assert.equal(getSupabaseConfig().url, 'https://example.supabase.co');
    assert.equal(isSupabaseConfigured(), true);
  });
});

test('checkSupabaseStatus honestly reports unconfigured state without throwing', async () => {
  await withEnv(
    {
      SUPABASE_URL: undefined,
      SUPABASE_PUBLISHABLE_KEY: undefined,
      SUPABASE_ANON_KEY: undefined,
      SUPABASE_SERVICE_ROLE_KEY: undefined,
    },
    async () => {
      const st = await checkSupabaseStatus();
      assert.equal(st.configured, false);
      assert.equal(st.reachable, false);
      assert.equal(st.schemaReady, false);
      assert.equal(st.projectUrl, null);
      assert.ok(Array.isArray(st.migrations) && st.migrations.length === 5);
    }
  );
});

test('mapEmployeeRowToUser preserves independent Basic Employee, Manager, and Admin Role flags', () => {
  const basicEmp = mapEmployeeRowToUser({
    id: 'u-1',
    company_id: 'c-1',
    employee_number: 'E-001',
    first_name: 'Ananya',
    last_name: 'Iyer',
    official_email: 'ananya@example.com',
    admin_role: null,
    is_manager: false,
    permission_version: 2,
  });
  assert.equal(basicEmp.roleKey, 'employee');
  assert.equal(basicEmp.isAdmin, false);
  assert.equal(basicEmp.isCeo, false);
  assert.equal(basicEmp.isManager, false);
  assert.equal(basicEmp.role, 'Employee');

  const managerOnly = mapEmployeeRowToUser({
    id: 'u-2',
    company_id: 'c-1',
    employee_number: 'E-002',
    first_name: 'Rohan',
    last_name: 'Verma',
    official_email: 'rohan@example.com',
    admin_role: null,
    is_manager: true,
    permission_version: 3,
  });
  assert.equal(managerOnly.roleKey, 'employee');
  assert.equal(managerOnly.isAdmin, false);
  assert.equal(managerOnly.isManager, true);
  assert.equal(managerOnly.role, 'Manager');

  const hrExec = mapEmployeeRowToUser({
    id: 'u-3',
    company_id: 'c-1',
    employee_number: 'E-003',
    first_name: 'Priya',
    last_name: 'Nair',
    official_email: 'priya@example.com',
    admin_role: 'hr_executive',
    is_manager: false,
    permission_version: 1,
  });
  assert.equal(hrExec.roleKey, 'hr_executive');
  assert.equal(hrExec.isAdmin, true);
  assert.equal(hrExec.isCeo, false);
  assert.equal(hrExec.isManager, false);
  assert.equal(hrExec.role, 'HR Executive');

  const ceo = mapEmployeeRowToUser({
    id: 'u-4',
    company_id: 'c-1',
    employee_number: 'E-004',
    first_name: 'Meera',
    last_name: 'Krishnan',
    official_email: 'meera@example.com',
    admin_role: 'ceo',
    is_manager: true,
    permission_version: 5,
  });
  assert.equal(ceo.roleKey, 'ceo');
  assert.equal(ceo.isAdmin, true);
  assert.equal(ceo.isCeo, true);
  assert.equal(ceo.isManager, true);
  assert.equal(ceo.role, 'CEO');
});
