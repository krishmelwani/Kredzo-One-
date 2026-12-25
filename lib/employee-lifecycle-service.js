'use strict';

const { getPolicyForUser } = require('./role-policy');
const { PROFILE_PHOTO_BUCKET } = require('./profile-photo');

const UUID_RE = /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i;
const FREE_PLAN_SEAT_LIMIT = 6;
const DEFAULT_MAX_EMPLOYEES = FREE_PLAN_SEAT_LIMIT;
const INACTIVE_STATUSES = new Set(['inactive', 'exited']);
const SEATED_STATUSES = new Set(['active', 'prejoinee']);
const AUTH_BAN_DURATION = '876000h'; // ~100 years; cleared to 'none' on reactivation

function isUuid(raw) {
  return UUID_RE.test(String(raw || '').trim());
}

function isMissingColumnError(error, colName) {
  const code = String(error?.code || '');
  const msg = String(error?.message || '').toLowerCase();
  return (
    code === '42703' ||
    code === 'PGRST204' ||
    (msg.includes(colName.toLowerCase()) && (msg.includes('does not exist') || msg.includes('schema cache')))
  );
}

function isMissingRpcError(error, fnName) {
  const code = String(error?.code || '');
  const msg = String(error?.message || '').toLowerCase();
  return (
    code === '42883' ||
    code === 'PGRST202' ||
    (msg.includes(fnName.toLowerCase()) && (msg.includes('does not exist') || msg.includes('could not find')))
  );
}

function isSeatLimitError(error) {
  const msg = String(error?.message || '');
  return msg.includes('EMPLOYEE_SEAT_LIMIT_REACHED');
}

function fullNameOf(row = {}) {
  const parts = [row.first_name, row.middle_name, row.last_name]
    .map((p) => String(p || '').trim())
    .filter(Boolean);
  return parts.join(' ') || String(row.employee_number || 'Employee').trim();
}

function mapStatusLabel(status) {
  const st = String(status || 'active').toLowerCase();
  if (st === 'inactive') return 'Inactive';
  if (st === 'exited') return 'Exited';
  if (st === 'prejoinee') return 'Pre-joinee';
  return 'Active';
}

function mapStatusCode(status) {
  const st = String(status || 'active').toLowerCase();
  if (st === 'prejoinee') return '3';
  if (st === 'inactive' || st === 'exited') return '2';
  return '1';
}

function canPermanentlyDelete(actorUser) {
  const roleKey = String(actorUser?.roleKey || actorUser?.admin_role || '').toLowerCase();
  return roleKey === 'ceo' || roleKey === 'hr_admin';
}

function isSafeEmployeeStoragePath(rawPath, companyId, employeeIdSet) {
  const clean = String(rawPath || '').trim().replace(/^\/+/, '');
  if (!clean || clean.includes('..') || clean.includes('\\')) return false;
  const parts = clean.split('/');
  if (parts.length < 3) return false;
  const [segCompany, segEmployee] = parts;
  if (segCompany !== String(companyId)) return false;
  if (!employeeIdSet.has(segEmployee)) return false;
  return true;
}

/**
 * Compute authoritative real-time company seat usage from Supabase.
 * Active + prejoinee employees occupy seats; inactive, exited, and deleted do NOT.
 * Free Plan default is ALWAYS 6 seats; team_size is informational only and NEVER
 * increases or calculates max_employees.
 */
async function getCompanySeatSummary(sb, companyId) {
  if (!sb || !companyId) {
    return {
      maxEmployees: FREE_PLAN_SEAT_LIMIT,
      activeCount: 0,
      prejoineeCount: 0,
      inactiveCount: 0,
      exitedCount: 0,
      seatsUsed: 0,
      availableSeats: FREE_PLAN_SEAT_LIMIT,
      overLimit: false,
      limitEnforced: false,
    };
  }

  let companyRow = null;
  let hasMaxCol = true;
  const primary = await sb
    .from('companies')
    .select('id, max_employees')
    .eq('id', companyId)
    .maybeSingle();

  if (primary.error && isMissingColumnError(primary.error, 'max_employees')) {
    hasMaxCol = false;
  } else {
    companyRow = primary.data || null;
  }

  const { data: empRows } = await sb
    .from('employees')
    .select('id, employment_status')
    .eq('company_id', companyId);

  let activeCount = 0;
  let prejoineeCount = 0;
  let inactiveCount = 0;
  let exitedCount = 0;
  for (const r of empRows || []) {
    const st = String(r.employment_status || 'active').toLowerCase();
    if (st === 'active') activeCount += 1;
    else if (st === 'prejoinee') prejoineeCount += 1;
    else if (st === 'exited') exitedCount += 1;
    else inactiveCount += 1;
  }

  const seatsUsed = activeCount + prejoineeCount;
  const rawMax = hasMaxCol && Number.isInteger(companyRow?.max_employees) && companyRow.max_employees > 0
    ? companyRow.max_employees
    : FREE_PLAN_SEAT_LIMIT;

  return {
    maxEmployees: rawMax,
    activeCount,
    prejoineeCount,
    inactiveCount,
    exitedCount,
    seatsUsed,
    availableSeats: Math.max(0, rawMax - seatsUsed),
    overLimit: seatsUsed > rawMax,
    limitEnforced: hasMaxCol,
  };
}

/**
 * Resolve selected employees strictly scoped to actorUser.company_id.
 * Supports BOTH manual checkbox selection ({ uuids }) and Select All
 * ({ select_all: true, exclude_uuids, filters, search, show_inactive }).
 */
async function resolveTargetEmployees(sb, actorUser, body = {}) {
  const companyId = actorUser?.company_id;
  if (!companyId) {
    return { ok: false, status: 403, code: 'COMPANY_MISSING', detail: 'No company context found.' };
  }

  const selectAll = Boolean(body.select_all);
  const excludeSet = new Set(
    Array.isArray(body.exclude_uuids)
      ? body.exclude_uuids.map((id) => String(id || '').trim()).filter(Boolean)
      : []
  );

  const selectCols =
    'id, company_id, auth_user_id, employee_number, first_name, middle_name, last_name, official_email, work_location, employment_status, employment_type, admin_role, is_manager, department_id, designation_id, reporting_manager_id, departments!employees_department_id_fkey(name), designations(name)';

  if (!selectAll) {
    const rawIds = body.uuids || body.employee_uus || body.ids || [];
    const targetIds = Array.isArray(rawIds)
      ? [...new Set(rawIds.map((id) => String(id || '').trim()).filter(isUuid))]
      : [];
    if (!targetIds.length) {
      return { ok: false, status: 400, code: 'VALIDATION_ERROR', detail: 'Select at least one valid employee.' };
    }
    const { data, error } = await sb
      .from('employees')
      .select(selectCols)
      .eq('company_id', companyId)
      .in('id', targetIds);
    if (error) {
      return { ok: false, status: 500, code: 'QUERY_FAILED', detail: error.message || 'Failed to load selected employees.' };
    }
    const rows = data || [];
    const foundSet = new Set(rows.map((r) => r.id));
    const missingIds = targetIds.filter((id) => !foundSet.has(id));
    return { ok: true, employees: rows, requestedCount: targetIds.length, missingIds };
  }

  // Select All across current tab, search, and filters
  const { data: allRows, error } = await sb
    .from('employees')
    .select(selectCols)
    .eq('company_id', companyId);

  if (error) {
    return { ok: false, status: 500, code: 'QUERY_FAILED', detail: error.message || 'Failed to load employees.' };
  }

  const rows = allRows || [];
  const empById = new Map(rows.map((r) => [r.id, r]));
  const filters = body.filters && typeof body.filters === 'object' ? body.filters : {};
  const showInactive = Boolean(body.show_inactive);
  const search = String(body.search || '').trim().toLowerCase();

  const hasExplicitStatusFilter =
    (Array.isArray(filters.employee_status) && filters.employee_status.length > 0) ||
    (Array.isArray(filters.employee_status_display) && filters.employee_status_display.length > 0);

  const matched = rows.filter((e) => {
    if (excludeSet.has(e.id)) return false;
    const st = String(e.employment_status || 'active').toLowerCase();
    if (!hasExplicitStatusFilter) {
      if (showInactive) {
        if (!INACTIVE_STATUSES.has(st)) return false;
      } else if (INACTIVE_STATUSES.has(st)) {
        return false;
      }
    }

    const dept = e.departments?.name || '';
    const desig = e.designations?.name || '';
    const loc = String(e.work_location || '').trim();
    const mgrName = e.reporting_manager_id && empById.has(e.reporting_manager_id)
      ? fullNameOf(empById.get(e.reporting_manager_id))
      : '';
    const fullName = fullNameOf(e);

    if (search) {
      const hay = [fullName, e.employee_number, e.official_email, dept, desig, loc, mgrName]
        .join(' ')
        .toLowerCase();
      if (!hay.includes(search)) return false;
    }

    if (Array.isArray(filters.department) && filters.department.length && !filters.department.includes(dept)) return false;
    if (Array.isArray(filters.designation) && filters.designation.length && !filters.designation.includes(desig)) return false;
    if (Array.isArray(filters.location) && filters.location.length && !filters.location.includes(loc)) return false;
    if (Array.isArray(filters.manager_name) && filters.manager_name.length && !filters.manager_name.includes(mgrName)) return false;
    if (Array.isArray(filters.employee_status) && filters.employee_status.length && !filters.employee_status.includes(mapStatusCode(e.employment_status))) return false;
    if (Array.isArray(filters.employee_status_display) && filters.employee_status_display.length && !filters.employee_status_display.includes(mapStatusLabel(e.employment_status))) return false;
    if (Array.isArray(filters.signed_in_status) && filters.signed_in_status.length) {
      const signed = e.auth_user_id ? 'Yes' : 'No';
      if (!filters.signed_in_status.includes(signed)) return false;
    }
    return true;
  });

  return { ok: true, employees: matched, requestedCount: matched.length, missingIds: [] };
}

/**
 * Synchronize Supabase Auth ban + global session revocation for deactivated users.
 * Safely no-ops if serviceSb is absent or user has no auth_user_id.
 */
async function syncAuthAccess(serviceSb, authUserId, { disable }) {
  if (!authUserId) return { ok: false, reason: 'NO_AUTH_USER', skipped: true };
  if (!serviceSb?.auth?.admin) {
    return {
      ok: false,
      code: 'SERVICE_KEY_REQUIRED',
      reason: 'SUPABASE_SERVICE_ROLE_KEY is not configured; Auth account access/sessions could not be updated at Supabase Auth.',
    };
  }
  try {
    if (disable) {
      if (typeof serviceSb.auth.admin.updateUserById === 'function') {
        const res = await serviceSb.auth.admin.updateUserById(authUserId, { ban_duration: AUTH_BAN_DURATION });
        if (res?.error) {
          return { ok: false, code: 'AUTH_BAN_FAILED', reason: res.error.message || 'Failed to ban Auth user.' };
        }
      }
      if (typeof serviceSb.auth.admin.signOut === 'function') {
        const soRes = await serviceSb.auth.admin.signOut(authUserId, 'global').catch((err) => ({ error: err }));
        if (soRes?.error) {
          return { ok: false, code: 'AUTH_SIGNOUT_FAILED', reason: soRes.error.message || 'Auth user banned, but global sign-out failed.' };
        }
      }
    } else if (typeof serviceSb.auth.admin.updateUserById === 'function') {
      const res = await serviceSb.auth.admin.updateUserById(authUserId, { ban_duration: 'none' });
      if (res?.error) {
        return { ok: false, code: 'AUTH_UNBAN_FAILED', reason: res.error.message || 'Failed to restore Auth user access.' };
      }
    }
    return { ok: true };
  } catch (err) {
    return { ok: false, code: 'AUTH_SYNC_FAILED', reason: String(err?.message || 'AUTH_SYNC_FAILED') };
  }
}

/**
 * Deactivate one or multiple selected employees (preserving all historical records),
 * revoke pending invitations, block Auth sign-in/sessions, and release seats immediately.
 */
async function deactivateEmployees({ sb, serviceSb = null, actorUser, body = {} }) {
  const policy = getPolicyForUser(actorUser);
  if (!policy.capabilities.editProfiles) {
    return {
      ok: false,
      status: 403,
      code: 'PERMISSION_DENIED',
      detail: 'Profile editing permission is required to deactivate employees.',
    };
  }

  const resolved = await resolveTargetEmployees(sb, actorUser, body);
  if (!resolved.ok) return resolved;

  const skipped = [];
  const toDeactivate = [];

  for (const id of resolved.missingIds) {
    skipped.push({ uu: id, reason: 'Employee not found in your organization.' });
  }

  for (const emp of resolved.employees) {
    if (emp.id === actorUser.id) {
      skipped.push({ uu: emp.id, name: fullNameOf(emp), reason: 'You cannot deactivate your own account.' });
      continue;
    }
    const st = String(emp.employment_status || 'active').toLowerCase();
    if (INACTIVE_STATUSES.has(st)) {
      skipped.push({ uu: emp.id, name: fullNameOf(emp), reason: 'Employee is already inactive.' });
      continue;
    }
    toDeactivate.push(emp);
  }

  if (!toDeactivate.length) {
    const seatSummary = await getCompanySeatSummary(sb, actorUser.company_id);
    return {
      ok: true,
      updated: 0,
      deactivated: 0,
      skipped,
      authRevoked: 0,
      seatSummary,
    };
  }

  const ids = toDeactivate.map((e) => e.id);
  const nowIso = new Date().toISOString();

  const { data: updatedRows, error: updErr } = await sb
    .from('employees')
    .update({ employment_status: 'inactive', updated_at: nowIso })
    .eq('company_id', actorUser.company_id)
    .in('id', ids)
    .select('id, auth_user_id');

  if (updErr) {
    return { ok: false, status: 500, code: 'DEACTIVATE_FAILED', detail: updErr.message || 'Failed to deactivate employees.' };
  }

  const updatedIds = (updatedRows || []).map((r) => r.id);

  // Revoke any pending invitations so deactivated employees cannot activate later
  const invDb = serviceSb || sb;
  try {
    await invDb
      .from('employee_invitations')
      .update({ status: 'revoked', updated_at: nowIso })
      .eq('company_id', actorUser.company_id)
      .in('employee_id', updatedIds)
      .eq('status', 'pending');
  } catch {
    // Non-fatal if migration 0008 has not been run yet
  }

  // Ban Auth user + revoke active sessions globally (honestly report if key is unset or call fails)
  let authRevoked = 0;
  const authErrors = [];
  for (const row of updatedRows || []) {
    if (row.auth_user_id) {
      const syncRes = await syncAuthAccess(serviceSb, row.auth_user_id, { disable: true });
      if (syncRes.ok) {
        authRevoked += 1;
      } else if (!syncRes.skipped) {
        authErrors.push({
          employeeId: row.id,
          authUserId: row.auth_user_id,
          code: syncRes.code || 'AUTH_SYNC_FAILED',
          error: syncRes.reason || 'Could not disable Auth account.',
        });
      }
    }
  }

  const hasPartialFailure = authErrors.length > 0;
  const seatSummary = await getCompanySeatSummary(sb, actorUser.company_id);
  return {
    ok: !hasPartialFailure,
    partialFailure: hasPartialFailure,
    status: hasPartialFailure ? 207 : 200,
    updated: updatedIds.length,
    deactivated: updatedIds.length,
    skipped,
    authRevoked,
    authErrors,
    seatSummary,
  };
}

/**
 * Preview permanent deletion for selected employees.
 * Compatible with existing People SPA deletion-requests modal AND explicit permanent delete.
 */
async function previewPermanentDelete({ sb, actorUser, body = {} }) {
  if (!canPermanentlyDelete(actorUser)) {
    return {
      ok: false,
      status: 403,
      code: 'PERMISSION_DENIED',
      detail: 'Only the CEO or HR Admin can permanently delete employees.',
    };
  }

  const resolved = await resolveTargetEmployees(sb, actorUser, body);
  if (!resolved.ok) return resolved;

  const auto = [];
  const payroll = [];
  const blocked = [];

  const empIds = resolved.employees.map((e) => e.id);
  const payrollEmpSet = new Set();

  if (empIds.length > 0) {
    try {
      const { data: slips } = await sb
        .from('payroll_payslips')
        .select('employee_id')
        .eq('company_id', actorUser.company_id)
        .in('employee_id', empIds);
      for (const s of slips || []) {
        if (s.employee_id) payrollEmpSet.add(s.employee_id);
      }
    } catch {
      // Ignore if payroll_payslips query is restricted
    }
  }

  for (const id of resolved.missingIds) {
    blocked.push({ uuid: id, name: id, reason: 'Employee not found in your organization.' });
  }

  for (const emp of resolved.employees) {
    const item = {
      uuid: emp.id,
      name: fullNameOf(emp),
      employee_number: emp.employee_number || '',
      email: emp.official_email || '',
      status: emp.employment_status,
    };
    if (emp.id === actorUser.id) {
      blocked.push({ ...item, reason: 'You cannot permanently delete your own account.' });
      continue;
    }
    const st = String(emp.employment_status || 'active').toLowerCase();
    if (!INACTIVE_STATUSES.has(st)) {
      blocked.push({ ...item, reason: 'Only Inactive employees can be permanently deleted. Deactivate first.' });
      continue;
    }
    if (payrollEmpSet.has(emp.id)) {
      payroll.push(item);
    } else {
      auto.push(item);
    }
  }

  return {
    ok: true,
    data: {
      auto,
      approval: [],
      payroll,
      blocked,
    },
  };
}

/**
 * Permanently delete one or multiple INACTIVE employees belonging strictly to
 * actorUser.company_id, using transactional PostgreSQL RPC + Storage & Auth cleanup.
 * Fails safely and reports honestly if any step cannot complete.
 */
async function permanentlyDeleteEmployees({ sb, serviceSb = null, actorUser, body = {} }) {
  if (!canPermanentlyDelete(actorUser)) {
    return {
      ok: false,
      status: 403,
      code: 'PERMISSION_DENIED',
      detail: 'Only the CEO or HR Admin can permanently delete employees.',
    };
  }

  if (!serviceSb) {
    return {
      ok: false,
      status: 503,
      code: 'SERVICE_KEY_REQUIRED',
      detail: 'Permanent employee deletion requires server-side SUPABASE_SERVICE_ROLE_KEY configuration.',
    };
  }

  const confirmed = body.confirm === true || String(body.reason || '').trim().length > 0;
  if (!confirmed) {
    return {
      ok: false,
      status: 400,
      code: 'CONFIRMATION_REQUIRED',
      detail: 'Explicit confirmation is required before permanently deleting employees.',
    };
  }

  const resolved = await resolveTargetEmployees(sb, actorUser, body);
  if (!resolved.ok) return resolved;

  const includePayroll = body.include_payroll !== false;
  const errors = [];
  const eligible = [];

  for (const id of resolved.missingIds) {
    errors.push({ uu: id, error: 'Employee not found in your organization.' });
  }

  // Check which employees have payroll history when caller opts out
  const payrollEmpSet = new Set();
  if (!includePayroll && resolved.employees.length > 0) {
    const { data: slips } = await sb
      .from('payroll_payslips')
      .select('employee_id')
      .eq('company_id', actorUser.company_id)
      .in('employee_id', resolved.employees.map((e) => e.id));
    for (const s of slips || []) payrollEmpSet.add(s.employee_id);
  }

  for (const emp of resolved.employees) {
    if (emp.id === actorUser.id) {
      errors.push({ uu: emp.id, name: fullNameOf(emp), error: 'You cannot permanently delete your own account.' });
      continue;
    }
    const st = String(emp.employment_status || 'active').toLowerCase();
    if (!INACTIVE_STATUSES.has(st)) {
      errors.push({
        uu: emp.id,
        name: fullNameOf(emp),
        error: 'Only Inactive employees can be permanently deleted. Deactivate first.',
      });
      continue;
    }
    if (!includePayroll && payrollEmpSet.has(emp.id)) {
      errors.push({
        uu: emp.id,
        name: fullNameOf(emp),
        error: 'Skipped because employee has payroll history and payroll deletion was not confirmed.',
      });
      continue;
    }
    eligible.push(emp);
  }

  if (!eligible.length) {
    return {
      ok: false,
      status: errors.length ? 400 : 404,
      code: 'NO_ELIGIBLE_EMPLOYEES',
      detail: errors[0]?.error || 'No inactive employees were eligible for permanent deletion.',
      errors,
    };
  }

  const targetIds = eligible.map((e) => e.id);
  const targetIdSet = new Set(targetIds);

  if (!actorUser?.auth_user_id || !isUuid(actorUser.auth_user_id)) {
    return {
      ok: false,
      status: 403,
      code: 'ACTOR_AUTH_REQUIRED',
      detail: 'Verified administrator Auth identity is required to permanently delete employees.',
    };
  }

  // Run atomic transactional deletion in PostgreSQL (hardened 4-arg RPC)
  const { data: rpcRes, error: rpcErr } = await serviceSb.rpc('permanently_delete_employees', {
    p_company_id: actorUser.company_id,
    p_employee_ids: targetIds,
    p_actor_employee_id: actorUser.id,
    p_actor_auth_user_id: actorUser.auth_user_id,
  });

  if (rpcErr) {
    if (isMissingRpcError(rpcErr, 'permanently_delete_employees')) {
      return {
        ok: false,
        status: 503,
        code: 'MIGRATION_0009_REQUIRED',
        detail: 'Permanent deletion function is not installed or needs upgrade. Run supabase/migrations/202612250009_employee_seats_and_permanent_delete.sql in Supabase SQL Editor.',
      };
    }
    const msg = String(rpcErr.message || 'Permanent deletion transaction failed.');
    const status = /PERMISSION_DENIED|CROSS_COMPANY|SELF_DELETE/.test(msg)
      ? 403
      : /EMPLOYEE_MUST_BE_INACTIVE/.test(msg)
        ? 400
        : 500;
    return { ok: false, status, code: 'PERMANENT_DELETE_FAILED', detail: msg };
  }

  const deletedCount = Number(rpcRes?.deleted_count || 0);
  const rawStoragePaths = Array.isArray(rpcRes?.storage_paths) ? rpcRes.storage_paths : [];
  const rawAuthUserIds = Array.isArray(rpcRes?.auth_user_ids) ? rpcRes.auth_user_ids : [];

  // 1. Delete verified employee-owned Storage objects ONLY inside {company_id}/{employee_id}/
  //    in the verified `profile-photos` bucket (includes exact DB paths + any leftover objects under prefix).
  const candidatePathSet = new Set();
  const skippedStoragePaths = [];
  for (const p of rawStoragePaths) {
    if (isSafeEmployeeStoragePath(p, actorUser.company_id, targetIdSet)) {
      candidatePathSet.add(String(p).trim().replace(/^\/+/, ''));
    } else {
      skippedStoragePaths.push(p);
    }
  }

  const storageErrors = [];
  const bucketApi = serviceSb.storage ? serviceSb.storage.from(PROFILE_PHOTO_BUCKET) : null;
  if (bucketApi && typeof bucketApi.list === 'function') {
    for (const empId of targetIds) {
      const discovered = await listEmployeeStorageObjects(bucketApi, actorUser.company_id, empId);
      if (discovered.errors.length > 0) {
        storageErrors.push(...discovered.errors);
      }
      for (const objPath of discovered.paths) {
        if (isSafeEmployeeStoragePath(objPath, actorUser.company_id, targetIdSet)) {
          candidatePathSet.add(objPath);
        }
      }
    }
  }

  const safeStoragePaths = [...candidatePathSet];
  let storageDeleted = 0;
  if (safeStoragePaths.length > 0 && bucketApi && typeof bucketApi.remove === 'function') {
    const { error: rmErr } = await bucketApi.remove(safeStoragePaths);
    if (rmErr) {
      storageErrors.push({ paths: safeStoragePaths, error: rmErr.message || 'Storage deletion failed.' });
    } else {
      storageDeleted = safeStoragePaths.length;
    }
  }
  for (const skippedPath of skippedStoragePaths) {
    storageErrors.push({ path: skippedPath, error: 'Skipped file outside verified employee storage path.' });
  }

  // 2. Delete Supabase Auth accounts ONLY when verified not linked to any other employee
  let authDeleted = 0;
  const authErrors = [];
  for (const authUid of rawAuthUserIds) {
    try {
      const { data: stillLinked } = await serviceSb
        .from('employees')
        .select('id')
        .eq('auth_user_id', authUid)
        .limit(1);
      if (Array.isArray(stillLinked) && stillLinked.length > 0) {
        authErrors.push({ authUserId: authUid, error: 'Auth account is still linked to another employee; skipped.' });
        continue;
      }
      const { error: delAuthErr } = await serviceSb.auth.admin.deleteUser(authUid);
      if (delAuthErr) {
        authErrors.push({ authUserId: authUid, error: delAuthErr.message || 'Failed to delete Auth account.' });
      } else {
        authDeleted += 1;
      }
    } catch (err) {
      authErrors.push({ authUserId: authUid, error: String(err?.message || 'Auth deletion error.') });
    }
  }

  const hasPartialFailure = storageErrors.length > 0 || authErrors.length > 0;
  const seatSummary = await getCompanySeatSummary(sb, actorUser.company_id);

  return {
    ok: !hasPartialFailure,
    partialFailure: hasPartialFailure,
    status: hasPartialFailure ? 207 : 200,
    deletedCount,
    deletedIds: targetIds,
    storageDeleted,
    storageErrors,
    authDeleted,
    authErrors,
    errors,
    seatSummary,
    // Compatibility fields expected by existing People SPA deletion modal
    created: deletedCount,
    auto_deleted: deletedCount,
    pending: 0,
  };
}

/**
 * Recursively list objects strictly under `{companyId}/{employeeId}` inside the
 * verified `profile-photos` bucket so orphaned employee files are removed cleanly.
 */
async function listEmployeeStorageObjects(bucketApi, companyId, employeeId, maxDepth = 3) {
  const paths = [];
  const errors = [];
  const rootPrefix = `${companyId}/${employeeId}`;

  async function walk(prefix, depth) {
    if (depth > maxDepth) return;
    let offset = 0;
    const limit = 100;
    for (let page = 0; page < 10; page += 1) {
      const { data, error } = await bucketApi.list(prefix, { limit, offset });
      if (error) {
        errors.push({ prefix, error: error.message || 'Failed to list employee storage prefix.' });
        return;
      }
      const items = Array.isArray(data) ? data : [];
      for (const item of items) {
        const name = String(item?.name || '').trim();
        if (!name || name === '.' || name === '..' || name.includes('/') || name.includes('\\')) continue;
        const full = `${prefix}/${name}`;
        // Supabase Storage folders have id === null && metadata === null
        if (item.id === null && item.metadata === null) {
          await walk(full, depth + 1);
        } else {
          paths.push(full);
        }
      }
      if (items.length < limit) break;
      offset += limit;
    }
  }

  await walk(rootPrefix, 0);
  return { paths, errors };
}

module.exports = {
  FREE_PLAN_SEAT_LIMIT,
  DEFAULT_MAX_EMPLOYEES,
  INACTIVE_STATUSES,
  SEATED_STATUSES,
  isUuid,
  isSeatLimitError,
  isMissingColumnError,
  isMissingRpcError,
  mapStatusLabel,
  canPermanentlyDelete,
  isSafeEmployeeStoragePath,
  listEmployeeStorageObjects,
  getCompanySeatSummary,
  resolveTargetEmployees,
  syncAuthAccess,
  deactivateEmployees,
  previewPermanentDelete,
  permanentlyDeleteEmployees,
};
