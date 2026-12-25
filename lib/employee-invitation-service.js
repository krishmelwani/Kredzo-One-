'use strict';

const crypto = require('crypto');
const { escapeHtml, maskEmail } = require('./email-otp-service');
const { signCompanyLogoUrl } = require('./profile-photo');
const { validatePassword } = require('./registration-service');
const { getCompanySeatSummary, isSeatLimitError } = require('./employee-lifecycle-service');
const { normalizeAppOrigin } = require('./app-url');

const KREDFLOW_EMAIL_LOGO_URL =
  'https://pcnrpyqatlpyenwgemvc.supabase.co/storage/v1/object/public/email-assets/kredflow-logo.png';
const KREDFLOW_EMAIL_TAGLINE = 'Onboarding Se Exit Tak Sab Hua Aasaan';
const KREDFLOW_BRAND_FOOTER = 'Powered by KredFlow Technologies';
const KREDFLOW_COPYRIGHT = '© KredFlow Technologies. All rights reserved.';

const DEFAULT_INVITE_TTL_HOURS = Number(process.env.INVITE_TTL_HOURS) > 0
  ? Math.min(24 * 30, Number(process.env.INVITE_TTL_HOURS))
  : 168; // 7 days default
const EMAIL_LOGO_SIGNED_URL_EXPIRES_SEC = 60 * 60 * 24 * 7; // 7 days for email clients
const MAX_IMPORT_ROWS = 500;
const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
const UUID_RE = /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i;
const TOKEN_HEX_RE = /^[a-f0-9]{64}$/i;
const DATE_RE = /^\d{4}-\d{2}-\d{2}$/;

const SAMPLE_EMPLOYEE_IMPORT_CSV = [
  'first_name,middle_name,last_name,official_email,employee_id,phone_number,department,designation,work_location,date_of_join,employment_type,reporting_manager_email',
  'Rohan,,Sharma,rohan.sharma@example.com,EMP-1001,9876543210,Engineering,Software Engineer,Bengaluru,2026-01-15,Permanent,',
  'Ananya,K,Verma,ananya.verma@example.com,EMP-1002,9876543211,Operations,Operations Executive,Mumbai,2026-01-20,Permanent,rohan.sharma@example.com',
].join('\r\n') + '\r\n';

const INVITE_FEATURE_BULLETS = [
  'Mark attendance and view your attendance history',
  'View and download salary slips',
  'Apply for leaves and track leave balances',
  'Access company announcements and policies',
  'View your employee profile and work information',
  'Access available HR and employee self-service features',
];

function normalizeEmail(raw) {
  return String(raw || '').trim().toLowerCase();
}

function isValidEmail(raw) {
  const email = normalizeEmail(raw);
  return email.length > 0 && email.length <= 254 && EMAIL_RE.test(email);
}

function isUuid(raw) {
  return UUID_RE.test(String(raw || '').trim());
}

function isValidInvitationTokenFormat(raw) {
  return TOKEN_HEX_RE.test(String(raw || '').trim());
}

function generateInvitationToken() {
  return crypto.randomBytes(32).toString('hex');
}

function hashInvitationToken(rawToken) {
  return crypto.createHash('sha256').update(String(rawToken || '').trim().toLowerCase()).digest('hex');
}

function isMissingInvitationsTableError(error) {
  const code = String(error?.code || '');
  const msg = String(error?.message || '').toLowerCase();
  return (
    code === '42P01' ||
    code === 'PGRST205' ||
    (msg.includes('employee_invitations') && (msg.includes('does not exist') || msg.includes('schema cache')))
  );
}

function formatDisplayName(emp = {}) {
  const parts = [emp.first_name, emp.middle_name, emp.last_name]
    .map((p) => String(p || '').trim())
    .filter(Boolean);
  if (parts.length > 0) return parts.join(' ');
  const combined = String(emp.name || '').trim();
  if (combined) return combined;
  return 'Team Member';
}

function resolveCompanyDisplayName(companyRow = {}) {
  const candidates = [companyRow.brand_name, companyRow.name, companyRow.legal_name];
  for (const val of candidates) {
    const clean = String(val || '').trim();
    if (clean) return clean;
  }
  return 'Your Organization';
}

function isSafeHttpUrl(raw) {
  try {
    const parsed = new URL(String(raw || ''));
    return parsed.protocol === 'https:' || parsed.protocol === 'http:';
  } catch {
    return false;
  }
}

// normalizeAppOrigin is imported from ./app-url (centralized, never falls back to localhost in production).

async function fetchCompanyBranding(sb, companyId) {
  if (!sb || !companyId) {
    return {
      companyId: companyId || null,
      companyName: 'Your Organization',
      companyLogoUrl: null,
      logoType: 'square',
    };
  }
  const { data, error } = await sb
    .from('companies')
    .select('id, name, legal_name, brand_name, logo, logo_type')
    .eq('id', companyId)
    .maybeSingle();

  if (error || !data) {
    return {
      companyId,
      companyName: 'Your Organization',
      companyLogoUrl: null,
      logoType: 'square',
    };
  }

  let companyLogoUrl = null;
  if (data.logo) {
    try {
      const signed = await signCompanyLogoUrl(sb, data.logo, EMAIL_LOGO_SIGNED_URL_EXPIRES_SEC);
      if (signed && isSafeHttpUrl(signed)) {
        companyLogoUrl = signed;
      }
    } catch {
      companyLogoUrl = null;
    }
  }

  return {
    companyId: data.id,
    companyName: resolveCompanyDisplayName(data),
    companyLogoUrl,
    logoType: data.logo_type === 'rect' ? 'rect' : 'square',
  };
}

function buildEmployeeInvitationEmail({
  companyName,
  companyLogoUrl = null,
  employeeName,
  acceptUrl,
  expiresInDays = 7,
}) {
  const safeCompany = escapeHtml(companyName || 'Your Organization');
  const safeEmployee = escapeHtml(employeeName || 'Team Member');
  const safeAcceptUrl = isSafeHttpUrl(acceptUrl) ? escapeHtml(acceptUrl) : '#';
  const safeLogoUrl = companyLogoUrl && isSafeHttpUrl(companyLogoUrl) ? escapeHtml(companyLogoUrl) : null;
  const safeKredflowLogo = escapeHtml(KREDFLOW_EMAIL_LOGO_URL);
  const safeTagline = escapeHtml(KREDFLOW_EMAIL_TAGLINE);
  const safeFooter = escapeHtml(KREDFLOW_BRAND_FOOTER);
  const safeCopyright = escapeHtml(KREDFLOW_COPYRIGHT);
  const validDays = Number.isFinite(Number(expiresInDays)) && Number(expiresInDays) > 0
    ? Math.max(1, Math.round(Number(expiresInDays)))
    : 7;

  const subject = `You're Invited to Join ${String(companyName || 'Your Organization').replace(/[\r\n]+/g, ' ').trim()}`;

  const employerHeaderHtml = safeLogoUrl
    ? `<img src="${safeLogoUrl}" alt="${safeCompany}" style="max-height:56px;max-width:200px;height:auto;width:auto;display:block;margin:0 auto 10px;border:0;outline:none;text-decoration:none;object-fit:contain;" />
       <div style="font-family:Arial,Helvetica,sans-serif;font-size:15px;font-weight:700;color:#0F172A;letter-spacing:-0.01em;line-height:1.3;">${safeCompany}</div>`
    : `<div style="display:inline-block;padding:10px 18px;border-radius:10px;background-color:#EEF2FF;border:1px solid #C7D2FE;font-family:Arial,Helvetica,sans-serif;font-size:18px;font-weight:700;color:#092354;letter-spacing:-0.02em;line-height:1.2;">${safeCompany}</div>`;

  const bulletRowsHtml = INVITE_FEATURE_BULLETS.map(
    (item) => `
      <tr>
        <td width="20" valign="top" style="padding:0 8px 9px 0;font-family:Arial,Helvetica,sans-serif;font-size:14px;line-height:1.5;color:#1D4ED8;font-weight:700;">&#8226;</td>
        <td valign="top" style="padding:0 0 9px 0;font-family:Arial,Helvetica,sans-serif;font-size:14px;line-height:1.5;color:#334155;">${escapeHtml(item)}</td>
      </tr>`
  ).join('');

  const html = `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8" />
  <meta name="viewport" content="width=device-width,initial-scale=1.0" />
  <title>${escapeHtml(subject)}</title>
</head>
<body style="margin:0;padding:0;background-color:#F4F6FA;-webkit-font-smoothing:antialiased;">
  <table role="presentation" width="100%" cellspacing="0" cellpadding="0" border="0" style="width:100%;background-color:#F4F6FA;margin:0;padding:0;">
    <tr>
      <td align="center" style="padding:32px 16px;">
        <table role="presentation" width="600" cellspacing="0" cellpadding="0" border="0" style="width:100%;max-width:600px;background-color:#FFFFFF;border-radius:12px;border:1px solid #E2E8F0;overflow:hidden;">
          <!-- Top Accent Bar -->
          <tr>
            <td style="height:4px;background-color:#092354;font-size:0;line-height:0;">&nbsp;</td>
          </tr>

          <!-- Employer Branding Header -->
          <tr>
            <td align="center" style="padding:32px 32px 20px;border-bottom:1px solid #F1F5F9;">
              ${employerHeaderHtml}
            </td>
          </tr>

          <!-- Main Body -->
          <tr>
            <td style="padding:32px 32px 24px;font-family:Arial,Helvetica,sans-serif;color:#1E293B;">
              <h1 style="margin:0 0 18px;font-family:Arial,Helvetica,sans-serif;font-size:24px;font-weight:700;line-height:1.3;color:#0F172A;text-align:center;">
                You&#39;re Invited to Join ${safeCompany}
              </h1>

              <p style="margin:0 0 14px;font-family:Arial,Helvetica,sans-serif;font-size:15px;line-height:1.6;color:#334155;">
                Hello <strong style="color:#0F172A;">${safeEmployee}</strong>,
              </p>

              <p style="margin:0 0 14px;font-family:Arial,Helvetica,sans-serif;font-size:15px;line-height:1.6;color:#334155;">
                <strong style="color:#0F172A;">${safeCompany}</strong> has invited you to join its team on KredFlow.
              </p>

              <p style="margin:0 0 22px;font-family:Arial,Helvetica,sans-serif;font-size:15px;line-height:1.6;color:#334155;">
                Your employee account is ready to be set up. Accept your invitation to access your employee workspace and stay connected with your organization.
              </p>

              <!-- What You Can Do Box -->
              <table role="presentation" width="100%" cellspacing="0" cellpadding="0" border="0" style="width:100%;background-color:#F8FAFC;border:1px solid #E2E8F0;border-radius:10px;margin:0 0 26px;">
                <tr>
                  <td style="padding:18px 20px 10px;">
                    <div style="margin:0 0 12px;font-family:Arial,Helvetica,sans-serif;font-size:13px;font-weight:700;text-transform:uppercase;letter-spacing:0.04em;color:#092354;">
                      With your KredFlow workspace, you can
                    </div>
                    <table role="presentation" width="100%" cellspacing="0" cellpadding="0" border="0" style="width:100%;">
                      ${bulletRowsHtml}
                    </table>
                  </td>
                </tr>
              </table>

              <!-- Primary CTA Button -->
              <table role="presentation" width="100%" cellspacing="0" cellpadding="0" border="0" style="width:100%;margin:0 0 22px;">
                <tr>
                  <td align="center">
                    <!--[if mso]>
                    <v:roundrect xmlns:v="urn:schemas-microsoft-com:vml" href="${safeAcceptUrl}" style="height:48px;v-text-anchor:middle;width:230px;" arcsize="16%" stroke="f" fillcolor="#092354">
                      <w:anchorlock/>
                      <center style="color:#FFFFFF;font-family:Arial,Helvetica,sans-serif;font-size:15px;font-weight:bold;">Accept Invitation</center>
                    </v:roundrect>
                    <![endif]-->
                    <!--[if !mso]><!-- -->
                    <a href="${safeAcceptUrl}" target="_blank" rel="noopener noreferrer" style="display:inline-block;padding:14px 34px;background-color:#092354;color:#FFFFFF;font-family:Arial,Helvetica,sans-serif;font-size:15px;font-weight:700;line-height:1;text-decoration:none;border-radius:8px;mso-hide:all;">
                      Accept Invitation
                    </a>
                    <!--<![endif]-->
                  </td>
                </tr>
              </table>

              <p style="margin:0 0 12px;font-family:Arial,Helvetica,sans-serif;font-size:12.5px;line-height:1.55;color:#64748B;text-align:center;">
                This invitation link will expire in ${validDays} day${validDays === 1 ? '' : 's'} and can only be used once.
              </p>

              <p style="margin:0;font-family:Arial,Helvetica,sans-serif;font-size:12px;line-height:1.55;color:#94A3B8;text-align:center;word-break:break-all;">
                If the button does not work, copy and open this link in your browser:<br />
                <a href="${safeAcceptUrl}" target="_blank" rel="noopener noreferrer" style="color:#1D4ED8;text-decoration:underline;">${safeAcceptUrl}</a>
              </p>
            </td>
          </tr>

          <!-- KredFlow Branding Footer -->
          <tr>
            <td align="center" style="padding:26px 32px 28px;background-color:#F8FAFC;border-top:1px solid #E2E8F0;font-family:Arial,Helvetica,sans-serif;">
              <img src="${safeKredflowLogo}" alt="KredFlow Technologies" width="150" style="width:150px;max-width:150px;height:auto;display:block;margin:0 auto 8px;border:0;outline:none;text-decoration:none;" />
              <div style="margin:0 0 12px;font-family:Arial,Helvetica,sans-serif;font-size:13px;font-weight:600;color:#092354;letter-spacing:0.01em;">
                ${safeTagline}
              </div>
              <div style="margin:0 0 4px;font-family:Arial,Helvetica,sans-serif;font-size:11.5px;color:#64748B;">
                ${safeFooter}
              </div>
              <div style="margin:0;font-family:Arial,Helvetica,sans-serif;font-size:11px;color:#94A3B8;">
                ${safeCopyright}
              </div>
            </td>
          </tr>
        </table>
      </td>
    </tr>
  </table>
</body>
</html>`;

  const text = [
    companyName || 'Your Organization',
    '',
    `You're Invited to Join ${companyName || 'Your Organization'}`,
    '',
    `Hello ${employeeName || 'Team Member'},`,
    '',
    `${companyName || 'Your Organization'} has invited you to join its team on KredFlow.`,
    'Your employee account is ready to be set up. Accept your invitation to access your employee workspace and stay connected with your organization.',
    '',
    'With your KredFlow workspace, you can:',
    ...INVITE_FEATURE_BULLETS.map((item) => `- ${item}`),
    '',
    `Accept Invitation: ${acceptUrl}`,
    '',
    `This invitation link expires in ${validDays} day${validDays === 1 ? '' : 's'} and can only be used once.`,
    '',
    '---',
    'KredFlow Technologies',
    KREDFLOW_EMAIL_TAGLINE,
    KREDFLOW_BRAND_FOOTER,
    KREDFLOW_COPYRIGHT,
  ].join('\n');

  return { subject, html, text };
}

function isUnactivatedInvitedAuthUser(authUser, employee, companyId) {
  if (!authUser) return false;
  const meta = authUser.user_metadata || {};
  if (meta.password_set === true) return false;
  const matchesInviteMeta =
    String(meta.invited_company_id || meta.company_id || '') === String(companyId) &&
    String(meta.invited_employee_id || meta.employee_id || '') === String(employee?.id || '');
  if (!authUser.email_confirmed_at && !authUser.last_sign_in_at) return true;
  if (matchesInviteMeta && authUser.invited_at) return true;
  return false;
}

function isDuplicateAuthEmailError(err) {
  const code = String(err?.code || '').toLowerCase();
  const msg = String(err?.message || '').toLowerCase();
  return (
    code === 'email_exists' ||
    code === 'user_already_exists' ||
    err?.status === 422 ||
    /already registered|already exists|duplicate|email.*taken/.test(msg)
  );
}

async function sendExistingAuthInviteEmail({
  serviceSb,
  anonSb,
  existingUser,
  email,
  companyId,
  employee,
  acceptUrl,
  redirectUrl = null,
  inviteData,
}) {
  const supabaseRedirectTo = redirectUrl || acceptUrl;
  const linked = await findEmployeeLinkedToAuthUser(serviceSb, existingUser.id);
  if (!linked.ok) {
    return {
      ok: false,
      sent: false,
      skipped: false,
      code: 'AUTH_LINK_CHECK_FAILED',
      detail: 'Unable to verify existing organization membership. Please try again.',
    };
  }
  if (linked.employee) {
    if (String(linked.employee.company_id) !== String(companyId) || String(linked.employee.id) !== String(employee.id)) {
      return {
        ok: false,
        sent: false,
        skipped: true,
        code: 'ACCOUNT_BELONGS_TO_ANOTHER_ORG',
        detail: 'This email is already linked to another account and cannot be reassigned to this organization.',
      };
    }
    return {
      ok: true,
      sent: false,
      skipped: true,
      code: 'ALREADY_ACTIVATED',
      detail: 'Employee account is already activated.',
    };
  }

  const unactivated = isUnactivatedInvitedAuthUser(existingUser, employee, companyId);
  const authClient = anonSb || serviceSb;

  // Case 1: Unconfirmed / unactivated invited Auth user (never completed onboarding).
  // Use inviteUserByEmail so Supabase Auth re-sends the "Invite User" email template
  // without creating a duplicate account or falling back to a Sign-in OTP email.
  if (unactivated) {
    if (typeof serviceSb?.auth?.admin?.updateUserById === 'function') {
      try {
        await serviceSb.auth.admin.updateUserById(existingUser.id, {
          user_metadata: {
            ...(existingUser.user_metadata || {}),
            ...inviteData,
          },
        });
      } catch {
        // Non-fatal metadata refresh; invite resend continues
      }
    }

    if (!existingUser.email_confirmed_at && typeof serviceSb?.auth?.admin?.inviteUserByEmail === 'function') {
      console.info('[employee-invite]', JSON.stringify({
        companyId,
        employeeId: employee.id,
        email: maskEmail(email),
        branch: 'existing_unconfirmed',
        authFlow: 'invite',
        authMethod: 'inviteUserByEmail',
      }));
      const { error: reinvErr } = await serviceSb.auth.admin.inviteUserByEmail(email, {
        redirectTo: supabaseRedirectTo,
        data: inviteData,
      });
      if (!reinvErr) {
        return {
          ok: true,
          sent: true,
          skipped: false,
          authFlow: 'invite',
          authMethod: 'inviteUserByEmail',
        };
      }
      if (!isDuplicateAuthEmailError(reinvErr)) {
        const isRateLimit = reinvErr.status === 429 || /rate limit|too many requests|after \d+ seconds/i.test(reinvErr.message || '');
        return {
          ok: false,
          sent: false,
          skipped: false,
          code: isRateLimit ? 'RATE_LIMITED' : (reinvErr.code || 'SUPABASE_INVITE_FAILED'),
          detail: reinvErr.message || 'Supabase Auth failed to resend the invitation email.',
        };
      }
    }

    // Only if GoTrue cannot re-invite (e.g., user already confirmed email link without setting password),
    // send a password-setup/recovery link via Supabase Auth SMTP — NEVER a new-user Sign-in OTP.
    if (typeof authClient?.auth?.resetPasswordForEmail === 'function') {
      console.info('[employee-invite]', JSON.stringify({
        companyId,
        employeeId: employee.id,
        email: maskEmail(email),
        branch: 'existing_confirmed_unactivated',
        authFlow: 'recovery_resend',
        authMethod: 'resetPasswordForEmail',
      }));
      const { error: recErr } = await authClient.auth.resetPasswordForEmail(email, {
        redirectTo: supabaseRedirectTo,
      });
      if (!recErr) {
        return {
          ok: true,
          sent: true,
          skipped: false,
          authFlow: 'recovery_resend',
          authMethod: 'resetPasswordForEmail',
        };
      }
      const recRateLimited = recErr.status === 429 || /rate limit|too many requests|after \d+ seconds/i.test(recErr.message || '');
      return {
        ok: false,
        sent: false,
        skipped: false,
        code: recRateLimited ? 'RATE_LIMITED' : (recErr.code || 'SUPABASE_EMAIL_FAILED'),
        detail: recErr.message || 'Supabase Auth could not resend the activation link.',
      };
    }

    return {
      ok: false,
      sent: false,
      skipped: false,
      code: 'SUPABASE_AUTH_UNAVAILABLE',
      detail: 'Supabase Auth client is not available to resend the invitation email.',
    };
  }

  // Case 2: Confirmed pre-existing Auth account NOT linked to any employee row.
  // Do NOT pretend it is a new-user invitation and do NOT create a duplicate Auth user.
  // Send a verification sign-in link (shouldCreateUser: false) so the owner can securely link this org.
  if (!authClient?.auth || typeof authClient.auth.signInWithOtp !== 'function') {
    return {
      ok: false,
      sent: false,
      skipped: false,
      code: 'SUPABASE_AUTH_UNAVAILABLE',
      detail: 'Supabase Auth client is not available to verify existing account ownership.',
    };
  }

  console.info('[employee-invite]', JSON.stringify({
    companyId,
    employeeId: employee.id,
    email: maskEmail(email),
    branch: 'existing_confirmed_unlinked',
    authFlow: 'existing_user_verification',
    authMethod: 'signInWithOtp',
  }));
  const { error: otpErr } = await authClient.auth.signInWithOtp({
    email,
    options: {
      shouldCreateUser: false,
      emailRedirectTo: supabaseRedirectTo,
      data: inviteData,
    },
  });

  if (!otpErr) {
    return {
      ok: true,
      sent: true,
      skipped: false,
      authFlow: 'existing_user_verification',
      authMethod: 'signInWithOtp',
      detail: 'Email already has a confirmed authentication account; sent an existing-account verification sign-in link (not an Invite User email).',
    };
  }

  const isRateLimit = otpErr.status === 429 || /rate limit|too many requests|after \d+ seconds/i.test(otpErr.message || '');
  return {
    ok: false,
    sent: false,
    skipped: false,
    code: isRateLimit ? 'RATE_LIMITED' : (otpErr.code || 'SUPABASE_EMAIL_FAILED'),
    detail: otpErr.message || 'Supabase Auth could not send the existing-account verification link.',
  };
}

async function sendInvitationViaSupabaseAuth({
  serviceSb,
  anonSb = null,
  email,
  companyId,
  employee,
  employeeName,
  branding,
  acceptUrl,
  redirectUrl = null,
  expiresInDays,
}) {
  const supabaseRedirectTo = redirectUrl || acceptUrl;
  if (!serviceSb?.auth?.admin || typeof serviceSb.auth.admin.inviteUserByEmail !== 'function') {
    return {
      ok: false,
      sent: false,
      skipped: false,
      code: 'SERVICE_KEY_REQUIRED',
      detail: 'Employee invitations require server-side SUPABASE_SERVICE_ROLE_KEY configuration.',
    };
  }

  const inviteData = {
    first_name: String(employee.first_name || '').trim(),
    last_name: String(employee.last_name || '').trim(),
    employee_name: employeeName,
    company_id: companyId,
    company_name: branding.companyName,
    company_logo_url: branding.companyLogoUrl || '',
    employee_id: employee.id,
    invited_company_id: companyId,
    invited_employee_id: employee.id,
    accept_url: acceptUrl,
    expires_in_days: expiresInDays,
    email_tagline: KREDFLOW_EMAIL_TAGLINE,
    password_set: false,
  };

  if (typeof serviceSb.auth.admin.listUsers === 'function') {
    const lookup = await findAuthUserByEmail(serviceSb, email);
    if (!lookup.ok) {
      return {
        ok: false,
        sent: false,
        skipped: false,
        code: 'AUTH_LOOKUP_FAILED',
        detail: 'Unable to verify existing authentication account status. Please try again.',
      };
    }
    if (lookup.user) {
      return sendExistingAuthInviteEmail({
        serviceSb,
        anonSb,
        existingUser: lookup.user,
        email,
        companyId,
        employee,
        acceptUrl,
        redirectUrl: supabaseRedirectTo,
        inviteData,
      });
    }
  }

  console.info('[employee-invite]', JSON.stringify({
    companyId,
    employeeId: employee.id,
    email: maskEmail(email),
    branch: 'new_auth_user',
    authFlow: 'invite',
    authMethod: 'inviteUserByEmail',
    redirectTo: supabaseRedirectTo,
  }));
  const { error: invErr } = await serviceSb.auth.admin.inviteUserByEmail(email, {
    redirectTo: supabaseRedirectTo,
    data: inviteData,
  });

  if (!invErr) {
    return { ok: true, sent: true, skipped: false, authFlow: 'invite', authMethod: 'inviteUserByEmail' };
  }

  if (isDuplicateAuthEmailError(invErr) && typeof serviceSb.auth.admin.listUsers === 'function') {
    const retryLookup = await findAuthUserByEmail(serviceSb, email);
    if (retryLookup.ok && retryLookup.user) {
      return sendExistingAuthInviteEmail({
        serviceSb,
        anonSb,
        existingUser: retryLookup.user,
        email,
        companyId,
        employee,
        acceptUrl,
        redirectUrl: supabaseRedirectTo,
        inviteData,
      });
    }
  }

  const isRateLimit = invErr.status === 429 || /rate limit|too many requests|after \d+ seconds/i.test(invErr.message || '');
  return {
    ok: false,
    sent: false,
    skipped: false,
    code: isRateLimit ? 'RATE_LIMITED' : (invErr.code || 'SUPABASE_INVITE_FAILED'),
    detail: invErr.message || 'Supabase Auth failed to send the invitation email.',
  };
}

async function issueAndSendInvitation({
  sb,
  serviceSb = null,
  anonSb = null,
  actorUser,
  employee,
  appOrigin,
  resend = false,
  mailer = undefined,
  ttlHours = DEFAULT_INVITE_TTL_HOURS,
  now = () => Date.now(),
}) {
  const db = serviceSb || sb;
  const companyId = employee?.company_id || actorUser?.company_id;
  const employeeId = employee?.id || employee?.uu;
  const email = normalizeEmail(employee?.official_email || employee?.email);
  const employeeName = formatDisplayName(employee);

  if (!db || !companyId || !employeeId) {
    return { ok: false, sent: false, skipped: true, code: 'INVALID_EMPLOYEE', detail: 'Missing employee or company identifier.' };
  }
  if (!isValidEmail(email)) {
    return { ok: false, sent: false, skipped: true, code: 'INVALID_EMAIL', detail: 'Employee does not have a valid email address.' };
  }
  if (employee.auth_user_id) {
    return { ok: true, sent: false, skipped: true, code: 'ALREADY_ACTIVATED', detail: 'Employee account is already activated.' };
  }
  const empStatus = String(employee.employment_status || '').toLowerCase();
  if (empStatus === 'exited') {
    return { ok: false, sent: false, skipped: true, code: 'EMPLOYEE_EXITED', detail: 'Cannot invite an exited employee.' };
  }

  // Check existing invitation state (strictly scoped to company_id) to prevent duplicates or handle resends cleanly
  const { data: existingRows, error: existingErr } = await db
    .from('employee_invitations')
    .select('id, status, delivery_status, expires_at, sent_at')
    .eq('company_id', companyId)
    .eq('employee_id', employeeId)
    .order('created_at', { ascending: false })
    .limit(10);

  if (existingErr) {
    if (isMissingInvitationsTableError(existingErr)) {
      return {
        ok: false,
        sent: false,
        skipped: false,
        code: 'MIGRATION_0008_REQUIRED',
        detail: 'Invitation table not found. Run supabase/migrations/202612250008_employee_invitations.sql in Supabase SQL Editor.',
      };
    }
    return { ok: false, sent: false, skipped: false, code: 'INVITATION_QUERY_ERROR', detail: existingErr.message || 'Failed to check existing invitations.' };
  }

  const nowMs = now();
  const nowIso = new Date(nowMs).toISOString();
  const rows = Array.isArray(existingRows) ? existingRows : [];

  // Only treat as activated when auth_user_id is actually linked to this employee record.
  // A stale accepted row with auth_user_id = null must NOT permanently block reinvites.
  if (employee.auth_user_id && rows.some((r) => r.status === 'accepted')) {
    return { ok: true, sent: false, skipped: true, code: 'ALREADY_ACTIVATED', detail: 'Employee has already activated their account.' };
  }

  const activePending = rows.find((r) => r.status === 'pending' && new Date(r.expires_at).getTime() > nowMs);
  if (!resend && activePending && activePending.delivery_status === 'sent') {
    return {
      ok: true,
      sent: false,
      skipped: true,
      code: 'ALREADY_INVITED',
      invitationId: activePending.id,
      detail: 'An active invitation has already been sent to this employee.',
    };
  }

  const origin = normalizeAppOrigin(appOrigin);
  if (!origin) {
    return {
      ok: false,
      sent: false,
      skipped: false,
      code: 'APP_URL_NOT_CONFIGURED',
      detail: 'Deployed application URL (APP_URL) is not configured. Refusing to send an invitation redirect pointing to localhost.',
    };
  }

  // Mark expired pending rows as 'expired' and revoke active pending ones so the partial unique index stays clean
  const expiredPendingIds = rows
    .filter((r) => r.status === 'pending' && new Date(r.expires_at).getTime() <= nowMs)
    .map((r) => r.id);
  if (expiredPendingIds.length > 0) {
    await db
      .from('employee_invitations')
      .update({ status: 'expired', updated_at: nowIso })
      .eq('company_id', companyId)
      .in('id', expiredPendingIds);
  }
  const activePendingIds = rows
    .filter((r) => r.status === 'pending' && new Date(r.expires_at).getTime() > nowMs)
    .map((r) => r.id);
  if (activePendingIds.length > 0) {
    await db
      .from('employee_invitations')
      .update({ status: 'revoked', updated_at: nowIso })
      .eq('company_id', companyId)
      .in('id', activePendingIds);
  }

  const rawToken = generateInvitationToken();
  const tokenHash = hashInvitationToken(rawToken);
  const safeTtlHours = Number(ttlHours) > 0 ? Number(ttlHours) : DEFAULT_INVITE_TTL_HOURS;
  const expiresAtIso = new Date(nowMs + safeTtlHours * 60 * 60 * 1000).toISOString();
  const expiresInDays = Math.max(1, Math.round(safeTtlHours / 24));

  const { data: inserted, error: insertErr } = await db
    .from('employee_invitations')
    .insert({
      company_id: companyId,
      employee_id: employeeId,
      email,
      token_hash: tokenHash,
      status: 'pending',
      delivery_status: 'pending',
      expires_at: expiresAtIso,
      invited_by_employee_id: actorUser?.id && isUuid(actorUser.id) ? actorUser.id : null,
      created_at: nowIso,
      updated_at: nowIso,
    })
    .select('id, email, status, expires_at')
    .single();

  if (insertErr) {
    if (isMissingInvitationsTableError(insertErr)) {
      return {
        ok: false,
        sent: false,
        skipped: false,
        code: 'MIGRATION_0008_REQUIRED',
        detail: 'Invitation table not found. Run supabase/migrations/202612250008_employee_invitations.sql in Supabase SQL Editor.',
      };
    }
    return { ok: false, sent: false, skipped: false, code: 'INVITATION_INSERT_ERROR', detail: insertErr.message || 'Could not create invitation record.' };
  }

  const branding = await fetchCompanyBranding(serviceSb || sb, companyId);
  const redirectUrl = `${origin}/invite`;
  const acceptUrl = `${origin}/invite?token=${rawToken}`;
  console.info('[employee-invite-redirect]', JSON.stringify({
    companyId,
    employeeId,
    redirectOrigin: origin,
    redirectPath: '/invite',
    redirectUrl,
    expiresInDays,
    resend: Boolean(resend),
  }));

  // Production path: ALWAYS send through Supabase Auth's configured SMTP (no Gmail SMTP dependency).
  // An explicit `mailer` object is supported only when injected by automated tests.
  if (mailer === undefined) {
    const authSend = await sendInvitationViaSupabaseAuth({
      serviceSb: serviceSb || (db?.auth?.admin ? db : null),
      anonSb,
      email,
      companyId,
      employee: { ...employee, id: employeeId },
      employeeName,
      branding,
      acceptUrl,
      redirectUrl,
      expiresInDays,
    });

    if (authSend.skipped) {
      await db
        .from('employee_invitations')
        .update({
          status: 'revoked',
          delivery_status: 'failed',
          delivery_error: String(authSend.code || 'SKIPPED').slice(0, 300),
          updated_at: new Date(now()).toISOString(),
        })
        .eq('company_id', companyId)
        .eq('id', inserted.id);
      return {
        ok: authSend.ok,
        sent: false,
        skipped: true,
        code: authSend.code,
        invitationId: inserted.id,
        detail: authSend.detail,
      };
    }

    if (!authSend.ok || !authSend.sent) {
      const errText = String(authSend.detail || authSend.code || 'Supabase Auth email delivery failed').slice(0, 300);
      await db
        .from('employee_invitations')
        .update({
          delivery_status: 'failed',
          delivery_error: errText,
          updated_at: new Date(now()).toISOString(),
        })
        .eq('company_id', companyId)
        .eq('id', inserted.id);
      return {
        ok: false,
        sent: false,
        skipped: false,
        code: authSend.code || 'EMAIL_DELIVERY_FAILED',
        invitationId: inserted.id,
        expiresAt: expiresAtIso,
        detail: `Failed to send invitation email via Supabase Auth: ${errText}`,
      };
    }

    const sentAtIso = new Date(now()).toISOString();
    await db
      .from('employee_invitations')
      .update({
        delivery_status: 'sent',
        delivery_error: null,
        sent_at: sentAtIso,
        updated_at: sentAtIso,
      })
      .eq('company_id', companyId)
      .eq('id', inserted.id);

    return {
      ok: true,
      sent: true,
      skipped: false,
      provider: 'supabase_auth',
      authFlow: authSend.authFlow || 'invite',
      authMethod: authSend.authMethod || 'inviteUserByEmail',
      detail: authSend.detail || null,
      invitationId: inserted.id,
      email,
      companyName: branding.companyName,
      expiresAt: expiresAtIso,
      sentAt: sentAtIso,
    };
  }

  if (!mailer) {
    const errMsg = 'Supabase Auth email delivery is unavailable.';
    await db
      .from('employee_invitations')
      .update({ delivery_status: 'failed', delivery_error: 'SUPABASE_AUTH_UNAVAILABLE', updated_at: nowIso })
      .eq('company_id', companyId)
      .eq('id', inserted.id);
    return {
      ok: false,
      sent: false,
      skipped: false,
      code: 'SUPABASE_AUTH_UNAVAILABLE',
      invitationId: inserted.id,
      expiresAt: expiresAtIso,
      detail: errMsg,
    };
  }

  const mailContent = buildEmployeeInvitationEmail({
    companyName: branding.companyName,
    companyLogoUrl: branding.companyLogoUrl,
    employeeName,
    acceptUrl,
    expiresInDays,
  });

  try {
    await mailer.sendMail({
      to: email,
      subject: mailContent.subject,
      html: mailContent.html,
      text: mailContent.text,
    });
    const sentAtIso = new Date(now()).toISOString();
    await db
      .from('employee_invitations')
      .update({
        delivery_status: 'sent',
        delivery_error: null,
        sent_at: sentAtIso,
        updated_at: sentAtIso,
      })
      .eq('company_id', companyId)
      .eq('id', inserted.id);

    return {
      ok: true,
      sent: true,
      skipped: false,
      provider: 'custom_mailer',
      invitationId: inserted.id,
      email,
      companyName: branding.companyName,
      expiresAt: expiresAtIso,
      sentAt: sentAtIso,
    };
  } catch (err) {
    const errText = String(err?.message || 'Email delivery failed').slice(0, 300);
    await db
      .from('employee_invitations')
      .update({
        delivery_status: 'failed',
        delivery_error: errText,
        updated_at: new Date(now()).toISOString(),
      })
      .eq('company_id', companyId)
      .eq('id', inserted.id);
    return {
      ok: false,
      sent: false,
      skipped: false,
      code: 'EMAIL_DELIVERY_FAILED',
      invitationId: inserted.id,
      detail: `Failed to send invitation email: ${errText}`,
    };
  }
}

async function loadInvitationWithContext(serviceSb, rawToken, nowMs) {
  if (!serviceSb) {
    return {
      ok: false,
      status: 503,
      code: 'SERVICE_KEY_REQUIRED',
      detail: 'Account activation requires server-side SUPABASE_SERVICE_ROLE_KEY configuration.',
    };
  }
  const cleanToken = String(rawToken || '').trim();
  if (!isValidInvitationTokenFormat(cleanToken)) {
    return {
      ok: false,
      status: 400,
      code: 'INVALID_INVITATION_TOKEN',
      detail: 'This invitation link is invalid or incomplete. Please request a new invitation from your HR administrator.',
    };
  }

  const tokenHash = hashInvitationToken(cleanToken);
  const { data: invite, error } = await serviceSb
    .from('employee_invitations')
    .select('id, company_id, employee_id, email, status, expires_at, accepted_at')
    .eq('token_hash', tokenHash)
    .maybeSingle();

  if (error) {
    if (isMissingInvitationsTableError(error)) {
      return {
        ok: false,
        status: 503,
        code: 'MIGRATION_0008_REQUIRED',
        detail: 'Invitation system database table is not installed yet.',
      };
    }
    return { ok: false, status: 500, code: 'INVITATION_LOOKUP_FAILED', detail: 'Could not verify invitation link.' };
  }

  if (!invite) {
    return {
      ok: false,
      status: 404,
      code: 'INVITATION_NOT_FOUND',
      detail: 'This invitation link is invalid or no longer exists. Please contact your HR administrator.',
    };
  }

  if (invite.status === 'accepted') {
    return {
      ok: false,
      status: 410,
      code: 'INVITATION_ALREADY_USED',
      detail: 'This invitation has already been accepted. Please sign in with your email and password.',
    };
  }

  if (invite.status === 'revoked') {
    return {
      ok: false,
      status: 410,
      code: 'INVITATION_REVOKED',
      detail: 'This invitation link has been replaced or revoked. Please use your latest invitation email.',
    };
  }

  const expiresMs = new Date(invite.expires_at).getTime();
  if (invite.status === 'expired' || !Number.isFinite(expiresMs) || expiresMs <= nowMs) {
    if (invite.status === 'pending') {
      await serviceSb
        .from('employee_invitations')
        .update({ status: 'expired', updated_at: new Date(nowMs).toISOString() })
        .eq('id', invite.id);
    }
    return {
      ok: false,
      status: 410,
      code: 'INVITATION_EXPIRED',
      detail: 'This invitation link has expired. Please ask your HR administrator to resend your invitation.',
    };
  }

  const { data: employee, error: empErr } = await serviceSb
    .from('employees')
    .select('id, company_id, auth_user_id, first_name, middle_name, last_name, official_email, employment_status, department_id, designation_id, reporting_manager_id, admin_role, is_manager')
    .eq('id', invite.employee_id)
    .eq('company_id', invite.company_id)
    .maybeSingle();

  if (empErr || !employee) {
    return {
      ok: false,
      status: 404,
      code: 'EMPLOYEE_NOT_FOUND',
      detail: 'The employee profile associated with this invitation could not be found.',
    };
  }

  if (String(employee.company_id) !== String(invite.company_id)) {
    return {
      ok: false,
      status: 403,
      code: 'COMPANY_MISMATCH',
      detail: 'This invitation does not match the employee organization.',
    };
  }

  const inviteEmail = normalizeEmail(invite.email);
  const employeeEmail = normalizeEmail(employee.official_email);
  if (!inviteEmail || !employeeEmail || inviteEmail !== employeeEmail) {
    return {
      ok: false,
      status: 409,
      code: 'INVITATION_EMAIL_MISMATCH',
      detail: 'The email address on this employee profile has changed. Please ask your HR administrator to send a new invitation.',
    };
  }

  if (String(employee.employment_status || '').toLowerCase() === 'exited') {
    return {
      ok: false,
      status: 403,
      code: 'EMPLOYEE_EXITED',
      detail: 'This employee account is no longer active. Please contact your HR administrator.',
    };
  }

  if (employee.auth_user_id) {
    return {
      ok: false,
      status: 409,
      code: 'ACCOUNT_ALREADY_ACTIVATED',
      detail: 'This employee account has already been activated. Please sign in with your email and password.',
    };
  }

  const branding = await fetchCompanyBranding(serviceSb, invite.company_id);
  return {
    ok: true,
    invite,
    employee,
    branding,
  };
}

async function findEmployeeLinkedToAuthUser(serviceSb, authUserId) {
  const { data, error } = await serviceSb
    .from('employees')
    .select('id, company_id, employment_status')
    .eq('auth_user_id', authUserId)
    .maybeSingle();
  if (error) return { ok: false, error };
  return { ok: true, employee: data || null };
}

async function loadInvitationByAccessToken(serviceSb, accessToken, nowMs) {
  if (!serviceSb) {
    return {
      ok: false,
      status: 503,
      code: 'SERVICE_KEY_REQUIRED',
      detail: 'Account activation requires server-side SUPABASE_SERVICE_ROLE_KEY configuration.',
    };
  }
  const cleanAccessToken = String(accessToken || '').trim();
  if (!cleanAccessToken || typeof serviceSb?.auth?.getUser !== 'function') {
    return {
      ok: false,
      status: 400,
      code: 'INVALID_INVITATION_TOKEN',
      detail: 'This invitation link is invalid or incomplete. Please request a new invitation from your HR administrator.',
    };
  }

  const { data: tokRes, error: tokErr } = await serviceSb.auth.getUser(cleanAccessToken);
  const authUser = tokRes?.user || null;
  if (tokErr || !authUser?.id || !isValidEmail(authUser.email)) {
    return {
      ok: false,
      status: 401,
      code: 'INVITATION_SESSION_EXPIRED',
      detail: 'Your email verification link is invalid or has expired. Please ask your HR administrator to resend your invitation.',
    };
  }

  const authEmail = normalizeEmail(authUser.email);
  const linked = await findEmployeeLinkedToAuthUser(serviceSb, authUser.id);
  if (!linked.ok) {
    return { ok: false, status: 500, code: 'AUTH_LINK_CHECK_FAILED', detail: 'Unable to verify existing organization membership.' };
  }
  if (linked.employee) {
    const meta = authUser.user_metadata || {};
    const targetCompany = meta.invited_company_id || meta.company_id || null;
    if (targetCompany && String(linked.employee.company_id) !== String(targetCompany)) {
      return {
        ok: false,
        status: 409,
        code: 'ACCOUNT_BELONGS_TO_ANOTHER_ORG',
        detail: 'This email is already linked to another account and cannot be reassigned to this organization. Please contact your HR administrator.',
      };
    }
    return {
      ok: false,
      status: 409,
      code: 'ACCOUNT_ALREADY_ACTIVATED',
      detail: 'This employee account has already been activated. Please sign in with your email and password.',
    };
  }

  // Always cross-check against public.employee_invitations (never trust user_metadata alone!).
  const meta = authUser.user_metadata || {};
  const metaCompanyId = isUuid(meta.invited_company_id || meta.company_id) ? String(meta.invited_company_id || meta.company_id) : null;
  const metaEmployeeId = isUuid(meta.invited_employee_id || meta.employee_id) ? String(meta.invited_employee_id || meta.employee_id) : null;

  let query = serviceSb
    .from('employee_invitations')
    .select('id, company_id, employee_id, email, status, expires_at, accepted_at, created_at')
    .eq('email', authEmail)
    .eq('status', 'pending')
    .order('created_at', { ascending: false })
    .limit(5);
  if (metaCompanyId) query = query.eq('company_id', metaCompanyId);
  if (metaEmployeeId) query = query.eq('employee_id', metaEmployeeId);

  const { data: rows, error: invErr } = await query;
  if (invErr) {
    if (isMissingInvitationsTableError(invErr)) {
      return { ok: false, status: 503, code: 'MIGRATION_0008_REQUIRED', detail: 'Invitation system database table is not installed yet.' };
    }
    return { ok: false, status: 500, code: 'INVITATION_LOOKUP_FAILED', detail: 'Could not verify invitation link.' };
  }

  const pendingRows = Array.isArray(rows) ? rows : [];
  const validRows = pendingRows.filter((r) => {
    const exp = new Date(r.expires_at).getTime();
    return Number.isFinite(exp) && exp > nowMs;
  });

  if (validRows.length === 0) {
    return {
      ok: false,
      status: 410,
      code: pendingRows.length > 0 ? 'INVITATION_EXPIRED' : 'INVITATION_NOT_FOUND',
      detail: pendingRows.length > 0
        ? 'This invitation link has expired. Please ask your HR administrator to resend your invitation.'
        : 'No pending employee invitation was found for this email address. Please contact your HR administrator.',
    };
  }

  if (validRows.length > 1) {
    return {
      ok: false,
      status: 409,
      code: 'AMBIGUOUS_INVITATION',
      detail: 'Multiple pending invitations exist for this email. Please open the complete activation link from your latest email.',
    };
  }

  const invite = validRows[0];
  const { data: employee, error: empErr } = await serviceSb
    .from('employees')
    .select('id, company_id, auth_user_id, first_name, middle_name, last_name, official_email, employment_status, department_id, designation_id, reporting_manager_id, admin_role, is_manager')
    .eq('id', invite.employee_id)
    .eq('company_id', invite.company_id)
    .maybeSingle();

  if (empErr || !employee) {
    return { ok: false, status: 404, code: 'EMPLOYEE_NOT_FOUND', detail: 'The employee profile associated with this invitation could not be found.' };
  }
  if (normalizeEmail(employee.official_email) !== authEmail) {
    return { ok: false, status: 409, code: 'INVITATION_EMAIL_MISMATCH', detail: 'The email address on this employee profile has changed. Please ask your HR administrator to send a new invitation.' };
  }
  if (String(employee.employment_status || '').toLowerCase() === 'exited') {
    return { ok: false, status: 403, code: 'EMPLOYEE_EXITED', detail: 'This employee account is no longer active. Please contact your HR administrator.' };
  }
  if (employee.auth_user_id) {
    return { ok: false, status: 409, code: 'ACCOUNT_ALREADY_ACTIVATED', detail: 'This employee account has already been activated. Please sign in with your email and password.' };
  }

  const branding = await fetchCompanyBranding(serviceSb, invite.company_id);
  return { ok: true, invite, employee, branding };
}

const ALLOWED_EXCHANGE_TYPES = new Set(['invite', 'magiclink', 'recovery', 'signup', 'email']);

async function exchangeInvitationAuthSession({ anonSb, tokenHash, type, code }) {
  if (!anonSb?.auth) {
    return { ok: false, status: 503, code: 'SUPABASE_AUTH_UNAVAILABLE', detail: 'Authentication service is not available.' };
  }
  const cleanHash = String(tokenHash || '').trim();
  const cleanType = String(type || 'invite').trim().toLowerCase();
  const cleanCode = String(code || '').trim();

  if (cleanHash) {
    if (!ALLOWED_EXCHANGE_TYPES.has(cleanType) || typeof anonSb.auth.verifyOtp !== 'function') {
      return { ok: false, status: 400, code: 'INVALID_CALLBACK_TYPE', detail: 'Unsupported invitation verification link type.' };
    }
    const { data, error } = await anonSb.auth.verifyOtp({ token_hash: cleanHash, type: cleanType });
    if (error || !data?.session?.access_token) {
      const msg = String(error?.message || '').toLowerCase();
      const expired = /expired|invalid|already/.test(msg) || error?.code === 'otp_expired';
      return {
        ok: false,
        status: expired ? 410 : 400,
        code: expired ? 'OTP_EXPIRED' : (error?.code || 'EXCHANGE_FAILED'),
        detail: expired
          ? 'This invitation email link is invalid, expired, or was already used. Please ask your HR administrator to resend your invitation.'
          : (error?.message || 'Could not verify the invitation link.'),
      };
    }
    return {
      ok: true,
      accessToken: data.session.access_token,
      email: normalizeEmail(data.user?.email || data.session.user?.email),
      type: cleanType,
    };
  }

  if (cleanCode && typeof anonSb.auth.exchangeCodeForSession === 'function') {
    const { data, error } = await anonSb.auth.exchangeCodeForSession(cleanCode);
    if (error || !data?.session?.access_token) {
      return {
        ok: false,
        status: 410,
        code: 'OTP_EXPIRED',
        detail: 'This invitation link is invalid, expired, or requires a fresh invitation. Please ask your HR administrator to click Reinvite.',
      };
    }
    return {
      ok: true,
      accessToken: data.session.access_token,
      email: normalizeEmail(data.user?.email || data.session.user?.email),
      type: cleanType,
    };
  }

  return { ok: false, status: 400, code: 'MISSING_CALLBACK_TOKEN', detail: 'Missing invitation verification token.' };
}

async function validateInvitationToken({ serviceSb, rawToken, accessToken = null, now = () => Date.now() }) {
  const cleanRaw = String(rawToken || '').trim();
  const ctx = cleanRaw
    ? await loadInvitationWithContext(serviceSb, cleanRaw, now())
    : await loadInvitationByAccessToken(serviceSb, accessToken, now());
  if (!ctx.ok) return ctx;

  const email = normalizeEmail(ctx.invite.email || ctx.employee.official_email);
  let requiresExistingAuthSignIn = false;
  let existingAuthVerified = false;

  if (serviceSb?.auth?.admin && typeof serviceSb.auth.admin.listUsers === 'function') {
    const lookup = await findAuthUserByEmail(serviceSb, email);
    if (lookup.ok && lookup.user) {
      const linked = await findEmployeeLinkedToAuthUser(serviceSb, lookup.user.id);
      if (linked.ok && linked.employee) {
        if (String(linked.employee.company_id) !== String(ctx.invite.company_id) || String(linked.employee.id) !== String(ctx.employee.id)) {
          return {
            ok: false,
            status: 409,
            code: 'ACCOUNT_BELONGS_TO_ANOTHER_ORG',
            detail: 'This email is already linked to another account and cannot be reassigned to this organization. Please contact your HR administrator.',
          };
        }
        return {
          ok: false,
          status: 409,
          code: 'ACCOUNT_ALREADY_ACTIVATED',
          detail: 'This employee account has already been activated. Please sign in with your email and password.',
        };
      }
      if (!isUnactivatedInvitedAuthUser(lookup.user, ctx.employee, ctx.invite.company_id)) {
        requiresExistingAuthSignIn = true;
        if (accessToken && typeof serviceSb?.auth?.getUser === 'function') {
          const { data: tokRes, error: tokErr } = await serviceSb.auth.getUser(accessToken);
          if (
            !tokErr &&
            tokRes?.user?.id &&
            String(tokRes.user.id) === String(lookup.user.id) &&
            normalizeEmail(tokRes.user.email) === email
          ) {
            existingAuthVerified = true;
          }
        }
      }
    }
  }

  return {
    ok: true,
    invitation: {
      companyName: ctx.branding.companyName,
      companyLogoUrl: ctx.branding.companyLogoUrl,
      companyLogoType: ctx.branding.logoType,
      employeeName: formatDisplayName(ctx.employee),
      email,
      expiresAt: ctx.invite.expires_at,
      requiresExistingAuthSignIn,
      existingAuthVerified,
    },
  };
}

async function findAuthUserByEmail(serviceSb, email) {
  const target = normalizeEmail(email);
  let page = 1;
  const perPage = 200;
  for (let i = 0; i < 10; i += 1) {
    const { data, error } = await serviceSb.auth.admin.listUsers({ page, perPage });
    if (error) return { ok: false, error };
    const users = Array.isArray(data?.users) ? data.users : [];
    const found = users.find((u) => normalizeEmail(u.email) === target);
    if (found) return { ok: true, user: found };
    if (users.length < perPage) break;
    page += 1;
  }
  return { ok: true, user: null };
}

async function acceptInvitation({
  serviceSb,
  anonSb = null,
  accessToken = null,
  rawToken,
  password,
  confirmPassword,
  now = () => Date.now(),
}) {
  const nowMs = now();
  const cleanRaw = String(rawToken || '').trim();
  const ctx = cleanRaw
    ? await loadInvitationWithContext(serviceSb, cleanRaw, nowMs)
    : await loadInvitationByAccessToken(serviceSb, accessToken, nowMs);
  if (!ctx.ok) return ctx;

  const { invite, employee, branding } = ctx;
  const email = normalizeEmail(invite.email || employee.official_email);
  if (!isValidEmail(email)) {
    return {
      ok: false,
      status: 400,
      code: 'INVALID_EMAIL',
      detail: 'This invitation does not contain a valid email address.',
    };
  }

  const lookup = await findAuthUserByEmail(serviceSb, email);
  if (!lookup.ok) {
    return {
      ok: false,
      status: 500,
      code: 'AUTH_LOOKUP_FAILED',
      detail: 'Unable to verify existing account status. Please try again.',
    };
  }

  const nowIso = new Date(nowMs).toISOString();
  let targetAuthUserId = null;
  let createdNewAuth = false;
  let linkedExistingAuth = false;

  if (lookup.user) {
    // Existing Supabase Auth user:
    // 1. Refuse reassignment if linked to another company or another employee record.
    const linked = await findEmployeeLinkedToAuthUser(serviceSb, lookup.user.id);
    if (!linked.ok) {
      return {
        ok: false,
        status: 500,
        code: 'AUTH_LINK_CHECK_FAILED',
        detail: 'Unable to verify existing organization membership. Please try again.',
      };
    }
    if (linked.employee) {
      if (String(linked.employee.company_id) !== String(invite.company_id) || String(linked.employee.id) !== String(employee.id)) {
        return {
          ok: false,
          status: 409,
          code: 'ACCOUNT_BELONGS_TO_ANOTHER_ORG',
          detail: 'This email is already linked to another account and cannot be reassigned to this organization. Please contact your HR administrator.',
        };
      }
      return {
        ok: false,
        status: 409,
        code: 'ACCOUNT_ALREADY_ACTIVATED',
        detail: 'This employee account has already been activated. Please sign in with your email and password.',
      };
    }

    if (isUnactivatedInvitedAuthUser(lookup.user, employee, invite.company_id)) {
      // Unconfirmed invited Auth user created by inviteUserByEmail for this invitation.
      // Validate password rules, verify optional accessToken matches, then set password & confirm email.
      if (accessToken && typeof serviceSb?.auth?.getUser === 'function') {
        const { data: tokRes, error: tokErr } = await serviceSb.auth.getUser(accessToken);
        if (
          tokErr ||
          !tokRes?.user?.id ||
          String(tokRes.user.id) !== String(lookup.user.id) ||
          normalizeEmail(tokRes.user.email) !== email
        ) {
          return {
            ok: false,
            status: 403,
            code: 'AUTH_IDENTITY_MISMATCH',
            detail: 'Authenticated account does not match the invited email address.',
          };
        }
      }

      const pw = String(password || '');
      const cpw = String(confirmPassword || '');
      const pwCheck = validatePassword(pw);
      if (!pwCheck.ok) {
        return {
          ok: false,
          status: 400,
          code: 'WEAK_PASSWORD',
          detail: 'Password must be at least 8 characters and include at least 1 uppercase letter and 1 number.',
          checks: pwCheck.checks,
        };
      }
      if (pw !== cpw) {
        return {
          ok: false,
          status: 400,
          code: 'PASSWORD_MISMATCH',
          detail: 'New Password and Confirm Password do not match.',
        };
      }

      if (typeof serviceSb?.auth?.admin?.updateUserById !== 'function') {
        return {
          ok: false,
          status: 503,
          code: 'AUTH_ADMIN_UNAVAILABLE',
          detail: 'Account activation service is temporarily unavailable. Please try again.',
        };
      }
      const { error: updErr } = await serviceSb.auth.admin.updateUserById(lookup.user.id, {
        password: pw,
        email_confirm: true,
        user_metadata: {
          ...(lookup.user.user_metadata || {}),
          first_name: String(employee.first_name || '').trim(),
          last_name: String(employee.last_name || '').trim(),
          company_id: invite.company_id,
          employee_id: employee.id,
          password_set: true,
        },
      });
      if (updErr) {
        return {
          ok: false,
          status: 500,
          code: 'AUTH_UPDATE_FAILED',
          detail: updErr.message || 'Could not finalize your login password. Please try again.',
        };
      }
      targetAuthUserId = lookup.user.id;
    } else {
      // 2. Truly pre-existing Auth account: verify caller genuinely owns it BEFORE linking.
      //    NEVER overwrite an existing Auth user's password or create a duplicate Auth user.
      let verifiedAuthUser = null;
      if (accessToken && typeof serviceSb?.auth?.getUser === 'function') {
        const { data: tokRes, error: tokErr } = await serviceSb.auth.getUser(accessToken);
        if (!tokErr && tokRes?.user?.id) {
          verifiedAuthUser = tokRes.user;
        }
      }
      if (!verifiedAuthUser) {
        const existingPw = String(password || '');
        if (!existingPw) {
          return {
            ok: false,
            status: 401,
            code: 'EXISTING_AUTH_PASSWORD_REQUIRED',
            detail: 'An authentication account already exists for this email. Enter your existing password to verify your identity and join this organization.',
          };
        }
        const authClient = anonSb || serviceSb;
        if (!authClient?.auth || typeof authClient.auth.signInWithPassword !== 'function') {
          return {
            ok: false,
            status: 503,
            code: 'AUTH_CLIENT_UNAVAILABLE',
            detail: 'Could not verify your existing password right now. Please try again later.',
          };
        }
        const { data: signInData, error: signInErr } = await authClient.auth.signInWithPassword({
          email,
          password: existingPw,
        });
        if (signInErr || !signInData?.user?.id) {
          return {
            ok: false,
            status: 401,
            code: 'INVALID_CREDENTIALS',
            detail: 'Incorrect password for your existing account. Please try again or use Forgot Password on the sign-in page.',
          };
        }
        verifiedAuthUser = signInData.user;
      }

      if (
        String(verifiedAuthUser.id) !== String(lookup.user.id) ||
        normalizeEmail(verifiedAuthUser.email) !== email
      ) {
        return {
          ok: false,
          status: 403,
          code: 'AUTH_IDENTITY_MISMATCH',
          detail: 'Authenticated account does not match the invited email address.',
        };
      }

      targetAuthUserId = verifiedAuthUser.id;
      linkedExistingAuth = true;
    }
  } else {
    // Brand-new email: validate password rules and create a new confirmed Auth user.
    const pw = String(password || '');
    const cpw = String(confirmPassword || '');
    const pwCheck = validatePassword(pw);
    if (!pwCheck.ok) {
      return {
        ok: false,
        status: 400,
        code: 'WEAK_PASSWORD',
        detail: 'Password must be at least 8 characters and include at least 1 uppercase letter and 1 number.',
        checks: pwCheck.checks,
      };
    }
    if (pw !== cpw) {
      return {
        ok: false,
        status: 400,
        code: 'PASSWORD_MISMATCH',
        detail: 'New Password and Confirm Password do not match.',
      };
    }

    const { data: createdAuth, error: createErr } = await serviceSb.auth.admin.createUser({
      email,
      password: pw,
      email_confirm: true,
      user_metadata: {
        first_name: String(employee.first_name || '').trim(),
        last_name: String(employee.last_name || '').trim(),
        company_id: invite.company_id,
        employee_id: employee.id,
      },
    });

    if (createErr || !createdAuth?.user?.id) {
      const msg = String(createErr?.message || '').toLowerCase();
      if (msg.includes('already') || msg.includes('registered') || msg.includes('exists')) {
        return {
          ok: false,
          status: 409,
          code: 'ACCOUNT_ALREADY_EXISTS',
          detail: 'An account already exists for this email address. Please refresh this invitation link and sign in with your existing password.',
        };
      }
      return {
        ok: false,
        status: 500,
        code: 'AUTH_CREATE_FAILED',
        detail: createErr?.message || 'Could not create your login account. Please try again.',
      };
    }

    targetAuthUserId = createdAuth.user.id;
    createdNewAuth = true;
  }

  // Strictly link auth_user_id, activate employee status, and enforce Basic Employee role
  // (admin_role: null, is_manager: false) WITHOUT granting CEO or HR Admin privileges
  // and strictly scoped to the verified company_id & unlinked employee row.
  const { data: updatedEmp, error: empUpdateErr } = await serviceSb
    .from('employees')
    .update({
      auth_user_id: targetAuthUserId,
      employment_status: 'active',
      admin_role: null,
      is_manager: false,
      updated_at: nowIso,
    })
    .eq('id', employee.id)
    .eq('company_id', invite.company_id)
    .is('auth_user_id', null)
    .select('id, employment_status')
    .maybeSingle();

  if (empUpdateErr || !updatedEmp) {
    // Only roll back if WE created the new Auth user in this request (never delete an existing user!)
    if (createdNewAuth) {
      try {
        await serviceSb.auth.admin.deleteUser(targetAuthUserId);
      } catch {
        // Best-effort cleanup
      }
    }
    return {
      ok: false,
      status: empUpdateErr ? 500 : 409,
      code: empUpdateErr ? 'EMPLOYEE_LINK_FAILED' : 'ACCOUNT_ALREADY_ACTIVATED',
      detail: empUpdateErr
        ? 'Could not link your employee profile. Please try again or contact your HR administrator.'
        : 'This employee account has already been activated. Please sign in.',
    };
  }

  // Mark invitation accepted (scoped to company_id) so the token can never be reused
  const { error: invUpdateErr } = await serviceSb
    .from('employee_invitations')
    .update({
      status: 'accepted',
      accepted_at: nowIso,
      updated_at: nowIso,
    })
    .eq('id', invite.id)
    .eq('company_id', invite.company_id)
    .eq('status', 'pending');

  if (invUpdateErr) {
    // Account is linked and active; avoid exposing internal DB details
  }

  // Best-effort sign-out of the temporary invitation session so the employee signs in fresh with their new password.
  let sessionSignedOut = false;
  if (accessToken && typeof serviceSb?.auth?.admin?.signOut === 'function') {
    try {
      await serviceSb.auth.admin.signOut(accessToken, 'local');
      sessionSignedOut = true;
    } catch {
      sessionSignedOut = false;
    }
  }

  return {
    ok: true,
    companyId: invite.company_id,
    employeeId: employee.id,
    companyName: branding.companyName,
    employeeName: formatDisplayName(employee),
    email,
    linkedExistingAuth,
    sessionSignedOut,
    activatedAt: nowIso,
  };
}

const RESEND_REQUEST_COOLDOWN_MS = 5 * 60 * 1000; // 5 minutes between self-service resend requests

async function requestInvitationResend({
  serviceSb,
  anonSb = null,
  email = '',
  rawToken = '',
  appOrigin,
  cooldownMs = RESEND_REQUEST_COOLDOWN_MS,
  mailer = undefined,
  now = () => Date.now(),
}) {
  const genericOk = {
    ok: true,
    message: 'If a pending employee invitation exists for this email address, a fresh invitation link has been sent. Please check your inbox and spam folder.',
  };

  if (!serviceSb) {
    return {
      ok: false,
      status: 503,
      code: 'SERVICE_KEY_REQUIRED',
      detail: 'Invitation resend service is temporarily unavailable.',
    };
  }

  const nowMs = now();
  let targetInvite = null;
  let targetEmployee = null;
  const cleanRaw = String(rawToken || '').trim();
  const cleanEmail = normalizeEmail(email);

  if (isValidInvitationTokenFormat(cleanRaw)) {
    const tokenHash = hashInvitationToken(cleanRaw);
    const { data: invByToken } = await serviceSb
      .from('employee_invitations')
      .select('id, company_id, employee_id, email, status, sent_at, expires_at')
      .eq('token_hash', tokenHash)
      .maybeSingle();
    if (invByToken && invByToken.status !== 'accepted') {
      targetInvite = invByToken;
    }
  }

  if (!targetInvite && isValidEmail(cleanEmail)) {
    const { data: invRows } = await serviceSb
      .from('employee_invitations')
      .select('id, company_id, employee_id, email, status, sent_at, expires_at, created_at')
      .eq('email', cleanEmail)
      .in('status', ['pending', 'expired', 'revoked'])
      .order('created_at', { ascending: false })
      .limit(5);
    if (Array.isArray(invRows) && invRows.length > 0) {
      targetInvite = invRows[0];
    }
  }

  if (!targetInvite) {
    return genericOk;
  }

  // Cooldown guard against spamming the invited email address
  if (targetInvite.sent_at) {
    const lastSentMs = new Date(targetInvite.sent_at).getTime();
    if (Number.isFinite(lastSentMs) && nowMs - lastSentMs < cooldownMs) {
      return genericOk;
    }
  }

  // Also check the most recent invitation for this employee in case a newer one was already sent
  const { data: latestForEmp } = await serviceSb
    .from('employee_invitations')
    .select('id, status, sent_at')
    .eq('company_id', targetInvite.company_id)
    .eq('employee_id', targetInvite.employee_id)
    .order('created_at', { ascending: false })
    .limit(1);
  if (Array.isArray(latestForEmp) && latestForEmp[0]) {
    if (latestForEmp[0].status === 'accepted') return genericOk;
    if (latestForEmp[0].sent_at) {
      const latestSentMs = new Date(latestForEmp[0].sent_at).getTime();
      if (Number.isFinite(latestSentMs) && nowMs - latestSentMs < cooldownMs) {
        return genericOk;
      }
    }
  }

  const { data: emp } = await serviceSb
    .from('employees')
    .select('id, company_id, auth_user_id, first_name, middle_name, last_name, official_email, employment_status')
    .eq('id', targetInvite.employee_id)
    .eq('company_id', targetInvite.company_id)
    .maybeSingle();

  if (!emp || emp.auth_user_id || String(emp.employment_status || '').toLowerCase() === 'exited') {
    return genericOk;
  }
  targetEmployee = emp;

  const invRes = await issueAndSendInvitation({
    sb: serviceSb,
    serviceSb,
    anonSb,
    actorUser: { company_id: targetEmployee.company_id, id: null },
    employee: targetEmployee,
    appOrigin,
    resend: true,
    mailer,
    now,
  });

  if (!invRes.ok && invRes.code === 'APP_URL_NOT_CONFIGURED') {
    return {
      ok: false,
      status: 503,
      code: 'APP_URL_NOT_CONFIGURED',
      detail: invRes.detail,
    };
  }

  if (invRes.ok && invRes.sent) {
    return {
      ...genericOk,
      sent: true,
      companyId: targetEmployee.company_id,
      employeeId: targetEmployee.id,
    };
  }

  return genericOk;
}

// ---------- CSV Bulk Employee Import ----------
function isBinarySpreadsheetBuffer(buf) {
  if (!Buffer.isBuffer(buf) || buf.length < 4) return false;
  // ZIP header (XLSX)
  if (buf[0] === 0x50 && buf[1] === 0x4b && (buf[2] === 0x03 || buf[2] === 0x05)) return true;
  // OLE2 header (XLS)
  if (buf[0] === 0xd0 && buf[1] === 0xcf && buf[2] === 0x11 && buf[3] === 0xe0) return true;
  return false;
}

function parseCsvMatrix(text) {
  const clean = String(text || '').replace(/^\uFEFF/, '');
  const rows = [];
  let row = [];
  let field = '';
  let inQuotes = false;

  for (let i = 0; i < clean.length; i += 1) {
    const ch = clean[i];
    if (inQuotes) {
      if (ch === '"') {
        if (clean[i + 1] === '"') {
          field += '"';
          i += 1;
        } else {
          inQuotes = false;
        }
      } else {
        field += ch;
      }
    } else if (ch === '"') {
      inQuotes = true;
    } else if (ch === ',') {
      row.push(field);
      field = '';
    } else if (ch === '\r') {
      if (clean[i + 1] === '\n') i += 1;
      row.push(field);
      rows.push(row);
      row = [];
      field = '';
    } else if (ch === '\n') {
      row.push(field);
      rows.push(row);
      row = [];
      field = '';
    } else {
      field += ch;
    }
  }
  if (field.length > 0 || row.length > 0) {
    row.push(field);
    rows.push(row);
  }
  return rows.filter((r) => r.some((cell) => String(cell || '').trim() !== ''));
}

const HEADER_ALIAS_MAP = new Map([
  ['first_name', 'first_name'],
  ['firstname', 'first_name'],
  ['first', 'first_name'],
  ['middle_name', 'middle_name'],
  ['middlename', 'middle_name'],
  ['last_name', 'last_name'],
  ['lastname', 'last_name'],
  ['last', 'last_name'],
  ['full_name', 'full_name'],
  ['name', 'full_name'],
  ['employee_name', 'full_name'],
  ['official_email', 'official_email'],
  ['email', 'official_email'],
  ['work_email', 'official_email'],
  ['email_address', 'official_email'],
  ['employee_id', 'employee_id'],
  ['emp_id', 'employee_id'],
  ['employee_number', 'employee_id'],
  ['employee_code', 'employee_id'],
  ['emp_code', 'employee_id'],
  ['phone', 'phone_number'],
  ['phone_number', 'phone_number'],
  ['mobile', 'phone_number'],
  ['mobile_number', 'phone_number'],
  ['contact', 'phone_number'],
  ['department', 'department'],
  ['department_name', 'department'],
  ['designation', 'designation'],
  ['designation_name', 'designation'],
  ['job_title', 'designation'],
  ['role', 'designation'],
  ['work_location', 'work_location'],
  ['location', 'work_location'],
  ['city', 'work_location'],
  ['date_of_join', 'date_of_join'],
  ['date_of_joining', 'date_of_join'],
  ['joining_date', 'date_of_join'],
  ['doj', 'date_of_join'],
  ['employment_type', 'employment_type'],
  ['reporting_manager_email', 'reporting_manager_email'],
  ['manager_email', 'reporting_manager_email'],
]);

function normalizeHeaderKey(raw) {
  const key = String(raw || '')
    .trim()
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, '_')
    .replace(/^_+|_+$/g, '');
  return HEADER_ALIAS_MAP.get(key) || null;
}

function parseEmployeeCsv(input) {
  if (Buffer.isBuffer(input) && isBinarySpreadsheetBuffer(input)) {
    return {
      ok: false,
      code: 'UNSUPPORTED_BINARY_FORMAT',
      detail: 'Please save or export your spreadsheet as a CSV (UTF-8) file and upload it again.',
    };
  }
  const text = Buffer.isBuffer(input) ? input.toString('utf8') : String(input || '');
  const matrix = parseCsvMatrix(text);
  if (matrix.length < 2) {
    return {
      ok: false,
      code: 'EMPTY_CSV',
      detail: 'The uploaded CSV file must include a header row and at least one employee row.',
    };
  }

  const headers = matrix[0].map(normalizeHeaderKey);
  if (!headers.includes('official_email')) {
    return {
      ok: false,
      code: 'MISSING_EMAIL_COLUMN',
      detail: 'CSV must include an email column (e.g. official_email or email).',
    };
  }
  if (!headers.includes('first_name') && !headers.includes('full_name')) {
    return {
      ok: false,
      code: 'MISSING_NAME_COLUMN',
      detail: 'CSV must include a name column (e.g. first_name or full_name).',
    };
  }

  const dataRows = matrix.slice(1);
  if (dataRows.length > MAX_IMPORT_ROWS) {
    return {
      ok: false,
      code: 'TOO_MANY_ROWS',
      detail: `Maximum ${MAX_IMPORT_ROWS} employee rows can be imported per upload.`,
    };
  }

  const records = dataRows.map((cells, idx) => {
    const obj = { rowNumber: idx + 2 };
    headers.forEach((key, colIdx) => {
      if (!key) return;
      obj[key] = String(cells[colIdx] ?? '').trim();
    });
    if (!obj.first_name && obj.full_name) {
      const parts = obj.full_name.split(/\s+/).filter(Boolean);
      obj.first_name = parts[0] || '';
      obj.last_name = parts.slice(1).join(' ');
    }
    obj.official_email = normalizeEmail(obj.official_email);
    return obj;
  });

  return { ok: true, rows: records };
}

async function resolveNamedId(sb, table, companyId, nameRaw, cacheMap) {
  const name = String(nameRaw || '').trim();
  if (!name) return null;
  const key = name.toLowerCase();
  if (cacheMap.has(key)) return cacheMap.get(key);

  const { data: created, error } = await sb
    .from(table)
    .insert({ company_id: companyId, name })
    .select('id, name')
    .single();
  if (!error && created?.id) {
    cacheMap.set(key, created.id);
    return created.id;
  }
  const { data: existing } = await sb
    .from(table)
    .select('id, name')
    .eq('company_id', companyId)
    .ilike('name', name)
    .maybeSingle();
  if (existing?.id) {
    cacheMap.set(key, existing.id);
    return existing.id;
  }
  return null;
}

async function bulkImportEmployeesWithInvitations({
  sb,
  serviceSb = null,
  anonSb = null,
  actorUser,
  fileBuffer,
  appOrigin,
  mailer = undefined,
  now = () => Date.now(),
}) {
  const parsed = parseEmployeeCsv(fileBuffer);
  if (!parsed.ok) {
    return { ok: false, status: 400, code: parsed.code, detail: parsed.detail };
  }

  const companyId = actorUser.company_id;
  const seatSummary = await getCompanySeatSummary(sb, companyId);
  let remainingSeats = seatSummary.availableSeats;
  let currentUsed = seatSummary.seatsUsed;

  const [{ data: existingEmps }, { data: existingDepts }, { data: existingDesigs }] = await Promise.all([
    sb.from('employees').select('id, official_email, employee_number').eq('company_id', companyId),
    sb.from('departments').select('id, name').eq('company_id', companyId),
    sb.from('designations').select('id, name').eq('company_id', companyId),
  ]);

  const knownEmails = new Set();
  const knownEmpNums = new Set();
  const managerByEmail = new Map();
  for (const e of existingEmps || []) {
    const em = normalizeEmail(e.official_email);
    if (em) {
      knownEmails.add(em);
      managerByEmail.set(em, e.id);
    }
    if (e.employee_number) knownEmpNums.add(String(e.employee_number).trim().toLowerCase());
  }

  const deptCache = new Map((existingDepts || []).map((d) => [String(d.name || '').trim().toLowerCase(), d.id]));
  const desigCache = new Map((existingDesigs || []).map((d) => [String(d.name || '').trim().toLowerCase(), d.id]));

  const createdEmployees = [];
  const errors = [];
  const seenEmailsInBatch = new Set();
  const seenEmpNumsInBatch = new Set();
  const pendingManagerLinks = [];

  for (const row of parsed.rows) {
    const firstName = String(row.first_name || '').trim();
    const email = normalizeEmail(row.official_email);
    if (!firstName) {
      errors.push({ row: row.rowNumber, email: email || null, reason: 'First name is required.' });
      continue;
    }
    if (!isValidEmail(email)) {
      errors.push({ row: row.rowNumber, email: email || null, reason: 'Valid official email is required.' });
      continue;
    }
    if (knownEmails.has(email) || seenEmailsInBatch.has(email)) {
      errors.push({ row: row.rowNumber, email, reason: 'An employee with this email already exists.' });
      continue;
    }

    const baseEmpNum = String(row.employee_id || '').trim() || `EMP-${Date.now().toString().slice(-6)}-${row.rowNumber}`;
    const empNumLower = baseEmpNum.toLowerCase();
    if (row.employee_id && (knownEmpNums.has(empNumLower) || seenEmpNumsInBatch.has(empNumLower))) {
      errors.push({ row: row.rowNumber, email, reason: `Employee ID "${baseEmpNum}" already exists.` });
      continue;
    }

    if (remainingSeats <= 0) {
      errors.push({
        row: row.rowNumber,
        email,
        reason: `Company employee limit reached (${currentUsed}/${seatSummary.maxEmployees} seats used). Deactivate an employee or upgrade your plan to free a seat.`,
      });
      continue;
    }

    const dateOfJoin = row.date_of_join && DATE_RE.test(row.date_of_join)
      ? row.date_of_join
      : new Date(now()).toISOString().slice(0, 10);

    const departmentId = await resolveNamedId(sb, 'departments', companyId, row.department, deptCache);
    const designationId = await resolveNamedId(sb, 'designations', companyId, row.designation, desigCache);

    // SECURITY: Always import as Basic Employee (admin_role: null, is_manager: false)
    const { data: created, error: insertErr } = await sb
      .from('employees')
      .insert({
        company_id: companyId,
        employee_number: baseEmpNum,
        first_name: firstName.slice(0, 80),
        middle_name: row.middle_name ? String(row.middle_name).trim().slice(0, 80) : null,
        last_name: String(row.last_name || '').trim().slice(0, 80),
        official_email: email,
        phone: row.phone_number ? String(row.phone_number).trim().slice(0, 32) : null,
        work_location: row.work_location ? String(row.work_location).trim().slice(0, 120) : null,
        department_id: departmentId,
        designation_id: designationId,
        date_of_join: dateOfJoin,
        employment_type: row.employment_type ? String(row.employment_type).trim().slice(0, 40) : 'Permanent',
        employment_status: 'prejoinee',
        admin_role: null,
        is_manager: false,
      })
      .select('id, company_id, auth_user_id, first_name, middle_name, last_name, official_email, employee_number, employment_status')
      .single();

    if (insertErr || !created) {
      if (isSeatLimitError(insertErr)) {
        remainingSeats = 0;
        errors.push({
          row: row.rowNumber,
          email,
          reason: `Company employee limit reached (${seatSummary.maxEmployees}/${seatSummary.maxEmployees} seats used). Deactivate an employee or upgrade your plan to free a seat.`,
        });
      } else {
        errors.push({
          row: row.rowNumber,
          email,
          reason: insertErr?.message || 'Failed to save employee record.',
        });
      }
      continue;
    }

    remainingSeats -= 1;
    currentUsed += 1;
    seenEmailsInBatch.add(email);
    seenEmpNumsInBatch.add(empNumLower);
    managerByEmail.set(email, created.id);
    createdEmployees.push(created);

    const mgrEmail = normalizeEmail(row.reporting_manager_email);
    if (mgrEmail) {
      pendingManagerLinks.push({ employeeId: created.id, managerEmail: mgrEmail });
    }
  }

  // Resolve reporting manager links after all batch rows exist
  for (const link of pendingManagerLinks) {
    const mgrId = managerByEmail.get(link.managerEmail);
    if (mgrId && mgrId !== link.employeeId) {
      await sb
        .from('employees')
        .update({ reporting_manager_id: mgrId })
        .eq('id', link.employeeId)
        .eq('company_id', companyId);
    }
  }

  // Send invitations ONLY for successfully created employees
  const invitations = { sent: 0, skipped: 0, failed: 0, details: [] };
  for (const emp of createdEmployees) {
    const invRes = await issueAndSendInvitation({
      sb,
      serviceSb,
      anonSb,
      actorUser,
      employee: emp,
      appOrigin,
      resend: false,
      mailer,
      now,
    });
    if (invRes.sent) invitations.sent += 1;
    else if (invRes.skipped) invitations.skipped += 1;
    else invitations.failed += 1;
    invitations.details.push({
      employee_id: emp.id,
      email: emp.official_email,
      status: invRes.sent ? 'sent' : invRes.skipped ? 'skipped' : 'failed',
      code: invRes.code || null,
      auth_flow: invRes.authFlow || null,
      auth_method: invRes.authMethod || null,
      detail: invRes.detail || null,
    });
  }

  return {
    ok: true,
    created: createdEmployees.length,
    failed: errors.length,
    queued: false,
    errors,
    invitations,
  };
}

module.exports = {
  KREDFLOW_EMAIL_LOGO_URL,
  KREDFLOW_EMAIL_TAGLINE,
  KREDFLOW_BRAND_FOOTER,
  KREDFLOW_COPYRIGHT,
  SAMPLE_EMPLOYEE_IMPORT_CSV,
  DEFAULT_INVITE_TTL_HOURS,
  INVITE_FEATURE_BULLETS,
  isValidEmail,
  isValidInvitationTokenFormat,
  isUuid,
  isUnactivatedInvitedAuthUser,
  generateInvitationToken,
  hashInvitationToken,
  resolveCompanyDisplayName,
  formatDisplayName,
  fetchCompanyBranding,
  buildEmployeeInvitationEmail,
  parseEmployeeCsv,
  issueAndSendInvitation,
  sendInvitationViaSupabaseAuth,
  validateInvitationToken,
  exchangeInvitationAuthSession,
  acceptInvitation,
  requestInvitationResend,
  RESEND_REQUEST_COOLDOWN_MS,
  bulkImportEmployeesWithInvitations,
};
