'use strict';

const {
  createAnonSupabaseClient,
  createUserSupabaseClient,
  createServiceSupabaseClient,
} = require('./supabase-client');
const { loadCurrentEmployee } = require('./supabase-store');
const { FREE_FOREVER_PLAN_KEY, FREE_FOREVER_PLAN_NAME, FREE_FOREVER_ENABLED_FEATURES } = require('./subscription-service');

// Temporarily skip mobile SMS OTP during development/testing.
// Email OTP verification is enforced on signup via lib/email-otp-service.js.
const OTP_VERIFICATION_ENABLED = false;
const EMAIL_OTP_VERIFICATION_ENABLED = true;

const ALLOWED_TEAM_SIZES = new Set([
  '1-10',
  '11-20',
  '21-50',
  '51-100',
  '101-200',
  '201-500',
  '500+',
]);

const ALLOWED_COUNTRY_CODES = new Set([
  '+91', '+1', '+44', '+971', '+65', '+61', '+49', '+33', '+81', '+60', '+966', '+974', '+27', '+64', '+353', '+31',
]);

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

function validatePassword(pw) {
  const s = String(pw || '');
  const checks = {
    minLength: s.length >= 8,
    hasUppercase: /[A-Z]/.test(s),
    hasNumber: /[0-9]/.test(s),
  };
  return {
    ok: checks.minLength && checks.hasUppercase && checks.hasNumber,
    checks,
  };
}

function validateRegistrationPayload(body = {}) {
  const firstName = String(body.first_name || '').trim();
  const lastName = String(body.last_name || '').trim();
  const email = String(body.email || body.official_email || '').trim().toLowerCase();
  const countryCode = String(body.country_code || '+91').trim();
  const phoneDigits = String(body.phone || body.mobile || '').replace(/\D/g, '');
  const password = String(body.password || '');
  const confirmPassword = String(body.confirm_password || '');
  const teamSize = String(body.team_size || '').trim().replace(/[–—]/g, '-');
  const companyName = String(body.company_name || '').trim().slice(0, 160);
  const consent = body.consent === true || body.consent === 'true';

  if (!firstName || firstName.length > 80) {
    return { ok: false, status: 400, code: 'VALIDATION_ERROR', detail: 'Please enter a valid first name.' };
  }
  if (!lastName || lastName.length > 80) {
    return { ok: false, status: 400, code: 'VALIDATION_ERROR', detail: 'Please enter a valid last name.' };
  }
  if (!EMAIL_RE.test(email)) {
    return { ok: false, status: 400, code: 'VALIDATION_ERROR', detail: 'Please enter a valid work email address.' };
  }
  if (!ALLOWED_COUNTRY_CODES.has(countryCode)) {
    return { ok: false, status: 400, code: 'VALIDATION_ERROR', detail: 'Please select a valid country code.' };
  }
  if (phoneDigits.length < 7 || phoneDigits.length > 15) {
    return { ok: false, status: 400, code: 'VALIDATION_ERROR', detail: 'Please enter a valid mobile number (7–15 digits).' };
  }
  const pwCheck = validatePassword(password);
  if (!pwCheck.ok) {
    return { ok: false, status: 400, code: 'WEAK_PASSWORD', detail: 'Password must be at least 8 characters and include at least 1 uppercase letter and 1 number.' };
  }
  if (password !== confirmPassword) {
    return { ok: false, status: 400, code: 'PASSWORD_MISMATCH', detail: 'Password and Confirm Password do not match.' };
  }
  if (!ALLOWED_TEAM_SIZES.has(teamSize)) {
    return { ok: false, status: 400, code: 'VALIDATION_ERROR', detail: 'Please select your team size.' };
  }
  if (!consent) {
    return { ok: false, status: 400, code: 'CONSENT_REQUIRED', detail: 'Please agree to KredFlow Technologies’ Terms & Conditions and Privacy Policy to continue.' };
  }

  return {
    ok: true,
    data: {
      first_name: firstName,
      last_name: lastName,
      email,
      country_code: countryCode,
      phone: phoneDigits,
      password,
      team_size: teamSize,
      company_name: companyName || `${firstName} ${lastName}'s Company`,
      consent: true,
      // Explicitly false while OTP is temporarily skipped
      otp_required: OTP_VERIFICATION_ENABLED,
      phone_verified: false,
    },
  };
}

async function provisionCompanyFromUserMetadata(userClient, authUser, fallback = null) {
  const meta = authUser?.user_metadata || {};
  const payload = {
    p_first_name: fallback?.first_name || meta.first_name || '',
    p_last_name: fallback?.last_name || meta.last_name || '',
    p_email: fallback?.email || authUser?.email || '',
    p_country_code: fallback?.country_code || meta.country_code || '+91',
    p_phone: fallback?.phone || meta.phone || '',
    p_team_size: fallback?.team_size || meta.team_size || '1-10',
    p_company_name: fallback?.company_name || meta.company_name || null,
  };

  if (!payload.p_first_name || !payload.p_last_name || !payload.p_phone || !payload.p_email) {
    return {
      ok: false,
      status: 403,
      code: 'EMPLOYEE_NOT_LINKED',
      detail: 'Authenticated Supabase user is not linked to any employee record in public.employees.',
    };
  }

  const { data: rpcRes, error: rpcErr } = await userClient.rpc('register_company_and_ceo', payload);
  if (rpcErr) {
    if (rpcErr.code === '42883' || /register_company_and_ceo/i.test(rpcErr.message || '')) {
      return {
        ok: false,
        status: 503,
        code: 'MIGRATION_0007_REQUIRED',
        detail: 'Company registration database setup is not ready yet. Run migration 202612210007_company_registration_and_free_plan.sql in Supabase SQL Editor and retry.',
      };
    }
    if (rpcErr.code === '23505' || /ACCOUNT_ALREADY_REGISTERED/i.test(rpcErr.message || '')) {
      return {
        ok: false,
        status: 409,
        code: 'ACCOUNT_ALREADY_REGISTERED',
        detail: 'An account with this email is already registered. Please sign in instead.',
      };
    }
    return {
      ok: false,
      status: rpcErr.code === '42501' ? 403 : 400,
      code: rpcErr.code || 'REGISTRATION_RPC_FAILED',
      detail: rpcErr.message || 'Could not create company and CEO profile.',
    };
  }
  return { ok: true, provisioned: rpcRes };
}

async function checkEmailAlreadyRegistered(email) {
  const cleanEmail = String(email || '').trim().toLowerCase();
  if (!cleanEmail) return { checked: false, exists: false };

  const service = createServiceSupabaseClient();
  if (!service) return { checked: false, exists: false };

  try {
    const { data: empRow, error: empErr } = await service
      .from('employees')
      .select('id')
      .ilike('official_email', cleanEmail)
      .limit(1)
      .maybeSingle();
    if (!empErr && empRow && empRow.id) {
      return { checked: true, exists: true };
    }
  } catch {
    // Continue to auth check
  }

  try {
    let page = 1;
    const perPage = 200;
    while (page <= 10) {
      const { data, error } = await service.auth.admin.listUsers({ page, perPage });
      if (error || !data || !Array.isArray(data.users)) break;
      if (data.users.some((u) => String(u.email || '').trim().toLowerCase() === cleanEmail)) {
        return { checked: true, exists: true };
      }
      if (data.users.length < perPage) break;
      page += 1;
    }
    return { checked: true, exists: false };
  } catch {
    return { checked: false, exists: false };
  }
}

async function registerCompanyAccount(rawBody = {}, options = {}) {
  const emailVerifiedByOtp = options.emailVerifiedByOtp === true;
  const normalizedBody = emailVerifiedByOtp && !rawBody.confirm_password
    ? { ...rawBody, confirm_password: rawBody.password }
    : rawBody;
  const validated = validateRegistrationPayload(normalizedBody);
  if (!validated.ok) return validated;
  const d = validated.data;

  // Enforce Email OTP verification when requested
  if (EMAIL_OTP_VERIFICATION_ENABLED && options.requireEmailOtp !== false && !emailVerifiedByOtp) {
    return {
      ok: false,
      status: 400,
      code: 'EMAIL_OTP_REQUIRED',
      detail: 'Email OTP verification is required to create your account.',
    };
  }

  // Placeholder guard for future mobile SMS OTP step
  if (OTP_VERIFICATION_ENABLED && !rawBody.otp_verified_token) {
    return { ok: false, status: 400, code: 'OTP_REQUIRED', detail: 'Mobile OTP verification is required.' };
  }

  const anon = createAnonSupabaseClient();
  if (!anon) {
    return {
      ok: false,
      status: 503,
      code: 'SUPABASE_NOT_CONFIGURED',
      detail: 'Supabase is not configured. Set SUPABASE_URL and SUPABASE_PUBLISHABLE_KEY before registering companies.',
    };
  }

  const userMetadata = {
    pending_company_registration: true,
    first_name: d.first_name,
    last_name: d.last_name,
    country_code: d.country_code,
    phone: d.phone,
    phone_verified: false,
    email_verified_by_otp: emailVerifiedByOtp,
    team_size: d.team_size,
    company_name: d.company_name,
    plan_key: FREE_FOREVER_PLAN_KEY,
  };

  let signUpData = null;

  // When email was already verified via our Gmail OTP and the service key is configured,
  // confirm the email immediately on creation so the user lands straight in their dashboard.
  const service = emailVerifiedByOtp ? createServiceSupabaseClient() : null;
  if (service) {
    const { data: created, error: createErr } = await service.auth.admin.createUser({
      email: d.email,
      password: d.password,
      email_confirm: true,
      user_metadata: userMetadata,
    });
    if (createErr) {
      const msg = createErr.message || 'Could not create account.';
      const isDup = /already registered|already exists|duplicate/i.test(msg);
      return {
        ok: false,
        status: isDup ? 409 : 400,
        code: isDup ? 'DUPLICATE_EMAIL' : 'AUTH_SIGNUP_FAILED',
        detail: isDup
          ? 'An account with this work email already exists. Please sign in instead.'
          : msg,
      };
    }

    const { data: signedIn, error: signInErr } = await anon.auth.signInWithPassword({
      email: d.email,
      password: d.password,
    });
    if (signInErr || !signedIn?.session?.access_token) {
      return {
        ok: false,
        status: 500,
        code: 'POST_SIGNUP_LOGIN_FAILED',
        detail: 'Account created, but could not start your session automatically. Please sign in with your email and password.',
      };
    }
    signUpData = {
      user: created?.user || signedIn.user,
      session: signedIn.session,
    };
  } else {
    const { data: rawSignUp, error: signUpErr } = await anon.auth.signUp({
      email: d.email,
      password: d.password,
      options: { data: userMetadata },
    });

    if (signUpErr) {
      const msg = signUpErr.message || 'Could not create account.';
      const isDup = /already registered|already exists/i.test(msg);
      return {
        ok: false,
        status: isDup ? 409 : 400,
        code: isDup ? 'DUPLICATE_EMAIL' : 'AUTH_SIGNUP_FAILED',
        detail: isDup
          ? 'An account with this work email already exists. Please sign in instead.'
          : msg,
      };
    }

    // Supabase obfuscates duplicate emails when confirm-email is enabled by returning identities: []
    if (Array.isArray(rawSignUp?.user?.identities) && rawSignUp.user.identities.length === 0) {
      return {
        ok: false,
        status: 409,
        code: 'DUPLICATE_EMAIL',
        detail: 'An account with this work email already exists. Please sign in instead.',
      };
    }
    signUpData = rawSignUp;
  }

  // Case A: Email confirmation is enabled in Supabase and no service key is set (NEVER fake a session!)
  if (!signUpData?.session?.access_token) {
    return {
      ok: true,
      requiresEmailConfirmation: true,
      email: d.email,
      phone_verified: false,
      email_verified: emailVerifiedByOtp,
      plan: {
        plan_key: FREE_FOREVER_PLAN_KEY,
        plan_name: FREE_FOREVER_PLAN_NAME,
        price_monthly: 0,
        status: 'pending_email_confirmation',
        is_free_forever: true,
        enabled_features: [...FREE_FOREVER_ENABLED_FEATURES],
      },
      message: 'Your email OTP was verified and your account has been created! Please also confirm the Supabase authentication link sent to your inbox to finish signing in (or configure SUPABASE_SERVICE_ROLE_KEY on the server for instant redirect).',
    };
  }

  // Case B: Live session issued immediately -> atomically create Company + CEO + Free Forever subscription
  const accessToken = signUpData.session.access_token;
  const userClient = createUserSupabaseClient(accessToken);
  const prov = await provisionCompanyFromUserMetadata(userClient, signUpData.user, d);
  if (!prov.ok) {
    return prov;
  }

  const loaded = await loadCurrentEmployee(userClient, signUpData.user.id);
  if (!loaded.ok) return loaded;

  return {
    ok: true,
    requiresEmailConfirmation: false,
    token: accessToken,
    refreshToken: signUpData.session.refresh_token,
    user: loaded.user,
    company: {
      id: prov.provisioned?.company_id || loaded.user.company_id,
      name: d.company_name,
      team_size: d.team_size,
      max_employees: Number(prov.provisioned?.max_employees) > 0 ? Number(prov.provisioned.max_employees) : 6,
      country_code: d.country_code,
      phone_verified: false,
      email_verified: emailVerifiedByOtp,
    },
    subscription: {
      id: prov.provisioned?.subscription_id || null,
      plan_key: FREE_FOREVER_PLAN_KEY,
      plan_name: FREE_FOREVER_PLAN_NAME,
      price_monthly: 0,
      currency: 'INR',
      status: 'active',
      is_free_forever: true,
      max_employees: Number(prov.provisioned?.max_employees) > 0 ? Number(prov.provisioned.max_employees) : 6,
      ends_on: null,
      enabled_features: [...FREE_FOREVER_ENABLED_FEATURES],
    },
  };
}

module.exports = {
  OTP_VERIFICATION_ENABLED,
  EMAIL_OTP_VERIFICATION_ENABLED,
  ALLOWED_TEAM_SIZES,
  ALLOWED_COUNTRY_CODES,
  validatePassword,
  validateRegistrationPayload,
  checkEmailAlreadyRegistered,
  provisionCompanyFromUserMetadata,
  registerCompanyAccount,
};
