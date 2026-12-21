'use strict';

const test = require('node:test');
const assert = require('node:assert/strict');
const {
  buildMePermissions,
  authorizeApiRequest,
  canAssignAdminRole,
  canRemoveAdminRole,
  canToggleManagerDesignation,
  redactEmployeeRecordForUser,
  FUTURE_ROLE_SLOTS,
} = require('./role-policy');

test('Exact 8-capability matrix matches Kredily Admin Roles specification', () => {
  const expected = {
    ceo: {
      viewAllProfiles: true,
      viewSensitiveInfo: true,
      editProfiles: true,
      approveAttendanceLeave: true,
      salaryBankDetails: true,
      payrollAccess: true,
      createManageAdmins: true,
      attendanceDeviceSetup: true,
    },
    hr_admin: {
      viewAllProfiles: true,
      viewSensitiveInfo: true,
      editProfiles: true,
      approveAttendanceLeave: true,
      salaryBankDetails: true,
      payrollAccess: true,
      createManageAdmins: true,
      attendanceDeviceSetup: false,
    },
    finance_admin: {
      viewAllProfiles: false,
      viewSensitiveInfo: true,
      editProfiles: false,
      approveAttendanceLeave: false,
      salaryBankDetails: true,
      payrollAccess: true,
      createManageAdmins: false,
      attendanceDeviceSetup: false,
    },
    hr_executive: {
      viewAllProfiles: true,
      viewSensitiveInfo: true,
      editProfiles: true,
      approveAttendanceLeave: true,
      salaryBankDetails: false,
      payrollAccess: false,
      createManageAdmins: false,
      attendanceDeviceSetup: false,
    },
    employee: {
      viewAllProfiles: false,
      viewSensitiveInfo: false,
      editProfiles: false,
      approveAttendanceLeave: false,
      salaryBankDetails: false,
      payrollAccess: false,
      createManageAdmins: false,
      attendanceDeviceSetup: false,
    },
  };

  for (const [roleKey, caps] of Object.entries(expected)) {
    const perms = buildMePermissions({ roleKey });
    assert.equal(perms.roleKey, roleKey);
    for (const [cap, val] of Object.entries(caps)) {
      assert.equal(perms.capabilities[cap], val, `${roleKey}.${cap} expected ${val}`);
    }
  }
});

test('Manager designation is strictly independent from Admin Role', () => {
  const basicEmp = buildMePermissions({ roleKey: 'employee', isManager: false });
  assert.equal(basicEmp.isAdmin, false);
  assert.equal(basicEmp.isCeo, false);
  assert.equal(basicEmp.isManager, false);
  assert.equal(basicEmp.apiRole, undefined);
  assert.equal(basicEmp.role, '4');

  const mgr = buildMePermissions({ roleKey: 'employee', isManager: true });
  assert.equal(mgr.isAdmin, false);
  assert.equal(mgr.isCeo, false);
  assert.equal(mgr.isManager, true);
  assert.equal(mgr.roleKey, 'employee');
  assert.equal(mgr.role, '3');
  assert.equal(mgr.capabilities.approveAttendanceLeave, false); // Admin cap stays false
  assert.equal(mgr.capabilities.payrollAccess, false);
  assert.equal(mgr.capabilities.createManageAdmins, false);

  // Manager can access Manager dashboard & team members, but NOT CEO/Admin/Payroll/Biometric/Admins
  assert.equal(authorizeApiRequest('/kapi/v1/company/dashboard/manager/', 'GET', { roleKey: 'employee', isManager: true }).allowed, true);
  assert.equal(authorizeApiRequest('/kapi/v1/attendance/attendanceLog/manager_team_members/', 'GET', { roleKey: 'employee', isManager: true }).allowed, true);
  assert.equal(authorizeApiRequest('/kapi/v1/company/dashboard/employee/', 'GET', { roleKey: 'employee', isManager: true }).allowed, true);
  assert.equal(authorizeApiRequest('/kapi/v1/company/dashboard/ceo/', 'GET', { roleKey: 'employee', isManager: true }).status, 403);
  assert.equal(authorizeApiRequest('/kapi/v1/company/dashboard/admin/', 'GET', { roleKey: 'employee', isManager: true }).status, 403);
  assert.equal(authorizeApiRequest('/kapi/v1/company/profile/admins/', 'POST', { roleKey: 'employee', isManager: true }).status, 403);
  assert.equal(authorizeApiRequest('/kapi/v1/biometric/devices/', 'GET', { roleKey: 'employee', isManager: true }).status, 403);
  assert.equal(authorizeApiRequest('/kapi/v1/payroll/run/overview/', 'GET', { roleKey: 'employee', isManager: true }).status, 403);
  assert.equal(authorizeApiRequest('/kapi/v1/leave/requests/abc/manager-decision/', 'POST', { roleKey: 'employee', isManager: true }).allowed, true);
});

test('Biometric device & face setup is strictly CEO-only', () => {
  assert.equal(authorizeApiRequest('/kapi/v1/biometric/devices/', 'GET', { roleKey: 'ceo' }).allowed, true);
  for (const roleKey of ['hr_admin', 'finance_admin', 'hr_executive', 'employee']) {
    const res = authorizeApiRequest('/kapi/v1/biometric/devices/', 'GET', { roleKey });
    assert.equal(res.allowed, false, `${roleKey} must be blocked from biometric`);
    assert.equal(res.status, 403);
  }
});

test('Finance Admin & HR Executive restrictions are enforced server-side', () => {
  const fin = { roleKey: 'finance_admin' };
  assert.equal(authorizeApiRequest('/kapi/v1/payroll/run/overview/', 'GET', fin).allowed, true);
  assert.equal(authorizeApiRequest('/kapi/v1/company/directory/add-employee/', 'POST', fin).status, 403);
  assert.equal(authorizeApiRequest('/kapi/v1/company/profile/admins/', 'POST', fin).status, 403);
  assert.equal(authorizeApiRequest('/kapi/v1/leave/requests/abc/admin-decision/', 'POST', fin).status, 403);

  const hrx = { roleKey: 'hr_executive' };
  assert.equal(authorizeApiRequest('/kapi/v1/company/directory/add-employee/', 'POST', hrx).allowed, true);
  assert.equal(authorizeApiRequest('/kapi/v1/leave/requests/abc/admin-decision/', 'POST', hrx).allowed, true);
  assert.equal(authorizeApiRequest('/kapi/v1/payroll/run/overview/', 'GET', hrx).status, 403);
  assert.equal(authorizeApiRequest('/kapi/v1/company/dashboard/payroll-banners/', 'GET', hrx).status, 403);
  assert.equal(authorizeApiRequest('/kapi/v1/company/profile/admins/', 'POST', hrx).status, 403);
});

test('Basic employee is blocked from CEO, Manager, Admin, Payroll, Compliance, Biometric, and Editing APIs', () => {
  const emp = { id: 'emp-1', roleKey: 'employee', isManager: false };
  assert.equal(authorizeApiRequest('/kapi/v1/company/dashboard/employee/', 'GET', emp).allowed, true);
  assert.equal(authorizeApiRequest('/kapi/v1/company/dashboard/ceo/', 'GET', emp).status, 403);
  assert.equal(authorizeApiRequest('/kapi/v1/company/dashboard/manager/', 'GET', emp).status, 403);
  assert.equal(authorizeApiRequest('/kapi/v1/attendance/attendanceLog/manager_team_members/', 'GET', emp).status, 403);
  assert.equal(authorizeApiRequest('/kapi/v1/company/dashboard/admin/', 'GET', emp).status, 403);
  assert.equal(authorizeApiRequest('/kapi/v1/compliance/artifacts/', 'GET', emp).status, 403);
  assert.equal(authorizeApiRequest('/kapi/v1/payroll/run/pt-override/11/2026/', 'GET', emp).status, 403);
  assert.equal(authorizeApiRequest('/kapi/v1/company/profile/admins/', 'GET', emp).status, 403);
  assert.equal(authorizeApiRequest('/kapi/v1/company/directory/add-employee/', 'POST', emp).status, 403);
  assert.equal(authorizeApiRequest('/kapi/v1/leave/requests/x/admin-decision/', 'POST', emp).status, 403);
  assert.equal(authorizeApiRequest('/kapi/v1/payroll/core/employee/hub/emp-1/', 'GET', emp).allowed, true);
  assert.equal(authorizeApiRequest('/kapi/v1/payroll/core/salary-structure/emp-1/', 'GET', emp).allowed, true);
  assert.equal(authorizeApiRequest('/kapi/v1/payroll/core/salary-structure/other-emp/', 'GET', emp).status, 403);
});

test('Role assignment & removal authority rules prevent privilege escalation', () => {
  const counts = { ceo: 1, hr_admin: 1, finance_admin: 1, hr_executive: 0 };
  const ceo = { roleKey: 'ceo' };
  const hrAdmin = { roleKey: 'hr_admin' };
  const finance = { roleKey: 'finance_admin' };
  const hrx = { roleKey: 'hr_executive' };
  const mgr = { roleKey: 'employee', isManager: true };
  const emp = { roleKey: 'employee', isManager: false };

  // Non-admin-managers cannot assign roles or toggle manager
  for (const actor of [finance, hrx, mgr, emp]) {
    assert.equal(canAssignAdminRole(actor, emp, 'hr_executive', counts).status, 403);
    assert.equal(canRemoveAdminRole(actor, finance, counts).status, 403);
  }
  assert.equal(canToggleManagerDesignation(finance).status, 403);
  assert.equal(canToggleManagerDesignation(emp).status, 403);
  assert.equal(canToggleManagerDesignation(hrx).allowed, true);
  assert.equal(canToggleManagerDesignation(hrAdmin).allowed, true);

  // HR Admin cannot assign CEO or modify existing CEO
  assert.equal(canAssignAdminRole(hrAdmin, emp, 'ceo', counts).status, 403);
  assert.equal(canAssignAdminRole(hrAdmin, ceo, 'hr_executive', counts).status, 403);
  // HR Admin can assign HR Executive to ordinary employee
  assert.equal(canAssignAdminRole(hrAdmin, emp, 'hr_executive', counts).allowed, true);
  // Last HR Admin cannot be reassigned directly to Finance Admin
  assert.equal(canAssignAdminRole(ceo, hrAdmin, 'finance_admin', counts).status, 400);
  // CEO cannot be deleted directly
  assert.equal(canRemoveAdminRole(ceo, ceo, counts).status, 400);
  // CEO can transfer CEO role
  assert.equal(canAssignAdminRole(ceo, emp, 'ceo', counts).allowed, true);
});

test('Field-level redaction strips restricted PAN/IDs and salary/bank fields per role', () => {
  const sample = {
    uu: 'emp-2',
    first_name: 'Devika',
    department__dept_name: 'Design',
    pan: 'AABCA1234Z',
    aadhaar: 'XXXX-XXXX-9999',
    salary: 1200000,
    bank_account_number: '1234567890',
    ifsc_code: 'HDFC0001234',
    personal_phone: '+91 90000 12345',
  };

  const asEmp = redactEmployeeRecordForUser(sample, { id: 'emp-1', roleKey: 'employee' });
  assert.equal('pan' in asEmp, false);
  assert.equal('aadhaar' in asEmp, false);
  assert.equal('salary' in asEmp, false);
  assert.equal('bank_account_number' in asEmp, false);
  assert.equal('personal_phone' in asEmp, false);
  assert.equal(asEmp.first_name, 'Devika');

  const asHrx = redactEmployeeRecordForUser(sample, { id: 'hrx-1', roleKey: 'hr_executive' });
  assert.equal('pan' in asHrx, true);
  assert.equal('aadhaar' in asHrx, true);
  assert.equal('salary' in asHrx, false);
  assert.equal('bank_account_number' in asHrx, false);

  const asFin = redactEmployeeRecordForUser(sample, { id: 'fin-1', roleKey: 'finance_admin' });
  assert.equal('pan' in asFin, true);
  assert.equal('salary' in asFin, true);
  assert.equal('bank_account_number' in asFin, true);

  const asSelf = redactEmployeeRecordForUser(sample, { id: 'emp-2', roleKey: 'employee' }, { isSelf: true });
  assert.equal('pan' in asSelf, true);
  assert.equal('salary' in asSelf, true);
});

test('Future role extension slots exist cleanly without elevating access', () => {
  assert.equal(FUTURE_ROLE_SLOTS.hr.status, 'planned');
  assert.equal(FUTURE_ROLE_SLOTS.bde.status, 'planned');
  assert.equal(buildMePermissions({ roleKey: 'hr' }).roleKey, 'employee');
  assert.equal(buildMePermissions({ roleKey: 'bde' }).roleKey, 'employee');
});
