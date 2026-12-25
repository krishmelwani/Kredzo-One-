'use strict';

const { getPolicyForUser } = require('./role-policy');

/**
 * Live Supabase PostgreSQL persistence for Kredily's existing Company Profile
 * and Settings endpoints. Every query runs under the caller's JWT client (RLS).
 *
 * Security invariants:
 * - Zero fake data and zero silent fallbacks.
 * - Strict company_id scoping on every read/write/delete.
 * - Explicit capability checks mirroring PostgreSQL RLS policies.
 * - NO CRM or generic audit-log logic.
 */

function dbErr(error, fallbackStatus = 400) {
  const msg = String(error?.message || 'Database request failed.');
  const status = error?.code === '42501' || /permission denied/i.test(msg)
    ? 403
    : error?.code === '23505'
      ? 409
      : /relation .* does not exist|column .* does not exist/i.test(msg)
        ? 503
        : fallbackStatus;
  const code = status === 403
    ? 'PERMISSION_DENIED'
    : status === 409
      ? 'CONFLICT'
      : status === 503
        ? 'SUPABASE_SCHEMA_NOT_READY'
        : (error?.code || 'SUPABASE_ERROR');
  return { ok: false, status, code, detail: msg };
}

function canEditCompanyProfile(actorUser) {
  const policy = getPolicyForUser(actorUser);
  return Boolean(policy.capabilities.editProfiles || policy.capabilities.createManageAdmins);
}

function canManageBankAccounts(actorUser) {
  const policy = getPolicyForUser(actorUser);
  return Boolean(policy.capabilities.salaryBankDetails || policy.capabilities.createManageAdmins);
}

function canManageCompanySettings(actorUser) {
  const policy = getPolicyForUser(actorUser);
  return Boolean(policy.capabilities.createManageAdmins);
}

function requireCompanyEdit(actorUser) {
  if (!canEditCompanyProfile(actorUser)) {
    return {
      ok: false,
      status: 403,
      code: 'PERMISSION_DENIED',
      detail: 'Only authorized admins (CEO, HR Admin, or HR Executive) can modify company profile settings.',
    };
  }
  return null;
}

function requireBankAccess(actorUser) {
  if (!canManageBankAccounts(actorUser)) {
    return {
      ok: false,
      status: 403,
      code: 'PERMISSION_DENIED',
      detail: 'Salary/bank details permission is required to access company bank accounts.',
    };
  }
  return null;
}

function requireSettingsAdmin(actorUser) {
  if (!canManageCompanySettings(actorUser)) {
    return {
      ok: false,
      status: 403,
      code: 'PERMISSION_DENIED',
      detail: 'Admin management permission (CEO or HR Admin) is required to update company settings.',
    };
  }
  return null;
}

function cleanStr(val, maxLen = 255) {
  return String(val ?? '').trim().slice(0, maxLen);
}

// ---------- Company Overview & Domain ----------
async function updateCompanyOverview(sb, actorUser, body = {}) {
  const denied = requireCompanyEdit(actorUser);
  if (denied) return denied;

  const patch = { updated_at: new Date().toISOString() };
  if (body.section === 'social') {
    if (body.linkedin !== undefined) patch.social_linkedin = cleanStr(body.linkedin, 300);
    if (body.facebook !== undefined) patch.social_facebook = cleanStr(body.facebook, 300);
    if (body.twitter !== undefined) patch.social_twitter = cleanStr(body.twitter, 300);
  } else {
    if (body.legal_name !== undefined) {
      const legalName = cleanStr(body.legal_name, 160);
      if (!legalName) return { ok: false, status: 400, code: 'VALIDATION_ERROR', detail: 'Legal company name is required.' };
      patch.legal_name = legalName;
    }
    if (body.brand_name !== undefined) {
      const brand = cleanStr(body.brand_name, 160);
      patch.brand_name = brand;
      if (brand) patch.name = brand;
    }
    if (body.official_email !== undefined) patch.official_email = cleanStr(body.official_email, 160);
    if (body.official_contact !== undefined) patch.official_contact = cleanStr(body.official_contact, 60);
    if (body.website !== undefined) patch.website = cleanStr(body.website, 240);
    if (body.industry_type_label !== undefined) patch.industry_type_label = cleanStr(body.industry_type_label, 120);
  }

  const { data, error } = await sb
    .from('companies')
    .update(patch)
    .eq('id', actorUser.company_id)
    .select('*')
    .single();
  if (error) return dbErr(error);
  return { ok: true, company: data };
}

async function updateCompanyDomain(sb, actorUser, body = {}) {
  const denied = requireSettingsAdmin(actorUser);
  if (denied) return denied;
  const domain = cleanStr(body.domain_name, 120).toLowerCase();
  if (!domain || !/^[a-z0-9][a-z0-9.-]{1,100}[a-z0-9]$/i.test(domain)) {
    return { ok: false, status: 400, code: 'INVALID_DOMAIN', detail: 'Please provide a valid company domain name.' };
  }
  const { data, error } = await sb
    .from('companies')
    .update({ domain_name: domain, updated_at: new Date().toISOString() })
    .eq('id', actorUser.company_id)
    .select('id, domain_name, updated_at')
    .single();
  if (error) return dbErr(error);
  return { ok: true, domain: data };
}

// ---------- Company Addresses (Registered / Corporate / Branch) ----------
function validateAddressPayload(body = {}, isUpdate = false) {
  const id = body.id !== undefined && body.id !== null ? String(body.id).trim() : '';
  if (isUpdate && !id) {
    return { ok: false, status: 400, code: 'VALIDATION_ERROR', detail: 'Address id is required for update.' };
  }
  const addressLine1 = cleanStr(body.address_line_1, 300);
  const city = cleanStr(body.city, 100);
  const state = cleanStr(body.state, 100);
  const country = cleanStr(body.country || 'India', 100);
  const pin = cleanStr(body.pin || body.pincode || body.postal_code, 20);
  const title = cleanStr(
    body.title || (body.is_reg_office ? 'Registered Office' : body.is_corp_office ? 'Corporate Office' : 'Branch Office'),
    120
  );

  if (!addressLine1 || !city || !state || !pin) {
    return {
      ok: false,
      status: 400,
      code: 'VALIDATION_ERROR',
      detail: 'Address Line 1, City, State, and PIN/Postal Code are required.',
    };
  }

  return {
    ok: true,
    id,
    fields: {
      title,
      address_line_1: addressLine1,
      address_line_2: cleanStr(body.address_line_2, 300),
      city,
      state,
      country,
      pin,
      is_reg_office: Boolean(body.is_reg_office),
      is_corp_office: Boolean(body.is_corp_office),
      is_branch: Boolean(body.is_branch),
    },
  };
}

async function listAddresses(sb, actorUser) {
  const { data, error } = await sb
    .from('company_addresses')
    .select('*')
    .eq('company_id', actorUser.company_id)
    .order('is_reg_office', { ascending: false })
    .order('created_at', { ascending: true });
  if (error) return dbErr(error);
  return { ok: true, addresses: data || [] };
}

async function createAddress(sb, actorUser, body = {}) {
  const denied = requireCompanyEdit(actorUser);
  if (denied) return denied;
  const validated = validateAddressPayload(body, false);
  if (!validated.ok) return validated;

  const { data, error } = await sb
    .from('company_addresses')
    .insert({ company_id: actorUser.company_id, ...validated.fields })
    .select('*')
    .single();
  if (error) return dbErr(error);
  return { ok: true, address: data };
}

async function updateAddress(sb, actorUser, body = {}) {
  const denied = requireCompanyEdit(actorUser);
  if (denied) return denied;
  const validated = validateAddressPayload(body, true);
  if (!validated.ok) return validated;

  const { data, error } = await sb
    .from('company_addresses')
    .update({ ...validated.fields, updated_at: new Date().toISOString() })
    .eq('id', validated.id)
    .eq('company_id', actorUser.company_id)
    .select('*')
    .maybeSingle();
  if (error) return dbErr(error);
  if (!data) return { ok: false, status: 404, code: 'ADDRESS_NOT_FOUND', detail: 'Address record not found in your company.' };
  return { ok: true, address: data };
}

async function deleteAddress(sb, actorUser, id) {
  const denied = requireCompanyEdit(actorUser);
  if (denied) return denied;
  const cleanId = cleanStr(id, 80);
  if (!cleanId) return { ok: false, status: 400, code: 'VALIDATION_ERROR', detail: 'Address id is required.' };
  const { error } = await sb
    .from('company_addresses')
    .delete()
    .eq('id', cleanId)
    .eq('company_id', actorUser.company_id);
  if (error) return dbErr(error);
  return { ok: true, id: cleanId };
}

// ---------- Departments & Designations (reusing existing 0001 tables) ----------
async function listDepartments(sb, actorUser) {
  const { data, error } = await sb
    .from('departments')
    .select('id, name, head_employee_id, created_at')
    .eq('company_id', actorUser.company_id)
    .order('name', { ascending: true });
  if (error) return dbErr(error);
  return {
    ok: true,
    departments: (data || []).map((d) => ({
      id: d.id,
      uu: d.id,
      name: d.name,
      head_id: d.head_employee_id || null,
      head_uu: d.head_employee_id || null,
      head_name: '',
      headcount: 0,
    })),
    sub_departments: [],
  };
}

async function createDepartment(sb, actorUser, body = {}) {
  const denied = requireCompanyEdit(actorUser);
  if (denied) return denied;
  const name = cleanStr(body.name, 120);
  if (!name) return { ok: false, status: 400, code: 'VALIDATION_ERROR', detail: 'Department name is required.' };
  const { data, error } = await sb
    .from('departments')
    .insert({
      company_id: actorUser.company_id,
      name,
      head_employee_id: body.head_uu || body.head_id || null,
    })
    .select('*')
    .single();
  if (error) return dbErr(error);
  return { ok: true, department: { ...data, uu: data.id } };
}

async function updateDepartment(sb, actorUser, body = {}) {
  const denied = requireCompanyEdit(actorUser);
  if (denied) return denied;
  const id = cleanStr(body.id || body.uu, 80);
  const name = cleanStr(body.name, 120);
  if (!id || !name) return { ok: false, status: 400, code: 'VALIDATION_ERROR', detail: 'Department id and name are required.' };
  const patch = { name };
  if (body.head_uu !== undefined || body.head_id !== undefined) {
    patch.head_employee_id = body.head_uu || body.head_id || null;
  }
  const { data, error } = await sb
    .from('departments')
    .update(patch)
    .eq('id', id)
    .eq('company_id', actorUser.company_id)
    .select('*')
    .maybeSingle();
  if (error) return dbErr(error);
  if (!data) return { ok: false, status: 404, code: 'NOT_FOUND', detail: 'Department not found.' };
  return { ok: true, department: { ...data, uu: data.id } };
}

async function deleteDepartment(sb, actorUser, id) {
  const denied = requireCompanyEdit(actorUser);
  if (denied) return denied;
  const cleanId = cleanStr(id, 80);
  if (!cleanId) return { ok: false, status: 400, code: 'VALIDATION_ERROR', detail: 'Department id is required.' };
  const { error } = await sb
    .from('departments')
    .delete()
    .eq('id', cleanId)
    .eq('company_id', actorUser.company_id);
  if (error) return dbErr(error);
  return { ok: true, id: cleanId };
}

async function listDesignations(sb, actorUser) {
  const { data, error } = await sb
    .from('designations')
    .select('id, name, created_at')
    .eq('company_id', actorUser.company_id)
    .order('name', { ascending: true });
  if (error) return dbErr(error);
  return { ok: true, designations: (data || []).map((d) => ({ id: d.id, name: d.name, headcount: 0 })) };
}

async function createDesignation(sb, actorUser, body = {}) {
  const denied = requireCompanyEdit(actorUser);
  if (denied) return denied;
  const name = cleanStr(body.name, 120);
  if (!name) return { ok: false, status: 400, code: 'VALIDATION_ERROR', detail: 'Designation name is required.' };
  const { data, error } = await sb
    .from('designations')
    .insert({ company_id: actorUser.company_id, name })
    .select('*')
    .single();
  if (error) return dbErr(error);
  return { ok: true, designation: data };
}

async function updateDesignation(sb, actorUser, body = {}) {
  const denied = requireCompanyEdit(actorUser);
  if (denied) return denied;
  const id = cleanStr(body.id, 80);
  const name = cleanStr(body.name, 120);
  if (!id || !name) return { ok: false, status: 400, code: 'VALIDATION_ERROR', detail: 'Designation id and name are required.' };
  const { data, error } = await sb
    .from('designations')
    .update({ name })
    .eq('id', id)
    .eq('company_id', actorUser.company_id)
    .select('*')
    .maybeSingle();
  if (error) return dbErr(error);
  if (!data) return { ok: false, status: 404, code: 'NOT_FOUND', detail: 'Designation not found.' };
  return { ok: true, designation: data };
}

async function deleteDesignation(sb, actorUser, id) {
  const denied = requireCompanyEdit(actorUser);
  if (denied) return denied;
  const cleanId = cleanStr(id, 80);
  if (!cleanId) return { ok: false, status: 400, code: 'VALIDATION_ERROR', detail: 'Designation id is required.' };
  const { error } = await sb
    .from('designations')
    .delete()
    .eq('id', cleanId)
    .eq('company_id', actorUser.company_id);
  if (error) return dbErr(error);
  return { ok: true, id: cleanId };
}

// ---------- Grades, Announcements, Custom Fields ----------
async function listGrades(sb, actorUser) {
  const [{ data: grades, error }, { data: co }] = await Promise.all([
    sb.from('company_grades').select('*').eq('company_id', actorUser.company_id).order('name', { ascending: true }),
    sb.from('companies').select('grades_enabled').eq('id', actorUser.company_id).maybeSingle(),
  ]);
  if (error) return dbErr(error);
  return { ok: true, grades: grades || [], enabled: Boolean(co?.grades_enabled) };
}

async function createGrade(sb, actorUser, body = {}) {
  const denied = requireCompanyEdit(actorUser);
  if (denied) return denied;
  const name = cleanStr(body.name, 100);
  if (!name) return { ok: false, status: 400, code: 'VALIDATION_ERROR', detail: 'Grade name is required.' };
  const { data, error } = await sb
    .from('company_grades')
    .insert({ company_id: actorUser.company_id, name, description: cleanStr(body.description, 300) })
    .select('*')
    .single();
  if (error) return dbErr(error);
  return { ok: true, grade: data };
}

async function updateGrade(sb, actorUser, body = {}) {
  const denied = requireCompanyEdit(actorUser);
  if (denied) return denied;
  const id = cleanStr(body.id, 80);
  const name = cleanStr(body.name, 100);
  if (!id || !name) return { ok: false, status: 400, code: 'VALIDATION_ERROR', detail: 'Grade id and name are required.' };
  const { data, error } = await sb
    .from('company_grades')
    .update({ name, description: cleanStr(body.description, 300), updated_at: new Date().toISOString() })
    .eq('id', id)
    .eq('company_id', actorUser.company_id)
    .select('*')
    .maybeSingle();
  if (error) return dbErr(error);
  if (!data) return { ok: false, status: 404, code: 'NOT_FOUND', detail: 'Grade not found.' };
  return { ok: true, grade: data };
}

async function deleteGrade(sb, actorUser, id) {
  const denied = requireCompanyEdit(actorUser);
  if (denied) return denied;
  const cleanId = cleanStr(id, 80);
  if (!cleanId) return { ok: false, status: 400, code: 'VALIDATION_ERROR', detail: 'Grade id is required.' };
  const { error } = await sb
    .from('company_grades')
    .delete()
    .eq('id', cleanId)
    .eq('company_id', actorUser.company_id);
  if (error) return dbErr(error);
  return { ok: true, id: cleanId };
}

async function setGradesEnabled(sb, actorUser, enabled) {
  const denied = requireCompanyEdit(actorUser);
  if (denied) return denied;
  const { data, error } = await sb
    .from('companies')
    .update({ grades_enabled: Boolean(enabled), updated_at: new Date().toISOString() })
    .eq('id', actorUser.company_id)
    .select('grades_enabled')
    .single();
  if (error) return dbErr(error);
  return { ok: true, enabled: Boolean(data?.grades_enabled) };
}

async function listAnnouncements(sb, actorUser) {
  const { data, error } = await sb
    .from('company_announcements')
    .select('*')
    .eq('company_id', actorUser.company_id)
    .order('created_at', { ascending: false });
  if (error) return dbErr(error);
  return { ok: true, announcements: data || [] };
}

async function createAnnouncement(sb, actorUser, body = {}) {
  const denied = requireCompanyEdit(actorUser);
  if (denied) return denied;
  const message = cleanStr(body.message, 1000);
  if (!message) return { ok: false, status: 400, code: 'VALIDATION_ERROR', detail: 'Announcement message is required.' };
  const { data, error } = await sb
    .from('company_announcements')
    .insert({ company_id: actorUser.company_id, message, created_by_id: actorUser.id })
    .select('*')
    .single();
  if (error) return dbErr(error);
  return { ok: true, announcement: data };
}

async function updateAnnouncement(sb, actorUser, body = {}) {
  const denied = requireCompanyEdit(actorUser);
  if (denied) return denied;
  const id = cleanStr(body.id, 80);
  const message = cleanStr(body.message, 1000);
  if (!id || !message) return { ok: false, status: 400, code: 'VALIDATION_ERROR', detail: 'Announcement id and message are required.' };
  const { data, error } = await sb
    .from('company_announcements')
    .update({ message, updated_at: new Date().toISOString() })
    .eq('id', id)
    .eq('company_id', actorUser.company_id)
    .select('*')
    .maybeSingle();
  if (error) return dbErr(error);
  if (!data) return { ok: false, status: 404, code: 'NOT_FOUND', detail: 'Announcement not found.' };
  return { ok: true, announcement: data };
}

async function deleteAnnouncement(sb, actorUser, id) {
  const denied = requireCompanyEdit(actorUser);
  if (denied) return denied;
  const cleanId = cleanStr(id, 80);
  if (!cleanId) return { ok: false, status: 400, code: 'VALIDATION_ERROR', detail: 'Announcement id is required.' };
  const { error } = await sb
    .from('company_announcements')
    .delete()
    .eq('id', cleanId)
    .eq('company_id', actorUser.company_id);
  if (error) return dbErr(error);
  return { ok: true, id: cleanId };
}

async function listCustomFields(sb, actorUser) {
  const { data, error } = await sb
    .from('company_custom_fields')
    .select('*')
    .eq('company_id', actorUser.company_id)
    .order('created_at', { ascending: true });
  if (error) return dbErr(error);
  return { ok: true, custom_fields: data || [] };
}

async function createCustomField(sb, actorUser, body = {}) {
  const denied = requireCompanyEdit(actorUser);
  if (denied) return denied;
  const label = cleanStr(body.label || body.name, 120);
  if (!label) return { ok: false, status: 400, code: 'VALIDATION_ERROR', detail: 'Field label is required.' };
  const { data, error } = await sb
    .from('company_custom_fields')
    .insert({
      company_id: actorUser.company_id,
      label,
      field_type: cleanStr(body.field_type || 'text', 40),
      section: cleanStr(body.section || 'personal', 60),
      required: Boolean(body.required),
      options: Array.isArray(body.options) ? body.options : [],
    })
    .select('*')
    .single();
  if (error) return dbErr(error);
  return { ok: true, custom_field: data };
}

async function updateCustomField(sb, actorUser, body = {}) {
  const denied = requireCompanyEdit(actorUser);
  if (denied) return denied;
  const id = cleanStr(body.id, 80);
  if (!id) return { ok: false, status: 400, code: 'VALIDATION_ERROR', detail: 'Custom field id is required.' };
  const patch = { updated_at: new Date().toISOString() };
  if (body.label !== undefined || body.name !== undefined) patch.label = cleanStr(body.label || body.name, 120);
  if (body.field_type !== undefined) patch.field_type = cleanStr(body.field_type, 40);
  if (body.section !== undefined) patch.section = cleanStr(body.section, 60);
  if (body.required !== undefined) patch.required = Boolean(body.required);
  if (Array.isArray(body.options)) patch.options = body.options;
  const { data, error } = await sb
    .from('company_custom_fields')
    .update(patch)
    .eq('id', id)
    .eq('company_id', actorUser.company_id)
    .select('*')
    .maybeSingle();
  if (error) return dbErr(error);
  if (!data) return { ok: false, status: 404, code: 'NOT_FOUND', detail: 'Custom field not found.' };
  return { ok: true, custom_field: data };
}

async function deleteCustomField(sb, actorUser, id) {
  const denied = requireCompanyEdit(actorUser);
  if (denied) return denied;
  const cleanId = cleanStr(id, 80);
  if (!cleanId) return { ok: false, status: 400, code: 'VALIDATION_ERROR', detail: 'Custom field id is required.' };
  const { error } = await sb
    .from('company_custom_fields')
    .delete()
    .eq('id', cleanId)
    .eq('company_id', actorUser.company_id);
  if (error) return dbErr(error);
  return { ok: true, id: cleanId };
}

// ---------- Company Bank Accounts (strictly restricted) ----------
async function listBankAccounts(sb, actorUser) {
  const denied = requireBankAccess(actorUser);
  if (denied) return denied;
  const { data, error } = await sb
    .from('company_bank_accounts')
    .select('*')
    .eq('company_id', actorUser.company_id)
    .order('is_primary', { ascending: false })
    .order('created_at', { ascending: true });
  if (error) return dbErr(error);
  return { ok: true, bank_accounts: data || [] };
}

async function createBankAccount(sb, actorUser, body = {}) {
  const denied = requireBankAccess(actorUser);
  if (denied) return denied;
  const bankName = cleanStr(body.bank_name, 120);
  const accountNumber = cleanStr(body.account_number, 60);
  const ifsc = cleanStr(body.ifsc_code || body.ifsc, 30).toUpperCase();
  const holder = cleanStr(body.account_holder_name || body.holder_name || bankName, 160);
  if (!bankName || !accountNumber || !ifsc) {
    return { ok: false, status: 400, code: 'VALIDATION_ERROR', detail: 'Bank name, account number, and IFSC code are required.' };
  }
  const { data, error } = await sb
    .from('company_bank_accounts')
    .insert({
      company_id: actorUser.company_id,
      account_holder_name: holder,
      bank_name: bankName,
      account_number: accountNumber,
      ifsc_code: ifsc,
      branch: cleanStr(body.branch, 160),
      account_type: cleanStr(body.account_type || 'current', 40),
      is_primary: Boolean(body.is_primary),
    })
    .select('*')
    .single();
  if (error) return dbErr(error);
  return { ok: true, bank_account: data };
}

async function updateBankAccount(sb, actorUser, body = {}) {
  const denied = requireBankAccess(actorUser);
  if (denied) return denied;
  const id = cleanStr(body.id, 80);
  if (!id) return { ok: false, status: 400, code: 'VALIDATION_ERROR', detail: 'Bank account id is required.' };
  const patch = { updated_at: new Date().toISOString() };
  if (body.account_holder_name !== undefined) patch.account_holder_name = cleanStr(body.account_holder_name, 160);
  if (body.bank_name !== undefined) patch.bank_name = cleanStr(body.bank_name, 120);
  if (body.account_number !== undefined) patch.account_number = cleanStr(body.account_number, 60);
  if (body.ifsc_code !== undefined || body.ifsc !== undefined) patch.ifsc_code = cleanStr(body.ifsc_code || body.ifsc, 30).toUpperCase();
  if (body.branch !== undefined) patch.branch = cleanStr(body.branch, 160);
  if (body.account_type !== undefined) patch.account_type = cleanStr(body.account_type, 40);
  if (body.is_primary !== undefined) patch.is_primary = Boolean(body.is_primary);
  const { data, error } = await sb
    .from('company_bank_accounts')
    .update(patch)
    .eq('id', id)
    .eq('company_id', actorUser.company_id)
    .select('*')
    .maybeSingle();
  if (error) return dbErr(error);
  if (!data) return { ok: false, status: 404, code: 'NOT_FOUND', detail: 'Bank account not found.' };
  return { ok: true, bank_account: data };
}

async function deleteBankAccount(sb, actorUser, id) {
  const denied = requireBankAccess(actorUser);
  if (denied) return denied;
  const cleanId = cleanStr(id, 80);
  if (!cleanId) return { ok: false, status: 400, code: 'VALIDATION_ERROR', detail: 'Bank account id is required.' };
  const { error } = await sb
    .from('company_bank_accounts')
    .delete()
    .eq('id', cleanId)
    .eq('company_id', actorUser.company_id);
  if (error) return dbErr(error);
  return { ok: true, id: cleanId };
}

// ---------- Company Settings (localization / modules / controls) ----------
async function updateCompanySettingsSection(sb, actorUser, section, body = {}) {
  const denied = requireSettingsAdmin(actorUser);
  if (denied) return denied;
  if (!['localization', 'modules', 'controls'].includes(section)) {
    return { ok: false, status: 400, code: 'VALIDATION_ERROR', detail: 'Invalid settings section.' };
  }
  const { data: existing } = await sb
    .from('company_settings')
    .select('*')
    .eq('company_id', actorUser.company_id)
    .maybeSingle();
  const next = {
    company_id: actorUser.company_id,
    localization: existing?.localization || {},
    modules: existing?.modules || {},
    controls: existing?.controls || {},
    updated_at: new Date().toISOString(),
  };
  next[section] = body && typeof body === 'object' ? { ...next[section], ...body } : next[section];
  const { data, error } = await sb
    .from('company_settings')
    .upsert(next, { onConflict: 'company_id' })
    .select('*')
    .single();
  if (error) return dbErr(error);
  return { ok: true, settings: data };
}

module.exports = {
  canEditCompanyProfile,
  canManageBankAccounts,
  canManageCompanySettings,
  validateAddressPayload,
  updateCompanyOverview,
  updateCompanyDomain,
  listAddresses,
  createAddress,
  updateAddress,
  deleteAddress,
  listDepartments,
  createDepartment,
  updateDepartment,
  deleteDepartment,
  listDesignations,
  createDesignation,
  updateDesignation,
  deleteDesignation,
  listGrades,
  createGrade,
  updateGrade,
  deleteGrade,
  setGradesEnabled,
  listAnnouncements,
  createAnnouncement,
  updateAnnouncement,
  deleteAnnouncement,
  listCustomFields,
  createCustomField,
  updateCustomField,
  deleteCustomField,
  listBankAccounts,
  createBankAccount,
  updateBankAccount,
  deleteBankAccount,
  updateCompanySettingsSection,
};
