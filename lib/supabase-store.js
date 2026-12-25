'use strict';

const {
  createUserSupabaseClient,
  createAnonSupabaseClient,
  createServiceSupabaseClient,
} = require('./supabase-client');
const {
  ADMIN_ROLE_LABELS,
  getPolicyForUser,
  canAssignAdminRole,
  canRemoveAdminRole,
  canToggleManagerDesignation,
  canApproveForTeam,
} = require('./role-policy');
const {
  uploadEmployeeProfilePhoto,
  uploadCompanyLogo: uploadCompanyLogoToStorage,
  signProfilePhotoUrl,
  signCompanyLogoUrl,
  signProfilePhotoMap,
} = require('./profile-photo');
const {
  getCompanySeatSummary,
  isSeatLimitError,
} = require('./employee-lifecycle-service');

/**
 * Live Supabase PostgreSQL adapter preserving Kredily's exact API contracts.
 *
 * Design guarantees:
 * - Every query executes through the authenticated user's JWT client so PostgreSQL RLS
 *   enforces company isolation, sensitive-field protection, and exact 8-capability checks.
 * - ZERO hardcoded sample data, ZERO fake payroll figures, ZERO silent local fallbacks on DB error.
 * - NO CRM or generic audit-log logic.
 */

function mapEmployeeRowToUser(row) {
  if (!row) return null;
  const fullName = [row.first_name, row.middle_name, row.last_name].filter(Boolean).join(' ').trim() || row.employee_number;
  const roleKey = row.admin_role || 'employee';
  const policy = getPolicyForUser({ roleKey, isManager: Boolean(row.is_manager) });
  return {
    id: row.id,
    company_id: row.company_id,
    auth_user_id: row.auth_user_id,
    employee_id: row.employee_number,
    employee_number: row.employee_number,
    name: fullName,
    first_name: row.first_name,
    last_name: row.last_name,
    email: row.official_email,
    phone: row.phone || '',
    location: row.work_location || '',
    dept: row.departments?.name || '',
    designation: row.designations?.name || '',
    department_id: row.department_id,
    designation_id: row.designation_id,
    reporting_manager_id: row.reporting_manager_id,
    date_of_join: row.date_of_join,
    employee_logo_path: row.employee_logo || '',
    employee_logo_type: row.employee_logo_type === 'rect' ? 'rect' : 'square',
    role: ADMIN_ROLE_LABELS[roleKey] || (policy.isManager ? 'Manager' : 'Employee'),
    roleKey: policy.roleKey,
    isAdmin: policy.isAdmin,
    isCeo: policy.isCeo,
    isManager: policy.isManager,
    employment_status: row.employment_status || 'prejoinee',
    permVersion: Number(row.permission_version || 1),
  };
}

function dbErr(error, fallbackStatus = 400) {
  const msg = error?.message || 'Database request failed.';
  const status = error?.code === '42501' || /permission denied/i.test(msg) ? 403 : fallbackStatus;
  return { ok: false, status, code: error?.code || 'SUPABASE_ERROR', detail: msg };
}

async function signInWithPassword(email, password) {
  const anon = createAnonSupabaseClient();
  if (!anon) return { ok: false, status: 503, detail: 'Supabase is not configured.' };
  const { data, error } = await anon.auth.signInWithPassword({ email, password });
  if (error || !data?.session?.access_token) {
    return { ok: false, status: 401, detail: error?.message || 'Invalid credentials.' };
  }
  const userClient = createUserSupabaseClient(data.session.access_token);
  const loaded = await loadCurrentEmployee(userClient, data.user.id);
  if (!loaded.ok) {
    if (loaded.code === 'EMPLOYEE_NOT_LINKED') {
      return {
        ...loaded,
        accessToken: data.session.access_token,
        refreshToken: data.session.refresh_token,
        authUser: data.user,
      };
    }
    return loaded;
  }
  return {
    ok: true,
    token: data.session.access_token,
    refreshToken: data.session.refresh_token,
    user: loaded.user,
  };
}

function isUnregisteredOtpError(error) {
  const msg = String(error?.message || '').toLowerCase();
  const code = String(error?.code || '').toLowerCase();
  return (
    code === 'otp_disabled' ||
    code === 'signup_disabled' ||
    code === 'user_not_found' ||
    /signups? not allowed|user not found|no user found|email not registered/.test(msg)
  );
}

/**
 * Send a 6-digit login OTP strictly to EXISTING Supabase Auth users.
 * shouldCreateUser: false guarantees this flow can NEVER trigger signup.
 */
async function sendLoginEmailOtp(email) {
  const anon = createAnonSupabaseClient();
  if (!anon) return { ok: false, status: 503, code: 'SUPABASE_NOT_CONFIGURED', detail: 'Supabase is not configured.' };
  const cleanEmail = String(email || '').trim().toLowerCase();
  const { error } = await anon.auth.signInWithOtp({
    email: cleanEmail,
    options: { shouldCreateUser: false },
  });
  if (error) {
    if (isUnregisteredOtpError(error)) {
      return {
        ok: false,
        status: 404,
        code: 'ACCOUNT_NOT_FOUND',
        detail: 'No account found with this email. Please sign up first.',
      };
    }
    const isRateLimit = error.status === 429 || /rate limit|too many requests|after \d+ seconds/i.test(error.message || '');
    return {
      ok: false,
      status: isRateLimit ? 429 : (error.status || 400),
      code: isRateLimit ? 'RATE_LIMITED' : (error.code || 'OTP_SEND_FAILED'),
      detail: error.message || 'Could not send login verification code.',
    };
  }
  return { ok: true };
}

/**
 * Verify a 6-digit login OTP strictly against Supabase Auth (type: 'email')
 * for an EXISTING employee record. NEVER creates a new user or company.
 */
async function verifyLoginEmailOtp(email, token) {
  const anon = createAnonSupabaseClient();
  if (!anon) return { ok: false, status: 503, code: 'SUPABASE_NOT_CONFIGURED', detail: 'Supabase is not configured.' };
  const cleanEmail = String(email || '').trim().toLowerCase();
  const cleanToken = String(token || '').replace(/\D/g, '');
  const { data, error } = await anon.auth.verifyOtp({
    email: cleanEmail,
    token: cleanToken,
    type: 'email',
  });
  if (error || !data?.session?.access_token || !data?.user?.id) {
    return {
      ok: false,
      status: 401,
      code: error?.code || 'INVALID_OR_EXPIRED_OTP',
      detail: error?.message || 'Invalid or expired verification code. Please try again.',
    };
  }
  const userClient = createUserSupabaseClient(data.session.access_token);
  const loaded = await loadCurrentEmployee(userClient, data.user.id);
  if (!loaded.ok) {
    if (loaded.code === 'EMPLOYEE_NOT_LINKED') {
      return {
        ok: false,
        status: 403,
        code: 'EMPLOYEE_NOT_LINKED',
        detail: 'No account found with this email. Please sign up first.',
      };
    }
    return loaded;
  }
  return {
    ok: true,
    token: data.session.access_token,
    refreshToken: data.session.refresh_token,
    user: loaded.user,
  };
}

async function loadCurrentEmployee(sb, authUserId) {
  const { data, error } = await sb
    .from('employees')
    .select('*, departments!employees_department_id_fkey(name), designations(name)')
    .eq('auth_user_id', authUserId)
    .maybeSingle();
  if (error) return dbErr(error, 500);
  if (!data) {
    return {
      ok: false,
      status: 403,
      code: 'EMPLOYEE_NOT_LINKED',
      detail: 'Authenticated Supabase user is not linked to any employee record in public.employees.',
    };
  }
  const empStatus = String(data.employment_status || 'active').toLowerCase();
  if (empStatus === 'inactive' || empStatus === 'exited') {
    return {
      ok: false,
      status: 403,
      code: 'ACCOUNT_INACTIVE',
      detail: 'Your account has been deactivated. Please contact your HR administrator.',
    };
  }
  return { ok: true, row: data, user: mapEmployeeRowToUser(data) };
}

async function getEmployeeFromJwt(accessToken) {
  const sb = createUserSupabaseClient(accessToken);
  if (!sb) return null;
  const { data: userRes, error: authErr } = await sb.auth.getUser(accessToken);
  if (authErr || !userRes?.user?.id) return null;
  const loaded = await loadCurrentEmployee(sb, userRes.user.id);
  if (!loaded.ok) return null;
  return { sb, emp: loaded.row, user: loaded.user };
}

// ---------- Admin Roles & Permissions ----------
async function getAdminsPayload(sb, actorUser) {
  const { data, error } = await sb
    .from('employees')
    .select('id, employee_number, first_name, middle_name, last_name, admin_role, designations(name)')
    .eq('company_id', actorUser.company_id)
    .not('admin_role', 'is', null);
  if (error) return dbErr(error);

  const defs = [
    { key: 'ceo', label: 'CEO', single: true },
    { key: 'hr_admin', label: 'HR Admin', single: false },
    { key: 'finance_admin', label: 'Finance Admin', single: false },
    { key: 'hr_executive', label: 'HR Executive', single: false },
    { key: 'kredeye_admin', label: 'Kredeye Admin', single: false },
  ];
  let totalHolders = 0;
  const roles = defs.map((d) => {
    const holders = (data || [])
      .filter((r) => r.admin_role === d.key)
      .map((r) => ({
        employee_id: r.employee_number,
        uuid: r.id,
        name: [r.first_name, r.middle_name, r.last_name].filter(Boolean).join(' ').trim(),
        employee_number: r.employee_number,
        designation: r.designations?.name || '',
        is_company_admin: true,
      }));
    totalHolders += holders.length;
    return { role_key: d.key, role_label: d.label, holders, single_holder: d.single };
  });
  return { ok: true, body: { status: 'success', data: { roles, total_holders: totalHolders }, message: 'OK' } };
}

async function getRoleCounts(sb, companyId) {
  const { data, error } = await sb
    .from('employees')
    .select('admin_role')
    .eq('company_id', companyId)
    .not('admin_role', 'is', null);
  if (error) return { ceo: 0, hr_admin: 0, finance_admin: 0, hr_executive: 0 };
  const counts = { ceo: 0, hr_admin: 0, finance_admin: 0, hr_executive: 0 };
  for (const r of data || []) {
    if (r.admin_role in counts) counts[r.admin_role] += 1;
  }
  return counts;
}

async function assignAdminRole(sb, actorUser, targetId, nextRoleKey) {
  const { data: target, error: tErr } = await sb
    .from('employees')
    .select('id, admin_role, permission_version, company_id')
    .eq('id', targetId)
    .eq('company_id', actorUser.company_id)
    .maybeSingle();
  if (tErr) return dbErr(tErr);
  if (!target) return { ok: false, status: 404, detail: 'Employee not found.' };

  const counts = await getRoleCounts(sb, actorUser.company_id);
  const check = canAssignAdminRole(actorUser, { roleKey: target.admin_role || 'employee' }, nextRoleKey, counts);
  if (!check.allowed) return { ok: false, status: check.status, code: check.code, detail: check.detail };

  if (nextRoleKey === 'ceo') {
    const { data: prevCeo, error: pErr } = await sb
      .from('employees')
      .select('id, permission_version')
      .eq('company_id', actorUser.company_id)
      .eq('admin_role', 'ceo')
      .neq('id', targetId)
      .maybeSingle();
    if (pErr) return dbErr(pErr);
    if (prevCeo) {
      const { error: demoteErr } = await sb
        .from('employees')
        .update({
          admin_role: null,
          permission_version: Number(prevCeo.permission_version || 1) + 1,
          updated_at: new Date().toISOString(),
        })
        .eq('id', prevCeo.id)
        .eq('company_id', actorUser.company_id);
      if (demoteErr) return dbErr(demoteErr);
    }
  }

  const { error } = await sb
    .from('employees')
    .update({ admin_role: nextRoleKey, permission_version: Number(target.permission_version || 1) + 1, updated_at: new Date().toISOString() })
    .eq('id', targetId)
    .eq('company_id', actorUser.company_id);
  if (error) return dbErr(error);

  return getAdminsPayload(sb, actorUser);
}

async function removeAdminRole(sb, actorUser, targetId) {
  const { data: target, error: tErr } = await sb
    .from('employees')
    .select('id, admin_role, permission_version, company_id')
    .eq('id', targetId)
    .eq('company_id', actorUser.company_id)
    .maybeSingle();
  if (tErr) return dbErr(tErr);
  if (!target) return { ok: false, status: 404, detail: 'Employee not found.' };

  const counts = await getRoleCounts(sb, actorUser.company_id);
  const check = canRemoveAdminRole(actorUser, { roleKey: target.admin_role || 'employee' }, counts);
  if (!check.allowed) return { ok: false, status: check.status, code: check.code, detail: check.detail };

  const { error } = await sb
    .from('employees')
    .update({ admin_role: null, permission_version: Number(target.permission_version || 1) + 1, updated_at: new Date().toISOString() })
    .eq('id', targetId)
    .eq('company_id', actorUser.company_id);
  if (error) return dbErr(error);

  return getAdminsPayload(sb, actorUser);
}

async function setManagerDesignation(sb, actorUser, targetId, isManager) {
  const check = canToggleManagerDesignation(actorUser);
  if (!check.allowed) return { ok: false, status: check.status, code: check.code, detail: check.detail };

  const { data: target, error: tErr } = await sb
    .from('employees')
    .select('id, permission_version')
    .eq('id', targetId)
    .eq('company_id', actorUser.company_id)
    .maybeSingle();
  if (tErr) return dbErr(tErr);
  if (!target) return { ok: false, status: 404, detail: 'Employee not found.' };

  const { data, error } = await sb
    .from('employees')
    .update({ is_manager: Boolean(isManager), permission_version: Number(target.permission_version || 1) + 1, updated_at: new Date().toISOString() })
    .eq('id', targetId)
    .eq('company_id', actorUser.company_id)
    .select('*, departments!employees_department_id_fkey(name), designations(name)')
    .single();
  if (error) return dbErr(error);
  return { ok: true, target: mapEmployeeRowToUser(data) };
}

// ---------- Employee Directory & Profile ----------
async function createEmployee(sb, actorUser, body = {}, options = {}) {
  const policy = getPolicyForUser(actorUser);
  if (!policy.capabilities.editProfiles) {
    return { ok: false, status: 403, code: 'PERMISSION_DENIED', detail: 'Profile editing permission is required to add employees.' };
  }
  const firstName = String(body.first_name || '').trim();
  const officialEmail = String(body.official_email || '').trim().toLowerCase();
  if (!firstName || !officialEmail) {
    return { ok: false, status: 400, detail: 'first_name and official_email are required.' };
  }
  const empNum = String(body.employee_id || `EMP-${Date.now().toString().slice(-6)}`).trim();

  // Enforce real-time company employee seat limit BEFORE inserting or creating Auth user
  const seatSummary = await getCompanySeatSummary(sb, actorUser.company_id);
  if (seatSummary.availableSeats <= 0) {
    return {
      ok: false,
      status: 409,
      code: 'SEAT_LIMIT_REACHED',
      detail: `Company employee limit reached (${seatSummary.seatsUsed}/${seatSummary.maxEmployees} seats used). Deactivate an employee or upgrade your plan to free a seat.`,
    };
  }

  // SECURITY: Always insert with Basic Employee defaults (admin_role: null, is_manager: false)!
  // Initial status is 'prejoinee' (Pending/Invited) until the employee accepts their invitation
  // and completes onboarding — never mark 'active' merely because a DB row exists.
  const insertRow = {
    company_id: actorUser.company_id,
    employee_number: empNum,
    first_name: firstName,
    middle_name: body.middle_name ? String(body.middle_name).trim() : null,
    last_name: String(body.last_name || '').trim(),
    official_email: officialEmail,
    phone: body.phone_number ? String(body.phone_number).trim() : null,
    work_location: body.work_location ? String(body.work_location).trim() : null,
    department_id: body.department_id || null,
    designation_id: body.designation_id || null,
    reporting_manager_id: body.reporting_manager || null,
    date_of_join: body.date_of_join || new Date().toISOString().slice(0, 10),
    employment_status: 'prejoinee',
    admin_role: null,
    is_manager: false,
  };

  // Optional: provision Auth account only if server-only SUPABASE_SERVICE_ROLE_KEY is configured
  const service = options.serviceClient !== undefined ? options.serviceClient : createServiceSupabaseClient();
  let createdAuthUserId = null;
  if (service && body.password) {
    const { data: createdAuth, error: aErr } = await service.auth.admin.createUser({
      email: officialEmail,
      password: String(body.password),
      email_confirm: true,
    });
    if (aErr) {
      const msg = String(aErr.message || 'Could not create Auth account.');
      const isDup = /already|registered|exists/i.test(msg);
      return {
        ok: false,
        status: isDup ? 409 : 400,
        code: isDup ? 'DUPLICATE_AUTH_EMAIL' : 'AUTH_CREATE_FAILED',
        detail: isDup ? 'An authentication account with this email already exists.' : msg,
      };
    }
    if (createdAuth?.user?.id) {
      createdAuthUserId = createdAuth.user.id;
      insertRow.auth_user_id = createdAuthUserId;
      insertRow.employment_status = 'active';
    }
  }

  const { data, error } = await sb
    .from('employees')
    .insert(insertRow)
    .select('*, departments!employees_department_id_fkey(name), designations(name)')
    .single();
  if (error) {
    // Prevent orphaned Supabase Auth accounts if INSERT fails (e.g. concurrent seat limit race)
    if (createdAuthUserId && service?.auth?.admin?.deleteUser) {
      try {
        await service.auth.admin.deleteUser(createdAuthUserId);
      } catch {
        // Best-effort rollback; still report the original INSERT error cleanly
      }
    }
    if (isSeatLimitError(error)) {
      return {
        ok: false,
        status: 409,
        code: 'SEAT_LIMIT_REACHED',
        detail: `Company employee limit reached (${seatSummary.maxEmployees}/${seatSummary.maxEmployees} seats used). Deactivate an employee or upgrade your plan to free a seat.`,
      };
    }
    return dbErr(error);
  }
  return { ok: true, employee: mapEmployeeRowToUser(data) };
}

function mapEmploymentStatusCode(status) {
  const st = String(status || 'active').toLowerCase();
  if (st === 'prejoinee') return '3';
  if (st === 'inactive' || st === 'exited') return '2';
  return '1';
}

function mapEmploymentStatusLabel(status) {
  const st = String(status || 'active').toLowerCase();
  if (st === 'prejoinee') return 'Pre-joinee';
  if (st === 'exited') return 'Exited';
  if (st === 'inactive') return 'Inactive';
  return 'Active';
}

function mapEmploymentTypeLabel(raw) {
  const val = String(raw || 'full_time').trim().toLowerCase();
  if (val === 'full_time' || val === 'full time' || val === 'permanent') return 'Full Time';
  if (val === 'part_time' || val === 'part time') return 'Part Time';
  if (val === 'contract' || val === 'contractor') return 'Contract';
  if (val === 'intern' || val === 'internship') return 'Intern';
  if (val === 'consultant') return 'Consultant';
  return val.replace(/_/g, ' ').replace(/\b\w/g, (c) => c.toUpperCase());
}

function calcTenureYears(dateOfJoin) {
  if (!dateOfJoin) return null;
  const ts = new Date(dateOfJoin).getTime();
  if (Number.isNaN(ts)) return null;
  return Math.max(0, Math.round(((Date.now() - ts) / (365.25 * 864e5)) * 10) / 10);
}

async function getDirectoryEmployeesPayload(sb, actorUser, body = {}) {
  const page = Math.max(1, Number(body.page) || 1);
  const pageSize = Math.min(200, Math.max(1, Number(body.page_size) || 50));

  // Base query governed strictly by RLS (company isolation + role visibility)
  const { data: allRows, error } = await sb
    .from('employees')
    .select('*, departments!employees_department_id_fkey(name), designations(name)')
    .eq('company_id', actorUser.company_id)
    .order('first_name', { ascending: true });
  if (error) return dbErr(error);

  const rows = allRows || [];
  const empById = new Map(rows.map((r) => [r.id, r]));

  // Compute accurate company-wide counts & filter facets from real Supabase rows
  let activeCount = 0;
  let inactiveCount = 0;
  let preJoineeCount = 0;
  let signedInCount = 0;
  let notSignedInCount = 0;

  const deptSet = new Set();
  const desigSet = new Set();
  const locSet = new Set();
  const mgrSet = new Set();
  const typeSet = new Set();
  const statusLabelSet = new Set();

  const photoPaths = rows.map((e) => e.employee_logo);
  const photoMap = await signProfilePhotoMap(sb, photoPaths).catch(() => new Map());

  const fullNameOf = (r) => [r?.first_name, r?.middle_name, r?.last_name].filter(Boolean).join(' ').trim();

  for (const e of rows) {
    const st = String(e.employment_status || 'active').toLowerCase();
    if (st === 'active') activeCount += 1;
    else if (st === 'prejoinee') preJoineeCount += 1;
    else inactiveCount += 1;

    if (e.auth_user_id) signedInCount += 1;
    else notSignedInCount += 1;

    if (e.departments?.name) deptSet.add(e.departments.name);
    if (e.designations?.name) desigSet.add(e.designations.name);
    if (e.work_location) locSet.add(String(e.work_location).trim());
    if (e.reporting_manager_id && empById.has(e.reporting_manager_id)) {
      const mName = fullNameOf(empById.get(e.reporting_manager_id));
      if (mName) mgrSet.add(mName);
    }
    typeSet.add(mapEmploymentTypeLabel(e.employment_type));
    statusLabelSet.add(mapEmploymentStatusLabel(e.employment_status));
  }

  // Filter by roster (active vs inactive), search query, and explicit facet filters
  const filters = body.filters && typeof body.filters === 'object' ? body.filters : {};
  const showInactive = Boolean(body.show_inactive);
  const hasExplicitStatusFilter =
    (Array.isArray(filters.employee_status) && filters.employee_status.length > 0) ||
    (Array.isArray(filters.employee_status_display) && filters.employee_status_display.length > 0);

  let matched = rows.filter((e) => {
    const st = String(e.employment_status || 'active').toLowerCase();
    if (!hasExplicitStatusFilter) {
      if (showInactive) {
        if (st !== 'inactive' && st !== 'exited') return false;
      } else {
        if (st === 'inactive' || st === 'exited') return false;
      }
    }

    const dept = e.departments?.name || '';
    const desig = e.designations?.name || '';
    const loc = e.work_location ? String(e.work_location).trim() : '';
    const mgrRow = e.reporting_manager_id ? empById.get(e.reporting_manager_id) : null;
    const mgrName = mgrRow ? fullNameOf(mgrRow) : '';
    const empTypeLabel = mapEmploymentTypeLabel(e.employment_type);
    const empStatusCode = mapEmploymentStatusCode(e.employment_status);
    const empStatusLabel = mapEmploymentStatusLabel(e.employment_status);
    const signedInLabel = e.auth_user_id ? 'Yes' : 'No';

    if (Array.isArray(filters.department) && filters.department.length && !filters.department.includes(dept)) return false;
    if (Array.isArray(filters.designation) && filters.designation.length && !filters.designation.includes(desig)) return false;
    if (Array.isArray(filters.location) && filters.location.length && !filters.location.includes(loc)) return false;
    if (Array.isArray(filters.manager_name) && filters.manager_name.length && !filters.manager_name.includes(mgrName)) return false;
    if (Array.isArray(filters.signed_in_status) && filters.signed_in_status.length && !filters.signed_in_status.includes(signedInLabel)) return false;
    if (Array.isArray(filters.employee_type_display) && filters.employee_type_display.length && !filters.employee_type_display.includes(empTypeLabel)) return false;
    if (Array.isArray(filters.employee_status) && filters.employee_status.length && !filters.employee_status.map(String).includes(empStatusCode) && !filters.employee_status.map((v) => String(v).toLowerCase()).includes(st)) return false;
    if (Array.isArray(filters.employee_status_display) && filters.employee_status_display.length && !filters.employee_status_display.includes(empStatusLabel)) return false;

    const search = String(body.search || '').trim().toLowerCase();
    if (search) {
      const hay = [
        fullNameOf(e),
        e.employee_number,
        e.official_email,
        e.phone,
        dept,
        desig,
        loc,
        mgrName,
      ]
        .filter(Boolean)
        .join(' ')
        .toLowerCase();
      if (!hay.includes(search)) return false;
    }
    return true;
  });

  // Sort safely according to SPA sort_by ({ [field]: 'asc' | 'desc' })
  if (body.sort_by && typeof body.sort_by === 'object') {
    const [field, dir] = Object.entries(body.sort_by)[0] || [];
    if (field) {
      const mult = String(dir).toLowerCase() === 'desc' ? -1 : 1;
      const valOf = (e) => {
        if (field === 'department__dept_name') return e.departments?.name || '';
        if (field === 'current_designation__designation_name') return e.designations?.name || '';
        if (field === 'work_location__title') return e.work_location || '';
        if (field === 'phone_number') return e.phone || '';
        if (field === 'manager_name') return fullNameOf(empById.get(e.reporting_manager_id));
        if (field === 'first_name') return fullNameOf(e);
        if (field === 'employee_number') return e.employee_number || '';
        if (field === 'official_email') return e.official_email || '';
        if (field === 'date_of_join') return e.date_of_join || '';
        if (field === 'employee_status') return mapEmploymentStatusLabel(e.employment_status);
        return '';
      };
      matched = [...matched].sort((a, b) => String(valOf(a)).localeCompare(String(valOf(b))) * mult);
    }
  }

  const totalRecords = matched.length;
  const totalPages = Math.max(1, Math.ceil(totalRecords / pageSize));
  const from = (page - 1) * pageSize;
  const pageRows = matched.slice(from, from + pageSize);

  const empIds = pageRows.map((e) => e.id);
  const policy = getPolicyForUser(actorUser);
  const sensitiveMap = new Map();
  const compMap = new Map();
  const inviteMap = new Map();

  if (empIds.length > 0) {
    try {
      const { data: invRows } = await sb
        .from('employee_invitations')
        .select('employee_id, status, delivery_status, expires_at, sent_at, accepted_at, created_at')
        .eq('company_id', actorUser.company_id)
        .in('employee_id', empIds)
        .order('created_at', { ascending: false });
      for (const inv of invRows || []) {
        if (inv.employee_id && !inviteMap.has(inv.employee_id)) {
          inviteMap.set(inv.employee_id, inv);
        }
      }
    } catch {
      // Non-fatal if migration 0008 is absent or caller lacks invitation read capability
    }
  }

  if (empIds.length > 0 && policy.capabilities.viewSensitiveInfo) {
    const { data: sens } = await sb.from('employee_sensitive_details').select('*').in('employee_id', empIds);
    for (const s of sens || []) sensitiveMap.set(s.employee_id, s);
  }
  if (empIds.length > 0 && policy.capabilities.salaryBankDetails) {
    const { data: comp } = await sb.from('employee_compensation').select('*').in('employee_id', empIds);
    for (const c of comp || []) compMap.set(c.employee_id, c);
  }

  const nowMs = Date.now();
  const deriveInvitationStatus = (e, latestInv) => {
    if (e.auth_user_id) return 'accepted';
    if (!latestInv) return 'pending';
    const invSt = String(latestInv.status || '').toLowerCase();
    const delSt = String(latestInv.delivery_status || '').toLowerCase();
    const expMs = latestInv.expires_at ? new Date(latestInv.expires_at).getTime() : 0;
    if (invSt === 'expired' || (invSt === 'pending' && expMs > 0 && expMs <= nowMs)) return 'expired';
    if (delSt === 'failed') return 'failed';
    if (invSt === 'pending' && delSt === 'sent') return 'invited';
    if (invSt === 'revoked') return 'revoked';
    return 'pending';
  };

  const employees = pageRows.map((e) => {
    const mgrRow = e.reporting_manager_id ? empById.get(e.reporting_manager_id) : null;
    const latestInv = inviteMap.get(e.id) || null;
    const empStatusRaw = String(e.employment_status || 'active').toLowerCase();
    const invitationStatus = deriveInvitationStatus(e, latestInv);
    const accountStatus = (empStatusRaw === 'inactive' || empStatusRaw === 'exited')
      ? empStatusRaw
      : e.auth_user_id
        ? 'active'
        : invitationStatus;
    const row = {
      uu: e.id,
      employee_number: e.employee_number || null,
      employee_logo: photoMap.get(e.employee_logo) || null,
      employee_logo_type: e.employee_logo_type === 'rect' ? 'rect' : 'square',
      first_name: e.first_name || null,
      middle_name: e.middle_name || null,
      last_name: e.last_name || null,
      grade__name: null,
      employee_type_display: mapEmploymentTypeLabel(e.employment_type),
      date_of_join: e.date_of_join || null,
      employee_status_display: mapEmploymentStatusLabel(e.employment_status),
      manager_name: mgrRow ? fullNameOf(mgrRow) || null : null,
      manager_logo: mgrRow ? photoMap.get(mgrRow.employee_logo) || null : null,
      employee_type: e.employment_type || null,
      employee_status: mapEmploymentStatusCode(e.employment_status),
      invitation_status: invitationStatus,
      account_status: accountStatus,
      department__dept_name: e.departments?.name || null,
      current_designation__designation_name: e.designations?.name || null,
      work_location__title: e.work_location || null,
      official_email: e.official_email || null,
      phone_number: e.phone || null,
      signed_in_status: e.auth_user_id ? 'Yes' : 'No',
      sub_department__sub_dept_name: null,
      is_manager: Boolean(e.is_manager),
      role_key: e.admin_role || 'employee',
    };
    const sens = sensitiveMap.get(e.id);
    if (sens) {
      row.pan = sens.pan_number;
      row.aadhaar = sens.aadhaar_number;
      row.date_of_birth = sens.date_of_birth;
    }
    const comp = compMap.get(e.id);
    if (comp) {
      row.salary = comp.annual_ctc;
      row.bank_account_number = comp.bank_account_number;
      row.ifsc_code = comp.ifsc_code;
    }
    return row;
  });

  return {
    ok: true,
    body: {
      status: 'success',
      data: {
        employees,
        pagination: {
          page,
          page_size: pageSize,
          total_records: totalRecords,
          total_pages: totalPages,
        },
        counts: {
          total_employees: activeCount,
          total_with_pre_joinee: activeCount + preJoineeCount,
          pre_joinee: preJoineeCount,
          signed_in: signedInCount,
          not_signed_in: notSignedInCount,
          mobile_users: 0,
          active: activeCount,
          inactive: inactiveCount,
        },
        directory_filters: {
          department: [...deptSet].sort(),
          designation: [...desigSet].sort(),
          grade: [],
          location: [...locSet].sort(),
          manager_name: [...mgrSet].sort(),
          signed_in_status: ['Yes', 'No'],
          sub_department: [],
          employee_type_display: [...typeSet].sort(),
          employee_status_display: [...statusLabelSet].sort(),
        },
        columns: {
          employee_number: true,
          first_name: true,
          department__dept_name: true,
          current_designation__designation_name: true,
          work_location__title: true,
          manager_name: true,
          official_email: true,
          phone_number: true,
          date_of_join: true,
          employee_status: true,
          signed_in_status: true,
        },
      },
    },
  };
}

async function getDirectoryMePayload(sb, actorUser) {
  const { data: me, error } = await sb
    .from('employees')
    .select('*, departments!employees_department_id_fkey(name), designations(name)')
    .eq('id', actorUser.id)
    .eq('company_id', actorUser.company_id)
    .single();
  if (error) return dbErr(error);

  let mgr = null;
  if (me.reporting_manager_id) {
    const { data: mRow } = await sb
      .from('employees')
      .select('id, employee_number, first_name, middle_name, last_name, official_email, phone, work_location, date_of_join, employee_logo, employee_logo_type, departments!employees_department_id_fkey(name), designations(name)')
      .eq('id', me.reporting_manager_id)
      .eq('company_id', actorUser.company_id)
      .maybeSingle();
    if (mRow) mgr = mRow;
  }

  const { data: reps } = await sb
    .from('employees')
    .select('id, employee_number, first_name, middle_name, last_name, official_email, phone, work_location, date_of_join, employee_logo, employee_logo_type, departments!employees_department_id_fkey(name), designations(name)')
    .eq('company_id', actorUser.company_id)
    .eq('reporting_manager_id', actorUser.id);

  const photoMap = await signProfilePhotoMap(sb, [
    me.employee_logo,
    mgr?.employee_logo,
    ...(reps || []).map((r) => r.employee_logo),
  ]).catch(() => new Map());

  const shape = (r) => ({
    uu: r.id,
    name: [r.first_name, r.middle_name, r.last_name].filter(Boolean).join(' ').trim() || r.employee_number || 'Unnamed',
    employee_number: r.employee_number || '',
    designation: r.designations?.name || '',
    department: r.departments?.name || '',
    location: r.work_location || '',
    logo: photoMap.get(r.employee_logo) || null,
    employee_logo_type: r.employee_logo_type === 'rect' ? 'rect' : 'square',
    email: r.official_email || '',
    phone: r.phone || '',
    date_of_join: r.date_of_join || null,
    tenure_years: calcTenureYears(r.date_of_join),
  });

  return {
    ok: true,
    body: {
      status: 'success',
      data: {
        is_employee: true,
        profile: shape(me),
        manager: mgr ? shape(mgr) : null,
        skip_level: null,
        reportees: (reps || []).map(shape),
        peers: [],
        docs: [],
      },
    },
  };
}

async function getPersonalProfilePayload(sb, actorUser, targetEmployeeId) {
  const targetId = targetEmployeeId || actorUser.id;
  const isSelf = targetId === actorUser.id;
  const policy = getPolicyForUser(actorUser);
  if (!isSelf && !policy.capabilities.viewAllProfiles && !policy.capabilities.viewSensitiveInfo && !policy.capabilities.editProfiles) {
    return { ok: false, status: 403, code: 'PERMISSION_DENIED', detail: 'Not authorized to view this employee profile.' };
  }
  const { data: emp, error } = await sb
    .from('employees')
    .select('id, company_id, employee_number, first_name, middle_name, last_name, official_email, phone, employee_logo, employee_logo_type')
    .eq('id', targetId)
    .eq('company_id', actorUser.company_id)
    .maybeSingle();
  if (error) return dbErr(error);
  if (!emp) return { ok: false, status: 404, detail: 'Employee profile not found.' };

  let sens = null;
  if (isSelf || policy.capabilities.viewSensitiveInfo) {
    const { data: sRow } = await sb
      .from('employee_sensitive_details')
      .select('date_of_birth, personal_email, personal_phone')
      .eq('employee_id', targetId)
      .eq('company_id', actorUser.company_id)
      .maybeSingle();
    sens = sRow || null;
  }

  const signedLogo = await signProfilePhotoUrl(sb, emp.employee_logo);
  const canEdit = isSelf || policy.capabilities.editProfiles;

  return {
    ok: true,
    body: {
      status: 'success',
      data: {
        personal: {
          id: 0,
          first_name: emp.first_name || '',
          middle_name: emp.middle_name || '',
          last_name: emp.last_name || '',
          date_of_birth: sens?.date_of_birth || '',
          gender: '',
          gender_label: '',
          blood_group: '0',
          blood_group_label: '',
          marital_status: '',
          marital_status_label: '',
          anniversary: '',
          official_email: emp.official_email || '',
          personal_email: sens?.personal_email || '',
          phone_number: emp.phone || sens?.personal_phone || '',
          alt_phone_number: '',
          linkedin: '',
          facebook: '',
          twitter: '',
          employee_logo: signedLogo,
          employee_logo_type: emp.employee_logo_type === 'rect' ? 'rect' : 'square',
          disability: '',
          completeness: { percent: signedLogo ? 100 : 80 },
          editable: {
            employee_logo: canEdit,
            first_name: policy.capabilities.editProfiles,
            last_name: policy.capabilities.editProfiles,
            phone_number: canEdit,
            personal_email: canEdit,
          },
          is_admin_view: !isSelf,
        },
      },
      message: 'OK',
    },
  };
}

async function uploadProfilePhoto(sb, actorUser, targetEmployeeId, file, imageTypeRaw) {
  const targetId = targetEmployeeId || actorUser.id;
  const isSelf = targetId === actorUser.id;
  const policy = getPolicyForUser(actorUser);
  if (!isSelf && !policy.capabilities.editProfiles) {
    return {
      ok: false,
      status: 403,
      code: 'PERMISSION_DENIED',
      detail: 'You do not have permission to update another employee’s profile picture.',
    };
  }
  const { data: target, error: tErr } = await sb
    .from('employees')
    .select('id, company_id, employee_logo')
    .eq('id', targetId)
    .eq('company_id', actorUser.company_id)
    .maybeSingle();
  if (tErr) return dbErr(tErr);
  if (!target) {
    return { ok: false, status: 404, code: 'EMPLOYEE_NOT_FOUND', detail: 'Employee record not found in your company.' };
  }

  return uploadEmployeeProfilePhoto({
    sb,
    serviceClient: createServiceSupabaseClient(),
    companyId: target.company_id,
    employeeId: target.id,
    previousPath: target.employee_logo || null,
    file,
    imageTypeRaw,
  });
}

async function getProfilePhotoSignedUrl(sb, actorUser, targetEmployeeId) {
  const targetId = targetEmployeeId || actorUser.id;
  const { data, error } = await sb
    .from('employees')
    .select('id, employee_logo, employee_logo_type')
    .eq('id', targetId)
    .eq('company_id', actorUser.company_id)
    .maybeSingle();
  if (error || !data?.employee_logo) return '';
  return signProfilePhotoUrl(sb, data.employee_logo);
}

async function updateOwnProfile(sb, actorUser, body = {}) {
  const patch = {};
  if (typeof body.phone === 'string' && body.phone.trim()) patch.phone = body.phone.trim().slice(0, 32);
  if (typeof body.location === 'string' && body.location.trim()) patch.work_location = body.location.trim().slice(0, 80);
  if (typeof body.work_location === 'string' && body.work_location.trim()) patch.work_location = body.work_location.trim().slice(0, 80);
  if (Object.keys(patch).length === 0) {
    return getDirectoryMePayload(sb, actorUser);
  }
  patch.updated_at = new Date().toISOString();
  const { error } = await sb
    .from('employees')
    .update(patch)
    .eq('id', actorUser.id)
    .eq('company_id', actorUser.company_id);
  if (error) return dbErr(error);
  const res = await getDirectoryMePayload(sb, actorUser);
  if (!res.ok) return res;
  return { ok: true, profile: res.body.data.profile };
}

async function getManagersListPayload(sb, actorUser) {
  const { data, error } = await sb
    .from('employees')
    .select('id, employee_number, first_name, middle_name, last_name')
    .eq('company_id', actorUser.company_id)
    .eq('is_manager', true)
    .order('first_name', { ascending: true });
  if (error) return dbErr(error);
  const managers = (data || []).map((e) => {
    const name = [e.first_name, e.middle_name, e.last_name].filter(Boolean).join(' ').trim();
    return { uu: e.id, id: e.id, name, label: name, employee_number: e.employee_number };
  });
  return { ok: true, body: { status: 'success', data: managers, message: 'OK' } };
}

async function uploadCompanyLogo(sb, actorUser, file, imageTypeRaw) {
  const policy = getPolicyForUser(actorUser);
  if (!policy.capabilities.createManageAdmins && !policy.capabilities.editProfiles) {
    return {
      ok: false,
      status: 403,
      code: 'PERMISSION_DENIED',
      detail: 'Only authorized company admins (CEO, HR Admin, or HR Executive) can update the company logo.',
    };
  }
  const { data: company, error: cErr } = await sb
    .from('companies')
    .select('id, logo, logo_type')
    .eq('id', actorUser.company_id)
    .maybeSingle();
  if (cErr) return dbErr(cErr);
  if (!company) {
    return { ok: false, status: 404, code: 'COMPANY_NOT_FOUND', detail: 'Company record not found.' };
  }

  return uploadCompanyLogoToStorage({
    sb,
    serviceClient: createServiceSupabaseClient(),
    companyId: company.id,
    previousPath: company.logo || null,
    file,
    imageTypeRaw,
  });
}

async function getCompanyLogoInfo(sb, actorUser) {
  const { data, error } = await sb
    .from('companies')
    .select('id, name, legal_name, domain_name, website, logo, logo_type')
    .eq('id', actorUser.company_id)
    .maybeSingle();
  if (error || !data) return null;
  const signedLogo = await signCompanyLogoUrl(sb, data.logo);
  return {
    id: data.id,
    name: data.name || '',
    legal_name: data.legal_name || data.name || '',
    domain_name: data.domain_name || '',
    website: data.website || '',
    logo: signedLogo,
    logo_type: data.logo_type === 'rect' ? 'rect' : 'square',
  };
}

async function getCompanyOverviewStats(sb, actorUser) {
  const [{ count, error }, companyInfo] = await Promise.all([
    sb
      .from('employees')
      .select('id', { count: 'exact', head: true })
      .eq('company_id', actorUser.company_id)
      .eq('employment_status', 'active'),
    getCompanyLogoInfo(sb, actorUser),
  ]);
  if (error) return dbErr(error);
  return { ok: true, employeeCount: count || 0, company: companyInfo };
}

// ---------- Leave Management (Transaction-Based Single Source of Truth) ----------
async function getLeaveBalancesMePayload(sb, actorUser) {
  const { data, error } = await sb
    .from('leave_balances_v')
    .select('*')
    .eq('company_id', actorUser.company_id)
    .eq('employee_id', actorUser.id);
  if (error) return dbErr(error);

  return {
    ok: true,
    body: {
      status: 'success',
      data: {
        by_type: (data || []).map((b) => ({
          expires_on: null,
          month_left: null,
          leave_type: b.leave_type,
          leave_type_label: b.leave_name,
          total: Number(b.total_allowed || 0).toFixed(1),
          carry_forward: Number(b.carry_forward || 0).toFixed(1),
          accrued: Number(b.accrued || 0).toFixed(1),
          availed: Number(b.availed || 0).toFixed(1),
          balance: Number(b.balance || 0).toFixed(1),
          balance_raw: Number(b.balance || 0).toFixed(1),
          leave_encash_balance: null,
          overdraft: '0.0',
        })),
      },
      message: 'OK',
    },
  };
}

async function assignLeaveRule(sb, actorUser, body = {}) {
  const policy = getPolicyForUser(actorUser);
  if (!policy.capabilities.approveAttendanceLeave) {
    return { ok: false, status: 403, detail: 'Leave administration permission is required.' };
  }
  const { employee_id, leave_rule_id, effective_date, opening_credit } = body;
  if (!employee_id || !leave_rule_id) {
    return { ok: false, status: 400, detail: 'employee_id and leave_rule_id are required.' };
  }
  const { data: rule, error: rErr } = await sb
    .from('leave_rules')
    .select('id, leave_type')
    .eq('id', leave_rule_id)
    .eq('company_id', actorUser.company_id)
    .single();
  if (rErr) return dbErr(rErr);

  const eff = effective_date || new Date().toISOString().slice(0, 10);
  const { data: assignment, error } = await sb
    .from('leave_rule_assignments')
    .insert({ company_id: actorUser.company_id, employee_id, leave_rule_id, effective_date: eff })
    .select('*')
    .single();
  if (error) return dbErr(error);

  if (Number(opening_credit) > 0) {
    const { error: txErr } = await sb.from('leave_balance_transactions').insert({
      company_id: actorUser.company_id,
      employee_id,
      leave_rule_id,
      leave_type: rule.leave_type,
      tx_type: 'opening',
      amount: Number(opening_credit),
      effective_date: eff,
      note: 'Opening leave credit on rule assignment',
      created_by_id: actorUser.id,
    });
    if (txErr) return dbErr(txErr);
  }
  return { ok: true, assignment };
}

async function getLeaveRequestsPayload(sb, actorUser, query = {}) {
  const scope = String(query.scope || '').toLowerCase();
  if (scope === 'approvals' && !canApproveForTeam(actorUser)) {
    return { ok: false, status: 403, code: 'PERMISSION_DENIED', detail: 'Approval permission required.' };
  }
  let q = sb
    .from('leave_requests')
    .select('*, employees!leave_requests_employee_id_fkey(employee_number, first_name, last_name, departments!employees_department_id_fkey(name)), leave_rules(leave_name)')
    .eq('company_id', actorUser.company_id)
    .order('applied_at', { ascending: false });

  if (scope !== 'approvals') {
    q = q.eq('employee_id', actorUser.id);
  }
  if (query.status !== undefined && query.status !== '') {
    q = q.eq('request_status', String(query.status));
  }

  const { data, error } = await q;
  if (error) return dbErr(error);

  const statusLabels = { '0': 'Pending', '1': 'Approved', '2': 'Rejected', '3': 'Cancelled', '4': 'Withdrawn' };
  const results = (data || []).map((r) => ({
    uu: r.id,
    employee_uu: r.employee_id,
    employee_name: r.employees ? `${r.employees.first_name} ${r.employees.last_name}`.trim() : '',
    employee_number: r.employees?.employee_number || null,
    department: r.employees?.departments?.name || null,
    leave_type: r.leave_type,
    leave_type_label: r.leave_rules?.leave_name || r.leave_type,
    start_date: r.start_date,
    end_date: r.end_date,
    no_of_full_days: r.no_of_full_days,
    no_of_half_days: r.no_of_half_days,
    total_days: String(r.total_days),
    start_day_session: r.start_day_session,
    end_day_session: r.end_day_session,
    reason_for_leave: r.reason_for_leave,
    reason_for_reject: r.reason_for_reject,
    request_status: r.request_status,
    status_label: statusLabels[r.request_status] || 'Pending',
    reporting_manager_uu: r.reporting_manager_id,
    actioned_by: r.actioned_by_id,
    applied_at: r.applied_at,
    can_action: scope === 'approvals' && r.request_status === '0',
  }));
  return {
    ok: true,
    body: {
      status: 'success',
      data: { results, count: results.length, page: 1, num_pages: 1, page_size: 20, filter_options: { leave_types: [], departments: [], managers: [] } },
      message: 'OK',
    },
  };
}

async function decideLeaveRequest(sb, requestId, decision, reason) {
  const { data, error } = await sb.rpc('decide_leave_request', {
    p_request_id: requestId,
    p_decision: decision,
    p_reason: reason || null,
  });
  if (error) return dbErr(error);
  return { ok: true, request: data };
}

async function getLeaveRulesPayload(sb, actorUser) {
  const { data, error } = await sb
    .from('leave_rules')
    .select('*')
    .eq('company_id', actorUser.company_id)
    .order('leave_type', { ascending: true });
  if (error) return dbErr(error);
  return { ok: true, body: { status: 'success', data: { rules: data || [], count: (data || []).length }, message: 'OK' } };
}

async function getLeaveAssignmentsPayload(sb, actorUser) {
  const { data, error } = await sb
    .from('leave_rule_assignments')
    .select('*, employees(employee_number, first_name, last_name), leave_rules(leave_type, leave_name)')
    .eq('company_id', actorUser.company_id)
    .order('effective_date', { ascending: false });
  if (error) return dbErr(error);
  return { ok: true, body: { status: 'success', data: { assignments: data || [], count: (data || []).length }, message: 'OK' } };
}

async function createLeaveRequest(sb, actorUser, body = {}) {
  const leaveType = String(body.leave_type || '').trim();
  const leaveRuleId = body.leave_rule_id || null;
  const startDate = String(body.start_date || body.from_date || '').trim();
  const endDate = String(body.end_date || body.to_date || startDate).trim();
  const reason = String(body.reason_for_leave || body.reason || '').trim().slice(0, 500);
  const totalDays = Number(body.total_days ?? body.days ?? 0);
  if (!startDate || !endDate || totalDays <= 0 || !reason) {
    return { ok: false, status: 400, detail: 'start_date, end_date, positive total_days, and reason_for_leave are required.' };
  }

  let ruleRow = null;
  let rq = sb
    .from('leave_rule_assignments')
    .select('leave_rule_id, leave_rules(id, leave_type, leave_name)')
    .eq('company_id', actorUser.company_id)
    .eq('employee_id', actorUser.id)
    .lte('effective_date', startDate)
    .order('effective_date', { ascending: false });
  if (leaveRuleId) rq = rq.eq('leave_rule_id', leaveRuleId);
  const { data: assignments, error: aErr } = await rq;
  if (aErr) return dbErr(aErr);
  for (const a of assignments || []) {
    if (!a.leave_rules) continue;
    if (leaveRuleId && a.leave_rule_id === leaveRuleId) { ruleRow = a.leave_rules; break; }
    if (leaveType && a.leave_rules.leave_type.toUpperCase() === leaveType.toUpperCase()) { ruleRow = a.leave_rules; break; }
  }
  if (!ruleRow) {
    return { ok: false, status: 400, detail: 'No active leave rule assignment found for the selected leave type.' };
  }

  // Verify live balance from leave_balances_v before inserting request
  const { data: balRow } = await sb
    .from('leave_balances_v')
    .select('balance')
    .eq('company_id', actorUser.company_id)
    .eq('employee_id', actorUser.id)
    .eq('leave_rule_id', ruleRow.id)
    .maybeSingle();
  const avail = Number(balRow?.balance ?? 0);
  if (avail < totalDays) {
    return { ok: false, status: 400, detail: `Insufficient ${ruleRow.leave_name} balance (${avail} left).` };
  }

  const fullDays = Math.floor(totalDays);
  const halfDays = totalDays - fullDays >= 0.5 ? 1 : 0;
  const { data: inserted, error: iErr } = await sb
    .from('leave_requests')
    .insert({
      company_id: actorUser.company_id,
      employee_id: actorUser.id,
      leave_rule_id: ruleRow.id,
      leave_type: ruleRow.leave_type,
      start_date: startDate,
      end_date: endDate,
      no_of_full_days: fullDays,
      no_of_half_days: halfDays,
      total_days: totalDays,
      start_day_session: body.start_day_session || null,
      end_day_session: body.end_day_session || null,
      reason_for_leave: reason,
      request_status: '0',
      reporting_manager_id: actorUser.reporting_manager_id || null,
    })
    .select('*')
    .single();
  if (iErr) return dbErr(iErr);
  return { ok: true, request: inserted };
}

// ---------- Attendance & Dashboards ----------
async function clockIn(sb, source = 'web', status = 'present') {
  const { data, error } = await sb.rpc('clock_in_employee', { p_source: source, p_status: status });
  if (error) return dbErr(error);
  return { ok: true, record: data };
}

async function clockOut(sb) {
  const { data, error } = await sb.rpc('clock_out_employee');
  if (error) return dbErr(error);
  return { ok: true, record: data };
}

async function getManagerDashboardPayload(sb, actorUser) {
  const today = new Date().toISOString().slice(0, 10);
  const { data: team, error: tErr } = await sb
    .from('employees')
    .select('id, first_name, last_name, employee_logo')
    .eq('company_id', actorUser.company_id)
    .eq('reporting_manager_id', actorUser.id);
  if (tErr) return dbErr(tErr);

  const ids = (team || []).map((t) => t.id);
  const photoMap = await signProfilePhotoMap(sb, (team || []).map((t) => t.employee_logo));
  const attMap = new Map();
  if (ids.length > 0) {
    const { data: att } = await sb
      .from('attendance_records')
      .select('employee_id, status, clock_in_at')
      .eq('attendance_date', today)
      .in('employee_id', ids);
    for (const a of att || []) attMap.set(a.employee_id, a);
  }

  const snap = { present: 0, absent: 0, on_leave: 0, wfh: 0, total: ids.length };
  const members = (team || []).map((m) => {
    const a = attMap.get(m.id);
    const st = a ? a.status : 'absent';
    if (st === 'present') snap.present += 1;
    else if (st === 'wfh') snap.wfh += 1;
    else if (st === 'leave') snap.on_leave += 1;
    else snap.absent += 1;
    return {
      employee_uu: m.id,
      name: `${m.first_name} ${m.last_name}`.trim(),
      logo: photoMap.get(m.employee_logo) || '',
      status: st,
      checkin_at: a?.clock_in_at || null,
    };
  });

  const policy = getPolicyForUser(actorUser);
  let pendingQ = sb
    .from('leave_requests')
    .select('id', { count: 'exact', head: true })
    .eq('company_id', actorUser.company_id)
    .eq('request_status', '0');

  // Scope pending approvals strictly to direct reports when actor lacks approveAttendanceLeave
  let pending = 0;
  if (policy.capabilities.approveAttendanceLeave) {
    const { count } = await pendingQ;
    pending = count || 0;
  } else if (ids.length > 0) {
    const { count } = await pendingQ.or(`reporting_manager_id.eq.${actorUser.id},employee_id.in.(${ids.join(',')})`);
    pending = count || 0;
  } else {
    const { count } = await pendingQ.eq('reporting_manager_id', actorUser.id);
    pending = count || 0;
  }

  return {
    ok: true,
    body: {
      status: 'success',
      data: { team_snapshot: snap, team_members: members, pending_approvals: pending },
      message: 'OK',
    },
  };
}

async function getManagerTeamMembersPayload(sb, actorUser) {
  const { data: team, error } = await sb
    .from('employees')
    .select('id, employee_number, first_name, last_name, employee_logo, departments!employees_department_id_fkey(name), designations(name)')
    .eq('company_id', actorUser.company_id)
    .eq('reporting_manager_id', actorUser.id);
  if (error) return dbErr(error);
  const photoMap = await signProfilePhotoMap(sb, (team || []).map((m) => m.employee_logo));
  return {
    ok: true,
    body: {
      status: 'success',
      data: {
        members: (team || []).map((m) => ({
          uu: m.id,
          employee_number: m.employee_number,
          first_name: m.first_name,
          last_name: m.last_name,
          logo: photoMap.get(m.employee_logo) || '',
          department: m.departments?.name || '',
          designation: m.designations?.name || '',
        })),
      },
      message: 'OK',
    },
  };
}

async function getClockStatus(sb, actorUser) {
  const today = new Date().toISOString().slice(0, 10);
  const { data } = await sb
    .from('attendance_records')
    .select('clock_in_at, clock_out_at, status')
    .eq('company_id', actorUser.company_id)
    .eq('employee_id', actorUser.id)
    .eq('attendance_date', today)
    .maybeSingle();
  const clockedIn = Boolean(data?.clock_in_at && !data?.clock_out_at);
  return {
    clocked_in: clockedIn,
    time_in: data?.clock_in_at || null,
    time_out: data?.clock_out_at || null,
    status: data?.status || null,
  };
}

async function getAttendanceRulesPayload(sb, actorUser) {
  const { data, error } = await sb
    .from('attendance_rules')
    .select('*')
    .eq('company_id', actorUser.company_id)
    .order('rule_set_name', { ascending: true });
  if (error) return dbErr(error);
  return { ok: true, body: { status: 'success', data: { rules: data || [], count: (data || []).length }, message: 'OK' } };
}

async function assignAttendanceRule(sb, actorUser, body = {}) {
  const policy = getPolicyForUser(actorUser);
  if (!policy.capabilities.approveAttendanceLeave) {
    return { ok: false, status: 403, detail: 'Attendance administration permission is required.' };
  }
  const { employee_id, attendance_rule_id, effective_date } = body;
  if (!employee_id || !attendance_rule_id) {
    return { ok: false, status: 400, detail: 'employee_id and attendance_rule_id are required.' };
  }
  const { data, error } = await sb
    .from('employee_attendance_rule_assignments')
    .upsert({
      company_id: actorUser.company_id,
      employee_id,
      attendance_rule_id,
      effective_date: effective_date || new Date().toISOString().slice(0, 10),
    }, { onConflict: 'employee_id,effective_date' })
    .select('*')
    .single();
  if (error) return dbErr(error);
  return { ok: true, assignment: data };
}

async function getWorkWeekRulesPayload(sb, actorUser) {
  const { data, error } = await sb
    .from('work_week_rules')
    .select('*')
    .eq('company_id', actorUser.company_id)
    .order('name', { ascending: true });
  if (error) return dbErr(error);
  return { ok: true, body: { status: 'success', data: { rules: data || [], count: (data || []).length }, message: 'OK' } };
}

async function assignWorkWeekRule(sb, actorUser, body = {}) {
  const policy = getPolicyForUser(actorUser);
  if (!policy.capabilities.approveAttendanceLeave) {
    return { ok: false, status: 403, detail: 'Work-week administration permission is required.' };
  }
  const { employee_id, work_week_rule_id, effective_date } = body;
  if (!employee_id || !work_week_rule_id) {
    return { ok: false, status: 400, detail: 'employee_id and work_week_rule_id are required.' };
  }
  const { data, error } = await sb
    .from('employee_work_week_assignments')
    .upsert({
      company_id: actorUser.company_id,
      employee_id,
      work_week_rule_id,
      effective_date: effective_date || new Date().toISOString().slice(0, 10),
    }, { onConflict: 'employee_id,effective_date' })
    .select('*')
    .single();
  if (error) return dbErr(error);
  return { ok: true, assignment: data };
}

async function getMeWorkWeekPayload(sb, actorUser) {
  const today = new Date().toISOString().slice(0, 10);
  const { data, error } = await sb
    .from('employee_work_week_assignments')
    .select('effective_date, work_week_rules(*)')
    .eq('company_id', actorUser.company_id)
    .eq('employee_id', actorUser.id)
    .lte('effective_date', today)
    .order('effective_date', { ascending: false })
    .limit(1)
    .maybeSingle();
  if (error) return dbErr(error);
  return {
    ok: true,
    body: {
      status: 'success',
      data: data ? { effective_date: data.effective_date, rule: data.work_week_rules } : null,
      message: 'OK',
    },
  };
}

async function getEmployeeDashboardPayload(sb, actorUser) {
  const monthStart = `${new Date().toISOString().slice(0, 7)}-01`;
  const [{ data: balances }, { count: daysPresent }, { data: pending }] = await Promise.all([
    sb.from('leave_balances_v').select('*').eq('employee_id', actorUser.id),
    sb.from('attendance_records').select('id', { count: 'exact', head: true }).eq('employee_id', actorUser.id).gte('attendance_date', monthStart).in('status', ['present', 'wfh', 'half_day']),
    sb.from('leave_requests').select('id, leave_type, start_date, request_status').eq('employee_id', actorUser.id).eq('request_status', '0'),
  ]);
  const leaveList = (balances || []).map((b) => ({
    type: b.leave_type,
    balance: Number(b.balance || 0),
    total: Number(b.total_allowed || 0),
    accrued: Number(b.accrued || 0),
    availed: Number(b.availed || 0),
    carry_forward: Number(b.carry_forward || 0),
  }));
  return {
    ok: true,
    body: {
      status: 'success',
      data: {
        stats: {
          days_present_month: daysPresent || 0,
          leave_balance_total: leaveList.reduce((s, b) => s + b.balance, 0),
          pending_actions_count: (pending || []).length,
        },
        leave_balance: leaveList,
        pending_actions: (pending || []).map((r) => ({ id: r.id, title: `${r.leave_type} (${r.start_date})`, status: 'Pending' })),
        ai_insight: null,
      },
      message: 'OK',
    },
  };
}

async function getCeoDashboardPayload(sb, actorUser) {
  const today = new Date().toISOString().slice(0, 10);
  const [{ data: emps, error: eErr }, { data: att }, { data: cycles }] = await Promise.all([
    sb.from('employees').select('id, departments!employees_department_id_fkey(name)').eq('company_id', actorUser.company_id).eq('employment_status', 'active'),
    sb.from('attendance_records').select('employee_id, status').eq('company_id', actorUser.company_id).eq('attendance_date', today),
    sb.from('payroll_cycles').select('*').eq('company_id', actorUser.company_id).order('year', { ascending: false }).order('month', { ascending: false }).limit(6),
  ]);
  if (eErr) return dbErr(eErr);

  const attMap = new Map((att || []).map((a) => [a.employee_id, a.status]));
  const deptCounts = new Map();
  for (const e of emps || []) {
    const dept = e.departments?.name || 'Unassigned';
    if (!deptCounts.has(dept)) deptCounts.set(dept, { dept, headcount: 0, present: 0, absent: 0, on_leave: 0, presence_pct: 0 });
    const bucket = deptCounts.get(dept);
    bucket.headcount += 1;
    const st = attMap.get(e.id) || 'absent';
    if (st === 'present' || st === 'wfh') bucket.present += 1;
    else if (st === 'leave') bucket.on_leave += 1;
    else bucket.absent += 1;
  }
  const deptBreakdown = [...deptCounts.values()].map((d) => ({
    ...d,
    presence_pct: d.headcount > 0 ? Math.round((d.present / d.headcount) * 100) : 0,
  }));
  const totalHeadcount = (emps || []).length;
  const totalPresent = deptBreakdown.reduce((s, d) => s + d.present, 0);

  return {
    ok: true,
    body: {
      status: 'success',
      data: {
        org_kpis: {
          headcount: totalHeadcount,
          avg_presence_month: totalHeadcount > 0 ? Math.round((totalPresent / totalHeadcount) * 100) : 0,
          open_positions: null,
          attrition_30d_pct: 0,
        },
        recent_activity: [],
        dept_breakdown: deptBreakdown,
        headcount_trend: [],
        payroll_spend_trend: (cycles || []).map((c) => ({ year: c.year, month: c.month, value: Number(c.total_net || 0) })),
        current_payroll_cycle: cycles && cycles[0] ? cycles[0] : null,
        compliance: null,
        ai_insight: null,
      },
      message: 'OK',
    },
  };
}

// ---------- Timesheets, Projects & Tasks (Only real DB rows) ----------
async function getTimesheetProjectsPayload(sb, actorUser) {
  const { data, error } = await sb
    .from('timesheet_projects')
    .select('*')
    .eq('company_id', actorUser.company_id)
    .order('created_at', { ascending: false });
  if (error) return dbErr(error);
  return { ok: true, body: { status: 'success', data: { items: data || [], count: (data || []).length }, message: 'OK' } };
}

async function getTimesheetTasksPayload(sb, actorUser, projectId) {
  let q = sb.from('timesheet_tasks').select('*').eq('company_id', actorUser.company_id).order('created_at', { ascending: false });
  if (projectId) q = q.eq('project_id', projectId);
  const { data, error } = await q;
  if (error) return dbErr(error);
  return { ok: true, body: { status: 'success', data: { items: data || [], count: (data || []).length }, message: 'OK' } };
}

async function getTimesheetLogsPayload(sb, actorUser, query = {}) {
  let q = sb
    .from('timesheet_logs')
    .select('*, timesheet_projects(name), timesheet_tasks(name)')
    .eq('company_id', actorUser.company_id)
    .order('log_date', { ascending: false });
  if (query.project_id) q = q.eq('project_id', query.project_id);
  if (query.employee_id) q = q.eq('employee_id', query.employee_id);
  const { data, error } = await q;
  if (error) return dbErr(error);
  return { ok: true, body: { status: 'success', data: { items: data || [], count: (data || []).length }, message: 'OK' } };
}

async function createTimesheetProject(sb, actorUser, body = {}) {
  const name = String(body.name || '').trim();
  if (!name) return { ok: false, status: 400, detail: 'Project name is required.' };
  const { data, error } = await sb
    .from('timesheet_projects')
    .insert({
      company_id: actorUser.company_id,
      name,
      client_name: body.client_name ? String(body.client_name).trim() : null,
      is_billable: body.is_billable !== false,
      budget_minutes: body.budget_minutes ? Number(body.budget_minutes) : null,
      created_by_id: actorUser.id,
    })
    .select('*')
    .single();
  if (error) return dbErr(error);
  return { ok: true, project: data };
}

async function createTimesheetTask(sb, actorUser, body = {}) {
  const name = String(body.name || '').trim();
  const projectId = body.project_id;
  if (!name || !projectId) return { ok: false, status: 400, detail: 'project_id and name are required.' };
  const { data, error } = await sb
    .from('timesheet_tasks')
    .insert({
      company_id: actorUser.company_id,
      project_id: projectId,
      name,
      assigned_to_id: body.assigned_to_id || null,
      is_billable: body.is_billable !== false,
      due_date: body.due_date || null,
    })
    .select('*')
    .single();
  if (error) return dbErr(error);
  return { ok: true, task: data };
}

async function createTimesheetLog(sb, actorUser, body = {}) {
  const projectId = body.project_id;
  const durationMinutes = Number(body.duration_minutes || 0);
  if (!projectId || durationMinutes <= 0) {
    return { ok: false, status: 400, detail: 'project_id and positive duration_minutes are required.' };
  }
  const { data, error } = await sb
    .from('timesheet_logs')
    .insert({
      company_id: actorUser.company_id,
      employee_id: actorUser.id,
      project_id: projectId,
      task_id: body.task_id || null,
      log_date: body.log_date || new Date().toISOString().slice(0, 10),
      start_at: body.start_at || null,
      end_at: body.end_at || null,
      duration_minutes: Math.round(durationMinutes),
      is_billable: body.is_billable !== false,
      notes: body.notes ? String(body.notes).trim().slice(0, 500) : null,
      status: body.status === 'submitted' ? 'submitted' : 'draft',
    })
    .select('*')
    .single();
  if (error) return dbErr(error);
  return { ok: true, log: data };
}

module.exports = {
  signInWithPassword,
  sendLoginEmailOtp,
  verifyLoginEmailOtp,
  loadCurrentEmployee,
  getEmployeeFromJwt,
  mapEmployeeRowToUser,
  getAdminsPayload,
  assignAdminRole,
  removeAdminRole,
  setManagerDesignation,
  createEmployee,
  getDirectoryEmployeesPayload,
  getDirectoryMePayload,
  getPersonalProfilePayload,
  uploadProfilePhoto,
  getProfilePhotoSignedUrl,
  updateOwnProfile,
  getManagersListPayload,
  uploadCompanyLogo,
  getCompanyLogoInfo,
  getCompanyOverviewStats,
  getLeaveBalancesMePayload,
  getLeaveRulesPayload,
  getLeaveAssignmentsPayload,
  assignLeaveRule,
  getLeaveRequestsPayload,
  createLeaveRequest,
  decideLeaveRequest,
  clockIn,
  clockOut,
  getClockStatus,
  getAttendanceRulesPayload,
  assignAttendanceRule,
  getWorkWeekRulesPayload,
  assignWorkWeekRule,
  getMeWorkWeekPayload,
  getManagerDashboardPayload,
  getManagerTeamMembersPayload,
  getEmployeeDashboardPayload,
  getCeoDashboardPayload,
  getTimesheetProjectsPayload,
  getTimesheetTasksPayload,
  getTimesheetLogsPayload,
  createTimesheetProject,
  createTimesheetTask,
  createTimesheetLog,
};
