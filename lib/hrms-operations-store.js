'use strict';

const { getPolicyForUser } = require('./role-policy');

const UUID_RE = /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i;
const DATE_RE = /^\d{4}-\d{2}-\d{2}$/;
const TIME_RE = /^\d{2}:\d{2}(:\d{2})?$/;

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

function dayNameOf(dateStr) {
  const d = new Date(`${dateStr}T00:00:00Z`);
  if (Number.isNaN(d.getTime())) return '';
  return d.toLocaleDateString('en-US', { weekday: 'long', timeZone: 'UTC' });
}

function isWeekendDate(dateStr) {
  const d = new Date(`${dateStr}T00:00:00Z`);
  if (Number.isNaN(d.getTime())) return false;
  const dow = d.getUTCDay();
  return dow === 0 || dow === 6;
}

function shapeHolidayRow(h) {
  const locs = h.location ? h.location.split(',').map((s) => s.trim()).filter(Boolean) : [];
  return {
    holiday_uu: h.id,
    title: h.name,
    date: h.holiday_date,
    day: dayNameOf(h.holiday_date),
    is_weekend: isWeekendDate(h.holiday_date),
    optional: Boolean(h.is_optional),
    type: h.is_optional ? 'Optional' : 'Mandatory',
    locations: locs.map((name) => ({ name, is_optional: Boolean(h.is_optional) })),
    location_names: locs,
    has_no_location: locs.length === 0,
    calendar_rule_uus: [],
  };
}

// ============================================================================
// 1. HOLIDAYS (public.holidays)
// ============================================================================
async function listHolidaysPayload(sb, actorUser, yearParam) {
  const year = Number(yearParam) || new Date().getUTCFullYear();
  const { data, error } = await sb
    .from('holidays')
    .select('id, holiday_date, name, location, is_optional')
    .eq('company_id', actorUser.company_id)
    .order('holiday_date', { ascending: true });
  if (error) return dbErr(error);

  const allRows = data || [];
  const years = [...new Set([year, ...allRows.map((h) => Number(String(h.holiday_date).slice(0, 4))).filter(Boolean)])].sort((a, b) => a - b);
  const yearRows = allRows.filter((h) => String(h.holiday_date).startsWith(`${year}-`)).map(shapeHolidayRow);
  const mandatory = yearRows.filter((h) => !h.optional).length;
  const optional = yearRows.filter((h) => h.optional).length;
  const locSet = new Set();
  for (const h of yearRows) for (const l of h.location_names) locSet.add(l);

  return {
    ok: true,
    body: {
      status: 'success',
      data: {
        year,
        available_years: years,
        holidays: yearRows,
        kpis: {
          total: yearRows.length,
          mandatory,
          optional,
          mixed: 0,
          locations_covered: locSet.size,
          long_weekends: yearRows.filter((h) => ['Monday', 'Friday'].includes(h.day)).length,
        },
        warnings: {
          no_location: yearRows.filter((h) => h.has_no_location).map((h) => ({ holiday_uu: h.holiday_uu, title: h.title, date: h.date })),
          duplicate_cities: [],
          uncovered_locations: [],
        },
      },
      message: 'OK',
    },
  };
}

async function createHoliday(sb, actorUser, body = {}) {
  const policy = getPolicyForUser(actorUser);
  if (!policy.capabilities.approveAttendanceLeave) {
    return { ok: false, status: 403, code: 'PERMISSION_DENIED', detail: 'Attendance/leave administration permission is required to add holidays.' };
  }
  const name = cleanStr(body.title || body.name, 160);
  const date = cleanStr(body.date || body.holiday_date, 20);
  if (!name || !DATE_RE.test(date)) {
    return { ok: false, status: 400, code: 'VALIDATION_ERROR', detail: 'Holiday title/name and YYYY-MM-DD date are required.' };
  }
  const locVal = Array.isArray(body.locations)
    ? body.locations.map((x) => (typeof x === 'string' ? x : x?.name || '')).filter(Boolean).join(', ')
    : cleanStr(body.location, 200);
  const { data, error } = await sb
    .from('holidays')
    .insert({
      company_id: actorUser.company_id,
      name,
      holiday_date: date,
      location: locVal || null,
      is_optional: Boolean(body.optional ?? body.is_optional),
    })
    .select('id, holiday_date, name, location, is_optional')
    .single();
  if (error) return dbErr(error);
  return { ok: true, holiday: shapeHolidayRow(data) };
}

async function updateHoliday(sb, actorUser, holidayId, body = {}) {
  const policy = getPolicyForUser(actorUser);
  if (!policy.capabilities.approveAttendanceLeave) {
    return { ok: false, status: 403, code: 'PERMISSION_DENIED', detail: 'Attendance/leave administration permission is required to edit holidays.' };
  }
  if (!isUuid(holidayId)) return { ok: false, status: 400, code: 'INVALID_ID', detail: 'Valid holiday UUID is required.' };
  const patch = {};
  if (body.title !== undefined || body.name !== undefined) {
    const nm = cleanStr(body.title ?? body.name, 160);
    if (!nm) return { ok: false, status: 400, code: 'VALIDATION_ERROR', detail: 'Holiday title cannot be empty.' };
    patch.name = nm;
  }
  if (body.date !== undefined || body.holiday_date !== undefined) {
    const dt = cleanStr(body.date ?? body.holiday_date, 20);
    if (!DATE_RE.test(dt)) return { ok: false, status: 400, code: 'VALIDATION_ERROR', detail: 'Date must be YYYY-MM-DD.' };
    patch.holiday_date = dt;
  }
  if (body.locations !== undefined || body.location !== undefined) {
    const lv = Array.isArray(body.locations)
      ? body.locations.map((x) => (typeof x === 'string' ? x : x?.name || '')).filter(Boolean).join(', ')
      : cleanStr(body.location, 200);
    patch.location = lv || null;
  }
  if (body.optional !== undefined || body.is_optional !== undefined) {
    patch.is_optional = Boolean(body.optional ?? body.is_optional);
  }
  const { data, error } = await sb
    .from('holidays')
    .update(patch)
    .eq('id', holidayId)
    .eq('company_id', actorUser.company_id)
    .select('id, holiday_date, name, location, is_optional')
    .maybeSingle();
  if (error) return dbErr(error);
  if (!data) return { ok: false, status: 404, code: 'NOT_FOUND', detail: 'Holiday not found.' };
  return { ok: true, holiday: shapeHolidayRow(data) };
}

async function deleteHoliday(sb, actorUser, holidayId) {
  const policy = getPolicyForUser(actorUser);
  if (!policy.capabilities.approveAttendanceLeave) {
    return { ok: false, status: 403, code: 'PERMISSION_DENIED', detail: 'Attendance/leave administration permission is required to delete holidays.' };
  }
  if (!isUuid(holidayId)) return { ok: false, status: 400, code: 'INVALID_ID', detail: 'Valid holiday UUID is required.' };
  const { error } = await sb.from('holidays').delete().eq('id', holidayId).eq('company_id', actorUser.company_id);
  if (error) return dbErr(error);
  return { ok: true, id: holidayId };
}

async function bulkDeleteHolidays(sb, actorUser, ids) {
  const policy = getPolicyForUser(actorUser);
  if (!policy.capabilities.approveAttendanceLeave) {
    return { ok: false, status: 403, code: 'PERMISSION_DENIED', detail: 'Attendance/leave administration permission is required.' };
  }
  const validIds = Array.isArray(ids) ? ids.filter(isUuid) : [];
  if (!validIds.length) return { ok: false, status: 400, code: 'VALIDATION_ERROR', detail: 'Provide at least one valid holiday UUID.' };
  const { error } = await sb.from('holidays').delete().eq('company_id', actorUser.company_id).in('id', validIds);
  if (error) return dbErr(error);
  return { ok: true, deleted: validIds.length };
}

async function getHolidayCalendarYearPayload(sb, actorUser, yearParam, cityParam) {
  const year = Number(yearParam) || new Date().getUTCFullYear();
  const { data, error } = await sb
    .from('holidays')
    .select('id, holiday_date, name, location, is_optional')
    .eq('company_id', actorUser.company_id)
    .gte('holiday_date', `${year}-01-01`)
    .lte('holiday_date', `${year}-12-31`)
    .order('holiday_date', { ascending: true });
  if (error) return dbErr(error);

  const cityFilter = cleanStr(cityParam, 80).toLowerCase();
  const rows = (data || []).filter((h) => !cityFilter || !h.location || h.location.toLowerCase().includes(cityFilter));
  const months = {};
  for (let m = 1; m <= 12; m += 1) months[String(m)] = [];
  for (const h of rows) {
    const m = String(Number(String(h.holiday_date).slice(5, 7)));
    if (months[m]) {
      months[m].push({
        date: h.holiday_date,
        kind: 'holiday',
        title: h.name,
        optional: Boolean(h.is_optional),
        holiday_uu: h.id,
      });
    }
  }
  const optional = rows.filter((h) => h.is_optional).length;
  return {
    ok: true,
    body: {
      status: 'success',
      data: {
        year,
        months,
        meta: {
          week_starts_on: 1,
          city: cityFilter || null,
          total: rows.length,
          optional,
          mandatory: rows.length - optional,
        },
      },
      message: 'OK',
    },
  };
}

// ============================================================================
// 2. LEAVE RULES, CANCEL & BALANCE ADJUSTMENTS
// ============================================================================
async function createLeaveRule(sb, actorUser, body = {}) {
  const policy = getPolicyForUser(actorUser);
  if (!policy.capabilities.approveAttendanceLeave) {
    return { ok: false, status: 403, code: 'PERMISSION_DENIED', detail: 'Leave administration permission is required.' };
  }
  const leaveType = cleanStr(body.leave_type || body.code, 60);
  const leaveName = cleanStr(body.leave_name || body.name || leaveType, 120);
  if (!leaveType || !leaveName) {
    return { ok: false, status: 400, code: 'VALIDATION_ERROR', detail: 'leave_type and leave_name are required.' };
  }
  const { data, error } = await sb
    .from('leave_rules')
    .insert({
      company_id: actorUser.company_id,
      leave_type: leaveType,
      leave_name: leaveName,
      days_in_year: Math.max(0, Number(body.days_in_year ?? body.annual_quota ?? 12)),
      accrual_frequency: cleanStr(body.accrual_frequency, 30) || 'monthly',
      accrual_amount: Number(body.accrual_amount ?? 0),
      carry_forward_enabled: Boolean(body.carry_forward_enabled),
      max_carry_forward: Number(body.max_carry_forward ?? 0),
      is_active: body.is_active !== false,
    })
    .select('*')
    .single();
  if (error) return dbErr(error);
  return { ok: true, rule: data };
}

async function updateLeaveRule(sb, actorUser, ruleId, body = {}) {
  const policy = getPolicyForUser(actorUser);
  if (!policy.capabilities.approveAttendanceLeave) {
    return { ok: false, status: 403, code: 'PERMISSION_DENIED', detail: 'Leave administration permission is required.' };
  }
  if (!isUuid(ruleId)) return { ok: false, status: 400, code: 'INVALID_ID', detail: 'Valid leave rule UUID is required.' };
  const patch = { updated_at: new Date().toISOString() };
  if (body.leave_name !== undefined) patch.leave_name = cleanStr(body.leave_name, 120);
  if (body.days_in_year !== undefined) patch.days_in_year = Math.max(0, Number(body.days_in_year));
  if (body.accrual_frequency !== undefined) patch.accrual_frequency = cleanStr(body.accrual_frequency, 30);
  if (body.accrual_amount !== undefined) patch.accrual_amount = Number(body.accrual_amount);
  if (body.carry_forward_enabled !== undefined) patch.carry_forward_enabled = Boolean(body.carry_forward_enabled);
  if (body.max_carry_forward !== undefined) patch.max_carry_forward = Number(body.max_carry_forward);
  if (body.is_active !== undefined) patch.is_active = Boolean(body.is_active);
  const { data, error } = await sb
    .from('leave_rules')
    .update(patch)
    .eq('id', ruleId)
    .eq('company_id', actorUser.company_id)
    .select('*')
    .maybeSingle();
  if (error) return dbErr(error);
  if (!data) return { ok: false, status: 404, code: 'NOT_FOUND', detail: 'Leave rule not found.' };
  return { ok: true, rule: data };
}

async function cancelLeaveRequest(sb, actorUser, requestId, mode = 'cancel') {
  if (!isUuid(requestId)) return { ok: false, status: 400, code: 'INVALID_ID', detail: 'Valid leave request UUID is required.' };
  // Use transactional RPC so approved leave reverses cleanly if supported, or never double-deducts
  const decision = mode === 'withdraw' ? 'withdraw' : 'cancel';
  const { data, error } = await sb.rpc('decide_leave_request', {
    p_request_id: requestId,
    p_decision: decision,
    p_reason: null,
  });
  if (error) return dbErr(error);
  return { ok: true, request: data };
}

async function adjustLeaveBalance(sb, actorUser, body = {}) {
  const policy = getPolicyForUser(actorUser);
  if (!policy.capabilities.approveAttendanceLeave) {
    return { ok: false, status: 403, code: 'PERMISSION_DENIED', detail: 'Leave administration permission is required to adjust balances.' };
  }
  const employeeId = cleanStr(body.employee_id || body.employee_uu, 64);
  const leaveRuleId = cleanStr(body.leave_rule_id, 64);
  const amount = Number(body.amount);
  const txType = cleanStr(body.tx_type, 30) || 'adjustment';
  const allowedTx = new Set(['opening', 'carry_forward', 'accrual', 'adjustment', 'penalty', 'reversal']);
  if (!isUuid(employeeId) || !isUuid(leaveRuleId) || !Number.isFinite(amount) || !allowedTx.has(txType)) {
    return { ok: false, status: 400, code: 'VALIDATION_ERROR', detail: 'Valid employee_id, leave_rule_id, tx_type, and numeric amount are required.' };
  }
  const { data: rule } = await sb.from('leave_rules').select('leave_type').eq('id', leaveRuleId).eq('company_id', actorUser.company_id).maybeSingle();
  if (!rule) return { ok: false, status: 404, code: 'NOT_FOUND', detail: 'Leave rule not found.' };
  const { data, error } = await sb
    .from('leave_balance_transactions')
    .insert({
      company_id: actorUser.company_id,
      employee_id: employeeId,
      leave_rule_id: leaveRuleId,
      leave_type: rule.leave_type,
      tx_type: txType,
      amount,
      effective_date: DATE_RE.test(String(body.effective_date || '')) ? String(body.effective_date) : new Date().toISOString().slice(0, 10),
      note: optStr(body.note, 300),
      created_by_id: actorUser.id,
    })
    .select('*')
    .single();
  if (error) return dbErr(error);
  return { ok: true, transaction: data };
}

// ============================================================================
// 3. ATTENDANCE RULES, RECORDS & WORK-WEEK RULES
// ============================================================================
async function createAttendanceRule(sb, actorUser, body = {}) {
  const policy = getPolicyForUser(actorUser);
  if (!policy.capabilities.approveAttendanceLeave) {
    return { ok: false, status: 403, code: 'PERMISSION_DENIED', detail: 'Attendance administration permission is required.' };
  }
  const name = cleanStr(body.rule_set_name || body.name, 120);
  const start = cleanStr(body.shift_start_time, 12) || '09:30';
  const end = cleanStr(body.shift_end_time, 12) || '18:30';
  if (!name || !TIME_RE.test(start) || !TIME_RE.test(end)) {
    return { ok: false, status: 400, code: 'VALIDATION_ERROR', detail: 'rule_set_name, shift_start_time (HH:MM), and shift_end_time (HH:MM) are required.' };
  }
  const { data, error } = await sb
    .from('attendance_rules')
    .insert({
      company_id: actorUser.company_id,
      rule_set_name: name,
      shift_start_time: start,
      shift_end_time: end,
      grace_minutes: Math.max(0, Number(body.grace_minutes ?? 15)),
      required_work_minutes: Math.max(1, Number(body.required_work_minutes ?? 480)),
      break_minutes: Math.max(0, Number(body.break_minutes ?? 60)),
      half_day_minutes: body.half_day_minutes ? Math.max(1, Number(body.half_day_minutes)) : 240,
      full_day_minutes: body.full_day_minutes ? Math.max(1, Number(body.full_day_minutes)) : 480,
      allow_web_clock_in: body.allow_web_clock_in !== false,
      allow_mobile_clock_in: body.allow_mobile_clock_in !== false,
      allow_biometric: Boolean(body.allow_biometric),
      is_default: Boolean(body.is_default),
    })
    .select('*')
    .single();
  if (error) return dbErr(error);
  return { ok: true, rule: data };
}

async function updateAttendanceRule(sb, actorUser, ruleId, body = {}) {
  const policy = getPolicyForUser(actorUser);
  if (!policy.capabilities.approveAttendanceLeave) {
    return { ok: false, status: 403, code: 'PERMISSION_DENIED', detail: 'Attendance administration permission is required.' };
  }
  if (!isUuid(ruleId)) return { ok: false, status: 400, code: 'INVALID_ID', detail: 'Valid attendance rule UUID is required.' };
  const patch = { updated_at: new Date().toISOString() };
  if (body.rule_set_name !== undefined) patch.rule_set_name = cleanStr(body.rule_set_name, 120);
  if (body.shift_start_time !== undefined && TIME_RE.test(cleanStr(body.shift_start_time, 12))) patch.shift_start_time = cleanStr(body.shift_start_time, 12);
  if (body.shift_end_time !== undefined && TIME_RE.test(cleanStr(body.shift_end_time, 12))) patch.shift_end_time = cleanStr(body.shift_end_time, 12);
  if (body.grace_minutes !== undefined) patch.grace_minutes = Math.max(0, Number(body.grace_minutes));
  if (body.required_work_minutes !== undefined) patch.required_work_minutes = Math.max(1, Number(body.required_work_minutes));
  if (body.break_minutes !== undefined) patch.break_minutes = Math.max(0, Number(body.break_minutes));
  if (body.allow_web_clock_in !== undefined) patch.allow_web_clock_in = Boolean(body.allow_web_clock_in);
  if (body.allow_mobile_clock_in !== undefined) patch.allow_mobile_clock_in = Boolean(body.allow_mobile_clock_in);
  if (body.allow_biometric !== undefined) patch.allow_biometric = Boolean(body.allow_biometric);
  if (body.is_default !== undefined) patch.is_default = Boolean(body.is_default);
  const { data, error } = await sb
    .from('attendance_rules')
    .update(patch)
    .eq('id', ruleId)
    .eq('company_id', actorUser.company_id)
    .select('*')
    .maybeSingle();
  if (error) return dbErr(error);
  if (!data) return { ok: false, status: 404, code: 'NOT_FOUND', detail: 'Attendance rule not found.' };
  return { ok: true, rule: data };
}

async function listAttendanceRecordsPayload(sb, actorUser, query = {}) {
  const fromDate = DATE_RE.test(String(query.from_date || query.start_date || '')) ? String(query.from_date || query.start_date) : null;
  const toDate = DATE_RE.test(String(query.to_date || query.end_date || '')) ? String(query.to_date || query.end_date) : null;
  const targetDate = DATE_RE.test(String(query.date || '')) ? String(query.date) : null;
  let q = sb
    .from('attendance_records')
    .select('*, employees(id, employee_number, first_name, last_name, departments!employees_department_id_fkey(name))')
    .eq('company_id', actorUser.company_id)
    .order('attendance_date', { ascending: false })
    .limit(200);
  if (targetDate) q = q.eq('attendance_date', targetDate);
  if (fromDate) q = q.gte('attendance_date', fromDate);
  if (toDate) q = q.lte('attendance_date', toDate);
  if (query.employee_id && isUuid(String(query.employee_id))) q = q.eq('employee_id', String(query.employee_id));
  const { data, error } = await q;
  if (error) return dbErr(error);
  const records = (data || []).map((r) => ({
    ...r,
    employee_name: r.employees ? `${r.employees.first_name} ${r.employees.last_name}`.trim() : '',
    employee_number: r.employees?.employee_number || '',
    department: r.employees?.departments?.name || '',
  }));
  return { ok: true, body: { status: 'success', data: { records, results: records, count: records.length }, message: 'OK' } };
}

async function updateAttendanceRecord(sb, actorUser, body = {}) {
  const policy = getPolicyForUser(actorUser);
  if (!policy.capabilities.approveAttendanceLeave) {
    return { ok: false, status: 403, code: 'PERMISSION_DENIED', detail: 'Attendance administration permission is required to edit attendance logs.' };
  }
  const employeeId = cleanStr(body.employee_id || body.employee_uu, 64);
  const date = cleanStr(body.attendance_date || body.date, 20);
  const validStatuses = new Set(['present', 'absent', 'leave', 'wfh', 'half_day', 'holiday', 'weekly_off']);
  const status = cleanStr(body.status, 20).toLowerCase() || 'present';
  if (!isUuid(employeeId) || !DATE_RE.test(date) || !validStatuses.has(status)) {
    return { ok: false, status: 400, code: 'VALIDATION_ERROR', detail: 'Valid employee_id, attendance_date (YYYY-MM-DD), and status are required.' };
  }
  const { data, error } = await sb
    .from('attendance_records')
    .upsert({
      company_id: actorUser.company_id,
      employee_id: employeeId,
      attendance_date: date,
      status,
      source: 'edited',
      clock_in_at: body.clock_in_at || null,
      clock_out_at: body.clock_out_at || null,
      notes: optStr(body.notes, 300),
      updated_at: new Date().toISOString(),
    }, { onConflict: 'company_id,employee_id,attendance_date' })
    .select('*')
    .single();
  if (error) return dbErr(error);
  return { ok: true, record: data };
}

async function getDashboardAttendanceCountPayload(sb, actorUser, body = {}) {
  const date = DATE_RE.test(String(body.date || '')) ? String(body.date) : new Date().toISOString().slice(0, 10);
  const [{ data: emps, error: eErr }, { data: records, error: rErr }] = await Promise.all([
    sb.from('employees').select('id').eq('company_id', actorUser.company_id).eq('employment_status', 'active'),
    sb.from('attendance_records').select('employee_id, status').eq('company_id', actorUser.company_id).eq('attendance_date', date),
  ]);
  if (eErr) return dbErr(eErr);
  if (rErr) return dbErr(rErr);

  const counts = { total: (emps || []).length, present: 0, wfh: 0, leave: 0, half_day: 0, absent: 0 };
  const seen = new Set();
  for (const r of records || []) {
    seen.add(r.employee_id);
    if (r.status === 'present') counts.present += 1;
    else if (r.status === 'wfh') counts.wfh += 1;
    else if (r.status === 'leave') counts.leave += 1;
    else if (r.status === 'half_day') counts.half_day += 1;
    else if (r.status === 'absent') counts.absent += 1;
  }
  counts.absent += Math.max(0, counts.total - seen.size);
  return { ok: true, body: { status: 'success', data: { date, ...counts }, message: 'OK' } };
}

async function createWorkWeekRule(sb, actorUser, body = {}) {
  const policy = getPolicyForUser(actorUser);
  if (!policy.capabilities.approveAttendanceLeave) {
    return { ok: false, status: 403, code: 'PERMISSION_DENIED', detail: 'Attendance administration permission is required to manage work-week rules.' };
  }
  const name = cleanStr(body.name, 120);
  if (!name || !body.grid || typeof body.grid !== 'object') {
    return { ok: false, status: 400, code: 'VALIDATION_ERROR', detail: 'Work-week rule name and grid are required.' };
  }
  const { data, error } = await sb
    .from('work_week_rules')
    .insert({
      company_id: actorUser.company_id,
      name,
      description: cleanStr(body.description, 300),
      grid: body.grid,
      is_default: Boolean(body.is_default),
    })
    .select('*')
    .single();
  if (error) return dbErr(error);
  return { ok: true, rule: data };
}

async function updateWorkWeekRule(sb, actorUser, ruleId, body = {}) {
  const policy = getPolicyForUser(actorUser);
  if (!policy.capabilities.approveAttendanceLeave) {
    return { ok: false, status: 403, code: 'PERMISSION_DENIED', detail: 'Attendance administration permission is required.' };
  }
  if (!isUuid(ruleId)) return { ok: false, status: 400, code: 'INVALID_ID', detail: 'Valid work-week rule UUID is required.' };
  const patch = { updated_at: new Date().toISOString() };
  if (body.name !== undefined) patch.name = cleanStr(body.name, 120);
  if (body.description !== undefined) patch.description = cleanStr(body.description, 300);
  if (body.grid && typeof body.grid === 'object') patch.grid = body.grid;
  if (body.is_default !== undefined) patch.is_default = Boolean(body.is_default);
  const { data, error } = await sb
    .from('work_week_rules')
    .update(patch)
    .eq('id', ruleId)
    .eq('company_id', actorUser.company_id)
    .select('*')
    .maybeSingle();
  if (error) return dbErr(error);
  if (!data) return { ok: false, status: 404, code: 'NOT_FOUND', detail: 'Work-week rule not found.' };
  return { ok: true, rule: data };
}

// ============================================================================
// 4. TIMESHEET PROJECTS, MEMBERS, TASKS & LOGS
// ============================================================================
async function updateTimesheetProject(sb, actorUser, projectId, body = {}) {
  if (!isUuid(projectId)) return { ok: false, status: 400, code: 'INVALID_ID', detail: 'Valid project UUID is required.' };
  const patch = { updated_at: new Date().toISOString() };
  if (body.name !== undefined) patch.name = cleanStr(body.name, 160);
  if (body.client_name !== undefined) patch.client_name = optStr(body.client_name, 160);
  if (body.is_billable !== undefined) patch.is_billable = Boolean(body.is_billable);
  if (body.is_active !== undefined) patch.is_active = Boolean(body.is_active);
  if (body.budget_minutes !== undefined) patch.budget_minutes = body.budget_minutes === null ? null : Math.max(0, Number(body.budget_minutes));
  const { data, error } = await sb
    .from('timesheet_projects')
    .update(patch)
    .eq('id', projectId)
    .eq('company_id', actorUser.company_id)
    .select('*')
    .maybeSingle();
  if (error) return dbErr(error);
  if (!data) return { ok: false, status: 404, code: 'NOT_FOUND', detail: 'Project not found or permission denied.' };
  return { ok: true, project: data };
}

async function listProjectMembers(sb, actorUser, projectId) {
  if (!isUuid(projectId)) return { ok: false, status: 400, code: 'INVALID_ID', detail: 'Valid project UUID is required.' };
  const { data, error } = await sb
    .from('timesheet_project_members')
    .select('id, project_id, employee_id, hourly_rate, created_at, employees(employee_number, first_name, last_name, departments!employees_department_id_fkey(name))')
    .eq('company_id', actorUser.company_id)
    .eq('project_id', projectId);
  if (error) return dbErr(error);
  return { ok: true, members: data || [] };
}

async function addProjectMember(sb, actorUser, projectId, body = {}) {
  const empId = cleanStr(body.employee_id || body.employee_uu, 64);
  if (!isUuid(projectId) || !isUuid(empId)) {
    return { ok: false, status: 400, code: 'VALIDATION_ERROR', detail: 'Valid project UUID and employee_id are required.' };
  }
  const { data, error } = await sb
    .from('timesheet_project_members')
    .upsert({
      company_id: actorUser.company_id,
      project_id: projectId,
      employee_id: empId,
      hourly_rate: body.hourly_rate !== undefined && body.hourly_rate !== null ? Number(body.hourly_rate) : null,
    }, { onConflict: 'project_id,employee_id' })
    .select('*')
    .single();
  if (error) return dbErr(error);
  return { ok: true, member: data };
}

async function removeProjectMember(sb, actorUser, projectId, employeeId) {
  if (!isUuid(projectId) || !isUuid(employeeId)) {
    return { ok: false, status: 400, code: 'VALIDATION_ERROR', detail: 'Valid project UUID and employee_id are required.' };
  }
  const { error } = await sb
    .from('timesheet_project_members')
    .delete()
    .eq('company_id', actorUser.company_id)
    .eq('project_id', projectId)
    .eq('employee_id', employeeId);
  if (error) return dbErr(error);
  return { ok: true, employee_id: employeeId };
}

async function updateTimesheetTask(sb, actorUser, taskId, body = {}) {
  if (!isUuid(taskId)) return { ok: false, status: 400, code: 'INVALID_ID', detail: 'Valid task UUID is required.' };
  const patch = { updated_at: new Date().toISOString() };
  if (body.name !== undefined) patch.name = cleanStr(body.name, 160);
  if (body.assigned_to_id !== undefined) patch.assigned_to_id = body.assigned_to_id && isUuid(String(body.assigned_to_id)) ? String(body.assigned_to_id) : null;
  if (body.is_billable !== undefined) patch.is_billable = Boolean(body.is_billable);
  if (body.status !== undefined && ['open', 'in_progress', 'completed'].includes(String(body.status))) patch.status = String(body.status);
  if (body.due_date !== undefined) patch.due_date = DATE_RE.test(String(body.due_date || '')) ? String(body.due_date) : null;
  const { data, error } = await sb
    .from('timesheet_tasks')
    .update(patch)
    .eq('id', taskId)
    .eq('company_id', actorUser.company_id)
    .select('*')
    .maybeSingle();
  if (error) return dbErr(error);
  if (!data) return { ok: false, status: 404, code: 'NOT_FOUND', detail: 'Task not found or permission denied.' };
  return { ok: true, task: data };
}

async function decideTimesheetLog(sb, actorUser, logId, status) {
  if (!isUuid(logId)) return { ok: false, status: 400, code: 'INVALID_ID', detail: 'Valid timesheet log UUID is required.' };
  if (!['approved', 'rejected', 'submitted', 'draft'].includes(status)) {
    return { ok: false, status: 400, code: 'VALIDATION_ERROR', detail: 'Invalid timesheet log status.' };
  }
  const policy = getPolicyForUser(actorUser);
  if ((status === 'approved' || status === 'rejected') && !policy.capabilities.approveAttendanceLeave && !policy.isManager) {
    return { ok: false, status: 403, code: 'PERMISSION_DENIED', detail: 'Manager or HR approval permission is required.' };
  }
  const patch = { status, updated_at: new Date().toISOString() };
  if (status === 'approved' || status === 'rejected') {
    patch.approved_by_id = actorUser.id;
    patch.approved_at = new Date().toISOString();
  }
  const { data, error } = await sb
    .from('timesheet_logs')
    .update(patch)
    .eq('id', logId)
    .eq('company_id', actorUser.company_id)
    .select('*')
    .maybeSingle();
  if (error) return dbErr(error);
  if (!data) return { ok: false, status: 404, code: 'NOT_FOUND', detail: 'Timesheet entry not found or permission denied.' };
  return { ok: true, log: data };
}

// ============================================================================
// 5. PAYROLL CYCLES & PAYSLIPS (public.payroll_cycles, public.payroll_payslips)
// ============================================================================
async function listPayrollCycles(sb, actorUser) {
  const policy = getPolicyForUser(actorUser);
  if (!policy.capabilities.payrollAccess) {
    return { ok: false, status: 403, code: 'PERMISSION_DENIED', detail: 'Payroll access permission is required.' };
  }
  const { data, error } = await sb
    .from('payroll_cycles')
    .select('*')
    .eq('company_id', actorUser.company_id)
    .order('year', { ascending: false })
    .order('month', { ascending: false });
  if (error) return dbErr(error);
  return { ok: true, body: { status: 'success', data: { cycles: data || [], count: (data || []).length }, message: 'OK' } };
}

async function createPayrollCycle(sb, actorUser, body = {}) {
  const policy = getPolicyForUser(actorUser);
  if (!policy.capabilities.payrollAccess) {
    return { ok: false, status: 403, code: 'PERMISSION_DENIED', detail: 'Payroll access permission is required.' };
  }
  const year = Number(body.year);
  const month = Number(body.month);
  if (!Number.isInteger(year) || !Number.isInteger(month) || month < 1 || month > 12) {
    return { ok: false, status: 400, code: 'VALIDATION_ERROR', detail: 'Valid year and month (1–12) are required.' };
  }
  const { data, error } = await sb
    .from('payroll_cycles')
    .insert({
      company_id: actorUser.company_id,
      year,
      month,
      status: ['draft', 'processing', 'locked', 'paid'].includes(String(body.status)) ? String(body.status) : 'draft',
      total_gross: Number(body.total_gross || 0),
      total_deductions: Number(body.total_deductions || 0),
      total_net: Number(body.total_net || 0),
    })
    .select('*')
    .single();
  if (error) return dbErr(error);
  return { ok: true, cycle: data };
}

async function listPayslips(sb, actorUser, ownOnly = false) {
  let q = sb
    .from('payroll_payslips')
    .select('*, payroll_cycles(year, month, status)')
    .eq('company_id', actorUser.company_id)
    .order('created_at', { ascending: false });
  if (ownOnly) q = q.eq('employee_id', actorUser.id);
  const { data, error } = await q;
  if (error) return dbErr(error);
  return { ok: true, body: { status: 'success', data: { payslips: data || [], count: (data || []).length }, message: 'OK' } };
}

// ============================================================================
// 6. BIOMETRIC DEVICES (strictly CEO-only: attendance_device_setup)
// ============================================================================
async function listBiometricDevices(sb, actorUser) {
  const policy = getPolicyForUser(actorUser);
  if (!policy.capabilities.attendanceDeviceSetup) {
    return { ok: false, status: 403, code: 'PERMISSION_DENIED', detail: 'Biometric device setup is strictly CEO-only.' };
  }
  const { data, error } = await sb
    .from('biometric_devices')
    .select('*')
    .eq('company_id', actorUser.company_id)
    .order('created_at', { ascending: false });
  if (error) return dbErr(error);
  return { ok: true, body: { status: 'success', data: { devices: data || [], count: (data || []).length }, message: 'OK' } };
}

async function createBiometricDevice(sb, actorUser, body = {}) {
  const policy = getPolicyForUser(actorUser);
  if (!policy.capabilities.attendanceDeviceSetup) {
    return { ok: false, status: 403, code: 'PERMISSION_DENIED', detail: 'Biometric device setup is strictly CEO-only.' };
  }
  const deviceName = cleanStr(body.device_name || body.name, 120);
  const serial = cleanStr(body.serial_number, 120);
  if (!deviceName || !serial) {
    return { ok: false, status: 400, code: 'VALIDATION_ERROR', detail: 'device_name and serial_number are required.' };
  }
  const { data, error } = await sb
    .from('biometric_devices')
    .insert({
      company_id: actorUser.company_id,
      device_name: deviceName,
      serial_number: serial,
      location: optStr(body.location, 120),
      is_active: body.is_active !== false,
    })
    .select('*')
    .single();
  if (error) return dbErr(error);
  return { ok: true, device: data };
}

async function listDashboardAnnouncements(sb, actorUser) {
  const { data, error } = await sb
    .from('company_announcements')
    .select('id, message, is_active, created_at, updated_at')
    .eq('company_id', actorUser.company_id)
    .eq('is_active', true)
    .order('created_at', { ascending: false })
    .limit(20);
  if (error) return dbErr(error);
  return { ok: true, announcements: data || [] };
}

module.exports = {
  listHolidaysPayload,
  createHoliday,
  updateHoliday,
  deleteHoliday,
  bulkDeleteHolidays,
  getHolidayCalendarYearPayload,
  createLeaveRule,
  updateLeaveRule,
  cancelLeaveRequest,
  adjustLeaveBalance,
  createAttendanceRule,
  updateAttendanceRule,
  listAttendanceRecordsPayload,
  updateAttendanceRecord,
  getDashboardAttendanceCountPayload,
  createWorkWeekRule,
  updateWorkWeekRule,
  updateTimesheetProject,
  listProjectMembers,
  addProjectMember,
  removeProjectMember,
  updateTimesheetTask,
  decideTimesheetLog,
  listPayrollCycles,
  createPayrollCycle,
  listPayslips,
  listBiometricDevices,
  createBiometricDevice,
  listDashboardAnnouncements,
};
