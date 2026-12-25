'use strict';

const { getPolicyForUser } = require('./role-policy');
const { signProfilePhotoMap } = require('./profile-photo');
const { FREE_FOREVER_PLAN_NAME } = require('./subscription-service');
const {
  getCompanySeatSummary,
  resolveTargetEmployees,
  syncAuthAccess,
  deactivateEmployees,
  isSeatLimitError,
} = require('./employee-lifecycle-service');
const { createServiceSupabaseClient } = require('./supabase-client');

const UUID_RE = /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i;
const VALID_EMPLOYMENT_STATUSES = new Set(['active', 'inactive', 'exited', 'prejoinee']);

function computeTenureYears(dateOfJoin) {
  if (!dateOfJoin) return 0;
  const ts = new Date(dateOfJoin).getTime();
  if (Number.isNaN(ts)) return 0;
  return Math.max(0, Math.round(((Date.now() - ts) / (365.25 * 864e5)) * 10) / 10);
}

function formatEmploymentType(raw) {
  const val = String(raw || 'full_time').trim().toLowerCase();
  if (val === 'full_time' || val === 'full time' || val === 'permanent') return 'Full Time';
  if (val === 'part_time' || val === 'part time') return 'Part Time';
  if (val === 'contract' || val === 'contractor') return 'Contract';
  if (val === 'intern' || val === 'internship') return 'Intern';
  if (val === 'consultant') return 'Consultant';
  return val.replace(/_/g, ' ').replace(/\b\w/g, (c) => c.toUpperCase());
}

function nextOccurrenceWithinDays(isoDate, days = 7) {
  if (!isoDate) return null;
  const parsed = new Date(isoDate);
  if (Number.isNaN(parsed.getTime())) return null;
  const now = new Date();
  const today = new Date(now.getFullYear(), now.getMonth(), now.getDate());
  let next = new Date(today.getFullYear(), parsed.getMonth(), parsed.getDate());
  if (next < today) next = new Date(today.getFullYear() + 1, parsed.getMonth(), parsed.getDate());
  const diffDays = Math.round((next.getTime() - today.getTime()) / 864e5);
  if (diffDays < 0 || diffDays > days) return null;
  const y = next.getFullYear();
  const m = String(next.getMonth() + 1).padStart(2, '0');
  const d = String(next.getDate()).padStart(2, '0');
  return { date: `${y}-${m}-${d}`, years: next.getFullYear() - parsed.getFullYear() };
}

async function safeSignPhotoMap(sb, paths) {
  try {
    return await signProfilePhotoMap(sb, paths);
  } catch (_) {
    return new Map();
  }
}

function isUuid(v) {
  return typeof v === 'string' && UUID_RE.test(v.trim());
}

function cleanStr(v, max = 250) {
  if (v === null || v === undefined) return '';
  return String(v).trim().slice(0, max);
}

function optStr(v, max = 250) {
  const s = cleanStr(v, max);
  return s || null;
}

function dbErr(error, fallbackStatus = 400) {
  const msg = error?.message || 'Database request failed.';
  const code = error?.code || 'SUPABASE_ERROR';
  const status = code === '42501' || /permission denied/i.test(msg)
    ? 403
    : code === '23505'
      ? 409
      : code === '42P01' || code === 'PGRST205' || code === '42703' || code === 'PGRST204'
        ? 503
        : fallbackStatus;
  return { ok: false, status, code, detail: msg };
}

function fullNameOf(row) {
  return [row?.first_name, row?.middle_name, row?.last_name].filter(Boolean).join(' ').trim();
}

function formatAddressString(input) {
  if (typeof input === 'string') return cleanStr(input, 500);
  if (!input || typeof input !== 'object') return '';
  return [
    input.address_line_1,
    input.address_line_2,
    input.city,
    input.state,
    input.country,
    input.pin,
  ]
    .map((x) => cleanStr(x, 120))
    .filter(Boolean)
    .join(', ')
    .slice(0, 500);
}

function parseAddressEntry(raw, isPermanent) {
  const text = cleanStr(raw, 500);
  return {
    id: isPermanent ? 2 : 1,
    address_type: isPermanent ? 'Permanent' : 'Current',
    address_line_1: text,
    address_line_2: '',
    city: '',
    state: '',
    country: '',
    pin: '',
    is_permanent: Boolean(isPermanent),
    house_type: '',
    move_in: '',
    residing_since: '',
  };
}

function assertProfileRead(actorUser, targetId) {
  const policy = getPolicyForUser(actorUser);
  const isSelf = targetId === actorUser.id;
  if (!isSelf && !policy.capabilities.viewAllProfiles && !policy.capabilities.viewSensitiveInfo && !policy.capabilities.editProfiles) {
    return { ok: false, status: 403, code: 'PERMISSION_DENIED', detail: 'Not authorized to view this employee profile.' };
  }
  return { ok: true, isSelf, policy };
}

function assertProfileWrite(actorUser, targetId, { allowSelf = false } = {}) {
  const policy = getPolicyForUser(actorUser);
  const isSelf = targetId === actorUser.id;
  if (allowSelf && isSelf) return { ok: true, isSelf, policy };
  if (!policy.capabilities.editProfiles) {
    return { ok: false, status: 403, code: 'PERMISSION_DENIED', detail: 'Profile editing permission (edit_profiles) is required.' };
  }
  return { ok: true, isSelf, policy };
}

function mapPersonalPayload(emp, sens, isSelf, policy) {
  const canEdit = isSelf || policy.capabilities.editProfiles;
  return {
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
      employee_logo: '',
      employee_logo_type: emp.employee_logo_type === 'rect' ? 'rect' : 'square',
      disability: '',
      completeness: { percent: emp.employee_logo ? 100 : 80 },
      editable: {
        employee_logo: canEdit,
        first_name: Boolean(policy.capabilities.editProfiles),
        middle_name: Boolean(policy.capabilities.editProfiles),
        last_name: Boolean(policy.capabilities.editProfiles),
        official_email: Boolean(policy.capabilities.editProfiles),
        phone_number: canEdit,
        personal_email: Boolean(policy.capabilities.editProfiles || isSelf),
        date_of_birth: Boolean(policy.capabilities.editProfiles || isSelf),
      },
      is_admin_view: !isSelf,
    },
  };
}

// ---------- Personal Info (PUT /kapi/v1/me/personal/ & /employees/:uu/personal/) ----------
async function updatePersonalProfile(sb, actorUser, targetEmployeeId, body = {}) {
  const targetId = cleanStr(targetEmployeeId || actorUser.id, 64);
  if (!isUuid(targetId)) {
    return { ok: false, status: 400, code: 'INVALID_EMPLOYEE_ID', detail: 'Valid employee UUID is required.' };
  }
  const auth = assertProfileWrite(actorUser, targetId, { allowSelf: true });
  if (!auth.ok) return auth;

  const { data: existing, error: fetchErr } = await sb
    .from('employees')
    .select('id, company_id, first_name, middle_name, last_name, official_email, phone, employee_logo, employee_logo_type')
    .eq('id', targetId)
    .eq('company_id', actorUser.company_id)
    .maybeSingle();
  if (fetchErr) return dbErr(fetchErr);
  if (!existing) return { ok: false, status: 404, code: 'NOT_FOUND', detail: 'Employee profile not found.' };

  const empPatch = {};
  const phoneInput = body.phone_number ?? body.phone;
  if (phoneInput !== undefined) empPatch.phone = optStr(phoneInput, 32);

  // Admins with edit_profiles can also update legal names & official email.
  // Self-service updates allow phone/contact and names (matching employees_update RLS + role guard).
  if (auth.policy.capabilities.editProfiles) {
    if (body.first_name !== undefined) {
      const fn = cleanStr(body.first_name, 100);
      if (!fn) return { ok: false, status: 400, code: 'VALIDATION_ERROR', detail: 'first_name cannot be empty.' };
      empPatch.first_name = fn;
    }
    if (body.middle_name !== undefined) empPatch.middle_name = optStr(body.middle_name, 100);
    if (body.last_name !== undefined) empPatch.last_name = cleanStr(body.last_name, 100);
    if (body.official_email !== undefined) {
      const em = cleanStr(body.official_email, 200).toLowerCase();
      if (!em || !em.includes('@')) {
        return { ok: false, status: 400, code: 'VALIDATION_ERROR', detail: 'A valid official_email is required.' };
      }
      empPatch.official_email = em;
    }
  } else if (body.first_name !== undefined || body.middle_name !== undefined || body.last_name !== undefined) {
    if (body.first_name !== undefined) {
      const fn = cleanStr(body.first_name, 100);
      if (!fn) return { ok: false, status: 400, code: 'VALIDATION_ERROR', detail: 'first_name cannot be empty.' };
      empPatch.first_name = fn;
    }
    if (body.middle_name !== undefined) empPatch.middle_name = optStr(body.middle_name, 100);
    if (body.last_name !== undefined) empPatch.last_name = cleanStr(body.last_name, 100);
  }

  let updatedEmp = existing;
  if (Object.keys(empPatch).length > 0) {
    empPatch.updated_at = new Date().toISOString();
    const { data, error } = await sb
      .from('employees')
      .update(empPatch)
      .eq('id', targetId)
      .eq('company_id', actorUser.company_id)
      .select('id, company_id, first_name, middle_name, last_name, official_email, phone, employee_logo, employee_logo_type')
      .single();
    if (error) return dbErr(error);
    updatedEmp = data;
  }

  const sensPatch = {};
  if (body.date_of_birth !== undefined) sensPatch.date_of_birth = optStr(body.date_of_birth, 20);
  if (body.personal_email !== undefined) sensPatch.personal_email = optStr(body.personal_email, 200);
  if (body.personal_phone !== undefined) sensPatch.personal_phone = optStr(body.personal_phone, 32);
  if (phoneInput !== undefined && !auth.policy.capabilities.editProfiles) {
    // keep employees.phone in sync; only write employee_sensitive_details when caller has RLS access
  }

  let sensRow = null;
  if (Object.keys(sensPatch).length > 0) {
    const upsertRow = {
      employee_id: targetId,
      company_id: actorUser.company_id,
      ...sensPatch,
      updated_at: new Date().toISOString(),
    };
    const { data: sData, error: sErr } = await sb
      .from('employee_sensitive_details')
      .upsert(upsertRow, { onConflict: 'employee_id' })
      .select('date_of_birth, personal_email, personal_phone, current_address, permanent_address')
      .single();
    if (sErr) {
      if (sErr.code === '42501') {
        return {
          ok: false,
          status: 403,
          code: 'SENSITIVE_SELF_WRITE_RESTRICTED',
          detail: 'Basic employee self-service cannot write employee_sensitive_details (date_of_birth / personal_email / address) under current RLS policy emp_sensitive_write. Ask an HR Admin/CEO to update these fields or apply optional migration 0006.',
        };
      }
      return dbErr(sErr);
    }
    sensRow = sData;
  } else if (auth.isSelf || auth.policy.capabilities.viewSensitiveInfo) {
    const { data: sData } = await sb
      .from('employee_sensitive_details')
      .select('date_of_birth, personal_email, personal_phone, current_address, permanent_address')
      .eq('employee_id', targetId)
      .eq('company_id', actorUser.company_id)
      .maybeSingle();
    sensRow = sData || null;
  }

  return {
    ok: true,
    body: {
      status: 'success',
      data: mapPersonalPayload(updatedEmp, sensRow, auth.isSelf, auth.policy),
      message: 'Personal information saved',
    },
  };
}

// ---------- Employee Addresses (GET/PUT ${base}/addresses/) ----------
async function getEmployeeAddressesPayload(sb, actorUser, targetEmployeeId) {
  const targetId = cleanStr(targetEmployeeId || actorUser.id, 64);
  if (!isUuid(targetId)) return { ok: false, status: 400, code: 'INVALID_EMPLOYEE_ID', detail: 'Valid employee UUID is required.' };
  const auth = assertProfileRead(actorUser, targetId);
  if (!auth.ok) return auth;

  const { data, error } = await sb
    .from('employee_sensitive_details')
    .select('current_address, permanent_address')
    .eq('employee_id', targetId)
    .eq('company_id', actorUser.company_id)
    .maybeSingle();
  if (error) return dbErr(error);

  const addresses = [];
  if (data?.current_address) addresses.push(parseAddressEntry(data.current_address, false));
  if (data?.permanent_address) addresses.push(parseAddressEntry(data.permanent_address, true));

  return { ok: true, body: { status: 'success', data: { addresses }, message: 'OK' } };
}

async function updateEmployeeAddresses(sb, actorUser, targetEmployeeId, body = {}) {
  const targetId = cleanStr(targetEmployeeId || actorUser.id, 64);
  if (!isUuid(targetId)) return { ok: false, status: 400, code: 'INVALID_EMPLOYEE_ID', detail: 'Valid employee UUID is required.' };
  const auth = assertProfileWrite(actorUser, targetId, { allowSelf: true });
  if (!auth.ok) return auth;

  const patch = {};
  if (Array.isArray(body.addresses)) {
    for (const addr of body.addresses) {
      const formatted = formatAddressString(addr);
      if (addr?.is_permanent || String(addr?.address_type || '').toLowerCase().includes('permanent')) {
        patch.permanent_address = formatted || null;
      } else {
        patch.current_address = formatted || null;
      }
    }
  } else {
    if (body.current_address !== undefined) patch.current_address = formatAddressString(body.current_address) || null;
    if (body.permanent_address !== undefined) patch.permanent_address = formatAddressString(body.permanent_address) || null;
    if (body.address_line_1 !== undefined) {
      const formatted = formatAddressString(body);
      if (body.is_permanent) patch.permanent_address = formatted || null;
      else patch.current_address = formatted || null;
    }
  }

  if (Object.keys(patch).length === 0) {
    return getEmployeeAddressesPayload(sb, actorUser, targetId);
  }

  const { error } = await sb
    .from('employee_sensitive_details')
    .upsert({ employee_id: targetId, company_id: actorUser.company_id, ...patch, updated_at: new Date().toISOString() }, { onConflict: 'employee_id' });
  if (error) {
    if (error.code === '42501') {
      return {
        ok: false,
        status: 403,
        code: 'ADDRESS_WRITE_RESTRICTED',
        detail: 'Updating employee_sensitive_details addresses requires edit_profiles permission under current RLS (or optional migration 0006 for self-service address edits).',
      };
    }
    return dbErr(error);
  }
  return getEmployeeAddressesPayload(sb, actorUser, targetId);
}

// ---------- Work Options helper (real DB departments, designations, grades) ----------
async function fetchWorkOptions(sb, companyId) {
  const [{ data: depts }, { data: desigs }, { data: grades }] = await Promise.all([
    sb.from('departments').select('id, name').eq('company_id', companyId).order('name', { ascending: true }),
    sb.from('designations').select('id, name').eq('company_id', companyId).order('name', { ascending: true }),
    sb.from('company_grades').select('id, name').eq('company_id', companyId).order('name', { ascending: true }),
  ]);
  return {
    departments: (depts || []).map((d) => ({ uu: d.id, label: d.name, sub_departments: [] })),
    designations: (desigs || []).map((d) => ({ uu: d.id, label: d.name })),
    work_locations: [],
    employee_types: [
      { v: 'full_time', label: 'Full Time' },
      { v: 'part_time', label: 'Part Time' },
      { v: 'contract', label: 'Contract' },
      { v: 'intern', label: 'Intern' },
    ],
    grades: (grades || []).map((g) => ({ uu: g.id, label: g.name })),
  };
}

// ---------- Work Basic & Work Info (GET/PUT ${base}/work/basic/ and /work/info/) ----------
async function getWorkBasicPayload(sb, actorUser, targetEmployeeId) {
  const targetId = cleanStr(targetEmployeeId || actorUser.id, 64);
  if (!isUuid(targetId)) return { ok: false, status: 400, code: 'INVALID_EMPLOYEE_ID', detail: 'Valid employee UUID is required.' };
  const auth = assertProfileRead(actorUser, targetId);
  if (!auth.ok) return auth;

  const [{ data: emp, error }, options] = await Promise.all([
    sb
      .from('employees')
      .select('id, employee_number, employment_type, employment_status, date_of_join, work_location, departments!employees_department_id_fkey(name), designations(name)')
      .eq('id', targetId)
      .eq('company_id', actorUser.company_id)
      .maybeSingle(),
    fetchWorkOptions(sb, actorUser.company_id),
  ]);
  if (error) return dbErr(error);
  if (!emp) return { ok: false, status: 404, code: 'NOT_FOUND', detail: 'Employee not found.' };

  const typeLabelMap = { full_time: 'Full Time', part_time: 'Part Time', contract: 'Contract', intern: 'Intern' };
  return {
    ok: true,
    body: {
      status: 'success',
      data: {
        work: {
          employee_number: emp.employee_number || '',
          employee_type: emp.employment_type || 'full_time',
          employee_type_label: typeLabelMap[emp.employment_type] || emp.employment_type || 'Full Time',
          date_of_join: emp.date_of_join || '',
          work_location: emp.work_location || '',
          work_location_uu: '',
          work_exp_year: 0,
          work_exp_month: 0,
          employee_status: emp.employment_status || 'active',
          employee_status_label: (emp.employment_status || 'active').replace(/^./, (c) => c.toUpperCase()),
          job_title: emp.designations?.name || '',
          designation: emp.designations?.name || '',
          department: emp.departments?.name || '',
          sub_department: '',
          grade: '',
          probation_period: 0,
          probation_confirmed: emp.employment_status === 'active',
          options,
        },
      },
      message: 'OK',
    },
  };
}

async function updateWorkBasic(sb, actorUser, targetEmployeeId, body = {}, serviceSb = undefined) {
  const targetId = cleanStr(targetEmployeeId || actorUser.id, 64);
  if (!isUuid(targetId)) return { ok: false, status: 400, code: 'INVALID_EMPLOYEE_ID', detail: 'Valid employee UUID is required.' };
  const auth = assertProfileWrite(actorUser, targetId, { allowSelf: false });
  if (!auth.ok) return auth;

  const patch = {};
  if (body.employee_number !== undefined) {
    const en = cleanStr(body.employee_number, 64);
    if (!en) return { ok: false, status: 400, code: 'VALIDATION_ERROR', detail: 'employee_number cannot be empty.' };
    patch.employee_number = en;
  }
  if (body.date_of_join !== undefined && cleanStr(body.date_of_join, 20)) patch.date_of_join = cleanStr(body.date_of_join, 20);
  if (body.work_location !== undefined) patch.work_location = optStr(body.work_location, 120);
  if (body.employee_type !== undefined) patch.employment_type = cleanStr(body.employee_type, 40) || 'full_time';
  if (body.employee_status !== undefined) {
    const st = cleanStr(body.employee_status, 30).toLowerCase();
    if (!VALID_EMPLOYMENT_STATUSES.has(st)) {
      return { ok: false, status: 400, code: 'VALIDATION_ERROR', detail: 'Invalid employment_status.' };
    }
    if (targetId === actorUser.id && (st === 'inactive' || st === 'exited')) {
      return { ok: false, status: 403, code: 'SELF_DEACTIVATE_FORBIDDEN', detail: 'You cannot deactivate your own account.' };
    }
    patch.employment_status = st;
  }
  const deptUu = body.department_uu || body.department_id;
  if (deptUu !== undefined) patch.department_id = deptUu && isUuid(String(deptUu)) ? String(deptUu) : null;
  const desigUu = body.designation_uu || body.designation_id;
  if (desigUu !== undefined) patch.designation_id = desigUu && isUuid(String(desigUu)) ? String(desigUu) : null;

  if (Object.keys(patch).length > 0) {
    let prevEmp = null;
    if (patch.employment_status !== undefined) {
      const { data: curr, error: currErr } = await sb
        .from('employees')
        .select('id, employment_status, auth_user_id')
        .eq('id', targetId)
        .eq('company_id', actorUser.company_id)
        .maybeSingle();
      if (currErr) return dbErr(currErr);
      if (!curr) return { ok: false, status: 404, code: 'NOT_FOUND', detail: 'Employee not found.' };
      prevEmp = curr;

      const prevSt = String(curr.employment_status || 'active').toLowerCase();
      const wasUnseated = prevSt === 'inactive' || prevSt === 'exited';
      const nowSeated = patch.employment_status === 'active' || patch.employment_status === 'prejoinee';
      if (wasUnseated && nowSeated) {
        const seatSummary = await getCompanySeatSummary(sb, actorUser.company_id);
        if (seatSummary.availableSeats <= 0) {
          return {
            ok: false,
            status: 409,
            code: 'SEAT_LIMIT_REACHED',
            detail: `Company employee limit reached (${seatSummary.seatsUsed}/${seatSummary.maxEmployees} seats used). Deactivate an employee or upgrade your plan to free a seat.`,
          };
        }
      }
    }

    patch.updated_at = new Date().toISOString();
    const { error } = await sb
      .from('employees')
      .update(patch)
      .eq('id', targetId)
      .eq('company_id', actorUser.company_id);
    if (error) {
      if (isSeatLimitError(error)) {
        return { ok: false, status: 409, code: 'SEAT_LIMIT_REACHED', detail: error.message };
      }
      return dbErr(error);
    }

    if (prevEmp && patch.employment_status !== undefined && prevEmp.auth_user_id) {
      const prevSt = String(prevEmp.employment_status || 'active').toLowerCase();
      const svc = serviceSb !== undefined ? serviceSb : createServiceSupabaseClient();
      if (patch.employment_status !== prevSt) {
        const disable = patch.employment_status === 'inactive' || patch.employment_status === 'exited';
        await syncAuthAccess(svc, prevEmp.auth_user_id, { disable });
      }
    }
  }
  return getWorkBasicPayload(sb, actorUser, targetId);
}

async function getWorkInfoPayload(sb, actorUser, targetEmployeeId) {
  const targetId = cleanStr(targetEmployeeId || actorUser.id, 64);
  if (!isUuid(targetId)) return { ok: false, status: 400, code: 'INVALID_EMPLOYEE_ID', detail: 'Valid employee UUID is required.' };
  const auth = assertProfileRead(actorUser, targetId);
  if (!auth.ok) return auth;

  const [{ data: emp, error }, options, { data: comp }] = await Promise.all([
    sb
      .from('employees')
      .select('id, department_id, designation_id, work_location, employment_type, departments!employees_department_id_fkey(name), designations(name)')
      .eq('id', targetId)
      .eq('company_id', actorUser.company_id)
      .maybeSingle(),
    fetchWorkOptions(sb, actorUser.company_id),
    sb.from('companies').select('grades_enabled').eq('id', actorUser.company_id).maybeSingle(),
  ]);
  if (error) return dbErr(error);
  if (!emp) return { ok: false, status: 404, code: 'NOT_FOUND', detail: 'Employee not found.' };

  const typeLabelMap = { full_time: 'Full Time', part_time: 'Part Time', contract: 'Contract', intern: 'Intern' };
  return {
    ok: true,
    body: {
      status: 'success',
      data: {
        work_info: {
          job_title: emp.designations?.name || '',
          designation: emp.designations?.name || '',
          designation_uu: emp.designation_id || '',
          department: emp.departments?.name || '',
          department_uu: emp.department_id || '',
          sub_department: '',
          sub_department_uu: '',
          grade: '',
          grade_uu: '',
          grade_enabled: Boolean(comp?.grades_enabled),
          work_location: emp.work_location || '',
          employee_type: emp.employment_type || 'full_time',
          employee_type_label: typeLabelMap[emp.employment_type] || emp.employment_type || 'Full Time',
          billing_status: '',
          billing_status_label: '',
          options,
        },
      },
      message: 'OK',
    },
  };
}

async function updateWorkInfo(sb, actorUser, targetEmployeeId, body = {}) {
  const res = await updateWorkBasic(sb, actorUser, targetEmployeeId, body);
  if (!res.ok) return res;
  return getWorkInfoPayload(sb, actorUser, targetEmployeeId);
}

// ---------- Team (Reporting Manager & Direct Reports) ----------
async function getEmployeeTeamPayload(sb, actorUser, targetEmployeeId) {
  const targetId = cleanStr(targetEmployeeId || actorUser.id, 64);
  if (!isUuid(targetId)) return { ok: false, status: 400, code: 'INVALID_EMPLOYEE_ID', detail: 'Valid employee UUID is required.' };
  const auth = assertProfileRead(actorUser, targetId);
  if (!auth.ok) return auth;

  const { data: target, error } = await sb
    .from('employees')
    .select('id, reporting_manager_id')
    .eq('id', targetId)
    .eq('company_id', actorUser.company_id)
    .maybeSingle();
  if (error) return dbErr(error);
  if (!target) return { ok: false, status: 404, code: 'NOT_FOUND', detail: 'Employee not found.' };

  const managers = [];
  if (target.reporting_manager_id) {
    const { data: mRow } = await sb
      .from('employees')
      .select('id, employee_number, first_name, middle_name, last_name, designations(name)')
      .eq('id', target.reporting_manager_id)
      .eq('company_id', actorUser.company_id)
      .maybeSingle();
    if (mRow) {
      managers.push({
        id: 1,
        uu: mRow.id,
        team_uu: mRow.id,
        name: fullNameOf(mRow),
        employee_number: mRow.employee_number || '',
        designation: mRow.designations?.name || '',
        type: 'primary',
        logo: null,
      });
    }
  }

  const { data: reps } = await sb
    .from('employees')
    .select('id, employee_number, first_name, middle_name, last_name, designations(name)')
    .eq('company_id', actorUser.company_id)
    .eq('reporting_manager_id', targetId);

  const reportees = (reps || []).map((r, idx) => ({
    id: idx + 1,
    uu: r.id,
    team_uu: r.id,
    name: fullNameOf(r),
    employee_number: r.employee_number || '',
    designation: r.designations?.name || '',
    logo: null,
  }));

  return {
    ok: true,
    body: {
      status: 'success',
      data: { team: { managers, reportees, total_reportees: reportees.length } },
      message: 'OK',
    },
  };
}

async function setReportingManager(sb, actorUser, targetEmployeeId, managerId) {
  const targetId = cleanStr(targetEmployeeId || actorUser.id, 64);
  if (!isUuid(targetId)) return { ok: false, status: 400, code: 'INVALID_EMPLOYEE_ID', detail: 'Valid employee UUID is required.' };
  const auth = assertProfileWrite(actorUser, targetId, { allowSelf: false });
  if (!auth.ok) return auth;
  if (managerId !== null && (!isUuid(String(managerId)) || String(managerId) === targetId)) {
    return { ok: false, status: 400, code: 'INVALID_MANAGER_ID', detail: 'Valid reporting manager UUID (different from employee) is required.' };
  }
  const { error } = await sb
    .from('employees')
    .update({ reporting_manager_id: managerId, updated_at: new Date().toISOString() })
    .eq('id', targetId)
    .eq('company_id', actorUser.company_id);
  if (error) return dbErr(error);
  return getEmployeeTeamPayload(sb, actorUser, targetId);
}

// ---------- Assigned Policies ----------
async function getEmployeePoliciesPayload(sb, actorUser, targetEmployeeId) {
  const targetId = cleanStr(targetEmployeeId || actorUser.id, 64);
  if (!isUuid(targetId)) return { ok: false, status: 400, code: 'INVALID_EMPLOYEE_ID', detail: 'Valid employee UUID is required.' };
  const auth = assertProfileRead(actorUser, targetId);
  if (!auth.ok) return auth;

  const [{ data: leaveAsgn }, { data: attAsgn }, { data: wwAsgn }] = await Promise.all([
    sb.from('leave_rule_assignments').select('id, effective_date, leave_rules(id, leave_type, leave_name)').eq('employee_id', targetId).eq('company_id', actorUser.company_id),
    sb.from('employee_attendance_rule_assignments').select('id, effective_date, attendance_rules(id, rule_set_name, shift_start_time, shift_end_time)').eq('employee_id', targetId).eq('company_id', actorUser.company_id),
    sb.from('employee_work_week_assignments').select('id, effective_date, work_week_rules(id, name)').eq('employee_id', targetId).eq('company_id', actorUser.company_id),
  ]);

  return {
    ok: true,
    body: {
      status: 'success',
      data: {
        policies: {
          leave_rules: leaveAsgn || [],
          attendance_rules: attAsgn || [],
          work_week_rules: wwAsgn || [],
        },
      },
      message: 'OK',
    },
  };
}

// ---------- Resignation / Exit / Reactivation (real employees.employment_status update) ----------
async function updateEmployeeEmploymentStatus(sb, actorUser, targetEmployeeId, status, serviceSb = undefined) {
  const targetId = cleanStr(targetEmployeeId || actorUser.id, 64);
  if (!isUuid(targetId)) return { ok: false, status: 400, code: 'INVALID_EMPLOYEE_ID', detail: 'Valid employee UUID is required.' };
  const auth = assertProfileWrite(actorUser, targetId, { allowSelf: false });
  if (!auth.ok) return auth;
  const st = cleanStr(status, 30).toLowerCase();
  if (!VALID_EMPLOYMENT_STATUSES.has(st)) {
    return { ok: false, status: 400, code: 'VALIDATION_ERROR', detail: 'Status must be active, inactive, exited, or prejoinee.' };
  }
  if (targetId === actorUser.id && (st === 'inactive' || st === 'exited')) {
    return { ok: false, status: 403, code: 'SELF_DEACTIVATE_FORBIDDEN', detail: 'You cannot deactivate or exit your own account.' };
  }

  const { data: curr, error: currErr } = await sb
    .from('employees')
    .select('id, employee_number, employment_status, auth_user_id')
    .eq('id', targetId)
    .eq('company_id', actorUser.company_id)
    .maybeSingle();
  if (currErr) return dbErr(currErr);
  if (!curr) return { ok: false, status: 404, code: 'NOT_FOUND', detail: 'Employee not found.' };

  const prevSt = String(curr.employment_status || 'active').toLowerCase();
  const wasUnseated = prevSt === 'inactive' || prevSt === 'exited';
  const nowSeated = st === 'active' || st === 'prejoinee';
  if (wasUnseated && nowSeated) {
    const seatSummary = await getCompanySeatSummary(sb, actorUser.company_id);
    if (seatSummary.availableSeats <= 0) {
      return {
        ok: false,
        status: 409,
        code: 'SEAT_LIMIT_REACHED',
        detail: `Company employee limit reached (${seatSummary.seatsUsed}/${seatSummary.maxEmployees} seats used). Deactivate an employee or upgrade your plan to free a seat.`,
      };
    }
  }

  const nowIso = new Date().toISOString();
  const { data, error } = await sb
    .from('employees')
    .update({ employment_status: st, updated_at: nowIso })
    .eq('id', targetId)
    .eq('company_id', actorUser.company_id)
    .select('id, employee_number, employment_status, auth_user_id')
    .maybeSingle();
  if (error) {
    if (isSeatLimitError(error)) {
      return { ok: false, status: 409, code: 'SEAT_LIMIT_REACHED', detail: error.message };
    }
    return dbErr(error);
  }
  if (!data) return { ok: false, status: 404, code: 'NOT_FOUND', detail: 'Employee not found.' };

  const svc = serviceSb !== undefined ? serviceSb : createServiceSupabaseClient();
  if (st === 'inactive' || st === 'exited') {
    const invDb = svc || sb;
    try {
      await invDb
        .from('employee_invitations')
        .update({ status: 'revoked', updated_at: nowIso })
        .eq('company_id', actorUser.company_id)
        .eq('employee_id', targetId)
        .eq('status', 'pending');
    } catch {
      // Non-fatal if migration 0008 is absent
    }
  }

  let authRevoked = 0;
  const authErrors = [];
  if (data.auth_user_id && st !== prevSt) {
    const disable = st === 'inactive' || st === 'exited';
    const syncRes = await syncAuthAccess(svc, data.auth_user_id, { disable });
    if (syncRes.ok) {
      authRevoked = disable ? 1 : 0;
    } else if (!syncRes.skipped) {
      authErrors.push({
        employeeId: data.id,
        authUserId: data.auth_user_id,
        code: syncRes.code || 'AUTH_SYNC_FAILED',
        error: syncRes.reason || 'Could not update Auth account access.',
      });
    }
  }

  const seatSummary = await getCompanySeatSummary(sb, actorUser.company_id);
  return {
    ok: authErrors.length === 0,
    partialFailure: authErrors.length > 0,
    status: authErrors.length > 0 ? 207 : 200,
    employee: data,
    authRevoked,
    authErrors,
    seatSummary,
  };
}

// ---------- Directory Helpers (Uniqueness, Org Chart, Overview, Bulk, Search) ----------
async function checkEmployeeUniqueness(sb, actorUser, body = {}) {
  const email = cleanStr(body.official_email || body.email, 200).toLowerCase();
  const empNum = cleanStr(body.employee_id || body.employee_number, 64);
  const conflicts = {};
  if (email) {
    const { data } = await sb.from('employees').select('id').eq('company_id', actorUser.company_id).ilike('official_email', email).maybeSingle();
    if (data) conflicts.official_email = 'An employee with this email already exists.';
  }
  if (empNum) {
    const { data } = await sb.from('employees').select('id').eq('company_id', actorUser.company_id).eq('employee_number', empNum).maybeSingle();
    if (data) conflicts.employee_id = 'An employee with this employee number already exists.';
  }
  return { ok: true, body: { status: 'success', data: { available: Object.keys(conflicts).length === 0, conflicts }, message: 'OK' } };
}

async function getDirectoryOverviewPayload(sb, actorUser) {
  const { data, error } = await sb
    .from('employees')
    .select('id, employee_number, first_name, middle_name, last_name, official_email, phone, work_location, date_of_join, employment_status, employment_type, is_manager, department_id, designation_id, auth_user_id, departments!employees_department_id_fkey(name), designations(name)')
    .eq('company_id', actorUser.company_id)
    .order('date_of_join', { ascending: false });
  if (error) return dbErr(error);

  const rows = data || [];
  const byStatus = { active: 0, inactive: 0, exited: 0, prejoinee: 0 };
  const byDept = new Map();
  const byLoc = new Map();
  const byEmpType = new Map();
  const tenureBuckets = new Map([
    ['< 1 yr', 0],
    ['1–3 yrs', 0],
    ['3–5 yrs', 0],
    ['5+ yrs', 0],
  ]);

  const nowMs = Date.now();
  const thirtyDaysMs = 30 * 864e5;
  let newJoiners30d = 0;
  let tenureSum = 0;
  let tenureCount = 0;
  let profileGaps = 0;
  let signedIn = 0;
  let notSignedIn = 0;
  const activeRows = [];

  for (const e of rows) {
    const st = String(e.employment_status || 'active').toLowerCase();
    if (byStatus[st] !== undefined) byStatus[st] += 1;
    if (st !== 'active') continue;
    activeRows.push(e);

    const name = fullNameOf(e) || e.employee_number || 'Unnamed';
    const deptName = e.departments?.name || 'Unassigned';
    if (!byDept.has(deptName)) byDept.set(deptName, { count: 0, sample: [] });
    const dEntry = byDept.get(deptName);
    dEntry.count += 1;
    if (dEntry.sample.length < 3) dEntry.sample.push(name);

    const locName = cleanStr(e.work_location, 120) || 'Unassigned';
    if (!byLoc.has(locName)) byLoc.set(locName, { count: 0, sample: [] });
    const lEntry = byLoc.get(locName);
    lEntry.count += 1;
    if (lEntry.sample.length < 3) lEntry.sample.push(name);

    const empTypeLabel = formatEmploymentType(e.employment_type);
    byEmpType.set(empTypeLabel, (byEmpType.get(empTypeLabel) || 0) + 1);

    if (e.auth_user_id) signedIn += 1;
    else notSignedIn += 1;

    if (!e.phone || !e.work_location || !e.department_id || !e.designation_id) {
      profileGaps += 1;
    }

    if (e.date_of_join) {
      const joinMs = new Date(e.date_of_join).getTime();
      if (!Number.isNaN(joinMs)) {
        if (nowMs - joinMs >= 0 && nowMs - joinMs <= thirtyDaysMs) {
          newJoiners30d += 1;
        }
        const yrs = Math.max(0, (nowMs - joinMs) / (365.25 * 864e5));
        tenureSum += yrs;
        tenureCount += 1;
        if (yrs < 1) tenureBuckets.set('< 1 yr', tenureBuckets.get('< 1 yr') + 1);
        else if (yrs < 3) tenureBuckets.set('1–3 yrs', tenureBuckets.get('1–3 yrs') + 1);
        else if (yrs < 5) tenureBuckets.set('3–5 yrs', tenureBuckets.get('3–5 yrs') + 1);
        else tenureBuckets.set('5+ yrs', tenureBuckets.get('5+ yrs') + 1);
      }
    }
  }

  // Birthdays (only if RLS permits reading employee_sensitive_details) + work anniversaries
  const celebrations = [];
  if (activeRows.length > 0) {
    try {
      const activeIds = activeRows.map((e) => e.id);
      const { data: sensRows } = await sb
        .from('employee_sensitive_details')
        .select('employee_id, date_of_birth')
        .eq('company_id', actorUser.company_id)
        .in('employee_id', activeIds);
      const dobMap = new Map();
      for (const s of sensRows || []) {
        if (s.date_of_birth) dobMap.set(s.employee_id, s.date_of_birth);
      }
      for (const e of activeRows) {
        const name = fullNameOf(e) || e.employee_number || 'Unnamed';
        const bday = nextOccurrenceWithinDays(dobMap.get(e.id), 7);
        if (bday) {
          celebrations.push({ uu: e.id, name, type: 'birthday', date: bday.date });
        }
        const anniv = nextOccurrenceWithinDays(e.date_of_join, 7);
        if (anniv && anniv.years >= 1) {
          celebrations.push({ uu: e.id, name, type: 'anniversary', date: anniv.date, years: anniv.years });
        }
      }
    } catch (_) {
      // Safely ignore if actor RLS role cannot read sensitive details
    }
  }

  const newJoiners = activeRows
    .filter((e) => e.date_of_join)
    .slice(0, 8)
    .map((e) => ({
      uu: e.id,
      name: fullNameOf(e) || e.employee_number || 'Unnamed',
      designation: e.designations?.name || '',
      date_of_join: e.date_of_join || null,
    }));

  const headcount = byStatus.active;
  const avgTenureYears = tenureCount > 0 ? Math.round((tenureSum / tenureCount) * 10) / 10 : 0;

  const seatSummary = await getCompanySeatSummary(sb, actorUser.company_id);

  return {
    ok: true,
    body: {
      status: 'success',
      data: {
        kpis: {
          headcount,
          pre_joiners: byStatus.prejoinee,
          new_joiners_30d: newJoiners30d,
          avg_tenure_years: avgTenureYears,
          female_pct: 0,
          profile_gaps: profileGaps,
        },
        signed_in_stats: {
          signed_in: signedIn,
          not_signed_in: notSignedIn,
          mobile_users: 0,
        },
        rolled_out: signedIn > 0,
        plan: {
          name: FREE_FOREVER_PLAN_NAME,
          total_seats: seatSummary.maxEmployees,
          used_seats: seatSummary.seatsUsed,
          available_seats: seatSummary.availableSeats,
        },
        lifecycle: {
          prejoiner: byStatus.prejoinee,
          onboarding: 0,
          active: byStatus.active,
          notice: 0,
          exited: byStatus.exited,
        },
        by_department: [...byDept.entries()]
          .map(([name, info]) => ({ name, count: info.count, sample: info.sample }))
          .sort((a, b) => b.count - a.count),
        by_location: [...byLoc.entries()]
          .map(([name, info]) => ({ name, count: info.count, sample: info.sample }))
          .sort((a, b) => b.count - a.count),
        by_gender: [],
        tenure_buckets: [...tenureBuckets.entries()].map(([name, count]) => ({ name, count })),
        by_employee_type: [...byEmpType.entries()]
          .map(([name, count]) => ({ name, count }))
          .sort((a, b) => b.count - a.count),
        new_joiners: newJoiners,
        celebrations,
      },
      message: 'OK',
    },
  };
}

async function getDirectoryOrgChartPayload(sb, actorUser) {
  const { data, error } = await sb
    .from('employees')
    .select('id, employee_number, first_name, middle_name, last_name, reporting_manager_id, admin_role, is_manager, employee_logo, departments!employees_department_id_fkey(name), designations(name)')
    .eq('company_id', actorUser.company_id)
    .eq('employment_status', 'active')
    .order('first_name', { ascending: true });
  if (error) return dbErr(error);

  const rows = data || [];
  const activeIds = new Set(rows.map((e) => e.id));
  const photoMap = await safeSignPhotoMap(sb, rows.map((e) => e.employee_logo));

  const nodes = rows.map((e) => ({
    id: e.id,
    name: fullNameOf(e) || e.employee_number || 'Unnamed',
    designation: e.designations?.name || '',
    department: e.departments?.name || '',
    logo: photoMap.get(e.employee_logo) || null,
    manager_id: e.reporting_manager_id && activeIds.has(e.reporting_manager_id) && e.reporting_manager_id !== e.id
      ? e.reporting_manager_id
      : null,
  }));
  return { ok: true, body: { status: 'success', data: { nodes, total: nodes.length }, message: 'OK' } };
}

async function getDirectoryBootstrapPayload(sb, actorUser) {
  const [{ data: depts }, { data: desigs }, { data: grades }, { data: emps }] = await Promise.all([
    sb.from('departments').select('id, name').eq('company_id', actorUser.company_id).order('name', { ascending: true }),
    sb.from('designations').select('id, name').eq('company_id', actorUser.company_id).order('name', { ascending: true }),
    sb.from('company_grades').select('id, name').eq('company_id', actorUser.company_id).order('name', { ascending: true }),
    sb.from('employees').select('id, employee_number, first_name, middle_name, last_name, official_email, work_location, is_manager, employment_status').eq('company_id', actorUser.company_id).eq('employment_status', 'active').order('first_name', { ascending: true }),
  ]);

  const locSet = new Set();
  const managers = [];
  for (const e of emps || []) {
    if (e.work_location) locSet.add(String(e.work_location).trim());
    if (e.is_manager) {
      managers.push({
        id: managers.length + 1,
        name: fullNameOf(e) || e.employee_number || 'Unnamed',
        employee_number: e.employee_number || null,
        email: e.official_email || null,
      });
    }
  }

  return {
    ok: true,
    body: {
      status: 'success',
      data: {
        filters: {
          departments: (depts || []).map((d, i) => ({ id: i + 1, dept_name: d.name })),
          sub_departments: [],
          designations: (desigs || []).map((d, i) => ({ id: i + 1, designation_name: d.name })),
          grades: (grades || []).map((g, i) => ({ id: i + 1, name: g.name })),
          locations: [...locSet].sort().map((title, i) => ({ id: i + 1, title })),
          managers,
          employee_statuses: [
            { value: '1', label: 'Active' },
            { value: '3', label: 'Pre-joinee' },
            { value: '2', label: 'Inactive' },
          ],
          employee_types: [
            { value: 'full_time', label: 'Full Time' },
            { value: 'part_time', label: 'Part Time' },
            { value: 'contract', label: 'Contract' },
            { value: 'intern', label: 'Intern' },
          ],
          probation_periods: [],
        },
      },
      message: 'OK',
    },
  };
}

function mapStageToStatuses(stage) {
  if (stage === 'pre') return ['prejoinee'];
  if (stage === 'act') return ['active'];
  if (stage === 'ext') return ['exited', 'inactive'];
  return [];
}

async function getDirectoryLifecyclePayload(sb, actorUser) {
  const { data, error } = await sb
    .from('employees')
    .select('id, employee_number, first_name, middle_name, last_name, official_email, phone, employment_status, employee_logo, designations(name)')
    .eq('company_id', actorUser.company_id)
    .order('first_name', { ascending: true });
  if (error) return dbErr(error);

  const rows = data || [];
  const photoMap = await safeSignPhotoMap(sb, rows.map((e) => e.employee_logo));
  const stages = {
    pre: { count: 0, people: [] },
    onb: { count: 0, people: [] },
    act: { count: 0, people: [] },
    not: { count: 0, people: [] },
    ext: { count: 0, people: [] },
  };
  for (const e of rows) {
    const st = String(e.employment_status || 'active').toLowerCase();
    const key = st === 'prejoinee' ? 'pre' : st === 'active' ? 'act' : 'ext';
    stages[key].count += 1;
    if (stages[key].people.length < 12) {
      stages[key].people.push({
        uu: e.id,
        name: fullNameOf(e) || e.employee_number || 'Unnamed',
        designation: e.designations?.name || '',
        logo: photoMap.get(e.employee_logo) || null,
        employee_number: e.employee_number || null,
        email: e.official_email || null,
        phone: e.phone || null,
      });
    }
  }
  return { ok: true, body: { status: 'success', data: { stages }, message: 'OK' } };
}

async function getDirectoryLifecycleStagePayload(sb, actorUser, query = {}) {
  const stage = cleanStr(query.stage || 'act', 10).toLowerCase();
  const page = Math.max(1, Number(query.page) || 1);
  const pageSize = Math.min(100, Math.max(1, Number(query.page_size) || 25));
  const statuses = mapStageToStatuses(stage);
  if (statuses.length === 0) {
    return {
      ok: true,
      body: { status: 'success', data: { stage, page, count: 0, people: [], has_more: false }, message: 'OK' },
    };
  }
  const from = (page - 1) * pageSize;
  const to = from + pageSize - 1;
  const { data, error, count } = await sb
    .from('employees')
    .select('id, employee_number, first_name, middle_name, last_name, official_email, phone, employee_logo, designations(name)', { count: 'exact' })
    .eq('company_id', actorUser.company_id)
    .in('employment_status', statuses)
    .order('first_name', { ascending: true })
    .range(from, to);
  if (error) return dbErr(error);

  const rows = data || [];
  const total = count ?? rows.length;
  const photoMap = await safeSignPhotoMap(sb, rows.map((e) => e.employee_logo));
  return {
    ok: true,
    body: {
      status: 'success',
      data: {
        stage,
        page,
        count: total,
        people: rows.map((e) => ({
          uu: e.id,
          name: fullNameOf(e) || e.employee_number || 'Unnamed',
          designation: e.designations?.name || '',
          logo: photoMap.get(e.employee_logo) || null,
          employee_number: e.employee_number || null,
          email: e.official_email || null,
          phone: e.phone || null,
        })),
        has_more: from + rows.length < total,
      },
      message: 'OK',
    },
  };
}

async function getDirectorySettingsPayload() {
  return {
    ok: true,
    body: {
      status: 'success',
      data: {
        show_email: true,
        show_phone_no: true,
        show_work_location: true,
        show_department: true,
        show_designation: true,
      },
      message: 'OK',
    },
  };
}

async function bulkEditEmployees(sb, actorUser, body = {}) {
  const policy = getPolicyForUser(actorUser);
  if (!policy.capabilities.editProfiles) {
    return { ok: false, status: 403, code: 'PERMISSION_DENIED', detail: 'Profile editing permission is required for bulk edits.' };
  }
  const resolved = await resolveTargetEmployees(sb, actorUser, body);
  if (!resolved.ok) return resolved;
  const ids = resolved.employees.map((e) => e.id);
  if (!ids.length) {
    return { ok: false, status: 400, code: 'VALIDATION_ERROR', detail: 'No matching employees found in your organization.' };
  }

  const updates = body.updates && typeof body.updates === 'object' ? body.updates : body;
  const patch = {};
  if (updates.department_id && isUuid(String(updates.department_id))) patch.department_id = String(updates.department_id);
  if (updates.designation_id && isUuid(String(updates.designation_id))) patch.designation_id = String(updates.designation_id);
  if (updates.reporting_manager_id && isUuid(String(updates.reporting_manager_id))) patch.reporting_manager_id = String(updates.reporting_manager_id);
  if (updates.work_location !== undefined) patch.work_location = optStr(updates.work_location, 120);
  if (updates.employment_status && VALID_EMPLOYMENT_STATUSES.has(String(updates.employment_status))) {
    patch.employment_status = String(updates.employment_status);
  }
  if (Object.keys(patch).length === 0) {
    return { ok: false, status: 400, code: 'VALIDATION_ERROR', detail: 'No valid update fields supplied.' };
  }

  // Enforce self-deactivation guard & available seat check if reactivating inactive/exited employees
  const targetIds = (patch.employment_status === 'inactive' || patch.employment_status === 'exited')
    ? ids.filter((id) => id !== actorUser.id)
    : ids;
  if (!targetIds.length) {
    return { ok: false, status: 403, code: 'SELF_DEACTIVATE_FORBIDDEN', detail: 'You cannot deactivate your own account.' };
  }

  if (patch.employment_status === 'active' || patch.employment_status === 'prejoinee') {
    const reactivatingCount = resolved.employees.filter(
      (e) => e.employment_status === 'inactive' || e.employment_status === 'exited'
    ).length;
    if (reactivatingCount > 0) {
      const seatSummary = await getCompanySeatSummary(sb, actorUser.company_id);
      if (reactivatingCount > seatSummary.availableSeats) {
        return {
          ok: false,
          status: 409,
          code: 'SEAT_LIMIT_REACHED',
          detail: `Cannot reactivate ${reactivatingCount} employee(s): only ${seatSummary.availableSeats} seat(s) available (${seatSummary.seatsUsed}/${seatSummary.maxEmployees} used).`,
        };
      }
    }
  }

  patch.updated_at = new Date().toISOString();

  const { data, error } = await sb
    .from('employees')
    .update(patch)
    .eq('company_id', actorUser.company_id)
    .in('id', targetIds)
    .select('id, auth_user_id');
  if (error) {
    if (isSeatLimitError(error)) {
      return { ok: false, status: 409, code: 'SEAT_LIMIT_REACHED', detail: error.message };
    }
    return dbErr(error);
  }

  // Synchronize Auth ban status honestly if employment_status changed
  const serviceSb = createServiceSupabaseClient();
  const authErrors = [];
  if (patch.employment_status) {
    const disable = patch.employment_status === 'inactive' || patch.employment_status === 'exited';
    for (const row of data || []) {
      if (row.auth_user_id) {
        const syncRes = await syncAuthAccess(serviceSb, row.auth_user_id, { disable });
        if (!syncRes.ok && !syncRes.skipped) {
          authErrors.push({
            employeeId: row.id,
            authUserId: row.auth_user_id,
            code: syncRes.code || 'AUTH_SYNC_FAILED',
            error: syncRes.reason || 'Could not update Auth account access.',
          });
        }
      }
    }
  }

  return {
    ok: authErrors.length === 0,
    partialFailure: authErrors.length > 0,
    status: authErrors.length > 0 ? 207 : 200,
    updated: (data || []).length,
    skipped: ids.length !== targetIds.length
      ? [{ uu: actorUser.id, reason: 'You cannot deactivate your own account.' }]
      : [],
    authErrors,
  };
}

async function bulkDeactivateEmployees(sb, actorUser, body = {}, serviceSb = undefined) {
  const svc = serviceSb !== undefined ? serviceSb : createServiceSupabaseClient();
  return deactivateEmployees({ sb, serviceSb: svc, actorUser, body });
}

async function searchEmployees(sb, actorUser, queryText) {
  const q = cleanStr(queryText, 80).replace(/[%,()]/g, '');
  let req = sb
    .from('employees')
    .select('id, employee_number, first_name, middle_name, last_name, official_email, departments!employees_department_id_fkey(name), designations(name)')
    .eq('company_id', actorUser.company_id)
    .eq('employment_status', 'active')
    .order('first_name', { ascending: true })
    .limit(25);
  if (q) {
    req = req.or(`first_name.ilike.%${q}%,last_name.ilike.%${q}%,employee_number.ilike.%${q}%,official_email.ilike.%${q}%`);
  }
  const { data, error } = await req;
  if (error) return dbErr(error);
  const results = (data || []).map((e) => ({
    uu: e.id,
    id: e.id,
    name: fullNameOf(e),
    employee_number: e.employee_number,
    email: e.official_email,
    department: e.departments?.name || '',
    designation: e.designations?.name || '',
  }));
  return { ok: true, body: { status: 'success', data: { results, items: results, count: results.length }, message: 'OK' } };
}

module.exports = {
  isUuid,
  updatePersonalProfile,
  getEmployeeAddressesPayload,
  updateEmployeeAddresses,
  getWorkBasicPayload,
  updateWorkBasic,
  getWorkInfoPayload,
  updateWorkInfo,
  getEmployeeTeamPayload,
  setReportingManager,
  getEmployeePoliciesPayload,
  updateEmployeeEmploymentStatus,
  checkEmployeeUniqueness,
  getDirectoryOverviewPayload,
  getDirectoryOrgChartPayload,
  getDirectoryBootstrapPayload,
  getDirectoryLifecyclePayload,
  getDirectoryLifecycleStagePayload,
  getDirectorySettingsPayload,
  bulkEditEmployees,
  bulkDeactivateEmployees,
  searchEmployees,
  computeTenureYears,
};
