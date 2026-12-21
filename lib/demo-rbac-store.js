'use strict';

const crypto = require('crypto');
const { EventEmitter } = require('events');
const {
  ADMIN_ROLE_KEYS,
  ADMIN_ROLE_LABELS,
  getPolicyForUser,
  canAssignAdminRole,
  canRemoveAdminRole,
  canToggleManagerDesignation,
  canApproveForTeam,
  redactEmployeeRecordForUser,
} = require('./role-policy');

/**
 * In-memory synthetic RBAC store for the interactive local Kredily HRMS demo.
 *
 * IMPORTANT:
 * - Contains ONLY synthetic demo employee records (never real captured PII).
 * - Persists ONLY in Node.js server memory for the current runtime session.
 * - Live Django database mutations are unavailable in this local capture.
 */

const permEvents = new EventEmitter();
permEvents.setMaxListeners(100);

function makeEmployee(partial) {
  return {
    id: partial.id,
    employee_id: partial.employee_id,
    employee_number: partial.employee_number,
    email: partial.email,
    name: partial.name,
    first_name: partial.first_name,
    last_name: partial.last_name,
    designation: partial.designation,
    dept: partial.dept,
    location: partial.location || 'Bengaluru HQ',
    phone: partial.phone || '+91 90000 10000',
    date_of_join: partial.date_of_join || '2024-06-01',
    tenure_years: partial.tenure_years ?? 1.5,
    status_today: partial.status_today || 'present',
    checkin_at: partial.checkin_at ?? '09:32:00',
    reporting_manager_id: partial.reporting_manager_id || null,
    // Strictly separated role concepts:
    // - roleKey: 'employee' | 'ceo' | 'hr_admin' | 'finance_admin' | 'hr_executive'
    // - isManager: independent boolean Manager designation
    roleKey: partial.roleKey || 'employee',
    isManager: Boolean(partial.isManager),
    // Synthetic sensitive & salary fields (strictly filtered by server-side policy!)
    pan: partial.pan || 'AABCA0000D',
    aadhaar: partial.aadhaar || 'XXXX-XXXX-0000',
    salary: partial.salary ?? 1200000,
    bank_account_number: partial.bank_account_number || 'XXXX-XXXX-1234',
    ifsc_code: partial.ifsc_code || 'DEMO0000001',
    personal_phone: partial.personal_phone || '+91 90000 99999',
    // Self-service leave balances
    leave_balances: partial.leave_balances || [
      { type: 'CL', label: 'Casual Leave', balance: 8, total: 12, accrued: 10, availed: 2, carry_forward: 0 },
      { type: 'SL', label: 'Sick Leave', balance: 6, total: 8, accrued: 7, availed: 1, carry_forward: 0 },
      { type: 'EL', label: 'Earned Leave', balance: 11, total: 15, accrued: 12, availed: 3, carry_forward: 2 },
    ],
    // Per-user monotonic version bumped whenever roleKey or isManager changes
    permVersion: 1,
    hasLogin: Boolean(partial.hasLogin),
  };
}

const employees = new Map();
const emailToId = new Map();
const leaveRequests = [];

function seedStore() {
  const initial = [
    makeEmployee({
      id: 'demo-ceo',
      employee_id: 101,
      employee_number: 'ACME-001',
      email: 'ceo@demo.kredily.local',
      name: 'Meera Krishnan',
      first_name: 'Meera',
      last_name: 'Krishnan',
      designation: 'Chief Executive Officer',
      dept: 'Executive',
      roleKey: 'ceo',
      isManager: true,
      salary: 4800000,
      hasLogin: true,
      status_today: 'present',
      checkin_at: '09:15:00',
      phone: '+91 90000 10001',
    }),
    makeEmployee({
      id: 'demo-admin',
      employee_id: 102,
      employee_number: 'ACME-002',
      email: 'admin@demo.kredily.local',
      name: 'Aarav Sharma',
      first_name: 'Aarav',
      last_name: 'Sharma',
      designation: 'HR Administrator',
      dept: 'People & Operations',
      roleKey: 'hr_admin',
      isManager: false,
      reporting_manager_id: 'demo-ceo',
      salary: 2200000,
      hasLogin: true,
      status_today: 'present',
      checkin_at: '09:28:00',
      phone: '+91 90000 10002',
    }),
    makeEmployee({
      id: 'demo-finance',
      employee_id: 103,
      employee_number: 'ACME-003',
      email: 'finance@demo.kredily.local',
      name: 'Arjun Malhotra',
      first_name: 'Arjun',
      last_name: 'Malhotra',
      designation: 'Finance Lead',
      dept: 'Finance',
      roleKey: 'finance_admin',
      isManager: false,
      reporting_manager_id: 'demo-ceo',
      salary: 2100000,
      hasLogin: true,
      status_today: 'present',
      checkin_at: '09:42:00',
      phone: '+91 90000 10003',
    }),
    makeEmployee({
      id: 'demo-hrx',
      employee_id: 104,
      employee_number: 'ACME-004',
      email: 'hr_exec@demo.kredily.local',
      name: 'Priya Nair',
      first_name: 'Priya',
      last_name: 'Nair',
      designation: 'HR Executive',
      dept: 'People & Operations',
      roleKey: 'hr_executive',
      isManager: false,
      reporting_manager_id: 'demo-admin',
      salary: 950000,
      hasLogin: true,
      status_today: 'present',
      checkin_at: '09:35:00',
      phone: '+91 90000 10004',
    }),
    makeEmployee({
      id: 'demo-manager',
      employee_id: 105,
      employee_number: 'ACME-005',
      email: 'manager@demo.kredily.local',
      name: 'Rohan Verma',
      first_name: 'Rohan',
      last_name: 'Verma',
      designation: 'Engineering Manager',
      dept: 'Engineering',
      roleKey: 'employee', // Basic employee + SEPARATE Manager designation!
      isManager: true,
      reporting_manager_id: 'demo-ceo',
      salary: 2600000,
      hasLogin: true,
      status_today: 'present',
      checkin_at: '09:20:00',
      phone: '+91 90000 10005',
    }),
    makeEmployee({
      id: 'demo-employee',
      employee_id: 106,
      employee_number: 'ACME-006',
      email: 'employee@demo.kredily.local',
      name: 'Ananya Iyer',
      first_name: 'Ananya',
      last_name: 'Iyer',
      designation: 'Senior Product Designer',
      dept: 'Design & Product',
      roleKey: 'employee',
      isManager: false,
      reporting_manager_id: 'demo-manager',
      salary: 1450000,
      hasLogin: true,
      status_today: 'present',
      checkin_at: '09:50:00',
      phone: '+91 90000 10006',
    }),
    makeEmployee({
      id: 'emp-107',
      employee_id: 107,
      employee_number: 'ACME-007',
      email: 'devika.nair@acme-demo.local',
      name: 'Devika Nair',
      first_name: 'Devika',
      last_name: 'Nair',
      designation: 'Frontend Engineer',
      dept: 'Engineering',
      roleKey: 'employee',
      isManager: false,
      reporting_manager_id: 'demo-manager',
      salary: 1300000,
      status_today: 'wfh',
      checkin_at: '09:40:00',
      phone: '+91 90000 10007',
    }),
    makeEmployee({
      id: 'emp-108',
      employee_id: 108,
      employee_number: 'ACME-008',
      email: 'kabir.mehta@acme-demo.local',
      name: 'Kabir Mehta',
      first_name: 'Kabir',
      last_name: 'Mehta',
      designation: 'Backend Engineer',
      dept: 'Engineering',
      roleKey: 'employee',
      isManager: false,
      reporting_manager_id: 'demo-manager',
      salary: 1350000,
      status_today: 'leave',
      checkin_at: null,
      phone: '+91 90000 10008',
    }),
    makeEmployee({
      id: 'emp-109',
      employee_id: 109,
      employee_number: 'ACME-009',
      email: 'sneha.reddy@acme-demo.local',
      name: 'Sneha Reddy',
      first_name: 'Sneha',
      last_name: 'Reddy',
      designation: 'QA Engineer',
      dept: 'Engineering',
      roleKey: 'employee',
      isManager: false,
      reporting_manager_id: 'demo-manager',
      salary: 1050000,
      status_today: 'present',
      checkin_at: '09:48:00',
      phone: '+91 90000 10009',
    }),
    makeEmployee({
      id: 'emp-110',
      employee_id: 110,
      employee_number: 'ACME-010',
      email: 'vikram.patel@acme-demo.local',
      name: 'Vikram Patel',
      first_name: 'Vikram',
      last_name: 'Patel',
      designation: 'Product Analyst',
      dept: 'Design & Product',
      roleKey: 'employee',
      isManager: false,
      reporting_manager_id: 'demo-admin',
      salary: 1100000,
      status_today: 'absent',
      checkin_at: null,
      phone: '+91 90000 10010',
    }),
  ];

  for (const emp of initial) {
    employees.set(emp.id, emp);
    emailToId.set(emp.email.toLowerCase(), emp.id);
  }

  leaveRequests.push(
    {
      uu: 'lr-demo-001',
      employee_uu: 'emp-108',
      employee_name: 'Kabir Mehta',
      employee_number: 'ACME-008',
      department: 'Engineering',
      leave_type: 'CL',
      leave_type_label: 'Casual Leave',
      start_date: '2026-12-21',
      end_date: '2026-12-22',
      from_date: '2026-12-21',
      to_date: '2026-12-22',
      no_of_full_days: 2,
      no_of_half_days: 0,
      total_days: '2',
      days: 2,
      start_day_session: null,
      end_day_session: null,
      reason_for_leave: 'Family function (demo request)',
      reason: 'Family function (demo request)',
      reason_for_reject: null,
      request_status: '0',
      status_label: 'Pending',
      reporting_manager_uu: 'demo-manager',
      reporting_manager_name: 'Rohan Verma',
      manager_name: 'Rohan Verma',
      manager_id: 'demo-manager',
      actioned_by: null,
      applied_at: '2026-12-19T10:15:00Z',
      created_at: '2026-12-19T10:15:00Z',
    },
    {
      uu: 'lr-demo-002',
      employee_uu: 'emp-107',
      employee_name: 'Devika Nair',
      employee_number: 'ACME-007',
      department: 'Engineering',
      leave_type: 'SL',
      leave_type_label: 'Sick Leave',
      start_date: '2026-12-24',
      end_date: '2026-12-24',
      from_date: '2026-12-24',
      to_date: '2026-12-24',
      no_of_full_days: 1,
      no_of_half_days: 0,
      total_days: '1',
      days: 1,
      start_day_session: null,
      end_day_session: null,
      reason_for_leave: 'Medical checkup (demo request)',
      reason: 'Medical checkup (demo request)',
      reason_for_reject: null,
      request_status: '0',
      status_label: 'Pending',
      reporting_manager_uu: 'demo-manager',
      reporting_manager_name: 'Rohan Verma',
      manager_name: 'Rohan Verma',
      manager_id: 'demo-manager',
      actioned_by: null,
      applied_at: '2026-12-20T08:40:00Z',
      created_at: '2026-12-20T08:40:00Z',
    },
    {
      uu: 'lr-demo-003',
      employee_uu: 'demo-employee',
      employee_name: 'Ananya Iyer',
      employee_number: 'ACME-006',
      department: 'Design & Product',
      leave_type: 'EL',
      leave_type_label: 'Earned Leave',
      start_date: '2026-11-12',
      end_date: '2026-11-14',
      from_date: '2026-11-12',
      to_date: '2026-11-14',
      no_of_full_days: 3,
      no_of_half_days: 0,
      total_days: '3',
      days: 3,
      start_day_session: null,
      end_day_session: null,
      reason_for_leave: 'Short vacation (demo history)',
      reason: 'Short vacation (demo history)',
      reason_for_reject: null,
      request_status: '1',
      status_label: 'Approved',
      reporting_manager_uu: 'demo-manager',
      reporting_manager_name: 'Rohan Verma',
      manager_name: 'Rohan Verma',
      manager_id: 'demo-manager',
      actioned_by: 'Rohan Verma',
      applied_at: '2026-11-01T09:00:00Z',
      created_at: '2026-11-01T09:00:00Z',
    }
  );
}

seedStore();

function getEmployeeById(id) {
  return employees.get(id) || null;
}

function getEmployeeByEmail(email) {
  const id = emailToId.get(String(email || '').trim().toLowerCase());
  return id ? employees.get(id) : null;
}

function getAllEmployees() {
  return [...employees.values()];
}

function getRoleDisplayLabel(emp) {
  if (!emp) return 'Employee';
  if (emp.roleKey && ADMIN_ROLE_LABELS[emp.roleKey]) return ADMIN_ROLE_LABELS[emp.roleKey];
  if (emp.isManager) return 'Manager';
  return 'Employee';
}

function toPublicUser(emp) {
  if (!emp) return null;
  const policy = getPolicyForUser(emp);
  return {
    id: emp.id,
    name: emp.name,
    email: emp.email,
    employee_number: emp.employee_number,
    designation: emp.designation,
    dept: emp.dept,
    role: getRoleDisplayLabel(emp),
    roleKey: policy.roleKey,
    isAdmin: policy.isAdmin,
    isCeo: policy.isCeo,
    isManager: policy.isManager,
    permVersion: emp.permVersion,
  };
}

function getRoleCounts() {
  const counts = { ceo: 0, hr_admin: 0, finance_admin: 0, hr_executive: 0 };
  for (const emp of employees.values()) {
    if (ADMIN_ROLE_KEYS.includes(emp.roleKey)) {
      counts[emp.roleKey] += 1;
    }
  }
  return counts;
}

function bumpPermissionVersion(emp, reason) {
  emp.permVersion += 1;
  permEvents.emit('change', {
    userId: emp.id,
    permVersion: emp.permVersion,
    roleKey: emp.roleKey,
    isManager: emp.isManager,
    reason,
    at: Date.now(),
  });
}

function onPermissionChange(listener) {
  permEvents.on('change', listener);
  return () => permEvents.off('change', listener);
}

// --- Admin Role Mutations (server-enforced!) ---
function assignAdminRole(actorEmp, targetUuid, nextRoleKey) {
  const target = getEmployeeById(targetUuid);
  if (!target) {
    return { ok: false, status: 404, code: 'NOT_FOUND', detail: 'Employee not found.' };
  }
  const counts = getRoleCounts();
  const check = canAssignAdminRole(actorEmp, target, nextRoleKey, counts);
  if (!check.allowed) {
    return { ok: false, status: check.status, code: check.code, detail: check.detail };
  }

  // Enforce single-holder CEO transfer (matching original Kredily admins schema: single_holder: true).
  const changed = [];
  if (nextRoleKey === 'ceo') {
    for (const emp of employees.values()) {
      if (emp.roleKey === 'ceo' && emp.id !== target.id) {
        emp.roleKey = 'employee';
        bumpPermissionVersion(emp, 'ceo_transferred');
        changed.push(toPublicUser(emp));
      }
    }
  }

  target.roleKey = nextRoleKey;
  bumpPermissionVersion(target, `role_assigned:${nextRoleKey}`);
  changed.push(toPublicUser(target));

  return { ok: true, target: toPublicUser(target), changed, admins: getAdminsPayload() };
}

function removeAdminRole(actorEmp, targetUuid) {
  const target = getEmployeeById(targetUuid);
  if (!target) {
    return { ok: false, status: 404, code: 'NOT_FOUND', detail: 'Employee not found.' };
  }
  const counts = getRoleCounts();
  const check = canRemoveAdminRole(actorEmp, target, counts);
  if (!check.allowed) {
    return { ok: false, status: check.status, code: check.code, detail: check.detail };
  }

  // Removing Admin Role keeps Basic Employee access AND preserves separate isManager designation!
  target.roleKey = 'employee';
  bumpPermissionVersion(target, 'admin_role_removed');

  return { ok: true, target: toPublicUser(target), admins: getAdminsPayload() };
}

function setManagerDesignation(actorEmp, targetUuid, isManager) {
  const check = canToggleManagerDesignation(actorEmp);
  if (!check.allowed) {
    return { ok: false, status: check.status, code: check.code, detail: check.detail };
  }
  const target = getEmployeeById(targetUuid);
  if (!target) {
    return { ok: false, status: 404, code: 'NOT_FOUND', detail: 'Employee not found.' };
  }
  target.isManager = Boolean(isManager);
  bumpPermissionVersion(target, target.isManager ? 'manager_assigned' : 'manager_removed');
  return { ok: true, target: toPublicUser(target) };
}

// --- Employee Creation (ALWAYS defaults to Basic Employee ONLY!) ---
function createEmployee(actorEmp, payload = {}) {
  const policy = getPolicyForUser(actorEmp);
  if (!policy.capabilities.editProfiles) {
    return { ok: false, status: 403, code: 'PERMISSION_DENIED', detail: 'Profile editing permission is required to add employees.' };
  }
  const firstName = String(payload.first_name || '').trim();
  const lastName = String(payload.last_name || '').trim();
  if (!firstName) {
    return { ok: false, status: 400, code: 'VALIDATION_ERROR', detail: 'First name is required.' };
  }
  const nextNum = employees.size + 101;
  const id = `emp-${crypto.randomBytes(4).toString('hex')}`;
  const fullName = [firstName, payload.middle_name, lastName].filter(Boolean).join(' ').trim();
  const email = String(payload.official_email || `${firstName.toLowerCase()}.${lastName.toLowerCase() || nextNum}@acme-demo.local`).trim().toLowerCase();
  if (emailToId.has(email)) {
    return { ok: false, status: 400, code: 'DUPLICATE_EMAIL', detail: 'An employee with this email already exists.' };
  }

  // SECURITY: ignore any client-supplied roleKey / isAdmin / isCeo / isManager flags on creation!
  const emp = makeEmployee({
    id,
    employee_id: nextNum,
    employee_number: String(payload.employee_id || `ACME-${nextNum}`).trim(),
    email,
    name: fullName,
    first_name: firstName,
    last_name: lastName,
    designation: String(payload.job_title || payload.designation || 'Associate').trim(),
    dept: String(payload.department || 'General').trim(),
    location: String(payload.work_location || 'Bengaluru HQ').trim(),
    phone: String(payload.phone_number || '+91 90000 10099').trim(),
    date_of_join: String(payload.date_of_join || new Date().toISOString().slice(0, 10)),
    reporting_manager_id: payload.reporting_manager || null,
    roleKey: 'employee',
    isManager: false,
    hasLogin: Boolean(payload.enable_demo_login),
    status_today: 'present',
    checkin_at: '09:30:00',
  });

  employees.set(emp.id, emp);
  emailToId.set(emp.email, emp.id);
  return { ok: true, employee: toPublicUser(emp) };
}

function updateOwnProfile(emp, body = {}) {
  if (!emp) return { ok: false, status: 404, detail: 'Employee not found.' };
  // Whitelist strictly self-editable personal fields — NEVER allow role/salary/id escalation!
  if (typeof body.phone === 'string' && body.phone.trim()) emp.phone = body.phone.trim().slice(0, 32);
  if (typeof body.personal_phone === 'string' && body.personal_phone.trim()) emp.personal_phone = body.personal_phone.trim().slice(0, 32);
  if (typeof body.location === 'string' && body.location.trim()) emp.location = body.location.trim().slice(0, 80);
  return { ok: true, profile: getDirectoryMePayload(emp).data.profile };
}

// --- Schema-Exact API Payload Builders ---
function getAdminsPayload() {
  const roleDefs = [
    { key: 'ceo', label: 'CEO', single: true },
    { key: 'hr_admin', label: 'HR Admin', single: false },
    { key: 'finance_admin', label: 'Finance Admin', single: false },
    { key: 'hr_executive', label: 'HR Executive', single: false },
    { key: 'kredeye_admin', label: 'Kredeye Admin', single: false },
  ];
  let totalHolders = 0;
  const roles = roleDefs.map((rd) => {
    const holders = getAllEmployees()
      .filter((e) => e.roleKey === rd.key)
      .map((e) => ({
        employee_id: e.employee_id,
        uuid: e.id,
        name: e.name,
        employee_number: e.employee_number,
        designation: e.designation,
        is_company_admin: true,
      }));
    totalHolders += holders.length;
    return {
      role_key: rd.key,
      role_label: rd.label,
      holders,
      single_holder: rd.single,
    };
  });
  return {
    status: 'success',
    data: { roles, total_holders: totalHolders },
    message: 'OK',
  };
}

function getDirectoryEmployeesPayload(actorEmp, body = {}) {
  const search = String(body.search || '').trim().toLowerCase();
  const page = Math.max(1, Number(body.page) || 1);
  const pageSize = Math.min(200, Math.max(1, Number(body.page_size) || 50));

  let list = getAllEmployees().map((emp) => {
    const mgr = emp.reporting_manager_id ? getEmployeeById(emp.reporting_manager_id) : null;
    const rawRow = {
      uu: emp.id,
      employee_number: emp.employee_number,
      employee_logo: '',
      first_name: emp.first_name,
      middle_name: '',
      last_name: emp.last_name,
      grade__name: null,
      employee_type_display: 'Full Time',
      date_of_join: emp.date_of_join,
      employee_status_display: 'Active',
      manager_name: mgr ? mgr.name : null,
      manager_logo: '',
      employee_type: 'full_time',
      employee_status: 'active',
      department__dept_name: emp.dept,
      current_designation__designation_name: emp.designation,
      official_email: emp.email,
      sub_department__sub_dept_name: null,
      reporting_manager_id: emp.reporting_manager_id,
      is_manager: emp.isManager,
      role_key: emp.roleKey,
      // Restricted fields included here so redactEmployeeRecordForUser strips them per role
      pan: emp.pan,
      aadhaar: emp.aadhaar,
      salary: emp.salary,
      bank_account_number: emp.bank_account_number,
      ifsc_code: emp.ifsc_code,
      personal_phone: emp.personal_phone,
    };
    return redactEmployeeRecordForUser(rawRow, actorEmp);
  });

  if (search) {
    list = list.filter((row) =>
      `${row.first_name} ${row.last_name} ${row.employee_number} ${row.department__dept_name || ''} ${row.current_designation__designation_name || ''} ${row.official_email || ''}`
        .toLowerCase()
        .includes(search)
    );
  }

  const total = list.length;
  const start = (page - 1) * pageSize;
  const paged = list.slice(start, start + pageSize);

  return {
    status: 'success',
    data: {
      employees: paged,
      pagination: {
        page,
        page_size: pageSize,
        total_count: total,
        total_pages: Math.max(1, Math.ceil(total / pageSize)),
      },
      counts: {
        active: employees.size,
        inactive: 0,
        all: employees.size,
      },
      directory_filters: {
        departments: [...new Set(getAllEmployees().map((e) => e.dept))],
      },
      columns: [],
      employee_custom_fields: [],
    },
  };
}

function getDirectoryMePayload(emp) {
  const mgr = emp.reporting_manager_id ? getEmployeeById(emp.reporting_manager_id) : null;
  const reportees = getAllEmployees()
    .filter((e) => e.reporting_manager_id === emp.id)
    .map((e) => ({
      uu: e.id,
      name: e.name,
      employee_number: e.employee_number,
      designation: e.designation,
      department: e.dept,
      location: e.location,
      logo: '',
      email: e.email,
      phone: e.phone,
      date_of_join: e.date_of_join,
      tenure_years: e.tenure_years,
    }));

  return {
    status: 'success',
    data: {
      is_employee: true,
      profile: {
        uu: emp.id,
        name: emp.name,
        employee_number: emp.employee_number,
        designation: emp.designation,
        department: emp.dept,
        location: emp.location,
        logo: '',
        email: emp.email,
        phone: emp.phone,
        date_of_join: emp.date_of_join,
        tenure_years: emp.tenure_years,
      },
      manager: mgr
        ? {
            uu: mgr.id,
            name: mgr.name,
            employee_number: mgr.employee_number,
            designation: mgr.designation,
            department: mgr.dept,
            location: mgr.location,
            logo: '',
            email: mgr.email,
            phone: mgr.phone,
            date_of_join: mgr.date_of_join,
            tenure_years: mgr.tenure_years,
          }
        : null,
      skip_level: null,
      reportees,
      peers: [],
      docs: [
        { label: 'PAN Card', verified: true },
        { label: 'Aadhaar', verified: true },
        { label: 'Offer Letter', verified: true },
      ],
    },
  };
}

function getTeamForManager(emp) {
  const policy = getPolicyForUser(emp);
  const direct = getAllEmployees().filter((e) => e.reporting_manager_id === emp.id);
  if (direct.length > 0) return direct;
  if (policy.isCeo || policy.isAdmin) {
    return getAllEmployees().filter((e) => e.id !== emp.id).slice(0, 6);
  }
  return [];
}

function getPendingApprovalsForUser(emp) {
  const policy = getPolicyForUser(emp);
  if (!policy.isManager && !policy.capabilities.approveAttendanceLeave && !policy.isCeo) return [];
  const teamIds = new Set(getTeamForManager(emp).map((e) => e.id));
  return leaveRequests.filter((r) => {
    if (r.request_status !== '0') return false;
    if (policy.isCeo || policy.capabilities.approveAttendanceLeave) return true;
    return r.manager_id === emp.id || teamIds.has(r.employee_uu);
  });
}

function getManagerDashboardPayload(emp) {
  const team = getTeamForManager(emp);
  const counts = { present: 0, absent: 0, on_leave: 0, wfh: 0, total: team.length };
  const teamMembers = team.map((m) => {
    if (m.status_today === 'present') counts.present += 1;
    else if (m.status_today === 'absent') counts.absent += 1;
    else if (m.status_today === 'leave') counts.on_leave += 1;
    else if (m.status_today === 'wfh') counts.wfh += 1;
    return {
      employee_uu: m.id,
      name: m.name,
      logo: '',
      status: m.status_today,
      checkin_at: m.checkin_at,
    };
  });
  const pending = getPendingApprovalsForUser(emp);
  return {
    status: 'success',
    data: {
      team_snapshot: counts,
      team_members: teamMembers,
      pending_approvals: pending.length,
    },
    message: 'OK',
  };
}

function getManagerTeamMembersPayload(emp) {
  const team = getTeamForManager(emp);
  return {
    status: 'success',
    data: {
      members: team.map((m) => ({
        uu: m.id,
        employee_number: m.employee_number,
        first_name: m.first_name,
        last_name: m.last_name,
        logo: '',
        department: m.dept,
        designation: m.designation,
        rule_uu: 'rule-default',
        rule_name: 'Standard Shift (09:30 – 18:30)',
      })),
    },
    message: 'OK',
  };
}

function getEmployeeDashboardPayload(emp) {
  const totalBalance = emp.leave_balances.reduce((sum, b) => sum + Number(b.balance || 0), 0);
  const myPending = leaveRequests.filter((r) => r.employee_uu === emp.id && r.request_status === '0');
  return {
    status: 'success',
    data: {
      stats: {
        days_present_month: 16,
        leave_balance_total: totalBalance,
        pending_actions_count: myPending.length,
      },
      leave_balance: emp.leave_balances.map((b) => ({
        type: b.type,
        balance: b.balance,
        total: b.total,
        accrued: b.accrued,
        availed: b.availed,
        carry_forward: b.carry_forward,
      })),
      pending_actions: myPending.map((r) => ({
        id: r.uu,
        title: `${r.leave_type_label} (${r.from_date})`,
        status: r.status_label,
      })),
      ai_insight: null,
    },
    message: 'OK',
  };
}

function getLeaveBalancesMePayload(emp) {
  return {
    status: 'success',
    data: {
      by_type: emp.leave_balances.map((b) => ({
        expires_on: null,
        month_left: null,
        leave_type: b.type,
        leave_type_label: b.label,
        total: String(b.total.toFixed(1)),
        carry_forward: String(b.carry_forward.toFixed(1)),
        accrued: String(b.accrued.toFixed(1)),
        availed: String(b.availed.toFixed(1)),
        balance: String(b.balance.toFixed(1)),
        balance_raw: String(b.balance.toFixed(1)),
        leave_encash_balance: null,
        overdraft: '0.0',
      })),
    },
    message: 'OK',
  };
}

function getLeaveRequestsPayload(emp, query = {}) {
  const scope = String(query.scope || '').toLowerCase();
  const status = query.status !== undefined && query.status !== '' ? String(query.status) : null;
  let results;
  if (scope === 'approvals') {
    if (!canApproveForTeam(emp)) {
      return { ok: false, status: 403, code: 'PERMISSION_DENIED', detail: 'Approval permission is required to view team leave approvals.' };
    }
    const policy = getPolicyForUser(emp);
    const teamIds = new Set(getTeamForManager(emp).map((e) => e.id));
    results = leaveRequests.filter((r) => {
      if (policy.isCeo || policy.capabilities.approveAttendanceLeave) return true;
      return r.manager_id === emp.id || teamIds.has(r.employee_uu);
    });
  } else {
    results = leaveRequests.filter((r) => r.employee_uu === emp.id);
  }
  if (status !== null) {
    results = results.filter((r) => r.request_status === status);
  }
  return {
    ok: true,
    body: {
      status: 'success',
      data: {
        results: results.map((r) => ({ ...r, can_action: scope === 'approvals' && r.request_status === '0' })),
        count: results.length,
        page: 1,
        num_pages: 1,
        page_size: 20,
        filter_options: {
          leave_types: [
            { leave_type: 'CL', label: 'Casual Leave' },
            { leave_type: 'SL', label: 'Sick Leave' },
            { leave_type: 'EL', label: 'Earned Leave' },
          ],
          departments: [...new Set(getAllEmployees().map((e) => e.dept))],
          managers: [],
        },
      },
      message: 'OK',
    },
  };
}

function createLeaveRequest(emp, body = {}) {
  const leaveType = String(body.leave_type || 'CL').toUpperCase();
  const bal = emp.leave_balances.find((b) => b.type === leaveType);
  if (!bal) {
    return { ok: false, status: 400, detail: 'Invalid leave type.' };
  }
  const days = Math.max(0.5, Number(body.days) || 1);
  if (bal.balance < days) {
    return { ok: false, status: 400, detail: `Insufficient ${bal.label} balance (${bal.balance} left).` };
  }
  const startDate = String(body.start_date || body.from_date || new Date().toISOString().slice(0, 10));
  const endDate = String(body.end_date || body.to_date || startDate);
  const reasonText = String(body.reason_for_leave || body.reason || 'Personal leave').trim().slice(0, 200);
  const mgr = emp.reporting_manager_id ? getEmployeeById(emp.reporting_manager_id) : null;
  const nowIso = new Date().toISOString();
  const fullDays = Math.floor(days);
  const halfDays = days - fullDays >= 0.5 ? 1 : 0;
  const reqObj = {
    uu: `lr-${crypto.randomBytes(4).toString('hex')}`,
    employee_uu: emp.id,
    employee_name: emp.name,
    employee_number: emp.employee_number,
    department: emp.dept,
    leave_type: bal.type,
    leave_type_label: bal.label,
    start_date: startDate,
    end_date: endDate,
    from_date: startDate,
    to_date: endDate,
    no_of_full_days: fullDays,
    no_of_half_days: halfDays,
    total_days: String(days),
    days,
    start_day_session: body.start_day_session || null,
    end_day_session: body.end_day_session || null,
    reason_for_leave: reasonText,
    reason: reasonText,
    reason_for_reject: null,
    request_status: '0',
    status_label: 'Pending',
    reporting_manager_uu: mgr ? mgr.id : 'demo-admin',
    reporting_manager_name: mgr ? mgr.name : 'Aarav Sharma',
    manager_name: mgr ? mgr.name : 'Aarav Sharma',
    manager_id: emp.reporting_manager_id || 'demo-admin',
    actioned_by: null,
    applied_at: nowIso,
    created_at: nowIso,
  };
  leaveRequests.unshift(reqObj);
  return { ok: true, request: reqObj };
}

function decideLeaveRequest(actorEmp, reqId, action) {
  if (!canApproveForTeam(actorEmp)) {
    return { ok: false, status: 403, code: 'PERMISSION_DENIED', detail: 'Approval permission is required.' };
  }
  const reqObj = leaveRequests.find((r) => r.uu === reqId);
  if (!reqObj) return { ok: false, status: 404, detail: 'Leave request not found.' };
  if (reqObj.employee_uu === actorEmp.id && !getPolicyForUser(actorEmp).isCeo) {
    return { ok: false, status: 403, detail: 'You cannot approve your own leave request.' };
  }
  const normalized = String(action || '').toLowerCase();
  if (normalized === 'approve' || normalized === '1') {
    reqObj.request_status = '1';
    reqObj.status_label = 'Approved';
    const emp = getEmployeeById(reqObj.employee_uu);
    const bal = emp && emp.leave_balances.find((b) => b.type === reqObj.leave_type);
    if (bal) {
      bal.availed = Number((bal.availed + reqObj.days).toFixed(1));
      bal.balance = Math.max(0, Number((bal.balance - reqObj.days).toFixed(1)));
    }
  } else {
    reqObj.request_status = '2';
    reqObj.status_label = 'Rejected';
  }
  return { ok: true, request: reqObj };
}

function getDemoRosterSummary() {
  return getAllEmployees().map((emp) => ({
    ...toPublicUser(emp),
    hasLogin: emp.hasLogin,
    reporting_manager_id: emp.reporting_manager_id,
    reporting_manager_name: emp.reporting_manager_id ? (getEmployeeById(emp.reporting_manager_id)?.name || null) : null,
  }));
}

module.exports = {
  getEmployeeById,
  getEmployeeByEmail,
  getAllEmployees,
  toPublicUser,
  getRoleCounts,
  onPermissionChange,
  assignAdminRole,
  removeAdminRole,
  setManagerDesignation,
  createEmployee,
  updateOwnProfile,
  getAdminsPayload,
  getDirectoryEmployeesPayload,
  getDirectoryMePayload,
  getManagerDashboardPayload,
  getManagerTeamMembersPayload,
  getEmployeeDashboardPayload,
  getLeaveBalancesMePayload,
  getLeaveRequestsPayload,
  createLeaveRequest,
  decideLeaveRequest,
  getDemoRosterSummary,
};
