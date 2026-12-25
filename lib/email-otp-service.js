'use strict';

const crypto = require('crypto');
const nodemailer = require('nodemailer');

const OTP_TTL_SECONDS = 119; // Exactly 01:59
const OTP_TTL_MS = OTP_TTL_SECONDS * 1000;
const RESEND_COOLDOWN_SECONDS = 10;
const RESEND_COOLDOWN_MS = RESEND_COOLDOWN_SECONDS * 1000;
const MAX_VERIFY_ATTEMPTS = 5;
const MAX_SENDS_PER_EMAIL_HOUR = 10;
const MAX_SENDS_PER_IP_HOUR = 30;
const RATE_WINDOW_MS = 60 * 60 * 1000;
const CHALLENGE_RETENTION_MS = 30 * 60 * 1000; // Purge stale records after 30m

function escapeHtml(raw) {
  return String(raw ?? '')
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');
}

function normalizeEmail(email) {
  return String(email || '').trim().toLowerCase();
}

function maskEmail(email) {
  const clean = normalizeEmail(email);
  const atIdx = clean.indexOf('@');
  if (atIdx <= 0) return '***';
  const local = clean.slice(0, atIdx);
  const domain = clean.slice(atIdx + 1);
  if (!domain) return '***';
  const visibleCount = local.length <= 2 ? 1 : 2;
  const visible = local.slice(0, visibleCount);
  const maskedDomainParts = domain.split('.');
  const domainHead = maskedDomainParts[0] || '';
  const domainTail = maskedDomainParts.slice(1).join('.');
  const safeDomain =
    domainHead.length <= 2
      ? domain
      : `${domainHead.slice(0, 1)}${'*'.repeat(Math.min(3, domainHead.length - 1))}${domainHead.slice(-1)}${domainTail ? `.${domainTail}` : ''}`;
  return `${visible}***@${safeDomain}`;
}

function getGmailConfig() {
  const user = String(process.env.GMAIL_USER || process.env.SMTP_USER || '').trim();
  // Google displays 16-char App Passwords in groups of 4 separated by spaces.
  const appPassword = String(process.env.GMAIL_APP_PASSWORD || process.env.SMTP_PASS || '')
    .replace(/\s+/g, '')
    .trim();
  const fromName = String(process.env.GMAIL_FROM_NAME || 'KredFlow Technologies').trim().slice(0, 80) || 'KredFlow Technologies';
  return { user, appPassword, fromName };
}

function getGmailConfigStatus() {
  const { user, appPassword, fromName } = getGmailConfig();
  return {
    configured: Boolean(user && appPassword),
    fromName,
  };
}

function hashOtp(otp, salt) {
  return crypto.createHash('sha256').update(`${salt}:${String(otp)}`).digest();
}

function generateSixDigitOtp() {
  return String(crypto.randomInt(100000, 1000000));
}

function buildOtpEmailContent({ firstName, otp }) {
  const safeName = escapeHtml(firstName || 'there');
  const safeOtp = escapeHtml(otp);
  const subject = `${otp} is your KredFlow Technologies verification code`;
  const text = [
    `Hi ${firstName || 'there'},`,
    '',
    'Welcome to KredFlow Technologies!',
    `Your 6-digit email verification code is: ${otp}`,
    '',
    'This code expires in 01:59 (119 seconds). For your security, do not share this code with anyone.',
    '',
    'If you did not request this verification code, you can safely ignore this email.',
    '',
    '— KredFlow Technologies',
  ].join('\n');

  const html = `<!doctype html>
<html lang="en">
  <body style="margin:0;padding:0;background:#f5f6fa;font-family:-apple-system,BlinkMacSystemFont,'Segoe UI',Inter,Arial,sans-serif;color:#111827;">
    <table role="presentation" width="100%" cellspacing="0" cellpadding="0" style="padding:32px 16px;">
      <tr>
        <td align="center">
          <table role="presentation" width="100%" cellspacing="0" cellpadding="0" style="max-width:520px;background:#ffffff;border:1px solid #e5e7eb;border-radius:14px;overflow:hidden;">
            <tr>
              <td style="padding:24px 28px;border-bottom:1px solid #f1f5f9;">
                <div style="font-size:20px;font-weight:800;letter-spacing:-0.02em;color:#092354;">
                  K<span style="color:#d91f26;">&#8377;</span>EDFLOW <span style="font-size:11px;font-weight:600;letter-spacing:0.24em;color:#64748b;vertical-align:middle;margin-left:6px;">TECHNOLOGIES</span>
                </div>
              </td>
            </tr>
            <tr>
              <td style="padding:28px;">
                <h1 style="margin:0 0 12px;font-size:20px;font-weight:700;color:#0f172a;">Verify your email address</h1>
                <p style="margin:0 0 18px;font-size:14px;line-height:1.55;color:#475569;">
                  Hi ${safeName}, use the verification code below to complete your KredFlow Technologies account registration and activate your Free Forever plan.
                </p>
                <div style="margin:22px 0;padding:18px 20px;background:#f8fafc;border:1px solid #dbe4f0;border-radius:10px;text-align:center;">
                  <div style="font-size:11px;font-weight:600;letter-spacing:0.12em;text-transform:uppercase;color:#64748b;margin-bottom:8px;">One-Time Verification Code</div>
                  <div style="font-size:34px;font-weight:800;letter-spacing:0.28em;color:#092354;font-family:ui-monospace,SFMono-Regular,Menlo,monospace;">${safeOtp}</div>
                </div>
                <p style="margin:0 0 10px;font-size:13px;line-height:1.5;color:#475569;">
                  This code expires in <strong>01:59</strong> (119 seconds). Requesting a new code immediately invalidates this one.
                </p>
                <p style="margin:0;font-size:12px;line-height:1.5;color:#94a3b8;">
                  Never share this code with anyone. If you did not try to create a KredFlow Technologies account, please ignore this email.
                </p>
              </td>
            </tr>
            <tr>
              <td style="padding:16px 28px;background:#f8fafc;border-top:1px solid #f1f5f9;font-size:12px;color:#64748b;">
                &copy; ${new Date().getFullYear()} KredFlow Technologies. All rights reserved.
              </td>
            </tr>
          </table>
        </td>
      </tr>
    </table>
  </body>
</html>`;

  return { subject, text, html };
}

function createDefaultGmailMailer() {
  const { user, appPassword, fromName } = getGmailConfig();
  if (!user || !appPassword) {
    return null;
  }
  const transporter = nodemailer.createTransport({
    host: 'smtp.gmail.com',
    port: 465,
    secure: true,
    auth: { user, pass: appPassword },
    connectionTimeout: 10000,
    greetingTimeout: 10000,
    socketTimeout: 15000,
  });

  return {
    async sendMail({ to, subject, text, html }) {
      return transporter.sendMail({
        from: `"${fromName.replace(/"/g, '')}" <${user}>`,
        to,
        subject,
        text,
        html,
      });
    },
  };
}

function createEmailOtpService(options = {}) {
  const nowFn = typeof options.now === 'function' ? options.now : () => Date.now();
  const ttlMs = Number.isFinite(options.ttlMs) ? options.ttlMs : OTP_TTL_MS;
  const resendCooldownMs = Number.isFinite(options.resendCooldownMs)
    ? options.resendCooldownMs
    : RESEND_COOLDOWN_MS;
  const maxAttempts = Number.isFinite(options.maxAttempts) ? options.maxAttempts : MAX_VERIFY_ATTEMPTS;
  const maxSendsPerEmailHour = Number.isFinite(options.maxSendsPerEmailHour)
    ? options.maxSendsPerEmailHour
    : MAX_SENDS_PER_EMAIL_HOUR;
  const maxSendsPerIpHour = Number.isFinite(options.maxSendsPerIpHour)
    ? options.maxSendsPerIpHour
    : MAX_SENDS_PER_IP_HOUR;
  const getMailer =
    typeof options.getMailer === 'function' ? options.getMailer : createDefaultGmailMailer;
  const generateOtp = typeof options.generateOtp === 'function' ? options.generateOtp : generateSixDigitOtp;

  // Map challengeId -> challenge record
  const challengesById = new Map();
  // Map email -> active challengeId (so requesting a new OTP invalidates any previous OTP for that email)
  const activeChallengeByEmail = new Map();
  // Rate-limit timestamp logs
  const emailSendTimestamps = new Map();
  const ipSendTimestamps = new Map();

  function pruneStale(now) {
    for (const [id, rec] of challengesById.entries()) {
      if (now - rec.createdAt > CHALLENGE_RETENTION_MS || (rec.consumed && now - rec.updatedAt > 60_000)) {
        challengesById.delete(id);
        if (activeChallengeByEmail.get(rec.email) === id) {
          activeChallengeByEmail.delete(rec.email);
        }
      }
    }
    for (const [k, list] of emailSendTimestamps.entries()) {
      const fresh = list.filter((t) => now - t < RATE_WINDOW_MS);
      if (fresh.length === 0) emailSendTimestamps.delete(k);
      else emailSendTimestamps.set(k, fresh);
    }
    for (const [k, list] of ipSendTimestamps.entries()) {
      const fresh = list.filter((t) => now - t < RATE_WINDOW_MS);
      if (fresh.length === 0) ipSendTimestamps.delete(k);
      else ipSendTimestamps.set(k, fresh);
    }
  }

  function checkRateLimit(email, ip, now) {
    const emailHits = (emailSendTimestamps.get(email) || []).filter((t) => now - t < RATE_WINDOW_MS);
    if (emailHits.length >= maxSendsPerEmailHour) {
      return {
        ok: false,
        status: 429,
        code: 'RATE_LIMITED',
        detail: 'Too many OTP requests for this email address. Please wait before trying again.',
      };
    }
    if (ip) {
      const ipHits = (ipSendTimestamps.get(ip) || []).filter((t) => now - t < RATE_WINDOW_MS);
      if (ipHits.length >= maxSendsPerIpHour) {
        return {
          ok: false,
          status: 429,
          code: 'RATE_LIMITED',
          detail: 'Too many OTP requests from this network. Please wait before trying again.',
        };
      }
    }
    return { ok: true };
  }

  function recordSend(email, ip, now) {
    const eHits = (emailSendTimestamps.get(email) || []).filter((t) => now - t < RATE_WINDOW_MS);
    eHits.push(now);
    emailSendTimestamps.set(email, eHits);
    if (ip) {
      const iHits = (ipSendTimestamps.get(ip) || []).filter((t) => now - t < RATE_WINDOW_MS);
      iHits.push(now);
      ipSendTimestamps.set(ip, iHits);
    }
  }

  async function issueOtp({ registrationData, ip = '' }) {
    const now = nowFn();
    pruneStale(now);

    const email = normalizeEmail(registrationData?.email);
    if (!email) {
      return { ok: false, status: 400, code: 'VALIDATION_ERROR', detail: 'Please enter a valid work email address.' };
    }

    const mailer = getMailer();
    if (!mailer) {
      return {
        ok: false,
        status: 503,
        code: 'GMAIL_NOT_CONFIGURED',
        detail: 'Gmail email delivery is not configured yet. Set GMAIL_USER and GMAIL_APP_PASSWORD in server environment secrets to send real verification emails.',
      };
    }

    const existingId = activeChallengeByEmail.get(email);
    const existing = existingId ? challengesById.get(existingId) : null;
    if (existing && !existing.consumed && now - existing.lastSentAt < resendCooldownMs) {
      const waitSec = Math.max(1, Math.ceil((resendCooldownMs - (now - existing.lastSentAt)) / 1000));
      return {
        ok: false,
        status: 429,
        code: 'RESEND_COOLDOWN',
        retryAfterSeconds: waitSec,
        detail: `Please wait ${waitSec}s before requesting another verification code.`,
      };
    }

    const rl = checkRateLimit(email, ip, now);
    if (!rl.ok) return rl;

    const otp = generateOtp();
    const salt = crypto.randomBytes(16).toString('hex');
    const otpHash = hashOtp(otp, salt);
    const challengeId = crypto.randomBytes(18).toString('hex');
    const expiresAt = now + ttlMs;

    const { subject, text, html } = buildOtpEmailContent({
      firstName: registrationData.first_name,
      otp,
    });

    try {
      await mailer.sendMail({ to: email, subject, text, html });
    } catch (err) {
      const errMsg = err && err.code === 'EAUTH'
        ? 'Gmail authentication failed. Please check GMAIL_USER and GMAIL_APP_PASSWORD in server secrets.'
        : 'Could not send verification email via Gmail. Please check server Gmail configuration and try again.';
      return {
        ok: false,
        status: 502,
        code: 'GMAIL_SEND_FAILED',
        detail: errMsg,
      };
    }

    // Invalidate any previous OTP for this email ONLY after the new email succeeds
    if (existing && !existing.consumed) {
      existing.invalidated = true;
      existing.updatedAt = now;
    }

    recordSend(email, ip, now);

    const record = {
      challengeId,
      email,
      registrationData: { ...registrationData, email },
      salt,
      otpHash,
      version: (existing?.version || 0) + 1,
      attempts: 0,
      consumed: false,
      invalidated: false,
      createdAt: existing ? existing.createdAt : now,
      updatedAt: now,
      lastSentAt: now,
      expiresAt,
    };

    challengesById.set(challengeId, record);
    activeChallengeByEmail.set(email, challengeId);

    return {
      ok: true,
      challengeId,
      maskedEmail: maskEmail(email),
      expiresAt,
      expiresInSeconds: Math.round(ttlMs / 1000),
      resendCooldownSeconds: Math.round(resendCooldownMs / 1000),
    };
  }

  async function resendOtp({ challengeId, email, ip = '' }) {
    const now = nowFn();
    pruneStale(now);

    const rec = challengeId ? challengesById.get(String(challengeId)) : null;
    const cleanEmail = normalizeEmail(email || rec?.email);
    const activeId = cleanEmail ? activeChallengeByEmail.get(cleanEmail) : null;
    const target = rec || (activeId ? challengesById.get(activeId) : null);

    if (!target || target.consumed || (cleanEmail && target.email !== cleanEmail)) {
      return {
        ok: false,
        status: 404,
        code: 'CHALLENGE_NOT_FOUND',
        detail: 'Your signup session has expired. Please submit your registration details again.',
      };
    }

    return issueOtp({ registrationData: target.registrationData, ip });
  }

  function verifyOtp({ challengeId, email, otp }) {
    const now = nowFn();
    pruneStale(now);

    const cleanOtp = String(otp || '').replace(/\D/g, '');
    if (cleanOtp.length !== 6) {
      return {
        ok: false,
        status: 400,
        code: 'INVALID_OTP_FORMAT',
        detail: 'Please enter the 6-digit verification code sent to your email.',
      };
    }

    const rec = challengeId ? challengesById.get(String(challengeId)) : null;
    if (!rec) {
      return {
        ok: false,
        status: 404,
        code: 'CHALLENGE_NOT_FOUND',
        detail: 'Verification session not found or expired. Please request a new code.',
      };
    }

    const cleanEmail = normalizeEmail(email || rec.email);
    if (cleanEmail !== rec.email) {
      return {
        ok: false,
        status: 400,
        code: 'EMAIL_MISMATCH',
        detail: 'Email address does not match this verification session.',
      };
    }

    const activeId = activeChallengeByEmail.get(rec.email);
    if (rec.invalidated || (activeId && activeId !== rec.challengeId)) {
      return {
        ok: false,
        status: 400,
        code: 'OTP_INVALIDATED',
        detail: 'This verification code has been replaced by a newer code. Please enter the latest code sent to your email.',
      };
    }

    if (rec.consumed) {
      return {
        ok: false,
        status: 409,
        code: 'OTP_ALREADY_USED',
        detail: 'This verification code has already been used.',
      };
    }

    if (now > rec.expiresAt) {
      return {
        ok: false,
        status: 400,
        code: 'OTP_EXPIRED',
        detail: 'This verification code has expired after 01:59. Please click Resend OTP to receive a new code.',
      };
    }

    if (rec.attempts >= maxAttempts) {
      return {
        ok: false,
        status: 429,
        code: 'OTP_LOCKED',
        detail: 'Too many incorrect attempts. Please click Resend OTP to get a fresh verification code.',
      };
    }

    const expected = rec.otpHash;
    const actual = hashOtp(cleanOtp, rec.salt);
    const match =
      expected.length === actual.length && crypto.timingSafeEqual(expected, actual);

    if (!match) {
      rec.attempts += 1;
      rec.updatedAt = now;
      const remaining = Math.max(0, maxAttempts - rec.attempts);
      if (remaining === 0) {
        return {
          ok: false,
          status: 429,
          code: 'OTP_LOCKED',
          attemptsRemaining: 0,
          detail: 'Too many incorrect attempts. Please click Resend OTP to get a fresh verification code.',
        };
      }
      return {
        ok: false,
        status: 400,
        code: 'OTP_INVALID',
        attemptsRemaining: remaining,
        detail: `Incorrect verification code. ${remaining} attempt${remaining === 1 ? '' : 's'} remaining.`,
      };
    }

    // Consume atomically so the OTP cannot be replayed
    rec.consumed = true;
    rec.updatedAt = now;
    if (activeChallengeByEmail.get(rec.email) === rec.challengeId) {
      activeChallengeByEmail.delete(rec.email);
    }

    return {
      ok: true,
      registrationData: { ...rec.registrationData },
    };
  }

  return {
    issueOtp,
    resendOtp,
    verifyOtp,
    getStatus: getGmailConfigStatus,
  };
}

module.exports = {
  OTP_TTL_SECONDS,
  OTP_TTL_MS,
  RESEND_COOLDOWN_SECONDS,
  RESEND_COOLDOWN_MS,
  MAX_VERIFY_ATTEMPTS,
  escapeHtml,
  maskEmail,
  getGmailConfigStatus,
  buildOtpEmailContent,
  createEmailOtpService,
};
