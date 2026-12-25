'use strict';

const test = require('node:test');
const assert = require('node:assert/strict');
const {
  getDirectoryOverviewPayload,
  getDirectoryOrgChartPayload,
  getDirectoryBootstrapPayload,
  getDirectoryLifecyclePayload,
  getDirectoryLifecycleStagePayload,
  getDirectorySettingsPayload,
} = require('./profile-sections-store');
const {
  getDirectoryEmployeesPayload,
  getDirectoryMePayload,
} = require('./supabase-store');

const COMP_ID = '00000000-0000-4000-8000-000000000001';
const CEO_ID = '00000000-0000-4000-8000-000000000010';
const MGR_ID = '00000000-0000-4000-8000-000000000011';
const EMP_ID = '00000000-0000-4000-8000-000000000012';
const EX_ID = '00000000-0000-4000-8000-000000000013';

function makeMockSb({ employees, sensitive = [], compensation = [], departments = [], designations = [], grades = [] }) {
  const selects = [];
  const tables = {
    employees,
    employee_sensitive_details: sensitive,
    employee_compensation: compensation,
    departments,
    designations,
    company_grades: grades,
  };
  return {
    selects,
    storage: {
      from: () => ({
        createSignedUrls: async () => ({ data: [], error: null }),
      }),
    },
    from(table) {
      const filters = [];
      let isSingle = false;
      let rangeSlice = null;
      const chain = {
        select(cols, opts) {
          selects.push({ table, cols, opts });
          return chain;
        },
        eq(col, val) {
          filters.push((r) => r[col] === val);
          return chain;
        },
        in(col, vals) {
          const set = new Set(vals);
          filters.push((r) => set.has(r[col]));
          return chain;
        },
        order() {
          return chain;
        },
        range(from, to) {
          rangeSlice = [from, to];
          return chain;
        },
        single() {
          isSingle = true;
          return chain;
        },
        maybeSingle() {
          isSingle = true;
          return chain;
        },
        then(resolve) {
          let rows = (tables[table] || []).filter((r) => filters.every((fn) => fn(r)));
          const count = rows.length;
          if (rangeSlice) rows = rows.slice(rangeSlice[0], rangeSlice[1] + 1);
          const data = isSingle ? (rows[0] || null) : rows;
          resolve({ data, error: null, count });
        },
      };
      return chain;
    },
  };
}

const SAMPLE_EMPLOYEES = [
  {
    id: CEO_ID,
    company_id: COMP_ID,
    auth_user_id: 'auth-ceo',
    employee_number: 'EMP-001',
    first_name: 'Aarav',
    middle_name: null,
    last_name: 'Mehta',
    official_email: 'aarav@example.com',
    phone: '9876543210',
    work_location: 'Mumbai',
    department_id: 'd1',
    designation_id: 'g1',
    reporting_manager_id: null,
    date_of_join: '2022-01-15',
    employment_status: 'active',
    employment_type: 'full_time',
    admin_role: 'ceo',
    is_manager: true,
    employee_logo: null,
    employee_logo_type: 'square',
    departments: { name: 'Leadership' },
    designations: { name: 'CEO' },
  },
  {
    id: MGR_ID,
    company_id: COMP_ID,
    auth_user_id: 'auth-mgr',
    employee_number: 'EMP-002',
    first_name: 'Priya',
    middle_name: null,
    last_name: 'Nair',
    official_email: 'priya@example.com',
    phone: '9876543211',
    work_location: 'Bengaluru',
    department_id: 'd2',
    designation_id: 'g2',
    reporting_manager_id: CEO_ID,
    date_of_join: '2024-06-01',
    employment_status: 'active',
    employment_type: 'full_time',
    admin_role: 'hr_admin',
    is_manager: true,
    employee_logo: null,
    employee_logo_type: 'square',
    departments: { name: 'Engineering' },
    designations: { name: 'Engineering Manager' },
  },
  {
    id: EMP_ID,
    company_id: COMP_ID,
    auth_user_id: null,
    employee_number: 'EMP-003',
    first_name: 'Rohan',
    middle_name: null,
    last_name: 'Verma',
    official_email: 'rohan@example.com',
    phone: null,
    work_location: 'Bengaluru',
    department_id: 'd2',
    designation_id: 'g3',
    reporting_manager_id: MGR_ID,
    date_of_join: new Date().toISOString().slice(0, 10),
    employment_status: 'active',
    employment_type: 'contract',
    admin_role: null,
    is_manager: false,
    employee_logo: null,
    employee_logo_type: 'square',
    departments: { name: 'Engineering' },
    designations: { name: 'Software Engineer' },
  },
  {
    id: EX_ID,
    company_id: COMP_ID,
    auth_user_id: null,
    employee_number: 'EMP-004',
    first_name: 'Kiran',
    middle_name: null,
    last_name: 'Rao',
    official_email: 'kiran@example.com',
    phone: '9876543213',
    work_location: 'Pune',
    department_id: 'd2',
    designation_id: 'g3',
    reporting_manager_id: MGR_ID,
    date_of_join: '2023-03-01',
    employment_status: 'exited',
    employment_type: 'full_time',
    admin_role: null,
    is_manager: false,
    employee_logo: null,
    employee_logo_type: 'square',
    departments: { name: 'Engineering' },
    designations: { name: 'QA Engineer' },
  },
];

const CEO_ACTOR = { id: CEO_ID, company_id: COMP_ID, roleKey: 'ceo', isManager: true };
const EMP_ACTOR = { id: EMP_ID, company_id: COMP_ID, roleKey: 'employee', isManager: false };

test('getDirectoryOverviewPayload matches SPA Zod xVe schema and uses explicit department FK', async () => {
  const sb = makeMockSb({ employees: SAMPLE_EMPLOYEES });
  const res = await getDirectoryOverviewPayload(sb, CEO_ACTOR);
  assert.equal(res.ok, true);
  const d = res.body.data;

  // Verify explicit FK constraint used
  assert.ok(sb.selects.some((s) => s.table === 'employees' && s.cols.includes('departments!employees_department_id_fkey(name)')));

  // KPIs
  assert.equal(d.kpis.headcount, 3);
  assert.equal(d.kpis.pre_joiners, 0);
  assert.equal(d.kpis.new_joiners_30d, 1);
  assert.equal(typeof d.kpis.avg_tenure_years, 'number');
  assert.equal(d.kpis.female_pct, 0);
  assert.equal(d.kpis.profile_gaps, 1); // Rohan missing phone

  // Signed-in stats & rollout
  assert.equal(d.signed_in_stats.signed_in, 2);
  assert.equal(d.signed_in_stats.not_signed_in, 1);
  assert.equal(d.rolled_out, true);

  // Plan & Lifecycle
  assert.equal(d.plan.name, 'Free Forever');
  assert.equal(d.plan.used_seats, 3);
  assert.equal(d.lifecycle.active, 3);
  assert.equal(d.lifecycle.exited, 1);

  // Breakdowns
  assert.equal(d.by_department[0].name, 'Engineering');
  assert.equal(d.by_department[0].count, 2);
  assert.ok(Array.isArray(d.by_department[0].sample) && d.by_department[0].sample.length === 2);
  assert.equal(d.by_location[0].name, 'Bengaluru');
  assert.equal(d.by_location[0].count, 2);
  assert.equal(Array.isArray(d.tenure_buckets), true);
  assert.equal(d.by_employee_type.length, 2);
  assert.equal(d.new_joiners.length, 3);
  assert.equal(Array.isArray(d.celebrations), true);
});

test('getDirectoryOrgChartPayload matches SPA Zod hVe schema with manager_id and logo', async () => {
  const sb = makeMockSb({ employees: SAMPLE_EMPLOYEES });
  const res = await getDirectoryOrgChartPayload(sb, CEO_ACTOR);
  assert.equal(res.ok, true);
  const { nodes, total } = res.body.data;
  assert.equal(total, 3);
  assert.equal(nodes.length, 3);
  for (const n of nodes) {
    assert.equal(typeof n.id, 'string');
    assert.equal(typeof n.name, 'string');
    assert.equal(typeof n.designation, 'string');
    assert.equal(typeof n.department, 'string');
    assert.ok(n.logo === null || typeof n.logo === 'string');
    assert.ok(n.manager_id === null || typeof n.manager_id === 'string');
    assert.equal('manager_uu' in n, false);
  }
  const ceo = nodes.find((n) => n.id === CEO_ID);
  const mgr = nodes.find((n) => n.id === MGR_ID);
  const emp = nodes.find((n) => n.id === EMP_ID);
  assert.equal(ceo.manager_id, null);
  assert.equal(mgr.manager_id, CEO_ID);
  assert.equal(emp.manager_id, MGR_ID);
});

test('getDirectoryEmployeesPayload matches SPA Zod iVe schema, supports search/filter/inactive, and redacts sensitive fields', async () => {
  const sb = makeMockSb({
    employees: SAMPLE_EMPLOYEES,
    sensitive: [{ employee_id: EMP_ID, pan_number: 'ABCDE1234F', aadhaar_number: '1234', date_of_birth: '1996-05-01' }],
    compensation: [{ employee_id: EMP_ID, annual_ctc: 1200000, bank_account_number: '99999', ifsc_code: 'HDFC0000001' }],
  });

  // Active list as CEO
  const activeRes = await getDirectoryEmployeesPayload(sb, CEO_ACTOR, { page: 1, page_size: 25, show_inactive: false });
  assert.equal(activeRes.ok, true);
  const ad = activeRes.body.data;
  assert.equal(ad.employees.length, 3);
  assert.equal(ad.pagination.total_records, 3);
  assert.equal(ad.pagination.total_pages, 1);
  assert.equal(ad.counts.total_employees, 3);
  assert.equal(ad.counts.active, 3);
  assert.equal(ad.counts.inactive, 1);
  assert.equal(typeof ad.columns, 'object');
  assert.equal(Array.isArray(ad.columns), false);
  assert.deepEqual(ad.directory_filters.department, ['Engineering', 'Leadership']);
  assert.equal(ad.employees.find((e) => e.uu === EMP_ID).manager_name, 'Priya Nair');
  assert.equal(ad.employees.find((e) => e.uu === EMP_ID).pan, 'ABCDE1234F');
  assert.equal(ad.employees.find((e) => e.uu === EMP_ID).employee_status, '1');

  // Inactive roster
  const inactRes = await getDirectoryEmployeesPayload(sb, CEO_ACTOR, { page: 1, page_size: 25, show_inactive: true });
  assert.equal(inactRes.body.data.employees.length, 1);
  assert.equal(inactRes.body.data.employees[0].uu, EX_ID);
  assert.equal(inactRes.body.data.employees[0].employee_status, '2');

  // Search + department filter
  const searchRes = await getDirectoryEmployeesPayload(sb, CEO_ACTOR, { page: 1, page_size: 25, search: 'rohan', filters: { department: ['Engineering'] } });
  assert.equal(searchRes.body.data.employees.length, 1);
  assert.equal(searchRes.body.data.employees[0].uu, EMP_ID);

  // Basic employee cannot see sensitive/salary fields
  const empRes = await getDirectoryEmployeesPayload(sb, EMP_ACTOR, { page: 1, page_size: 25 });
  const rohanAsEmp = empRes.body.data.employees.find((e) => e.uu === EMP_ID);
  assert.equal('pan' in rohanAsEmp, false);
  assert.equal('salary' in rohanAsEmp, false);
});

test('getDirectoryMePayload, bootstrap, lifecycle, and settings match exact SPA Zod contracts', async () => {
  const sb = makeMockSb({
    employees: SAMPLE_EMPLOYEES,
    departments: [{ id: 'd1', company_id: COMP_ID, name: 'Leadership' }, { id: 'd2', company_id: COMP_ID, name: 'Engineering' }],
    designations: [{ id: 'g1', company_id: COMP_ID, name: 'CEO' }],
    grades: [],
  });

  const meRes = await getDirectoryMePayload(sb, EMP_ACTOR);
  assert.equal(meRes.ok, true);
  assert.equal(meRes.body.data.is_employee, true);
  assert.equal(typeof meRes.body.data.profile.tenure_years, 'number');
  assert.equal(meRes.body.data.manager.uu, MGR_ID);

  const bootRes = await getDirectoryBootstrapPayload(sb, CEO_ACTOR);
  assert.equal(bootRes.ok, true);
  assert.equal(typeof bootRes.body.data.filters.departments[0].id, 'number');
  assert.equal(typeof bootRes.body.data.filters.managers[0].id, 'number');

  const lcRes = await getDirectoryLifecyclePayload(sb, CEO_ACTOR);
  assert.equal(lcRes.body.data.stages.act.count, 3);
  assert.equal(lcRes.body.data.stages.ext.count, 1);

  const stageRes = await getDirectoryLifecycleStagePayload(sb, CEO_ACTOR, { stage: 'act', page: 1, page_size: 25 });
  assert.equal(stageRes.body.data.count, 3);
  assert.equal(stageRes.body.data.has_more, false);

  const settingsRes = await getDirectorySettingsPayload();
  assert.equal(settingsRes.body.data.show_email, true);
});
