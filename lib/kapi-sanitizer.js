'use strict';

const fs = require('fs');
const path = require('path');

const REF_PRIMARY = path.join(__dirname, '..', 'reference', 'app.ai.kredily.com', 'app.ai.kredily.com');
const REF_CEO = path.join(__dirname, '..', 'reference', 'ceo-dashboard', 'app.ai.kredily.com');
const REF_MGR = path.join(__dirname, '..', 'reference', 'manager-employee', 'app.ai.kredily.com');
const REF_SECONDARY = path.join(__dirname, '..', 'reference', 'dashboard-of-kd', 'app.ai.kredily.com');

const CEO_PREFERRED_PATHS = new Set([
  'kapi/v1/company/dashboard/ceo',
  'kapi/v1/company/dashboard/employee',
]);

const MGR_PREFERRED_PATHS = new Set([
  'kapi/v1/company/dashboard/manager',
  'kapi/v1/attendance/attendanceLog/manager_team_members',
  'kapi/v1/leave/balances/me',
  'kapi/v1/company/directory/me',
]);

const SYNTHETIC_PEOPLE = [
  { full: 'Aarav Sharma', first: 'Aarav', last: 'Sharma' },
  { full: 'Meera Krishnan', first: 'Meera', last: 'Krishnan' },
  { full: 'Rohan Verma', first: 'Rohan', last: 'Verma' },
  { full: 'Ananya Iyer', first: 'Ananya', last: 'Iyer' },
  { full: 'Kabir Mehta', first: 'Kabir', last: 'Mehta' },
  { full: 'Sneha Reddy', first: 'Sneha', last: 'Reddy' },
  { full: 'Vikram Patel', first: 'Vikram', last: 'Patel' },
  { full: 'Devika Nair', first: 'Devika', last: 'Nair' },
  { full: 'Arjun Malhotra', first: 'Arjun', last: 'Malhotra' },
  { full: 'Pooja Deshmukh', first: 'Pooja', last: 'Deshmukh' },
  { full: 'Karan Joshi', first: 'Karan', last: 'Joshi' },
  { full: 'Diya Sengupta', first: 'Diya', last: 'Sengupta' },
  { full: 'Priya Nair', first: 'Priya', last: 'Nair' },
  { full: 'Rahul Menon', first: 'Rahul', last: 'Menon' },
  { full: 'Tanvi Kapoor', first: 'Tanvi', last: 'Kapoor' },
  { full: 'Varun Gupta', first: 'Varun', last: 'Gupta' },
  { full: 'Ishaan Bhatia', first: 'Ishaan', last: 'Bhatia' },
  { full: 'Riya Chatterjee', first: 'Riya', last: 'Chatterjee' },
  { full: 'Nikhil Bansal', first: 'Nikhil', last: 'Bansal' },
  { full: 'Shreya Bose', first: 'Shreya', last: 'Bose' },
  { full: 'Kunal Deshpande', first: 'Kunal', last: 'Deshpande' },
  { full: 'Neha Kulkarni', first: 'Neha', last: 'Kulkarni' },
  { full: 'Siddharth Rao', first: 'Siddharth', last: 'Rao' },
  { full: 'Aditi Rao', first: 'Aditi', last: 'Rao' },
];

// In-memory only consistent mapping (never persisted to disk or exposed under /public)
const personMap = new Map();
const firstNameMap = new Map();
const lastNameMap = new Map();
const companyTextMap = new Map(); // real company/domain string -> synthetic
const emailMap = new Map();
const phoneMap = new Map();
let personIdx = 0;

function syntheticPersonFor(raw) {
  const key = String(raw || '').trim().toLowerCase();
  if (!key) return null;
  if (personMap.has(key)) return personMap.get(key);
  const picked = SYNTHETIC_PEOPLE[personIdx % SYNTHETIC_PEOPLE.length];
  personIdx += 1;
  personMap.set(key, picked);
  return picked;
}

function syntheticNameFor(raw) {
  const p = syntheticPersonFor(raw);
  return p ? p.full : '';
}

function syntheticFirstFor(raw) {
  const key = String(raw || '').trim().toLowerCase();
  if (!key) return '';
  if (firstNameMap.has(key)) return firstNameMap.get(key);
  const p = syntheticPersonFor(key);
  firstNameMap.set(key, p.first);
  return p.first;
}

function syntheticLastFor(raw) {
  const key = String(raw || '').trim().toLowerCase();
  if (!key) return '';
  if (lastNameMap.has(key)) return lastNameMap.get(key);
  const picked = SYNTHETIC_PEOPLE[(lastNameMap.size + 1) % SYNTHETIC_PEOPLE.length].last;
  lastNameMap.set(key, picked);
  return picked;
}

function syntheticEmailFor(raw) {
  const key = String(raw || '').trim().toLowerCase();
  if (!key) return '';
  if (emailMap.has(key)) return emailMap.get(key);
  const idx = emailMap.size + 1;
  const val = `user${idx}@acme-demo.local`;
  emailMap.set(key, val);
  return val;
}

function syntheticPhoneFor(raw) {
  const key = String(raw || '').trim();
  if (!key) return '';
  if (phoneMap.has(key)) return phoneMap.get(key);
  const num = String(10000 + phoneMap.size).padStart(5, '0');
  const val = `+91 90000 ${num}`;
  phoneMap.set(key, val);
  return val;
}

const PERSON_NAME_KEYS = new Set([
  'employee_name', 'full_name', 'emp_full_name', 'display_name_person',
  'candidate_name', 'manager_name', 'reporting_manager', 'approver_name',
  'owner_name', 'created_by_name', 'updated_by_name', 'author_name',
  'contact_person', 'director_name', 'auditor_name', 'secretary_name',
  'emp_name', 'requester_name', 'signatory_name', 'hr_name',
  'reviewer_name', 'nominator_name', 'recipient_name', 'sender_name',
]);

const FIRST_NAME_KEYS = new Set([
  'first_name', 'employee_first_name', 'employee__first_name', 'emp_first_name',
]);

const LAST_NAME_KEYS = new Set([
  'last_name', 'employee_last_name', 'employee__last_name', 'emp_last_name',
]);

const MIDDLE_NAME_KEYS = new Set([
  'middle_name', 'employee_middle_name', 'employee__middle_name', 'emp_middle_name',
]);

const MEDIA_KEY_RE = /(?:^|_)(logo|avatar|photo|image|pic|picture|selfie|thumbnail|signature_url|profile_pic|profile_photo)(?:_|$)/i;
const SELFIE_DATA_KEYS = new Set([
  'clock_in_selfie_data', 'clock_out_selfie_data', 'selfie_data', 'in_selfie', 'out_selfie',
]);

const COMPANY_KEYS = new Set([
  'company_name', 'legal_name', 'org_name', 'organization_name', 'trade_name',
]);

const DOMAIN_KEYS = new Set(['company_domain', 'domain', 'subdomain', 'website']);
const ID_DOC_KEYS = {
  pan: 'AABCA0000D',
  pan_number: 'AABCA0000D',
  gstin: '29AABCA0000D1Z5',
  gst_number: '29AABCA0000D1Z5',
  cin: 'U72900KA2021PTC000001',
  tan: 'BLRA00000E',
  uan: '100000000000',
  pf_number: 'BG/BNG/0000000/000',
  esic_number: '00000000000000000',
  aadhaar: 'XXXX-XXXX-0000',
  aadhar: 'XXXX-XXXX-0000',
  account_number: 'XXXX-XXXX-1234',
  bank_account_number: 'XXXX-XXXX-1234',
  ifsc: 'DEMO0000001',
  ifsc_code: 'DEMO0000001',
};

const ADDRESS_KEYS = new Set([
  'address', 'address_line1', 'address_line2', 'street', 'registered_address',
  'permanent_address', 'current_address', 'office_address',
]);

const PARENT_PERSON_CONTAINERS = new Set([
  'present_list', 'absent_list', 'leave_list', 'late_list', 'birthdays',
  'anniversaries', 'celebrations', 'employees', 'results', 'members',
  'approvers', 'admins', 'candidates', 'learners', 'directors', 'auditors',
  'secretaries', 'team', 'managers', 'people', 'nodes', 'custodians',
  'overlooked', 'top_recognized', 'top_recognizers', 'new_joiners',
  'org', 'user', 'me', 'employee', 'manager', 'profile', 'sample', 'data',
]);

const NON_PERSON_DATA_VALUES = new Set([
  'active', 'inactive', 'pending', 'approved', 'rejected', 'completed',
  'draft', 'open', 'closed', 'present', 'absent', 'leave', 'holiday',
  'weekend', 'late', 'half day', 'full day', 'male', 'female', 'other',
  'human resources', 'management', 'engineering', 'sales', 'finance',
  'operations', 'marketing', 'design', 'product', 'unassigned', 'all',
  'india', 'bengaluru', 'bangalore', 'mumbai', 'delhi', 'hyderabad',
  'chennai', 'pune', 'kolkata', 'gurgaon', 'noida',
]);

function looksLikeEmail(v) {
  return typeof v === 'string' && /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v.trim());
}

function looksLikeS3OrPrivateUrl(v) {
  return typeof v === 'string' && /(kredily-companies-media|s3[-.][a-z0-9-]+\.amazonaws\.com)/i.test(v);
}

function looksLikeDate(v) {
  return typeof v === 'string' && /^\d{4}[-/]\d{2}[-/]\d{2}(?:[T\s].*)?$/.test(v.trim());
}

function looksLikePhone(v) {
  if (typeof v !== 'string') return false;
  const s = v.trim();
  if (looksLikeDate(s) || /^\d{2}[-/]\d{2}[-/]\d{4}$/.test(s)) return false;
  return /^\+?\d[\d\s\-]{8,15}$/.test(s);
}

function parseLooseJson(raw) {
  try {
    return JSON.parse(raw);
  } catch {
    return JSON.parse(raw.replace(/[\u0000-\u0019]/g, ' '));
  }
}

function readSafeFile(relPath) {
  const safeRel = path.normalize(relPath).replace(/^(\.\.(\/|\\|$))+/, '').replace(/^\/+|\/+$/g, '');
  const roots = CEO_PREFERRED_PATHS.has(safeRel)
    ? [REF_CEO, REF_MGR, REF_PRIMARY, REF_SECONDARY]
    : MGR_PREFERRED_PATHS.has(safeRel)
      ? [REF_MGR, REF_CEO, REF_PRIMARY, REF_SECONDARY]
      : [REF_PRIMARY, REF_MGR, REF_CEO, REF_SECONDARY];
  for (const root of roots) {
    const candidate = path.join(root, safeRel, 'index.html');
    if (candidate.startsWith(root) && fs.existsSync(candidate)) {
      return candidate;
    }
    const direct = path.join(root, safeRel);
    if (direct.startsWith(root) && fs.existsSync(direct) && fs.statSync(direct).isFile()) {
      return direct;
    }
  }
  return null;
}

// Pass 1: Build an in-memory blocklist of ALL real person names, company names, & domains
// from the authoritative directory/bootstrap/profile captures so free-text strings are scrubbed too.
let blocklistRegex = null;
const blocklistReplacements = new Map(); // lower -> synthetic

function escapeRe(s) {
  return s.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
}

function registerRealPerson(rawName) {
  const cleaned = String(rawName || '').trim().replace(/\s+/g, ' ');
  if (cleaned.length < 3) return;
  const lc = cleaned.toLowerCase();
  if (NON_PERSON_DATA_VALUES.has(lc)) return;
  if (/^acme\b/i.test(cleaned)) return;
  const syn = syntheticPersonFor(cleaned);
  if (!blocklistReplacements.has(lc)) {
    blocklistReplacements.set(lc, syn.full);
  }
  // Also register individual tokens >= 4 chars (skip common generic words)
  const parts = cleaned.split(' ').filter((p) => p.length >= 4);
  if (parts.length >= 2) {
    parts.forEach((p, idx) => {
      const pl = p.toLowerCase();
      if (NON_PERSON_DATA_VALUES.has(pl)) return;
      if (!blocklistReplacements.has(pl)) {
        blocklistReplacements.set(pl, idx === 0 ? syn.first : syn.last);
      }
    });
  }
}

function registerRealCompany(raw, replacement) {
  const cleaned = String(raw || '').trim();
  if (cleaned.length < 4) return;
  const lc = cleaned.toLowerCase();
  if (lc === 'kredily' || lc.startsWith('acme')) return;
  companyTextMap.set(lc, replacement);
  if (!blocklistReplacements.has(lc)) {
    blocklistReplacements.set(lc, replacement);
  }
}

function harvestEntityNames(obj, key = '', parentKey = '') {
  if (!obj) return;
  if (typeof obj === 'string') {
    const lk = key.toLowerCase();
    const lpk = parentKey.toLowerCase();
    if (COMPANY_KEYS.has(lk)) registerRealCompany(obj, 'Acme Technologies Pvt Ltd');
    else if (DOMAIN_KEYS.has(lk)) registerRealCompany(obj, 'acme-demo.local');
    else if (PERSON_NAME_KEYS.has(lk)) registerRealPerson(obj);
    else if (FIRST_NAME_KEYS.has(lk)) {
      const clean = obj.trim();
      if (clean.length >= 3 && !NON_PERSON_DATA_VALUES.has(clean.toLowerCase())) {
        const synFirst = syntheticFirstFor(clean);
        if (!blocklistReplacements.has(clean.toLowerCase())) {
          blocklistReplacements.set(clean.toLowerCase(), synFirst);
        }
      }
    } else if (LAST_NAME_KEYS.has(lk)) {
      const clean = obj.trim();
      if (clean.length >= 3 && !NON_PERSON_DATA_VALUES.has(clean.toLowerCase())) {
        const synLast = syntheticLastFor(clean);
        if (!blocklistReplacements.has(clean.toLowerCase())) {
          blocklistReplacements.set(clean.toLowerCase(), synLast);
        }
      }
    } else if (
      (lk === 'name' || lk === 'label' || lk === 'sample') &&
      ['employees', 'managers', 'people', 'nodes', 'celebrations', 'custodians', 'overlooked', 'birthdays', 'anniversaries', 'sample', 'top_recognized', 'top_recognizers'].includes(lpk)
    ) {
      registerRealPerson(obj);
    }
    return;
  }
  if (Array.isArray(obj)) {
    obj.forEach((item) => harvestEntityNames(item, key, key));
    return;
  }
  if (typeof obj === 'object') {
    for (const [k, v] of Object.entries(obj)) {
      harvestEntityNames(v, k, key);
    }
  }
}

function initBlocklist() {
  if (blocklistRegex !== null) return;
  const seedEndpoints = [
    'api/me',
    'kapi/v1/company/dashboard/bootstrap',
    'kapi/v1/company/directory/bootstrap',
    'kapi/v1/company/directory/employees',
    'kapi/v1/company/directory/overview',
    'kapi/v1/company/directory/lifecycle',
    'kapi/v1/company/directory/managers',
    'kapi/v1/company/directory/org-chart',
    'kapi/v1/company/profile',
    'kapi/v1/peoplexp/social/celebrations',
    'kapi/v1/peoplexp/team',
    'kapi/v1/peoplexp/culture/analytics/coverage',
    'kapi/v1/expense/petty-cash/options',
    'kapi/v1/hiring/team/directory',
    'kapi/v1/attendance/attendanceLog/admin_attendance_page',
    'kapi/v1/company/profile/policy-signatures',
    'kapi/v1/payroll/core/advanced/pt',
    'kapi/v1/payroll/core/assign-structure',
  ];
  for (const ep of seedEndpoints) {
    const file = readSafeFile(ep);
    if (!file) continue;
    try {
      const parsed = parseLooseJson(fs.readFileSync(file, 'utf8'));
      harvestEntityNames(parsed, '', '');
    } catch {
      // Ignore unparseable seed files
    }
  }

  // Sort longest-first so full names match before single tokens
  const keys = [...blocklistReplacements.keys()].sort((a, b) => b.length - a.length);
  if (keys.length > 0) {
    blocklistRegex = new RegExp(`(?<![A-Za-z0-9])(${keys.map(escapeRe).join('|')})(?![A-Za-z0-9])`, 'gi');
  } else {
    blocklistRegex = false;
  }
}

function scrubFreeText(str) {
  if (!str || typeof str !== 'string') return str;
  initBlocklist();
  let out = str;
  if (looksLikeS3OrPrivateUrl(out)) return '';
  // Scrub embedded emails
  out = out.replace(/[A-Za-z0-9._%+-]+@[A-Za-z0-9.-]+\.[A-Za-z]{2,}/g, (m) => syntheticEmailFor(m));
  // Scrub any known real name/company/domain occurrences
  if (blocklistRegex) {
    out = out.replace(blocklistRegex, (m) => blocklistReplacements.get(m.toLowerCase()) || m);
  }
  return out;
}

function sanitizeStringByKey(key, val, parentKey) {
  if (!val) return val;
  const lk = String(key || '').toLowerCase();
  const lpk = String(parentKey || '').toLowerCase();

  if (MEDIA_KEY_RE.test(lk) || looksLikeS3OrPrivateUrl(val)) return '';
  if (COMPANY_KEYS.has(lk)) return 'Acme Technologies Pvt Ltd';
  if (DOMAIN_KEYS.has(lk)) return 'acme-demo.local';
  if (lk in ID_DOC_KEYS) return ID_DOC_KEYS[lk];
  if (ADDRESS_KEYS.has(lk)) return '100 Demo Tech Park, Indiranagar, Bengaluru 560038';
  if (lk.includes('email') || looksLikeEmail(val)) return syntheticEmailFor(val);
  const isDateOrIdKey = /(date|time|_at$|_id$|^id$|code|pin|zip|year|month|count|amount|salary|ctc|days)/i.test(lk);
  if (lk.includes('phone') || lk.includes('mobile') || lk === 'contact_number' || (!isDateOrIdKey && looksLikePhone(val))) {
    return syntheticPhoneFor(val);
  }
  if (MIDDLE_NAME_KEYS.has(lk)) return '';
  if (FIRST_NAME_KEYS.has(lk)) return syntheticFirstFor(val);
  if (LAST_NAME_KEYS.has(lk)) return syntheticLastFor(val);
  if (PERSON_NAME_KEYS.has(lk)) return syntheticNameFor(val);
  if (lk === 'author' || lk === 'created_by' || lk === 'updated_by') {
    return syntheticNameFor(val);
  }
  if (lk === 'sample' && lpk === 'sample') {
    return syntheticNameFor(val);
  }
  if (lk === 'label' && lpk === 'managers') {
    return syntheticNameFor(val);
  }
  if (lk === 'name' && PARENT_PERSON_CONTAINERS.has(lpk)) {
    if (lpk === 'org') return 'Acme Technologies Pvt Ltd';
    if (lpk === 'data' && NON_PERSON_DATA_VALUES.has(val.trim().toLowerCase())) return val;
    if (['employees', 'managers', 'people', 'nodes', 'celebrations', 'custodians', 'overlooked', 'birthdays', 'anniversaries', 'top_recognized', 'top_recognizers', 'new_joiners', 'team', 'present_list', 'absent_list', 'leave_list', 'late_list', 'approvers', 'admins', 'candidates', 'learners', 'directors', 'auditors', 'secretaries', 'user', 'me', 'employee', 'manager', 'profile'].includes(lpk)) {
      return syntheticNameFor(val);
    }
  }
  if (lk === 'title' && lpk === 'org') return 'Acme Technologies Pvt Ltd';
  return scrubFreeText(val);
}

function sanitizeValue(val, key = '', parentKey = '') {
  if (val === null || val === undefined) return val;
  if (typeof val === 'string') return sanitizeStringByKey(key, val, parentKey);
  if (typeof val !== 'object') return val;
  if (Array.isArray(val)) {
    // Preserve parentKey when iterating arrays of objects (e.g. managers[i].label)
    return val.map((item) => sanitizeValue(item, key, key));
  }
  const out = {};
  for (const [k, v] of Object.entries(val)) {
    if (SELFIE_DATA_KEYS.has(k.toLowerCase())) {
      out[k] = null;
      continue;
    }
    if (k.toLowerCase() === 'clock_in_details' || k.toLowerCase() === 'clock_out_details') {
      out[k] = v && typeof v === 'object' ? { ...v, address: '', selfie_url: '', photo: '' } : null;
      continue;
    }
    out[k] = sanitizeValue(v, k, key);
  }
  return out;
}

// Cache sanitized JSON responses by normalized request path (built lazily once)
const jsonCache = new Map();

function getSanitizedResponse(reqPath) {
  initBlocklist();
  const clean = reqPath.replace(/^\/+/, '').replace(/\/+$/, '');
  if (jsonCache.has(clean)) return jsonCache.get(clean);

  const file = readSafeFile(clean);
  if (!file) return null;

  const raw = fs.readFileSync(file, 'utf8');
  try {
    const parsed = parseLooseJson(raw);
    const sanitized = sanitizeValue(parsed, '', '');
    const result = { isJson: true, body: sanitized };
    jsonCache.set(clean, result);
    return result;
  } catch {
    const result = { isJson: false, body: scrubFreeText(raw) };
    jsonCache.set(clean, result);
    return result;
  }
}

module.exports = { getSanitizedResponse, sanitizeValue, REF_PRIMARY, REF_CEO, REF_MGR, REF_SECONDARY };
