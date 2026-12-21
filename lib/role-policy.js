'use strict';

/**
 * Server-side role & permission policy for the Kredily HRMS application.
 *
 * Three strictly distinct concepts:
 * 1. Basic Employee (default automatically assigned to every new employee; zero admin/manager flags).
 * 2. Manager designation (`isManager` boolean — independent from Admin Role).
 * 3. Four Admin Roles (`ceo`, `hr_admin`, `finance_admin`, `hr_executive`) mapped to the
 *    exact 8-capability permission matrix from Kredily's Admin Roles configuration.
 *
 * Security invariants:
 * - Frontend view toggles NEVER alter server permissions.
 * - Never rely on `is_admin = true` to grant all privileges; check exact capabilities.
 * - Biometric / attendance device & face setup is strictly CEO-only (`attendanceDeviceSetup`).
 * - Restricted fields (PAN/IDs vs salary/bank) are stripped server-side per capability.
 */

const ADMIN_ROLE_KEYS = Object.freeze(['ceo', 'hr_admin', 'finance_admin', 'hr_executive']);

const ADMIN_ROLE_LABELS = Object.freeze({
  ceo: 'CEO',
  hr_admin: 'HR Admin',
  finance_admin: 'Finance Admin',
  hr_executive: 'HR Executive',
});

const ALL_CAPABILITIES_FALSE = Object.freeze({
  viewAllProfiles: false,
  viewSensitiveInfo: false,
  editProfiles: false,
  approveAttendanceLeave: false,
  salaryBankDetails: false,
  payrollAccess: false,
  createManageAdmins: false,
  attendanceDeviceSetup: false,
  expenseAccess: false,
  changeDomain: false,
});

// Exact 8-capability matrix (+ Kredily UI auxiliary flags expenseAccess / changeDomain).
const ROLE_POLICIES = Object.freeze({
  ceo: {
    apiRole: '2',
    roleKey: 'ceo',
    isCeo: true,
    isAdmin: true,
    isLeaveAdmin: true,
    isSettingsAdmin: true,
    isAttendanceAdmin: true,
    capabilities: Object.freeze({
      viewAllProfiles: true,
      viewSensitiveInfo: true,
      editProfiles: true,
      approveAttendanceLeave: true,
      salaryBankDetails: true,
      payrollAccess: true,
      createManageAdmins: true,
      attendanceDeviceSetup: true,
      expenseAccess: true,
      changeDomain: true,
    }),
  },
  hr_admin: {
    apiRole: '9',
    roleKey: 'hr_admin',
    isCeo: false,
    isAdmin: true,
    isLeaveAdmin: true,
    isSettingsAdmin: true,
    isAttendanceAdmin: true,
    capabilities: Object.freeze({
      viewAllProfiles: true,
      viewSensitiveInfo: true,
      editProfiles: true,
      approveAttendanceLeave: true,
      salaryBankDetails: true,
      payrollAccess: true,
      createManageAdmins: true,
      attendanceDeviceSetup: false,
      expenseAccess: true,
      changeDomain: false,
    }),
  },
  finance_admin: {
    apiRole: '9',
    roleKey: 'finance_admin',
    isCeo: false,
    isAdmin: true,
    isLeaveAdmin: false,
    isSettingsAdmin: false,
    isAttendanceAdmin: false,
    capabilities: Object.freeze({
      viewAllProfiles: false,
      viewSensitiveInfo: true,
      editProfiles: false,
      approveAttendanceLeave: false,
      salaryBankDetails: true,
      payrollAccess: true,
      createManageAdmins: false,
      attendanceDeviceSetup: false,
      expenseAccess: true,
      changeDomain: false,
    }),
  },
  hr_executive: {
    apiRole: '9',
    roleKey: 'hr_executive',
    isCeo: false,
    isAdmin: true,
    isLeaveAdmin: true,
    isSettingsAdmin: false,
    isAttendanceAdmin: true,
    capabilities: Object.freeze({
      viewAllProfiles: true,
      viewSensitiveInfo: true,
      editProfiles: true,
      approveAttendanceLeave: true,
      salaryBankDetails: false,
      payrollAccess: false,
      createManageAdmins: false,
      attendanceDeviceSetup: false,
      expenseAccess: false,
      changeDomain: false,
    }),
  },
  employee: {
    apiRole: '4',
    roleKey: 'employee',
    isCeo: false,
    isAdmin: false,
    isLeaveAdmin: false,
    isSettingsAdmin: false,
    isAttendanceAdmin: false,
    capabilities: ALL_CAPABILITIES_FALSE,
  },
});

// Reserved extension slots for future role-specific dashboards (not implemented in this phase).
const FUTURE_ROLE_SLOTS = Object.freeze({
  hr: { status: 'planned', dashboardView: 'employee', inheritsFrom: 'employee' },
  bde: { status: 'planned', dashboardView: 'employee', inheritsFrom: 'employee' },
});

function isAdminRoleKey(key) {
  return ADMIN_ROLE_KEYS.includes(key);
}

function getPolicyForUser(user) {
  // Backwards-compatibility: if a legacy caller passed roleKey:'manager', treat it as employee + isManager:true
  const rawKey = user && typeof user.roleKey === 'string' ? user.roleKey : 'employee';
  const roleKey = rawKey === 'manager' ? 'employee' : rawKey;
  const base = ROLE_POLICIES[roleKey] || ROLE_POLICIES.employee;
  const isManager = Boolean(user && (user.isManager || rawKey === 'manager'));
  const apiRole = base.isCeo ? '2' : base.isAdmin ? '9' : isManager ? '3' : '4';

  const switchableViews = base.isCeo
    ? ['ceo', 'employee']
    : base.isAdmin
      ? ['admin', 'employee']
      : isManager
        ? ['manager', 'employee']
        : ['employee'];

  return {
    ...base,
    apiRole,
    isManager,
    switchableViews,
    capabilities: { ...base.capabilities },
  };
}

function buildMePermissions(user) {
  const policy = getPolicyForUser(user);
  return {
    role: policy.apiRole,
    roleKey: policy.roleKey,
    isCeo: policy.isCeo,
    isAdmin: policy.isAdmin,
    isManager: policy.isManager,
    isPartner: false,
    isMultiCompany: false,
    isMultiCompanyOwner: false,
    isLeaveAdmin: policy.isLeaveAdmin,
    isSettingsAdmin: policy.isSettingsAdmin,
    isAttendanceAdmin: policy.isAttendanceAdmin,
    capabilities: { ...policy.capabilities },
  };
}

function canAssignAdminRole(actor, targetUser, nextRoleKey, roleCounts = {}) {
  const actorPolicy = getPolicyForUser(actor);
  if (!actorPolicy.capabilities.createManageAdmins) {
    return {
      allowed: false,
      status: 403,
      code: 'PERMISSION_DENIED',
      detail: 'You do not have permission to create or manage admin roles.',
    };
  }
  if (!isAdminRoleKey(nextRoleKey)) {
    return {
      allowed: false,
      status: 400,
      code: 'INVALID_ROLE',
      detail: `Invalid admin role key: ${nextRoleKey}.`,
    };
  }
  const targetKey = targetUser && isAdminRoleKey(targetUser.roleKey) ? targetUser.roleKey : null;

  // Only CEO can assign or transfer the CEO role, or modify an existing CEO.
  if (nextRoleKey === 'ceo' && !actorPolicy.isCeo) {
    return {
      allowed: false,
      status: 403,
      code: 'CEO_ONLY_ACTION',
      detail: 'Only the CEO can assign or transfer the CEO role.',
    };
  }
  if (targetKey === 'ceo' && !actorPolicy.isCeo) {
    return {
      allowed: false,
      status: 403,
      code: 'CEO_ONLY_ACTION',
      detail: 'Only the CEO can change or reassign the CEO role.',
    };
  }

  // Match Kredily's own guard: Finance Admin requires at least one CEO or HR Admin.
  if (nextRoleKey === 'finance_admin' && (roleCounts.ceo || 0) === 0 && (roleCounts.hr_admin || 0) === 0) {
    return {
      allowed: false,
      status: 400,
      code: 'PRECONDITION_FAILED',
      detail: 'Please assign CEO or HR Admin before assigning Finance Admin.',
    };
  }

  // Match Kredily's own guard: CEO / last HR Admin cannot be reassigned directly to Finance Admin or HR Executive.
  if (nextRoleKey === 'finance_admin' || nextRoleKey === 'hr_executive') {
    if (targetKey === 'ceo') {
      return {
        allowed: false,
        status: 400,
        code: 'ROLE_CONFLICT',
        detail: `CEO cannot be ${ADMIN_ROLE_LABELS[nextRoleKey]}. Transfer the CEO role first.`,
      };
    }
    if (targetKey === 'hr_admin' && (roleCounts.hr_admin || 0) <= 1) {
      return {
        allowed: false,
        status: 400,
        code: 'LAST_HR_ADMIN',
        detail: 'Add another HR Admin before reassigning the last HR Admin.',
      };
    }
  }

  return { allowed: true };
}

function canRemoveAdminRole(actor, targetUser, roleCounts = {}) {
  const actorPolicy = getPolicyForUser(actor);
  if (!actorPolicy.capabilities.createManageAdmins) {
    return {
      allowed: false,
      status: 403,
      code: 'PERMISSION_DENIED',
      detail: 'You do not have permission to remove admin roles.',
    };
  }
  const targetKey = targetUser && isAdminRoleKey(targetUser.roleKey) ? targetUser.roleKey : null;
  if (!targetKey) {
    return { allowed: true };
  }
  if (targetKey === 'ceo') {
    return {
      allowed: false,
      status: 400,
      code: 'CEO_PROTECTED',
      detail: 'The CEO role cannot be removed directly. Transfer the CEO role to another employee first.',
    };
  }
  if (targetKey === 'hr_admin' && (roleCounts.hr_admin || 0) <= 1 && (roleCounts.ceo || 0) === 0) {
    return {
      allowed: false,
      status: 400,
      code: 'LAST_ADMIN',
      detail: 'Cannot remove the last HR Admin when no CEO is assigned.',
    };
  }
  return { allowed: true };
}

function canToggleManagerDesignation(actor) {
  const actorPolicy = getPolicyForUser(actor);
  if (actorPolicy.capabilities.editProfiles || actorPolicy.capabilities.createManageAdmins) {
    return { allowed: true };
  }
  return {
    allowed: false,
    status: 403,
    code: 'PERMISSION_DENIED',
    detail: 'Profile editing or admin management permission is required to change Manager designation.',
  };
}

function canApproveForTeam(actor) {
  const policy = getPolicyForUser(actor);
  return policy.capabilities.approveAttendanceLeave || policy.isManager;
}

const SENSITIVE_ID_KEYS = new Set([
  'pan', 'pan_number', 'aadhaar', 'aadhar', 'passport', 'passport_number',
  'uan', 'pf_number', 'esic_number', 'dob', 'date_of_birth', 'voter_id', 'driving_license',
]);

const SALARY_BANK_KEYS = new Set([
  'salary', 'ctc', 'gross_salary', 'net_salary', 'basic_salary', 'monthly_salary',
  'bank_account', 'bank_account_number', 'account_number', 'ifsc', 'ifsc_code',
  'bank_name', 'bank_branch', 'upi_id',
]);

function redactEmployeeRecordForUser(record, actor, options = {}) {
  if (!record || typeof record !== 'object') return record;
  const policy = getPolicyForUser(actor);
  const isSelf = Boolean(
    options.isSelf ||
      (actor && (record.uu === actor.id || record.uuid === actor.id || record.id === actor.id))
  );
  const isDirectReport = Boolean(
    options.isDirectReport ||
      (actor && record.reporting_manager_id && record.reporting_manager_id === actor.id)
  );

  // Determine whether sensitive IDs or salary/bank fields are allowed.
  const allowSensitive = isSelf || policy.capabilities.viewSensitiveInfo;
  const allowSalaryBank = isSelf || policy.capabilities.salaryBankDetails;
  const allowFullProfile = isSelf || isDirectReport || policy.capabilities.viewAllProfiles || policy.capabilities.viewSensitiveInfo || policy.capabilities.salaryBankDetails;

  const out = {};
  for (const [k, v] of Object.entries(record)) {
    const lk = k.toLowerCase();
    if (!allowSensitive && SENSITIVE_ID_KEYS.has(lk)) continue;
    if (!allowSalaryBank && SALARY_BANK_KEYS.has(lk)) continue;
    // Basic employees viewing directory only receive permitted directory fields
    if (!allowFullProfile && ['personal_email', 'personal_phone', 'address', 'current_address', 'permanent_address', 'emergency_contact'].includes(lk)) {
      continue;
    }
    out[k] = v;
  }
  return out;
}

function isEmployeeSelfServicePayrollPath(p, user) {
  if (p.includes('/payroll/core/employee/')) return true;
  if (user && user.id) {
    // Allow employee to hit their own self-service payslip/tax/declaration/salary-structure/bank-account paths
    const selfMatch = p.match(/^\/kapi\/v1\/payroll\/core\/(?:payslip|income-tax|declaration|salary-structure|bank-account)\/([^/]+)/);
    if (selfMatch) {
      const targetId = selfMatch[1];
      return targetId === String(user.id).toLowerCase() || targetId === String(user.uu || '').toLowerCase();
    }
  }
  return false;
}

function authorizeApiRequest(cleanPath, method, user) {
  const policy = getPolicyForUser(user);
  const p = String(cleanPath || '').replace(/\/+$/, '').toLowerCase();
  const m = String(method || 'GET').toUpperCase();

  // CEO-only dashboard endpoint
  if (p === '/kapi/v1/company/dashboard/ceo') {
    if (!policy.isCeo) {
      return {
        allowed: false,
        status: 403,
        code: 'PERMISSION_DENIED',
        detail: 'CEO permission is required to access the CEO dashboard API.',
      };
    }
    return { allowed: true };
  }

  // Manager dashboard & manager team endpoints
  if (
    p === '/kapi/v1/company/dashboard/manager' ||
    p === '/kapi/v1/attendance/attendancelog/manager_team_members' ||
    p === '/kapi/v1/attendance/livetrack/team'
  ) {
    if (!policy.isManager && !policy.isCeo && !policy.isAdmin) {
      return {
        allowed: false,
        status: 403,
        code: 'PERMISSION_DENIED',
        detail: 'Manager designation is required to access the Manager dashboard API.',
      };
    }
    return { allowed: true };
  }

  // Admin dashboard overview endpoint
  if (p === '/kapi/v1/company/dashboard/admin') {
    if (!policy.isAdmin && !policy.isCeo) {
      return {
        allowed: false,
        status: 403,
        code: 'PERMISSION_DENIED',
        detail: 'Admin or CEO permission is required.',
      };
    }
    return { allowed: true };
  }

  // Admin Roles & Permissions management endpoints
  if (p === '/kapi/v1/company/profile/admins' || p.startsWith('/kapi/v1/company/profile/admins/')) {
    if (!policy.capabilities.createManageAdmins) {
      return {
        allowed: false,
        status: 403,
        code: 'PERMISSION_DENIED',
        detail: 'Admin management permission (CEO or HR Admin) is required.',
      };
    }
    return { allowed: true };
  }

  // Attendance device / biometric / face recognition setup — STRICTLY CEO ONLY
  if (
    p === '/kapi/v1/biometric' ||
    p.startsWith('/kapi/v1/biometric/') ||
    p.includes('/face-setup') ||
    p.includes('/attendance-device')
  ) {
    if (!policy.capabilities.attendanceDeviceSetup) {
      return {
        allowed: false,
        status: 403,
        code: 'PERMISSION_DENIED',
        detail: 'Only the CEO has permission to configure attendance devices and face setup.',
      };
    }
    return { allowed: true };
  }

  // Compliance endpoints
  if (p === '/kapi/v1/compliance' || p.startsWith('/kapi/v1/compliance/')) {
    if (!policy.isAdmin && !policy.isCeo) {
      return {
        allowed: false,
        status: 403,
        code: 'PERMISSION_DENIED',
        detail: 'Admin or CEO permission is required to access compliance data.',
      };
    }
    return { allowed: true };
  }

  // Payroll admin / run / banners / company salary management
  if (
    p === '/kapi/v1/company/dashboard/payroll-banners' ||
    p.startsWith('/kapi/v1/payroll/run') ||
    p.startsWith('/kapi/v1/payroll/core') ||
    p.startsWith('/payroll/run_payroll')
  ) {
    if (!isEmployeeSelfServicePayrollPath(p, user) && !policy.capabilities.payrollAccess) {
      return {
        allowed: false,
        status: 403,
        code: 'PERMISSION_DENIED',
        detail: 'Payroll administration permission is required.',
      };
    }
    return { allowed: true };
  }

  // Directory mutating / profile editing endpoints
  if (
    p === '/kapi/v1/company/directory/add-employee' ||
    p === '/kapi/v1/company/directory/add-employee/check' ||
    p === '/kapi/v1/company/directory/bulk-edit' ||
    p === '/kapi/v1/company/directory/bulk-delete' ||
    p === '/kapi/v1/company/directory/import' ||
    p === '/kapi/v1/company/directory/employee-id-update' ||
    p === '/kapi/v1/company/directory/last-working-day-update' ||
    p === '/kapi/v1/company/directory/settings'
  ) {
    if (m !== 'GET' && !policy.capabilities.editProfiles) {
      return {
        allowed: false,
        status: 403,
        code: 'PERMISSION_DENIED',
        detail: 'Profile editing permission is required for this action.',
      };
    }
    if (m === 'GET' && p === '/kapi/v1/company/directory/settings' && !policy.capabilities.editProfiles) {
      return {
        allowed: false,
        status: 403,
        code: 'PERMISSION_DENIED',
        detail: 'Profile editing permission is required to view directory settings.',
      };
    }
    return { allowed: true };
  }

  // Leave / attendance approval actions
  if (
    p.includes('/manager-decision') ||
    p.includes('/admin-decision') ||
    p.includes('/bulk-approve') ||
    (p.startsWith('/kapi/v1/leave/requests/') && (p.endsWith('/approve') || p.endsWith('/reject')))
  ) {
    if (!canApproveForTeam(user)) {
      return {
        allowed: false,
        status: 403,
        code: 'PERMISSION_DENIED',
        detail: 'Attendance and leave approval permission is required.',
      };
    }
    return { allowed: true };
  }

  // Admin attendance endpoints (self-service clock-in/logs remain accessible)
  if (
    p === '/kapi/v1/attendance/attendancelog/admin_attendance_page' ||
    p === '/kapi/v1/attendance/attendancelog/get_dashboard_attendance_count'
  ) {
    if (!policy.capabilities.approveAttendanceLeave && !policy.isManager && !policy.isCeo) {
      return {
        allowed: false,
        status: 403,
        code: 'PERMISSION_DENIED',
        detail: 'Manager, HR Admin, HR Executive, or CEO permission is required.',
      };
    }
    return { allowed: true };
  }

  // Settings / domain change
  if (p === '/kapi/v1/company/profile/domain' && m !== 'GET') {
    if (!policy.capabilities.changeDomain) {
      return {
        allowed: false,
        status: 403,
        code: 'PERMISSION_DENIED',
        detail: 'Only the CEO can change the company domain.',
      };
    }
    return { allowed: true };
  }

  return { allowed: true };
}

module.exports = {
  ADMIN_ROLE_KEYS,
  ADMIN_ROLE_LABELS,
  ROLE_POLICIES,
  FUTURE_ROLE_SLOTS,
  isAdminRoleKey,
  getPolicyForUser,
  buildMePermissions,
  canAssignAdminRole,
  canRemoveAdminRole,
  canToggleManagerDesignation,
  canApproveForTeam,
  redactEmployeeRecordForUser,
  authorizeApiRequest,
};
