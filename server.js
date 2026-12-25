'use strict';

const express = require('express');
const path = require('path');
const fs = require('fs');
const crypto = require('crypto');
const { getSanitizedResponse } = require('./lib/kapi-sanitizer');
const {
  buildMePermissions,
  authorizeApiRequest,
  getPolicyForUser,
} = require('./lib/role-policy');
const multer = require('multer');
const store = require('./lib/demo-rbac-store');
const { isSupabaseConfigured, checkSupabaseStatus, createUserSupabaseClient, createAnonSupabaseClient, createServiceSupabaseClient } = require('./lib/supabase-client');
const supabaseStore = require('./lib/supabase-store');
const companyProfileStore = require('./lib/company-profile-store');
const profileSectionsStore = require('./lib/profile-sections-store');
const hrmsOps = require('./lib/hrms-operations-store');
const subscriptionService = require('./lib/subscription-service');
const registrationService = require('./lib/registration-service');
const { createEmailOtpService, maskEmail, OTP_TTL_SECONDS } = require('./lib/email-otp-service');
const employeeInvitationService = require('./lib/employee-invitation-service');
const employeeLifecycle = require('./lib/employee-lifecycle-service');
const { MAX_PHOTO_BYTES, validateProfilePhotoFile } = require('./lib/profile-photo');
const { resolveAppOrigin } = require('./lib/app-url');

const emailOtpService = createEmailOtpService();
const loginEmailOtpChallenges = new Map();
const loginOtpEmailHits = new Map();
const loginOtpIpHits = new Map();
const inviteAcceptIpHits = new Map();

function getRequestOrigin(req) {
  return resolveAppOrigin(req);
}

function checkInviteRateLimit(ip) {
  const now = Date.now();
  const windowMs = 60 * 60 * 1000;
  const maxHits = 30;
  const key = String(ip || 'unknown');
  const recent = (inviteAcceptIpHits.get(key) || []).filter((ts) => now - ts < windowMs);
  if (recent.length >= maxHits) {
    inviteAcceptIpHits.set(key, recent);
    return false;
  }
  recent.push(now);
  inviteAcceptIpHits.set(key, recent);
  return true;
}

function apiError(res, status, code, message) {
  return res.status(status).json({
    status: 'error',
    error: { code, message, detail: message },
    message,
  });
}

function supabaseRequired(res, req, label, migrationHint = 'migrations 0001–0005') {
  const msg = `${label} (${req.method} ${req.originalUrl.split('?')[0]}) requires Supabase PostgreSQL. Run ${migrationHint} in Supabase SQL Editor and sign in with an authorized Supabase account.`;
  return apiError(res, 503, 'SUPABASE_SCHEMA_NOT_READY', msg);
}

const photoUpload = multer({
  storage: multer.memoryStorage(),
  limits: {
    fileSize: MAX_PHOTO_BYTES,
    files: 1,
    fields: 5,
  },
});

const csvUpload = multer({
  storage: multer.memoryStorage(),
  limits: {
    fileSize: 5 * 1024 * 1024, // 5 MB CSV limit
    files: 1,
    fields: 5,
  },
});

const app = express();
app.set('trust proxy', 1);
const PORT = Number(process.env.PORT) || 3000;
const HOST = '0.0.0.0';
const publicDir = path.join(__dirname, 'public');
const realDashboardHtml = path.join(publicDir, 'app', 'dashboard.html');

app.use(express.json({ limit: '2mb' }));

const DEMO_PASSWORD = process.env.DEMO_PASSWORD || 'Demo@2026';
const SESSION_COOKIE = 'kredily_demo_session';
// Session stores { userId, createdAt } ONLY — never stale role flags!
const sessions = new Map();
const clockStates = new Map();
const guideStates = new Map();
const sseClients = new Map(); // userId -> Set<{ res, companyId }>

function broadcastProfilePhotoChange(companyId, evt) {
  const payload = `event: profile_photo\ndata: ${JSON.stringify(evt)}\n\n`;
  for (const [, conns] of sseClients) {
    for (const entry of conns) {
      if (companyId && entry.companyId !== companyId) continue;
      try {
        entry.res.write(payload);
      } catch {
        conns.delete(entry);
      }
    }
  }
}

function broadcastDirectoryChange(companyId, evt) {
  if (!companyId) return;
  const payload = `event: directory_updated\ndata: ${JSON.stringify(evt || { at: Date.now() })}\n\n`;
  for (const [, conns] of sseClients) {
    for (const entry of conns) {
      if (entry.companyId !== companyId) continue;
      try {
        entry.res.write(payload);
      } catch {
        conns.delete(entry);
      }
    }
  }
}

function startEmployeesRealtimeListener() {
  const serviceSb = createServiceSupabaseClient();
  if (!serviceSb || typeof serviceSb.channel !== 'function') return null;
  try {
    const channel = serviceSb
      .channel('kredflow-employees-directory')
      .on(
        'postgres_changes',
        { event: '*', schema: 'public', table: 'employees' },
        (payload) => {
          const companyId = payload?.new?.company_id || payload?.old?.company_id;
          if (!companyId) return;
          broadcastDirectoryChange(companyId, {
            type: 'db_change',
            event: payload?.eventType || 'UPDATE',
            employeeId: payload?.new?.id || payload?.old?.id || null,
            at: Date.now(),
          });
        }
      )
      .subscribe();
    return channel;
  } catch (err) {
    console.warn('Employees Realtime listener unavailable:', err?.message || err);
    return null;
  }
}

// Push live permission updates over SSE to any connected session for that user
store.onPermissionChange((evt) => {
  const conns = sseClients.get(evt.userId);
  if (!conns || conns.size === 0) return;
  const payload = `event: permissions\ndata: ${JSON.stringify(evt)}\n\n`;
  for (const entry of conns) {
    try {
      entry.res.write(payload);
    } catch {
      conns.delete(entry);
    }
  }
});

function safeCompare(a, b) {
  const bufA = Buffer.from(String(a));
  const bufB = Buffer.from(String(b));
  if (bufA.length !== bufB.length) return false;
  return crypto.timingSafeEqual(bufA, bufB);
}

function parseCookies(header) {
  const out = {};
  if (!header) return out;
  header.split(';').forEach((part) => {
    const idx = part.indexOf('=');
    if (idx === -1) return;
    out[part.slice(0, idx).trim()] = decodeURIComponent(part.slice(idx + 1).trim());
  });
  return out;
}

function extractToken(req) {
  const auth = req.headers.authorization || '';
  if (auth.startsWith('Bearer ')) {
    const token = auth.slice(7).trim();
    if (token) return token;
  }
  const cookieToken = parseCookies(req.headers.cookie)[SESSION_COOKIE];
  if (cookieToken) return cookieToken;
  if (req.query && typeof req.query.token === 'string' && req.query.token.trim()) {
    return req.query.token.trim();
  }
  return null;
}

// Cached honest Supabase reachability & migration state (15s TTL; never fabricates readiness)
let supabaseStatusCache = { checkedAt: 0, status: null };
async function getLiveSupabaseStatus(force = false) {
  const now = Date.now();
  if (!force && supabaseStatusCache.status && now - supabaseStatusCache.checkedAt < 15000) {
    return supabaseStatusCache.status;
  }
  const status = await checkSupabaseStatus();
  supabaseStatusCache = { checkedAt: now, status };
  return status;
}

async function isSupabaseLive() {
  if (!isSupabaseConfigured()) return false;
  const st = await getLiveSupabaseStatus();
  return Boolean(st.configured && st.reachable && st.schemaReady);
}

// Same-origin CSRF check for mutating requests authenticated via HttpOnly session cookie.
const MUTATING_METHODS = new Set(['POST', 'PUT', 'PATCH', 'DELETE']);
app.use((req, res, next) => {
  if (!MUTATING_METHODS.has(req.method)) return next();
  const authHeader = String(req.headers.authorization || '');
  if (authHeader.startsWith('Bearer ')) return next();
  const cookieToken = parseCookies(req.headers.cookie)[SESSION_COOKIE];
  if (!cookieToken) return next();

  const originOrRef = req.headers.origin || req.headers.referer;
  if (!originOrRef) return next(); // Non-browser / direct same-origin request without Origin header
  try {
    const parsed = new URL(originOrRef);
    const reqHost = String(req.headers['x-forwarded-host'] || req.headers.host || '').split(',')[0].trim().toLowerCase();
    if (reqHost && parsed.host.toLowerCase() !== reqHost) {
      return res.status(403).json({
        status: 'error',
        error: { code: 'CSRF_ORIGIN_MISMATCH', detail: 'Cross-origin state-changing request rejected.' },
      });
    }
  } catch {
    return res.status(403).json({
      status: 'error',
      error: { code: 'CSRF_ORIGIN_INVALID', detail: 'Invalid request origin header.' },
    });
  }
  return next();
});

function getDemoSession(req) {
  const token = extractToken(req);
  if (!token || !sessions.has(token)) return null;
  const sess = sessions.get(token);
  const liveEmp = store.getEmployeeById(sess.userId);
  if (!liveEmp) {
    sessions.delete(token);
    return null;
  }
  return {
    token,
    emp: liveEmp,
    user: store.toPublicUser(liveEmp),
    createdAt: sess.createdAt,
  };
}

function getSession(req) {
  return getDemoSession(req);
}

async function requireAuth(req, res, next) {
  try {
    const live = await isSupabaseLive();
    const token = extractToken(req);
    if (!token) {
      return res.status(401).json({ status: 'error', error: 'Authentication required' });
    }
    if (live) {
      const sbFound = await supabaseStore.getEmployeeFromJwt(token);
      if (sbFound) {
        req.supabaseClient = sbFound.sb;
        req.demoSession = { token, emp: sbFound.emp, user: sbFound.user, createdAt: Date.now() };
        req.demoEmp = sbFound.user;
        req.demoToken = token;
        res.setHeader('X-Data-Mode', 'supabase-live');
        return next();
      }
      return res.status(401).json({ status: 'error', error: 'Invalid or expired Supabase session token' });
    }
    const found = getDemoSession(req);
    if (!found) return res.status(401).json({ status: 'error', error: 'Authentication required' });
    req.supabaseClient = null;
    req.demoSession = found;
    req.demoEmp = found.emp;
    req.demoToken = found.token;
    res.setHeader('X-Data-Mode', 'demo-in-memory');
    return next();
  } catch (err) {
    console.error('Auth middleware error:', err.message);
    return res.status(500).json({ status: 'error', error: 'Authentication check failed' });
  }
}

// Public-safe Supabase connection & schema readiness check (NEVER exposes secrets or keys)
app.get('/api/supabase/status', async (req, res) => {
  const force = req.query.refresh === '1';
  const status = await getLiveSupabaseStatus(force);
  const activeMode = status.configured && status.reachable && status.schemaReady ? 'supabase-live' : 'demo-in-memory';
  return res.json({ ok: true, activeMode, ...status });
});

function isSecureRequest(req) {
  const proto = String(req.headers['x-forwarded-proto'] || '').split(',')[0].trim().toLowerCase();
  return req.secure || proto === 'https';
}

function buildSessionCookie(req, token, maxAgeSec) {
  const base = `${SESSION_COOKIE}=${encodeURIComponent(token)}; Path=/; HttpOnly; Max-Age=${maxAgeSec}`;
  if (isSecureRequest(req)) {
    return `${base}; SameSite=None; Secure; Partitioned`;
  }
  return `${base}; SameSite=Lax`;
}

// --- Live Permission Event Stream (SSE) ---
app.get('/api/permissions/stream', requireAuth, (req, res) => {
  res.setHeader('Content-Type', 'text/event-stream');
  res.setHeader('Cache-Control', 'no-cache, no-transform');
  res.setHeader('Connection', 'keep-alive');
  res.flushHeaders?.();

  const userId = req.demoEmp.id;
  const entry = { res, companyId: req.demoEmp.company_id || 'demo' };
  if (!sseClients.has(userId)) sseClients.set(userId, new Set());
  sseClients.get(userId).add(entry);

  // Send current state immediately on connect
  res.write(
    `event: permissions\ndata: ${JSON.stringify({
      userId,
      permVersion: req.demoEmp.permVersion,
      roleKey: req.demoEmp.roleKey,
      isManager: req.demoEmp.isManager,
      reason: 'connected',
      at: Date.now(),
    })}\n\n`
  );

  const heartbeat = setInterval(() => {
    try {
      res.write(': ping\n\n');
    } catch {
      clearInterval(heartbeat);
    }
  }, 25000);

  req.on('close', () => {
    clearInterval(heartbeat);
    const conns = sseClients.get(userId);
    if (conns) {
      conns.delete(entry);
      if (conns.size === 0) sseClients.delete(userId);
    }
  });
});

// --- Auth Routes (Supabase Auth when live; local demo store only when unconfigured/unmigrated) ---
async function handleLogin(req, res) {
  try {
    const email = String(req.body?.email || '').trim().toLowerCase();
    const password = String(req.body?.password || '');
    if (await isSupabaseLive()) {
      const sbAuth = await supabaseStore.signInWithPassword(email, password);
      if (!sbAuth.ok) {
        // Complete pending company registration on first verified sign-in (e.g. after email confirmation)
        if (
          sbAuth.code === 'EMPLOYEE_NOT_LINKED' &&
          sbAuth.accessToken &&
          sbAuth.authUser?.user_metadata?.pending_company_registration === true
        ) {
          const userClient = createUserSupabaseClient(sbAuth.accessToken);
          const prov = await registrationService.provisionCompanyFromUserMetadata(userClient, sbAuth.authUser);
          if (!prov.ok) {
            return res.status(prov.status || 400).json({ ok: false, code: prov.code, error: prov.detail });
          }
          const reloaded = await supabaseStore.loadCurrentEmployee(userClient, sbAuth.authUser.id);
          if (!reloaded.ok) {
            return res.status(reloaded.status || 403).json({ ok: false, code: reloaded.code, error: reloaded.detail });
          }
          res.setHeader('Set-Cookie', buildSessionCookie(req, sbAuth.accessToken, 3600));
          res.setHeader('X-Data-Mode', 'supabase-live');
          return res.json({
            ok: true,
            mode: 'supabase-live',
            token: sbAuth.accessToken,
            user: reloaded.user,
            redirect_url: '/dashboard',
          });
        }
        const errorMsg =
          sbAuth.status === 401 && email.endsWith('@demo.kredily.local')
            ? 'Invalid login credentials — live Supabase Auth is active, so local demo accounts (e.g. ceo@demo.kredily.local) must first be created in Supabase Authentication and linked to a row in public.employees (with admin_role = \'ceo\' for CEO).'
            : sbAuth.detail || 'Authentication failed.';
        return res.status(sbAuth.status || 401).json({ ok: false, error: errorMsg });
      }
      res.setHeader('Set-Cookie', buildSessionCookie(req, sbAuth.token, 3600));
      res.setHeader('X-Data-Mode', 'supabase-live');
      return res.json({ ok: true, mode: 'supabase-live', token: sbAuth.token, user: sbAuth.user });
    }
    const emp = store.getEmployeeByEmail(email);
    if (!emp || !emp.hasLogin || !safeCompare(password, DEMO_PASSWORD)) {
      return res.status(401).json({
        ok: false,
        error: 'Invalid email or password. Use one of the demo credentials shown below.',
      });
    }
    const token = crypto.randomBytes(24).toString('hex');
    sessions.set(token, { userId: emp.id, createdAt: Date.now() });
    res.setHeader('Set-Cookie', buildSessionCookie(req, token, 86400));
    res.setHeader('X-Data-Mode', 'demo-in-memory');
    return res.json({ ok: true, mode: 'demo-in-memory', token, user: store.toPublicUser(emp) });
  } catch (err) {
    console.error('Login error:', err.message);
    return res.status(500).json({ ok: false, error: 'Login request failed.' });
  }
}

app.post('/api/demo/login', handleLogin);
app.post('/api/auth/login', handleLogin);

const LOGIN_EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
const LOGIN_OTP_RESEND_COOLDOWN_MS = 10_000;
const LOGIN_OTP_MAX_ATTEMPTS = 5;
const LOGIN_OTP_RATE_WINDOW_MS = 60 * 60 * 1000;
const LOGIN_OTP_MAX_PER_EMAIL_HOUR = 10;
const LOGIN_OTP_MAX_PER_IP_HOUR = 30;

function recordLoginOtpHit(map, key, now) {
  if (!key) return;
  const fresh = (map.get(key) || []).filter((t) => now - t < LOGIN_OTP_RATE_WINDOW_MS);
  fresh.push(now);
  map.set(key, fresh);
}

// --- Sign In with Email OTP (Supabase Auth ONLY — strictly separate from Sign Up OTP) ---
app.post('/api/auth/login/email-otp/send', async (req, res) => {
  try {
    const email = String(req.body?.email || '').trim().toLowerCase();
    if (!LOGIN_EMAIL_RE.test(email)) {
      return res.status(400).json({
        ok: false,
        code: 'VALIDATION_ERROR',
        error: 'Please enter a valid registered email address.',
      });
    }

    if (!(await isSupabaseLive())) {
      return res.status(503).json({
        ok: false,
        code: 'SUPABASE_NOT_READY',
        error: 'Sign In with Email OTP requires live Supabase Authentication.',
      });
    }

    const now = Date.now();
    const ip = getClientIp(req);
    const prev = loginEmailOtpChallenges.get(email);
    if (prev && now - prev.lastSentAt < LOGIN_OTP_RESEND_COOLDOWN_MS) {
      const waitSec = Math.max(1, Math.ceil((LOGIN_OTP_RESEND_COOLDOWN_MS - (now - prev.lastSentAt)) / 1000));
      return res.status(429).json({
        ok: false,
        code: 'RESEND_COOLDOWN',
        retryAfterSeconds: waitSec,
        error: `Please wait ${waitSec}s before requesting another login code.`,
      });
    }

    const emailHits = (loginOtpEmailHits.get(email) || []).filter((t) => now - t < LOGIN_OTP_RATE_WINDOW_MS);
    if (emailHits.length >= LOGIN_OTP_MAX_PER_EMAIL_HOUR) {
      return res.status(429).json({
        ok: false,
        code: 'RATE_LIMITED',
        error: 'Too many OTP requests for this email. Please try again later.',
      });
    }
    const ipHits = ip ? (loginOtpIpHits.get(ip) || []).filter((t) => now - t < LOGIN_OTP_RATE_WINDOW_MS) : [];
    if (ip && ipHits.length >= LOGIN_OTP_MAX_PER_IP_HOUR) {
      return res.status(429).json({
        ok: false,
        code: 'RATE_LIMITED',
        error: 'Too many OTP requests from this network. Please try again later.',
      });
    }

    // Double-check existing account when service role key is configured
    const existsCheck = await registrationService.checkEmailAlreadyRegistered(email);
    if (existsCheck.checked && !existsCheck.exists) {
      return res.status(404).json({
        ok: false,
        code: 'ACCOUNT_NOT_FOUND',
        error: 'No account found with this email. Please sign up first.',
      });
    }

    // Supabase Auth signInWithOtp with shouldCreateUser: false (never creates a new user)
    const sent = await supabaseStore.sendLoginEmailOtp(email);
    if (!sent.ok) {
      return res.status(sent.status || 400).json({
        ok: false,
        code: sent.code || 'OTP_SEND_FAILED',
        error: sent.detail || 'Could not send verification code.',
      });
    }

    recordLoginOtpHit(loginOtpEmailHits, email, now);
    recordLoginOtpHit(loginOtpIpHits, ip, now);

    const expiresAt = now + OTP_TTL_SECONDS * 1000;
    loginEmailOtpChallenges.set(email, {
      email,
      lastSentAt: now,
      expiresAt,
      attempts: 0,
    });

    return res.status(200).json({
      ok: true,
      maskedEmail: maskEmail(email),
      expiresAt,
      expiresInSeconds: OTP_TTL_SECONDS,
      resendCooldownSeconds: Math.round(LOGIN_OTP_RESEND_COOLDOWN_MS / 1000),
      message: `A 6-digit login code has been sent to ${maskEmail(email)}.`,
    });
  } catch (err) {
    console.error('Login Email OTP send error:', err.message);
    return res.status(500).json({ ok: false, error: 'Could not send login verification code. Please try again.' });
  }
});

app.post('/api/auth/login/email-otp/verify', async (req, res) => {
  try {
    const email = String(req.body?.email || '').trim().toLowerCase();
    const otp = String(req.body?.otp || '').replace(/\D/g, '');

    if (!LOGIN_EMAIL_RE.test(email)) {
      return res.status(400).json({
        ok: false,
        code: 'VALIDATION_ERROR',
        error: 'Please enter a valid registered email address.',
      });
    }
    if (otp.length !== 6) {
      return res.status(400).json({
        ok: false,
        code: 'INVALID_OTP_FORMAT',
        error: 'Please enter the 6-digit verification code sent to your email.',
      });
    }

    if (!(await isSupabaseLive())) {
      return res.status(503).json({
        ok: false,
        code: 'SUPABASE_NOT_READY',
        error: 'Sign In with Email OTP requires live Supabase Authentication.',
      });
    }

    const now = Date.now();
    const challenge = loginEmailOtpChallenges.get(email);
    if (!challenge || now > challenge.expiresAt) {
      return res.status(400).json({
        ok: false,
        code: 'OTP_EXPIRED',
        error: 'This verification code has expired after 01:59. Please click Resend OTP to receive a new code.',
      });
    }
    if (challenge.attempts >= LOGIN_OTP_MAX_ATTEMPTS) {
      return res.status(429).json({
        ok: false,
        code: 'OTP_LOCKED',
        error: 'Too many incorrect attempts. Please click Resend OTP to request a fresh code.',
      });
    }

    const verified = await supabaseStore.verifyLoginEmailOtp(email, otp);
    if (!verified.ok) {
      if (verified.status === 401) {
        challenge.attempts += 1;
        const remaining = Math.max(0, LOGIN_OTP_MAX_ATTEMPTS - challenge.attempts);
        if (remaining === 0) {
          return res.status(429).json({
            ok: false,
            code: 'OTP_LOCKED',
            error: 'Too many incorrect attempts. Please click Resend OTP to request a fresh code.',
          });
        }
        return res.status(401).json({
          ok: false,
          code: verified.code || 'INVALID_OTP',
          attemptsRemaining: remaining,
          error: `Incorrect verification code. ${remaining} attempt${remaining === 1 ? '' : 's'} remaining.`,
        });
      }
      return res.status(verified.status || 400).json({
        ok: false,
        code: verified.code || 'VERIFY_FAILED',
        error: verified.detail || 'Could not verify code.',
      });
    }

    loginEmailOtpChallenges.delete(email);
    res.setHeader('Set-Cookie', buildSessionCookie(req, verified.token, 3600));
    res.setHeader('X-Data-Mode', 'supabase-live');
    return res.json({
      ok: true,
      mode: 'supabase-live',
      token: verified.token,
      user: verified.user,
      redirect_url: '/dashboard',
    });
  } catch (err) {
    console.error('Login Email OTP verify error:', err.message);
    return res.status(500).json({ ok: false, error: 'Verification failed. Please try again.' });
  }
});

function getClientIp(req) {
  const fwd = String(req.headers['x-forwarded-for'] || '').split(',')[0].trim();
  return fwd || req.ip || req.socket?.remoteAddress || '';
}

app.get('/api/auth/email-otp-status', async (_req, res) => {
  const gmail = emailOtpService.getStatus();
  const supabaseLive = await isSupabaseLive();
  return res.json({
    ok: true,
    gmailConfigured: gmail.configured,
    fromName: gmail.fromName,
    supabaseLive,
    otpExpiresInSeconds: 119,
  });
});

app.post('/api/auth/register/send-otp', async (req, res) => {
  try {
    const validated = registrationService.validateRegistrationPayload(req.body || {});
    if (!validated.ok) {
      return res.status(validated.status || 400).json({
        ok: false,
        code: validated.code,
        error: validated.detail,
        message: validated.detail,
      });
    }

    if (!(await isSupabaseLive())) {
      const msg = 'Company registration requires live Supabase Authentication and PostgreSQL (migrations 0001–0007).';
      return res.status(503).json({ ok: false, code: 'SUPABASE_NOT_READY', error: msg, message: msg });
    }

    const dup = await registrationService.checkEmailAlreadyRegistered(validated.data.email);
    if (dup.checked && dup.exists) {
      const msg = 'An account with this work email already exists. Please sign in instead.';
      return res.status(409).json({ ok: false, code: 'DUPLICATE_EMAIL', error: msg, message: msg });
    }

    const issued = await emailOtpService.issueOtp({
      registrationData: validated.data,
      ip: getClientIp(req),
    });
    if (!issued.ok) {
      return res.status(issued.status || 400).json({
        ok: false,
        code: issued.code,
        retryAfterSeconds: issued.retryAfterSeconds,
        error: issued.detail,
        message: issued.detail,
      });
    }

    return res.status(200).json({
      ok: true,
      challengeId: issued.challengeId,
      maskedEmail: issued.maskedEmail,
      expiresAt: issued.expiresAt,
      expiresInSeconds: issued.expiresInSeconds,
      resendCooldownSeconds: issued.resendCooldownSeconds,
      message: `A 6-digit verification code has been sent to ${issued.maskedEmail}.`,
    });
  } catch (err) {
    console.error('Send OTP error:', err.message);
    return res.status(500).json({ ok: false, error: 'Could not send verification code. Please try again.' });
  }
});

app.post('/api/auth/register/resend-otp', async (req, res) => {
  try {
    const challengeId = String(req.body?.challengeId || '').trim();
    const email = String(req.body?.email || '').trim().toLowerCase();

    if (!(await isSupabaseLive())) {
      const msg = 'Company registration requires live Supabase Authentication and PostgreSQL.';
      return res.status(503).json({ ok: false, code: 'SUPABASE_NOT_READY', error: msg, message: msg });
    }

    const issued = await emailOtpService.resendOtp({
      challengeId,
      email,
      ip: getClientIp(req),
    });
    if (!issued.ok) {
      return res.status(issued.status || 400).json({
        ok: false,
        code: issued.code,
        retryAfterSeconds: issued.retryAfterSeconds,
        error: issued.detail,
        message: issued.detail,
      });
    }

    return res.status(200).json({
      ok: true,
      challengeId: issued.challengeId,
      maskedEmail: issued.maskedEmail,
      expiresAt: issued.expiresAt,
      expiresInSeconds: issued.expiresInSeconds,
      resendCooldownSeconds: issued.resendCooldownSeconds,
      message: `A new 6-digit verification code has been sent to ${issued.maskedEmail}. Your previous code is now invalid.`,
    });
  } catch (err) {
    console.error('Resend OTP error:', err.message);
    return res.status(500).json({ ok: false, error: 'Could not resend verification code. Please try again.' });
  }
});

app.post('/api/auth/register/verify-otp', async (req, res) => {
  try {
    const challengeId = String(req.body?.challengeId || '').trim();
    const email = String(req.body?.email || '').trim().toLowerCase();
    const otp = String(req.body?.otp || '').replace(/\D/g, '');

    if (!(await isSupabaseLive())) {
      const msg = 'Company registration requires live Supabase Authentication and PostgreSQL (migrations 0001–0007).';
      return res.status(503).json({ ok: false, code: 'SUPABASE_NOT_READY', error: msg, message: msg });
    }

    const verified = emailOtpService.verifyOtp({ challengeId, email, otp });
    if (!verified.ok) {
      return res.status(verified.status || 400).json({
        ok: false,
        code: verified.code,
        attemptsRemaining: verified.attemptsRemaining,
        error: verified.detail,
        message: verified.detail,
      });
    }

    const result = await registrationService.registerCompanyAccount(
      { ...verified.registrationData, confirm_password: verified.registrationData.password },
      { emailVerifiedByOtp: true, requireEmailOtp: true }
    );
    if (!result.ok) {
      return res.status(result.status || 400).json({
        ok: false,
        code: result.code,
        error: result.detail,
        message: result.detail,
      });
    }

    if (result.requiresEmailConfirmation) {
      return res.status(202).json({
        ok: true,
        mode: 'supabase-live',
        requiresEmailConfirmation: true,
        email: result.email,
        phone_verified: false,
        email_verified: true,
        plan: result.plan,
        message: result.message,
      });
    }

    res.setHeader('Set-Cookie', buildSessionCookie(req, result.token, 3600));
    res.setHeader('X-Data-Mode', 'supabase-live');
    return res.status(201).json({
      ok: true,
      mode: 'supabase-live',
      requiresEmailConfirmation: false,
      token: result.token,
      user: result.user,
      company: result.company,
      subscription: result.subscription,
      redirect_url: '/dashboard',
    });
  } catch (err) {
    console.error('Verify OTP error:', err.message);
    return res.status(500).json({ ok: false, error: 'Verification failed. Please try again.' });
  }
});

// Direct registration is disabled without verified Email OTP to prevent bypassing email verification.
app.post('/api/auth/register', async (req, res) => {
  const validated = registrationService.validateRegistrationPayload(req.body || {});
  if (!validated.ok) {
    return res.status(validated.status || 400).json({
      ok: false,
      code: validated.code,
      error: validated.detail,
      message: validated.detail,
    });
  }
  const msg = 'Email OTP verification is required before creating your account. Please request and verify an OTP via /api/auth/register/send-otp.';
  return res.status(400).json({ ok: false, code: 'EMAIL_OTP_REQUIRED', error: msg, message: msg });
});

app.post('/api/auth/forgot-password', async (req, res) => {
  try {
    const email = String(req.body?.email || '').trim().toLowerCase();
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(email)) {
      return res.status(400).json({ ok: false, error: 'Please enter a valid registered email address.' });
    }
    if (!(await isSupabaseLive())) {
      return res.status(503).json({
        ok: false,
        error: 'Password reset requires live Supabase Authentication.',
      });
    }
    const anon = createAnonSupabaseClient();
    if (!anon) {
      return res.status(503).json({ ok: false, error: 'Authentication service is not configured.' });
    }
    const origin = getRequestOrigin(req);
    if (!origin) {
      return res.status(503).json({
        ok: false,
        code: 'APP_URL_NOT_CONFIGURED',
        error: 'Deployed application URL (APP_URL) is not configured for password reset links.',
      });
    }
    const { error } = await anon.auth.resetPasswordForEmail(email, {
      redirectTo: `${origin}/login`,
    });
    if (error) {
      return res.status(400).json({ ok: false, error: error.message || 'Could not send password reset email.' });
    }
    // Generic message avoids disclosing whether an email exists
    return res.json({
      ok: true,
      message: 'If an account exists for that email address, a password reset link has been sent.',
    });
  } catch (err) {
    console.error('Forgot password error:', err.message);
    return res.status(500).json({ ok: false, error: 'Could not process password reset request.' });
  }
});

app.post('/api/demo/logout', (req, res) => {
  const found = getSession(req);
  if (found) sessions.delete(found.token);
  res.setHeader('Set-Cookie', buildSessionCookie(req, '', 0));
  return res.json({ ok: true, redirect_url: '/login' });
});

app.post('/api/logout/', (req, res) => {
  const found = getSession(req);
  if (found) sessions.delete(found.token);
  res.setHeader('Set-Cookie', buildSessionCookie(req, '', 0));
  return res.json({ ok: true, redirect_url: '/login' });
});

app.get('/api/demo/me', requireAuth, (req, res) => {
  return res.json({ ok: true, user: req.demoSession.user });
});

// --- Strictly Authorized In-Memory Demo RBAC Helper APIs ---
app.get('/api/demo/roster', requireAuth, (req, res) => {
  const policy = getPolicyForUser(req.demoEmp);
  if (!policy.capabilities.createManageAdmins && !policy.capabilities.editProfiles) {
    return res.status(403).json({
      ok: false,
      error: { code: 'PERMISSION_DENIED', detail: 'Admin or profile-edit permission required.' },
    });
  }
  return res.json({ ok: true, employees: store.getDemoRosterSummary() });
});

app.post('/api/demo/manager-designation', requireAuth, async (req, res) => {
  const { uuid, is_manager } = req.body || {};
  const result = req.supabaseClient
    ? await supabaseStore.setManagerDesignation(req.supabaseClient, req.demoEmp, String(uuid || ''), Boolean(is_manager))
    : store.setManagerDesignation(req.demoEmp, String(uuid || ''), Boolean(is_manager));
  if (!result.ok) {
    return res.status(result.status || 403).json({
      ok: false,
      error: { code: result.code, detail: result.detail },
      message: result.detail,
    });
  }
  return res.json(result);
});

app.post('/api/demo/admin-roles/assign', requireAuth, async (req, res) => {
  const { uuid, role_key } = req.body || {};
  const result = req.supabaseClient
    ? await supabaseStore.assignAdminRole(req.supabaseClient, req.demoEmp, String(uuid || ''), String(role_key || ''))
    : store.assignAdminRole(req.demoEmp, String(uuid || ''), String(role_key || ''));
  if (!result.ok) {
    return res.status(result.status || 403).json({
      ok: false,
      error: { code: result.code, detail: result.detail },
      message: result.detail,
    });
  }
  return res.json(req.supabaseClient ? { ok: true, admins: result.body } : result);
});

app.post('/api/demo/admin-roles/remove', requireAuth, async (req, res) => {
  const { uuid } = req.body || {};
  const result = req.supabaseClient
    ? await supabaseStore.removeAdminRole(req.supabaseClient, req.demoEmp, String(uuid || ''))
    : store.removeAdminRole(req.demoEmp, String(uuid || ''));
  if (!result.ok) {
    return res.status(result.status || 403).json({
      ok: false,
      error: { code: result.code, detail: result.detail },
      message: result.detail,
    });
  }
  return res.json(req.supabaseClient ? { ok: true, admins: result.body } : result);
});

app.post('/api/demo/employees', requireAuth, async (req, res) => {
  const result = req.supabaseClient
    ? await supabaseStore.createEmployee(req.supabaseClient, req.demoEmp, req.body || {})
    : store.createEmployee(req.demoEmp, req.body || {});
  if (!result.ok) {
    return res.status(result.status || 403).json({
      ok: false,
      error: { code: result.code, detail: result.detail },
      message: result.detail,
    });
  }
  return res.status(201).json(result);
});

// --- Real Kredily React SPA API Endpoints (Schema-Preserving, Live RBAC, PII-Sanitized) ---
app.get('/api/me/', requireAuth, async (req, res) => {
  const base = getSanitizedResponse('/api/me');
  const data = base && base.isJson && base.body && base.body.data ? { ...base.body.data } : {};
  const u = req.demoSession.user;
  const perms = buildMePermissions(req.demoEmp);
  const [logoUrl, companyInfo] = req.supabaseClient
    ? await Promise.all([
        supabaseStore.getProfilePhotoSignedUrl(req.supabaseClient, req.demoEmp, req.demoEmp.id),
        supabaseStore.getCompanyLogoInfo(req.supabaseClient, req.demoEmp),
      ])
    : [req.demoEmp.employee_logo || '', null];
  return res.json({
    data: {
      ...data,
      id: u.id,
      name: u.name,
      logo: logoUrl,
      number: u.employee_number,
      dept: u.dept,
      designation: u.designation,
      permVersion: req.demoEmp.permVersion,
      ...perms,
      isKredilyOps: false,
      isSubscriptionOps: false,
      isSupportStaff: false,
      isSurveyResearch: false,
      isDeletionOps: false,
      isKredsyncOps: false,
      kredsyncOps: { can_view: false, can_add: false, can_change: false, can_delete: false, visible: false },
      org: {
        id: companyInfo?.id || '1001',
        name: companyInfo?.name || (req.supabaseClient ? (data?.org?.name || 'Company HRMS') : 'Acme Technologies Pvt Ltd'),
        logo: companyInfo?.logo || '',
      },
    },
  });
});

// --- Profile Personal Read & Profile Picture Upload (Existing SPA endpoint: POST /kapi/v1/me/upload-photo/) ---
function parseSinglePhoto(req, res, next) {
  photoUpload.single('image_file')(req, res, (err) => {
    if (!err) return next();
    if (err.code === 'LIMIT_FILE_SIZE') {
      const msg = 'Image exceeds the maximum allowed size of 2 MB.';
      return res.status(400).json({
        status: 'error',
        error: { code: 'IMAGE_TOO_LARGE', message: msg, detail: msg },
        message: msg,
      });
    }
    const msg = err.message || 'Invalid multipart image upload.';
    return res.status(400).json({
      status: 'error',
      error: { code: 'UPLOAD_PARSE_ERROR', message: msg, detail: msg },
      message: msg,
    });
  });
}

async function handleProfilePhotoUpload(req, res, targetEmployeeId) {
  try {
    // 1. Always validate the cropped image first (magic bytes, format, size <= 2 MB)
    const validated = validateProfilePhotoFile(req.file, req.body?.image_type);
    if (!validated.ok) {
      return res.status(validated.status).json({
        status: 'error',
        error: { code: validated.code, detail: validated.detail },
        message: validated.detail,
      });
    }

    // 2. Live Supabase Storage upload + DB update (NEVER fake success if unmigrated/unconfigured!)
    if (!req.supabaseClient) {
      const sbStatus = await getLiveSupabaseStatus();
      const reason = !sbStatus.configured
        ? 'Supabase is not configured. Set SUPABASE_URL and SUPABASE_PUBLISHABLE_KEY before uploading profile photos.'
        : "Supabase Storage upload is not ready yet: run migrations 0001, 0002, and 0003 (creates the private 'profile-photos' bucket and employees.employee_logo column) in Supabase SQL Editor, then sign in with a Supabase employee account.";
      return res.status(503).json({
        status: 'error',
        error: { code: 'SUPABASE_STORAGE_NOT_READY', detail: reason },
        message: reason,
      });
    }

    const result = await supabaseStore.uploadProfilePhoto(
      req.supabaseClient,
      req.demoEmp,
      targetEmployeeId || req.demoEmp.id,
      req.file,
      req.body?.image_type
    );
    if (!result.ok) {
      return res.status(result.status || 500).json({
        status: 'error',
        error: { code: result.code, detail: result.detail },
        message: result.detail,
      });
    }

    // 3. Notify all connected sessions in the same company for live avatar sync
    broadcastProfilePhotoChange(req.demoEmp.company_id, {
      type: 'profile_photo',
      userId: targetEmployeeId || req.demoEmp.id,
      employee_logo: result.signedUrl,
      employee_logo_type: result.imageType,
      updatedAt: result.updatedAt,
    });

    return res.json({
      status: 'success',
      data: {
        employee_logo: result.signedUrl,
        employee_logo_type: result.imageType,
        storage_path: result.storagePath,
        updated_at: result.updatedAt,
      },
      message: 'Profile photo updated',
    });
  } catch (err) {
    console.error('Profile photo upload error:', err.message);
    return res.status(500).json({
      status: 'error',
      error: { code: 'UPLOAD_ERROR', detail: err.message || 'Unexpected upload failure.' },
      message: err.message || 'Unexpected upload failure.',
    });
  }
}

// --- Server-Side Free Forever Plan Gating Middleware ---
// Fast path: non-gated core HRMS / payroll / statutory / self-service / clock-in routes pass straight through.
// Blocked premium prefixes authenticate first and check the company's live subscription in public.company_subscriptions.
app.use('/kapi/v1', (req, res, next) => {
  const blockedRule = subscriptionService.matchesBlockedPrefix(req.originalUrl);
  if (!blockedRule) return next();
  return requireAuth(req, res, async () => {
    try {
      const sub = req.supabaseClient
        ? await subscriptionService.getCompanySubscription(req.supabaseClient, req.demoEmp?.company_id)
        : subscriptionService.defaultFreeForeverSubscription(req.demoEmp?.company_id || null);
      const access = subscriptionService.checkFreeForeverApiAccess(sub, req.originalUrl);
      if (!access.allowed) {
        return res.status(access.status || 403).json({
          status: 'error',
          error: {
            code: access.code,
            gate: access.gate,
            feature: access.featureName,
            message: access.detail,
            detail: access.detail,
          },
          message: access.detail,
        });
      }
      return next();
    } catch (err) {
      console.error('Plan gate error:', err.message);
      return apiError(res, 500, 'PLAN_CHECK_FAILED', 'Unable to verify subscription plan access.');
    }
  });
});

// --- Live Subscription & Entitlements Endpoints (backed by public.company_subscriptions) ---
async function resolveSubscriptionAndSeats(req) {
  const companyId = req.demoEmp?.company_id || null;
  if (!req.supabaseClient) {
    return {
      sub: subscriptionService.defaultFreeForeverSubscription(companyId),
      seatsUsed: store.listEmployees ? store.listEmployees().length : 1,
    };
  }
  const [sub, seatSummary] = await Promise.all([
    subscriptionService.getCompanySubscription(req.supabaseClient, companyId),
    employeeLifecycle.getCompanySeatSummary(req.supabaseClient, companyId),
  ]);
  return { sub, seatsUsed: seatSummary.seatsUsed, seatSummary };
}

app.get('/kapi/v1/subscription/overview/', requireAuth, async (req, res) => {
  const { sub, seatsUsed, seatSummary } = await resolveSubscriptionAndSeats(req);
  return res.json(subscriptionService.buildOverviewPayload(sub, seatSummary || seatsUsed));
});

app.get('/kapi/v1/subscription/entitlements/', requireAuth, async (req, res) => {
  const { sub, seatsUsed, seatSummary } = await resolveSubscriptionAndSeats(req);
  return res.json(subscriptionService.buildEntitlementsPayload(sub, seatSummary || seatsUsed));
});

app.get('/kapi/v1/subscription/entitlements/gates/', requireAuth, async (req, res) => {
  const { sub } = await resolveSubscriptionAndSeats(req);
  return res.json(subscriptionService.buildGatesPayload(sub));
});

app.post('/kapi/v1/me/upload-photo/', requireAuth, parseSinglePhoto, (req, res) =>
  handleProfilePhotoUpload(req, res, req.demoEmp.id)
);

app.post('/kapi/v1/employees/:uu/upload-photo/', requireAuth, parseSinglePhoto, (req, res) =>
  handleProfilePhotoUpload(req, res, String(req.params.uu || '').trim())
);

app.get('/kapi/v1/me/personal/', requireAuth, async (req, res) => {
  if (req.supabaseClient) {
    const result = await supabaseStore.getPersonalProfilePayload(req.supabaseClient, req.demoEmp, req.demoEmp.id);
    if (!result.ok) return res.status(result.status || 400).json({ status: 'error', message: result.detail });
    return res.json(result.body);
  }
  const base = getSanitizedResponse('/kapi/v1/me/personal');
  const payload = base && base.isJson ? JSON.parse(JSON.stringify(base.body)) : { status: 'success', data: { personal: {} } };
  if (payload.data && payload.data.personal) {
    const u = req.demoSession.user;
    const parts = String(u.name || '').trim().split(/\s+/);
    payload.data.personal.first_name = parts[0] || '';
    payload.data.personal.last_name = parts.slice(1).join(' ') || '';
    payload.data.personal.official_email = u.email || '';
    payload.data.personal.employee_logo = req.demoEmp.employee_logo || '';
    payload.data.personal.employee_logo_type = req.demoEmp.employee_logo_type || 'square';
    payload.data.personal.is_admin_view = false;
  }
  return res.json(payload);
});

app.get('/kapi/v1/employees/:uu/personal/', requireAuth, async (req, res) => {
  const targetUu = String(req.params.uu || '').trim();
  if (req.supabaseClient) {
    const result = await supabaseStore.getPersonalProfilePayload(req.supabaseClient, req.demoEmp, targetUu);
    if (!result.ok) return res.status(result.status || 403).json({ status: 'error', message: result.detail });
    return res.json(result.body);
  }
  const emp = store.getEmployeeById(targetUu);
  if (!emp) return res.status(404).json({ status: 'error', message: 'Employee not found.' });
  const base = getSanitizedResponse('/kapi/v1/me/personal');
  const payload = base && base.isJson ? JSON.parse(JSON.stringify(base.body)) : { status: 'success', data: { personal: {} } };
  if (payload.data && payload.data.personal) {
    payload.data.personal.first_name = emp.first_name || '';
    payload.data.personal.last_name = emp.last_name || '';
    payload.data.personal.official_email = emp.email || '';
    payload.data.personal.employee_logo = emp.employee_logo || '';
    payload.data.personal.is_admin_view = emp.id !== req.demoEmp.id;
  }
  return res.json(payload);
});

// Local interactive clock state merged cleanly into captured dashboard bootstrap schema
app.get('/kapi/v1/company/dashboard/bootstrap/', requireAuth, async (req, res) => {
  const base = getSanitizedResponse(req.path);
  if (!base || !base.isJson) return res.status(404).json({ status: 'error', error: 'Missing bootstrap schema' });
  const payload = JSON.parse(JSON.stringify(base.body));
  const u = req.demoSession.user;
  const policy = getPolicyForUser(req.demoEmp);
  const clk = req.supabaseClient
    ? await supabaseStore.getClockStatus(req.supabaseClient, req.demoEmp)
    : (clockStates.get(u.id) || { clocked_in: false, time_in: null });
  const [logoUrl, companyInfo] = req.supabaseClient
    ? await Promise.all([
        supabaseStore.getProfilePhotoSignedUrl(req.supabaseClient, req.demoEmp, req.demoEmp.id),
        supabaseStore.getCompanyLogoInfo(req.supabaseClient, req.demoEmp),
      ])
    : [req.demoEmp.employee_logo || '', null];
  if (payload.data && payload.data.shell) {
    payload.data.shell.company_name = companyInfo?.name || (req.supabaseClient ? (payload.data.shell.company_name || 'Company HRMS') : 'Acme Technologies Pvt Ltd');
    payload.data.shell.company_logo = companyInfo?.logo || '';
    payload.data.shell.company_domain = companyInfo?.domain_name || (req.supabaseClient ? '' : 'acme-demo.local');
    payload.data.shell.employee_name = u.name;
    payload.data.shell.employee_logo = logoUrl;
    payload.data.shell.employee_designation = u.designation;
    payload.data.shell.employee_department = u.dept;
    payload.data.shell.role = policy.apiRole;
    payload.data.shell.role_display = u.role;
    payload.data.shell.is_admin = policy.isAdmin;
  }
  if (payload.data && payload.data.clock_status) {
    payload.data.clock_status.clocked_in = clk.clocked_in;
    payload.data.clock_status.time_in = clk.time_in;
  }
  return res.json(payload);
});

app.post('/kapi/v1/company/dashboard/clock/', requireAuth, async (req, res) => {
  if (req.supabaseClient) {
    const cur = await supabaseStore.getClockStatus(req.supabaseClient, req.demoEmp);
    const result = cur.clocked_in
      ? await supabaseStore.clockOut(req.supabaseClient)
      : await supabaseStore.clockIn(req.supabaseClient, 'web', 'present');
    if (!result.ok) {
      return res.status(result.status || 400).json({ status: 'error', error: { code: result.code, detail: result.detail }, message: result.detail });
    }
    const next = {
      clocked_in: !cur.clocked_in,
      time_in: result.record?.clock_in_at || null,
      time_out: result.record?.clock_out_at || null,
    };
    return res.json({ status: 'success', data: next, message: 'Updated' });
  }
  const u = req.demoSession.user;
  const cur = clockStates.get(u.id) || { clocked_in: false, time_in: null };
  const next = cur.clocked_in
    ? { clocked_in: false, time_in: null }
    : { clocked_in: true, time_in: new Date().toLocaleTimeString('en-US', { hour: '2-digit', minute: '2-digit' }) };
  clockStates.set(u.id, next);
  return res.json({ status: 'success', data: next, message: 'Updated' });
});

app.post('/kapi/v1/attendance/attendanceLog/clockIn/', requireAuth, async (req, res) => {
  if (req.supabaseClient) {
    const source = String(req.body?.source || 'web');
    const status = String(req.body?.status || 'present');
    const result = await supabaseStore.clockIn(req.supabaseClient, source, status);
    if (!result.ok) return res.status(result.status || 400).json({ status: 'error', message: result.detail });
    return res.json({ status: 'success', data: result.record, message: 'Clocked in' });
  }
  const u = req.demoSession.user;
  const next = { clocked_in: true, time_in: new Date().toLocaleTimeString('en-US', { hour: '2-digit', minute: '2-digit' }) };
  clockStates.set(u.id, next);
  return res.json({ status: 'success', data: next, message: 'Clocked in' });
});

app.put('/kapi/v1/attendance/attendanceLog/clockOut/', requireAuth, async (req, res) => {
  if (req.supabaseClient) {
    const result = await supabaseStore.clockOut(req.supabaseClient);
    if (!result.ok) return res.status(result.status || 400).json({ status: 'error', message: result.detail });
    return res.json({ status: 'success', data: result.record, message: 'Clocked out' });
  }
  const u = req.demoSession.user;
  const next = { clocked_in: false, time_in: null };
  clockStates.set(u.id, next);
  return res.json({ status: 'success', data: next, message: 'Clocked out' });
});

app.get('/kapi/v1/attendance/attendanceLog/admin_rules/', requireAuth, async (req, res) => {
  if (req.supabaseClient) {
    const result = await supabaseStore.getAttendanceRulesPayload(req.supabaseClient, req.demoEmp);
    if (!result.ok) return res.status(result.status || 400).json({ status: 'error', message: result.detail });
    return res.json(result.body);
  }
  const found = getSanitizedResponse('/kapi/v1/attendance/attendanceLog/admin_rules');
  return res.json(found && found.isJson ? found.body : { status: 'success', data: { rules: [] }, message: 'OK' });
});

app.post('/kapi/v1/attendance/rule_set/assignEmployeeWithRule/', requireAuth, async (req, res) => {
  if (req.supabaseClient) {
    const result = await supabaseStore.assignAttendanceRule(req.supabaseClient, req.demoEmp, req.body || {});
    if (!result.ok) return apiError(res, result.status || 403, result.code || 'ERROR', result.detail);
    return res.json({ status: 'success', data: result.assignment, message: 'Attendance rule assigned' });
  }
  return supabaseRequired(res, req, 'Attendance rule assignment', 'migrations 0001–0002');
});

// Work-week rules & assignments
app.get('/kapi/v1/company/settings/workweek/', requireAuth, async (req, res) => {
  if (req.supabaseClient) {
    const result = await supabaseStore.getWorkWeekRulesPayload(req.supabaseClient, req.demoEmp);
    if (!result.ok) return apiError(res, result.status || 400, result.code || 'ERROR', result.detail);
    return res.json(result.body);
  }
  const found = getSanitizedResponse('/kapi/v1/company/settings/workweek');
  return res.json(found && found.isJson ? found.body : { status: 'success', data: { rules: [] }, message: 'OK' });
});

app.post('/kapi/v1/company/settings/workweek/assignments/', requireAuth, async (req, res) => {
  if (req.supabaseClient) {
    const result = await supabaseStore.assignWorkWeekRule(req.supabaseClient, req.demoEmp, req.body || {});
    if (!result.ok) return apiError(res, result.status || 403, result.code || 'ERROR', result.detail);
    return res.json({ status: 'success', data: result.assignment, message: 'Work-week rule assigned' });
  }
  return supabaseRequired(res, req, 'Work-week rule assignment', 'migrations 0001–0002');
});

app.get('/kapi/v1/me/work-week/', requireAuth, async (req, res) => {
  if (req.supabaseClient) {
    const result = await supabaseStore.getMeWorkWeekPayload(req.supabaseClient, req.demoEmp);
    if (!result.ok) return res.status(result.status || 400).json({ status: 'error', message: result.detail });
    return res.json(result.body);
  }
  const found = getSanitizedResponse('/kapi/v1/me/work-week');
  return res.json(found && found.isJson ? found.body : { status: 'success', data: null, message: 'OK' });
});

// --- Stateful Role-Based Kredily Endpoints (exact original paths & schemas) ---
// 1. Admin Roles Manager (Company Profile -> Admin tab)
app.get('/kapi/v1/company/profile/admins/', requireAuth, async (req, res) => {
  const authz = authorizeApiRequest(req.path, req.method, req.demoEmp);
  if (!authz.allowed) {
    return res.status(403).json({ status: 'error', error: { code: authz.code, detail: authz.detail }, message: authz.detail });
  }
  if (req.supabaseClient) {
    const result = await supabaseStore.getAdminsPayload(req.supabaseClient, req.demoEmp);
    if (!result.ok) return res.status(result.status || 400).json({ status: 'error', message: result.detail });
    return res.json(result.body);
  }
  return res.json(store.getAdminsPayload());
});

app.post('/kapi/v1/company/profile/admins/', requireAuth, async (req, res) => {
  const { role_key, uuid } = req.body || {};
  if (req.supabaseClient) {
    const result = await supabaseStore.assignAdminRole(req.supabaseClient, req.demoEmp, String(uuid || ''), String(role_key || ''));
    if (!result.ok) {
      return res.status(result.status || 403).json({ status: 'error', error: { code: result.code, detail: result.detail }, message: result.detail });
    }
    return res.json(result.body);
  }
  const result = store.assignAdminRole(req.demoEmp, String(uuid || ''), String(role_key || ''));
  if (!result.ok) {
    return res.status(result.status || 403).json({ status: 'error', error: { code: result.code, detail: result.detail }, message: result.detail });
  }
  return res.json(result.admins);
});

app.delete('/kapi/v1/company/profile/admins/', requireAuth, async (req, res) => {
  const { uuid } = req.body || {};
  if (req.supabaseClient) {
    const result = await supabaseStore.removeAdminRole(req.supabaseClient, req.demoEmp, String(uuid || ''));
    if (!result.ok) {
      return res.status(result.status || 403).json({ status: 'error', error: { code: result.code, detail: result.detail }, message: result.detail });
    }
    return res.json(result.body);
  }
  const result = store.removeAdminRole(req.demoEmp, String(uuid || ''));
  if (!result.ok) {
    return res.status(result.status || 403).json({ status: 'error', error: { code: result.code, detail: result.detail }, message: result.detail });
  }
  return res.json(result.admins);
});

app.get('/kapi/v1/company/profile/overview/', requireAuth, async (req, res) => {
  const base = getSanitizedResponse('/kapi/v1/company/profile/overview');
  const payload = base && base.isJson ? JSON.parse(JSON.stringify(base.body)) : { status: 'success', data: {} };
  if (req.supabaseClient) {
    const ov = await supabaseStore.getCompanyOverviewStats(req.supabaseClient, req.demoEmp);
    if (ov.ok) {
      if (payload.data?.stats) payload.data.stats.employees = ov.employeeCount;
      if (ov.company && payload.data?.company) {
        if (ov.company.name) payload.data.company.brand_name = ov.company.name;
        if (ov.company.legal_name) payload.data.company.legal_name = ov.company.legal_name;
        if (ov.company.domain_name) payload.data.company.domain_name = ov.company.domain_name;
        if (ov.company.website) payload.data.company.website = ov.company.website;
        payload.data.company.logo = ov.company.logo || '';
        payload.data.company.logo_type = ov.company.logo_type || 'square';
      }
    }
  } else if (payload.data?.stats) {
    payload.data.stats.employees = store.getAllEmployees().length;
  }
  return res.json(payload);
});

// Company Profile logo upload (distinct from employee profile photo: POST /kapi/v1/me/upload-photo/)
app.post('/kapi/v1/company/profile/upload-logo/', requireAuth, parseSinglePhoto, async (req, res) => {
  try {
    const policy = getPolicyForUser(req.demoEmp);
    if (!policy.capabilities.createManageAdmins && !policy.capabilities.editProfiles) {
      const msg = 'Only authorized company admins (CEO, HR Admin, or HR Executive) can update the company logo.';
      return res.status(403).json({
        status: 'error',
        error: { code: 'PERMISSION_DENIED', message: msg, detail: msg },
        message: msg,
      });
    }

    const validated = validateProfilePhotoFile(req.file, req.body?.image_type);
    if (!validated.ok) {
      return res.status(validated.status).json({
        status: 'error',
        error: { code: validated.code, message: validated.detail, detail: validated.detail },
        message: validated.detail,
      });
    }

    if (!req.supabaseClient) {
      const sbStatus = await getLiveSupabaseStatus();
      const reason = !sbStatus.configured
        ? 'Supabase is not configured. Set SUPABASE_URL and SUPABASE_PUBLISHABLE_KEY before uploading the company logo.'
        : 'Supabase Storage is not ready yet for Company Logo uploads (POST /kapi/v1/company/profile/upload-logo/). Run migrations 0001–0004 in Supabase SQL Editor and sign in with an authorized admin Supabase account.';
      return res.status(503).json({
        status: 'error',
        error: { code: 'SUPABASE_STORAGE_NOT_READY', message: reason, detail: reason },
        message: reason,
      });
    }

    const result = await supabaseStore.uploadCompanyLogo(
      req.supabaseClient,
      req.demoEmp,
      req.file,
      req.body?.image_type
    );
    if (!result.ok) {
      return res.status(result.status || 500).json({
        status: 'error',
        error: { code: result.code, message: result.detail, detail: result.detail },
        message: result.detail,
      });
    }

    broadcastProfilePhotoChange(req.demoEmp.company_id, {
      type: 'company_logo',
      companyId: req.demoEmp.company_id,
      logo: result.signedUrl,
      logo_type: result.imageType,
      updatedAt: result.updatedAt,
    });

    return res.json({
      status: 'success',
      data: {
        logo: result.signedUrl,
        logo_type: result.imageType,
        storage_path: result.storagePath,
        updated_at: result.updatedAt,
      },
      message: 'Company logo updated',
    });
  } catch (err) {
    console.error('Company logo upload error:', err.message);
    const msg = err.message || 'Unexpected company logo upload failure.';
    return res.status(500).json({
      status: 'error',
      error: { code: 'UPLOAD_ERROR', message: msg, detail: msg },
      message: msg,
    });
  }
});

// Company Profile CRUD routes (replaces generic 501 catch-all with RBAC, validation & live Supabase persistence)
app.put('/kapi/v1/company/profile/overview/', requireAuth, async (req, res) => {
  if (!companyProfileStore.canEditCompanyProfile(req.demoEmp)) {
    return apiError(res, 403, 'PERMISSION_DENIED', 'Only authorized admins (CEO, HR Admin, or HR Executive) can update company details.');
  }
  if (!req.supabaseClient) return supabaseRequired(res, req, 'Company overview update');
  const result = await companyProfileStore.updateCompanyOverview(req.supabaseClient, req.demoEmp, req.body || {});
  if (!result.ok) return apiError(res, result.status, result.code, result.detail);
  broadcastProfilePhotoChange(req.demoEmp.company_id, { type: 'company_profile', section: 'overview' });
  return res.json({ status: 'success', data: result.company, message: 'Company details saved' });
});

app.put('/kapi/v1/company/profile/domain/', requireAuth, async (req, res) => {
  if (!companyProfileStore.canManageCompanySettings(req.demoEmp)) {
    return apiError(res, 403, 'PERMISSION_DENIED', 'Admin management permission (CEO or HR Admin) is required to update company domain.');
  }
  if (!req.supabaseClient) return supabaseRequired(res, req, 'Company domain update');
  const result = await companyProfileStore.updateCompanyDomain(req.supabaseClient, req.demoEmp, req.body || {});
  if (!result.ok) return apiError(res, result.status, result.code, result.detail);
  return res.json({ status: 'success', data: result.domain, message: 'Domain updated' });
});

// Registered / Corporate / Branch Office Addresses (Fixes PUT/POST/DELETE /addresses/ -> 501)
app.get('/kapi/v1/company/profile/addresses/', requireAuth, async (req, res) => {
  if (req.supabaseClient) {
    const result = await companyProfileStore.listAddresses(req.supabaseClient, req.demoEmp);
    if (!result.ok) return apiError(res, result.status, result.code, result.detail);
    return res.json({ status: 'success', data: { addresses: result.addresses }, message: 'OK' });
  }
  const found = getSanitizedResponse('/kapi/v1/company/profile/addresses');
  return res.json(found && found.isJson ? found.body : { status: 'success', data: { addresses: [] }, message: 'OK' });
});

app.post('/kapi/v1/company/profile/addresses/', requireAuth, async (req, res) => {
  if (!companyProfileStore.canEditCompanyProfile(req.demoEmp)) {
    return apiError(res, 403, 'PERMISSION_DENIED', 'Only authorized admins (CEO, HR Admin, or HR Executive) can add office addresses.');
  }
  const validated = companyProfileStore.validateAddressPayload(req.body || {}, false);
  if (!validated.ok) return apiError(res, validated.status, validated.code, validated.detail);
  if (!req.supabaseClient) return supabaseRequired(res, req, 'Office address creation');
  const result = await companyProfileStore.createAddress(req.supabaseClient, req.demoEmp, req.body || {});
  if (!result.ok) return apiError(res, result.status, result.code, result.detail);
  broadcastProfilePhotoChange(req.demoEmp.company_id, { type: 'company_profile', section: 'addresses' });
  return res.status(201).json({ status: 'success', data: result.address, message: 'Address added' });
});

app.put('/kapi/v1/company/profile/addresses/', requireAuth, async (req, res) => {
  if (!companyProfileStore.canEditCompanyProfile(req.demoEmp)) {
    return apiError(res, 403, 'PERMISSION_DENIED', 'Only authorized admins (CEO, HR Admin, or HR Executive) can update office addresses.');
  }
  const validated = companyProfileStore.validateAddressPayload(req.body || {}, true);
  if (!validated.ok) return apiError(res, validated.status, validated.code, validated.detail);
  if (!req.supabaseClient) return supabaseRequired(res, req, 'Registered/office address update');
  const result = await companyProfileStore.updateAddress(req.supabaseClient, req.demoEmp, req.body || {});
  if (!result.ok) return apiError(res, result.status, result.code, result.detail);
  broadcastProfilePhotoChange(req.demoEmp.company_id, { type: 'company_profile', section: 'addresses' });
  return res.json({ status: 'success', data: result.address, message: 'Address updated' });
});

app.delete('/kapi/v1/company/profile/addresses/', requireAuth, async (req, res) => {
  if (!companyProfileStore.canEditCompanyProfile(req.demoEmp)) {
    return apiError(res, 403, 'PERMISSION_DENIED', 'Only authorized admins (CEO, HR Admin, or HR Executive) can delete office addresses.');
  }
  if (!req.supabaseClient) return supabaseRequired(res, req, 'Office address deletion');
  const result = await companyProfileStore.deleteAddress(req.supabaseClient, req.demoEmp, req.body?.id ?? req.query?.id);
  if (!result.ok) return apiError(res, result.status, result.code, result.detail);
  broadcastProfilePhotoChange(req.demoEmp.company_id, { type: 'company_profile', section: 'addresses' });
  return res.json({ status: 'success', data: { id: result.id }, message: 'Address deleted' });
});

// Departments
app.get('/kapi/v1/company/profile/departments/', requireAuth, async (req, res) => {
  if (req.supabaseClient) {
    const result = await companyProfileStore.listDepartments(req.supabaseClient, req.demoEmp);
    if (!result.ok) return apiError(res, result.status, result.code, result.detail);
    return res.json({ status: 'success', data: { departments: result.departments, sub_departments: result.sub_departments }, message: 'OK' });
  }
  const found = getSanitizedResponse('/kapi/v1/company/profile/departments');
  return res.json(found && found.isJson ? found.body : { status: 'success', data: { departments: [], sub_departments: [] }, message: 'OK' });
});

app.post('/kapi/v1/company/profile/departments/', requireAuth, async (req, res) => {
  if (!companyProfileStore.canEditCompanyProfile(req.demoEmp)) {
    return apiError(res, 403, 'PERMISSION_DENIED', 'Only authorized admins can create departments.');
  }
  if (!req.supabaseClient) return supabaseRequired(res, req, 'Department creation');
  const result = await companyProfileStore.createDepartment(req.supabaseClient, req.demoEmp, req.body || {});
  if (!result.ok) return apiError(res, result.status, result.code, result.detail);
  broadcastProfilePhotoChange(req.demoEmp.company_id, { type: 'company_profile', section: 'departments' });
  return res.status(201).json({ status: 'success', data: result.department, message: 'Department created' });
});

app.put('/kapi/v1/company/profile/departments/', requireAuth, async (req, res) => {
  if (!companyProfileStore.canEditCompanyProfile(req.demoEmp)) {
    return apiError(res, 403, 'PERMISSION_DENIED', 'Only authorized admins can update departments.');
  }
  if (!req.supabaseClient) return supabaseRequired(res, req, 'Department update');
  const result = await companyProfileStore.updateDepartment(req.supabaseClient, req.demoEmp, req.body || {});
  if (!result.ok) return apiError(res, result.status, result.code, result.detail);
  broadcastProfilePhotoChange(req.demoEmp.company_id, { type: 'company_profile', section: 'departments' });
  return res.json({ status: 'success', data: result.department, message: 'Department updated' });
});

app.delete('/kapi/v1/company/profile/departments/', requireAuth, async (req, res) => {
  if (!companyProfileStore.canEditCompanyProfile(req.demoEmp)) {
    return apiError(res, 403, 'PERMISSION_DENIED', 'Only authorized admins can delete departments.');
  }
  if (!req.supabaseClient) return supabaseRequired(res, req, 'Department deletion');
  const result = await companyProfileStore.deleteDepartment(req.supabaseClient, req.demoEmp, req.body?.id ?? req.query?.id);
  if (!result.ok) return apiError(res, result.status, result.code, result.detail);
  broadcastProfilePhotoChange(req.demoEmp.company_id, { type: 'company_profile', section: 'departments' });
  return res.json({ status: 'success', data: { id: result.id }, message: 'Department deleted' });
});

// Designations
app.get('/kapi/v1/company/profile/designations/', requireAuth, async (req, res) => {
  if (req.supabaseClient) {
    const result = await companyProfileStore.listDesignations(req.supabaseClient, req.demoEmp);
    if (!result.ok) return apiError(res, result.status, result.code, result.detail);
    return res.json({ status: 'success', data: { designations: result.designations }, message: 'OK' });
  }
  const found = getSanitizedResponse('/kapi/v1/company/profile/designations');
  return res.json(found && found.isJson ? found.body : { status: 'success', data: { designations: [] }, message: 'OK' });
});

app.post('/kapi/v1/company/profile/designations/', requireAuth, async (req, res) => {
  if (!companyProfileStore.canEditCompanyProfile(req.demoEmp)) {
    return apiError(res, 403, 'PERMISSION_DENIED', 'Only authorized admins can create designations.');
  }
  if (!req.supabaseClient) return supabaseRequired(res, req, 'Designation creation');
  const result = await companyProfileStore.createDesignation(req.supabaseClient, req.demoEmp, req.body || {});
  if (!result.ok) return apiError(res, result.status, result.code, result.detail);
  return res.status(201).json({ status: 'success', data: result.designation, message: 'Designation created' });
});

app.put('/kapi/v1/company/profile/designations/', requireAuth, async (req, res) => {
  if (!companyProfileStore.canEditCompanyProfile(req.demoEmp)) {
    return apiError(res, 403, 'PERMISSION_DENIED', 'Only authorized admins can update designations.');
  }
  if (!req.supabaseClient) return supabaseRequired(res, req, 'Designation update');
  const result = await companyProfileStore.updateDesignation(req.supabaseClient, req.demoEmp, req.body || {});
  if (!result.ok) return apiError(res, result.status, result.code, result.detail);
  return res.json({ status: 'success', data: result.designation, message: 'Designation updated' });
});

app.delete('/kapi/v1/company/profile/designations/', requireAuth, async (req, res) => {
  if (!companyProfileStore.canEditCompanyProfile(req.demoEmp)) {
    return apiError(res, 403, 'PERMISSION_DENIED', 'Only authorized admins can delete designations.');
  }
  if (!req.supabaseClient) return supabaseRequired(res, req, 'Designation deletion');
  const result = await companyProfileStore.deleteDesignation(req.supabaseClient, req.demoEmp, req.body?.id ?? req.query?.id);
  if (!result.ok) return apiError(res, result.status, result.code, result.detail);
  return res.json({ status: 'success', data: { id: result.id }, message: 'Designation deleted' });
});

// Grades
app.get('/kapi/v1/company/profile/grades/', requireAuth, async (req, res) => {
  if (req.supabaseClient) {
    const result = await companyProfileStore.listGrades(req.supabaseClient, req.demoEmp);
    if (!result.ok) return apiError(res, result.status, result.code, result.detail);
    return res.json({ status: 'success', data: { grades: result.grades, enabled: result.enabled }, message: 'OK' });
  }
  const found = getSanitizedResponse('/kapi/v1/company/profile/grades');
  return res.json(found && found.isJson ? found.body : { status: 'success', data: { grades: [], enabled: false }, message: 'OK' });
});

app.post('/kapi/v1/company/profile/grades/', requireAuth, async (req, res) => {
  if (!companyProfileStore.canEditCompanyProfile(req.demoEmp)) return apiError(res, 403, 'PERMISSION_DENIED', 'Only authorized admins can create grades.');
  if (!req.supabaseClient) return supabaseRequired(res, req, 'Grade creation');
  const result = await companyProfileStore.createGrade(req.supabaseClient, req.demoEmp, req.body || {});
  if (!result.ok) return apiError(res, result.status, result.code, result.detail);
  return res.status(201).json({ status: 'success', data: result.grade, message: 'Grade created' });
});

app.put('/kapi/v1/company/profile/grades/enabled/', requireAuth, async (req, res) => {
  if (!companyProfileStore.canEditCompanyProfile(req.demoEmp)) return apiError(res, 403, 'PERMISSION_DENIED', 'Only authorized admins can toggle grades.');
  if (!req.supabaseClient) return supabaseRequired(res, req, 'Grade setting update');
  const result = await companyProfileStore.setGradesEnabled(req.supabaseClient, req.demoEmp, req.body?.enabled);
  if (!result.ok) return apiError(res, result.status, result.code, result.detail);
  return res.json({ status: 'success', data: { enabled: result.enabled }, message: 'Grades setting updated' });
});

app.put('/kapi/v1/company/profile/grades/', requireAuth, async (req, res) => {
  if (!companyProfileStore.canEditCompanyProfile(req.demoEmp)) return apiError(res, 403, 'PERMISSION_DENIED', 'Only authorized admins can update grades.');
  if (!req.supabaseClient) return supabaseRequired(res, req, 'Grade update');
  const result = await companyProfileStore.updateGrade(req.supabaseClient, req.demoEmp, req.body || {});
  if (!result.ok) return apiError(res, result.status, result.code, result.detail);
  return res.json({ status: 'success', data: result.grade, message: 'Grade updated' });
});

app.delete('/kapi/v1/company/profile/grades/', requireAuth, async (req, res) => {
  if (!companyProfileStore.canEditCompanyProfile(req.demoEmp)) return apiError(res, 403, 'PERMISSION_DENIED', 'Only authorized admins can delete grades.');
  if (!req.supabaseClient) return supabaseRequired(res, req, 'Grade deletion');
  const result = await companyProfileStore.deleteGrade(req.supabaseClient, req.demoEmp, req.body?.id ?? req.query?.id);
  if (!result.ok) return apiError(res, result.status, result.code, result.detail);
  return res.json({ status: 'success', data: { id: result.id }, message: 'Grade deleted' });
});

// Announcements
app.get('/kapi/v1/company/profile/announcements/', requireAuth, async (req, res) => {
  if (req.supabaseClient) {
    const result = await companyProfileStore.listAnnouncements(req.supabaseClient, req.demoEmp);
    if (!result.ok) return apiError(res, result.status, result.code, result.detail);
    return res.json({ status: 'success', data: { announcements: result.announcements }, message: 'OK' });
  }
  const found = getSanitizedResponse('/kapi/v1/company/profile/announcements');
  return res.json(found && found.isJson ? found.body : { status: 'success', data: { announcements: [] }, message: 'OK' });
});

app.post('/kapi/v1/company/profile/announcements/', requireAuth, async (req, res) => {
  if (!companyProfileStore.canEditCompanyProfile(req.demoEmp)) return apiError(res, 403, 'PERMISSION_DENIED', 'Only authorized admins can post announcements.');
  if (!req.supabaseClient) return supabaseRequired(res, req, 'Announcement creation');
  const result = await companyProfileStore.createAnnouncement(req.supabaseClient, req.demoEmp, req.body || {});
  if (!result.ok) return apiError(res, result.status, result.code, result.detail);
  return res.status(201).json({ status: 'success', data: result.announcement, message: 'Announcement posted' });
});

app.put('/kapi/v1/company/profile/announcements/', requireAuth, async (req, res) => {
  if (!companyProfileStore.canEditCompanyProfile(req.demoEmp)) return apiError(res, 403, 'PERMISSION_DENIED', 'Only authorized admins can update announcements.');
  if (!req.supabaseClient) return supabaseRequired(res, req, 'Announcement update');
  const result = await companyProfileStore.updateAnnouncement(req.supabaseClient, req.demoEmp, req.body || {});
  if (!result.ok) return apiError(res, result.status, result.code, result.detail);
  return res.json({ status: 'success', data: result.announcement, message: 'Announcement updated' });
});

app.delete('/kapi/v1/company/profile/announcements/', requireAuth, async (req, res) => {
  if (!companyProfileStore.canEditCompanyProfile(req.demoEmp)) return apiError(res, 403, 'PERMISSION_DENIED', 'Only authorized admins can delete announcements.');
  if (!req.supabaseClient) return supabaseRequired(res, req, 'Announcement deletion');
  const result = await companyProfileStore.deleteAnnouncement(req.supabaseClient, req.demoEmp, req.body?.id ?? req.query?.id);
  if (!result.ok) return apiError(res, result.status, result.code, result.detail);
  return res.json({ status: 'success', data: { id: result.id }, message: 'Announcement deleted' });
});

// Custom Fields
app.get('/kapi/v1/company/profile/custom-fields/', requireAuth, async (req, res) => {
  if (req.supabaseClient) {
    const result = await companyProfileStore.listCustomFields(req.supabaseClient, req.demoEmp);
    if (!result.ok) return apiError(res, result.status, result.code, result.detail);
    return res.json({ status: 'success', data: { custom_fields: result.custom_fields }, message: 'OK' });
  }
  const found = getSanitizedResponse('/kapi/v1/company/profile/custom-fields');
  return res.json(found && found.isJson ? found.body : { status: 'success', data: { custom_fields: [] }, message: 'OK' });
});

app.post('/kapi/v1/company/profile/custom-fields/', requireAuth, async (req, res) => {
  if (!companyProfileStore.canEditCompanyProfile(req.demoEmp)) return apiError(res, 403, 'PERMISSION_DENIED', 'Only authorized admins can create custom fields.');
  if (!req.supabaseClient) return supabaseRequired(res, req, 'Custom field creation');
  const result = await companyProfileStore.createCustomField(req.supabaseClient, req.demoEmp, req.body || {});
  if (!result.ok) return apiError(res, result.status, result.code, result.detail);
  return res.status(201).json({ status: 'success', data: result.custom_field, message: 'Custom field created' });
});

app.put('/kapi/v1/company/profile/custom-fields/', requireAuth, async (req, res) => {
  if (!companyProfileStore.canEditCompanyProfile(req.demoEmp)) return apiError(res, 403, 'PERMISSION_DENIED', 'Only authorized admins can update custom fields.');
  if (!req.supabaseClient) return supabaseRequired(res, req, 'Custom field update');
  const result = await companyProfileStore.updateCustomField(req.supabaseClient, req.demoEmp, req.body || {});
  if (!result.ok) return apiError(res, result.status, result.code, result.detail);
  return res.json({ status: 'success', data: result.custom_field, message: 'Custom field updated' });
});

app.delete('/kapi/v1/company/profile/custom-fields/', requireAuth, async (req, res) => {
  if (!companyProfileStore.canEditCompanyProfile(req.demoEmp)) return apiError(res, 403, 'PERMISSION_DENIED', 'Only authorized admins can delete custom fields.');
  if (!req.supabaseClient) return supabaseRequired(res, req, 'Custom field deletion');
  const result = await companyProfileStore.deleteCustomField(req.supabaseClient, req.demoEmp, req.body?.id ?? req.query?.id);
  if (!result.ok) return apiError(res, result.status, result.code, result.detail);
  return res.json({ status: 'success', data: { id: result.id }, message: 'Custom field deleted' });
});

// Company Bank Accounts (strictly restricted to salary_bank_details / create_manage_admins)
app.get('/kapi/v1/company/profile/bank-account/', requireAuth, async (req, res) => {
  if (!companyProfileStore.canManageBankAccounts(req.demoEmp)) {
    return apiError(res, 403, 'PERMISSION_DENIED', 'Salary/bank details permission is required to view company bank accounts.');
  }
  if (req.supabaseClient) {
    const result = await companyProfileStore.listBankAccounts(req.supabaseClient, req.demoEmp);
    if (!result.ok) return apiError(res, result.status, result.code, result.detail);
    return res.json({ status: 'success', data: { bank_accounts: result.bank_accounts }, message: 'OK' });
  }
  const found = getSanitizedResponse('/kapi/v1/company/profile/bank-account');
  return res.json(found && found.isJson ? found.body : { status: 'success', data: { bank_accounts: [] }, message: 'OK' });
});

app.post('/kapi/v1/company/profile/bank-account/', requireAuth, async (req, res) => {
  if (!companyProfileStore.canManageBankAccounts(req.demoEmp)) return apiError(res, 403, 'PERMISSION_DENIED', 'Salary/bank details permission is required.');
  if (!req.supabaseClient) return supabaseRequired(res, req, 'Company bank account creation');
  const result = await companyProfileStore.createBankAccount(req.supabaseClient, req.demoEmp, req.body || {});
  if (!result.ok) return apiError(res, result.status, result.code, result.detail);
  return res.status(201).json({ status: 'success', data: result.bank_account, message: 'Bank account saved' });
});

app.put('/kapi/v1/company/profile/bank-account/', requireAuth, async (req, res) => {
  if (!companyProfileStore.canManageBankAccounts(req.demoEmp)) return apiError(res, 403, 'PERMISSION_DENIED', 'Salary/bank details permission is required.');
  if (!req.supabaseClient) return supabaseRequired(res, req, 'Company bank account update');
  const result = await companyProfileStore.updateBankAccount(req.supabaseClient, req.demoEmp, req.body || {});
  if (!result.ok) return apiError(res, result.status, result.code, result.detail);
  return res.json({ status: 'success', data: result.bank_account, message: 'Bank account updated' });
});

app.delete('/kapi/v1/company/profile/bank-account/', requireAuth, async (req, res) => {
  if (!companyProfileStore.canManageBankAccounts(req.demoEmp)) return apiError(res, 403, 'PERMISSION_DENIED', 'Salary/bank details permission is required.');
  if (!req.supabaseClient) return supabaseRequired(res, req, 'Company bank account deletion');
  const result = await companyProfileStore.deleteBankAccount(req.supabaseClient, req.demoEmp, req.body?.id ?? req.query?.id);
  if (!result.ok) return apiError(res, result.status, result.code, result.detail);
  return res.json({ status: 'success', data: { id: result.id }, message: 'Bank account deleted' });
});

// Company Settings sections (localization, modules, controls)
for (const section of ['localization', 'modules', 'controls']) {
  app.put(`/kapi/v1/company/settings/${section}/`, requireAuth, async (req, res) => {
    if (!companyProfileStore.canManageCompanySettings(req.demoEmp)) {
      return apiError(res, 403, 'PERMISSION_DENIED', 'Admin management permission (CEO or HR Admin) is required to update company settings.');
    }
    if (!req.supabaseClient) return supabaseRequired(res, req, `Company settings (${section}) update`);
    const result = await companyProfileStore.updateCompanySettingsSection(req.supabaseClient, req.demoEmp, section, req.body || {});
    if (!result.ok) return apiError(res, result.status, result.code, result.detail);
    return res.json({ status: 'success', data: result.settings[section], message: 'Settings saved' });
  });
}

// 2. Directory & Self-Service Profile (field-level redaction enforced!)
app.post('/kapi/v1/company/directory/employees/', requireAuth, async (req, res) => {
  if (req.supabaseClient) {
    const result = await supabaseStore.getDirectoryEmployeesPayload(req.supabaseClient, req.demoEmp, req.body || {});
    if (!result.ok) return res.status(result.status || 400).json({ status: 'error', message: result.detail });
    return res.json(result.body);
  }
  return res.json(store.getDirectoryEmployeesPayload(req.demoEmp, req.body || {}));
});

app.get('/kapi/v1/company/directory/me/', requireAuth, async (req, res) => {
  if (req.supabaseClient) {
    const result = await supabaseStore.getDirectoryMePayload(req.supabaseClient, req.demoEmp);
    if (!result.ok) return res.status(result.status || 400).json({ status: 'error', message: result.detail });
    return res.json(result.body);
  }
  return res.json(store.getDirectoryMePayload(req.demoEmp));
});

app.put('/kapi/v1/company/directory/me/', requireAuth, async (req, res) => {
  const result = req.supabaseClient
    ? await supabaseStore.updateOwnProfile(req.supabaseClient, req.demoEmp, req.body || {})
    : store.updateOwnProfile(req.demoEmp, req.body || {});
  if (!result.ok) return res.status(result.status || 400).json({ status: 'error', message: result.detail });
  return res.json({ status: 'success', data: result.profile, message: 'Profile updated' });
});

app.patch('/kapi/v1/company/directory/me/', requireAuth, async (req, res) => {
  const result = req.supabaseClient
    ? await supabaseStore.updateOwnProfile(req.supabaseClient, req.demoEmp, req.body || {})
    : store.updateOwnProfile(req.demoEmp, req.body || {});
  if (!result.ok) return res.status(result.status || 400).json({ status: 'error', message: result.detail });
  return res.json({ status: 'success', data: result.profile, message: 'Profile updated' });
});

app.post('/kapi/v1/company/directory/add-employee/', requireAuth, async (req, res) => {
  const result = req.supabaseClient
    ? await supabaseStore.createEmployee(req.supabaseClient, req.demoEmp, req.body || {})
    : store.createEmployee(req.demoEmp, req.body || {});
  if (!result.ok) {
    return res.status(result.status || 403).json({ status: 'error', error: { code: result.code, detail: result.detail }, message: result.detail });
  }

  let invitation = null;
  let message = 'Employee created with default basic employee access.';
  if (req.supabaseClient && result.employee) {
    const serviceSb = createServiceSupabaseClient();
    const anonSb = createAnonSupabaseClient();
    const invResult = await employeeInvitationService.issueAndSendInvitation({
      sb: req.supabaseClient,
      serviceSb,
      anonSb,
      actorUser: req.demoEmp,
      employee: result.employee,
      appOrigin: getRequestOrigin(req),
      resend: false,
    });
    invitation = {
      sent: Boolean(invResult.sent),
      skipped: Boolean(invResult.skipped),
      code: invResult.code || null,
      authFlow: invResult.authFlow || null,
      authMethod: invResult.authMethod || null,
      detail: invResult.detail || null,
      invitationId: invResult.invitationId || null,
      expiresAt: invResult.expiresAt || null,
    };
    if (invResult.sent) {
      message =
        invResult.authFlow === 'existing_user_verification'
          ? `Employee created as Pending. Existing confirmed account detected — sent verification sign-in link to ${result.employee.email} (not an Invite User email).`
          : invResult.authFlow === 'recovery_resend'
            ? `Employee created as Pending. Password-setup link sent to ${result.employee.email}.`
            : `Employee created as Pending and Invite User email sent to ${result.employee.email}.`;
    } else if (invResult.skipped && invResult.code === 'ALREADY_ACTIVATED') {
      message = 'Employee created (account already activated).';
    } else {
      message = `Employee created, but invitation email could not be sent: ${invResult.detail || 'Supabase Auth email unavailable'}`;
    }
    broadcastDirectoryChange(req.demoEmp.company_id, {
      type: 'employee_created',
      employeeId: result.employee.id,
      at: Date.now(),
    });
  }

  return res.status(201).json({
    status: 'success',
    data: result.employee,
    invitation,
    message,
  });
});

// Public Employee Invitation Token Exchange, Validation & Account Activation Endpoints
app.post('/api/invitations/exchange', async (req, res) => {
  const ip = String(req.headers['x-forwarded-for'] || req.ip || '').split(',')[0].trim();
  if (!checkInviteRateLimit(ip)) {
    return res.status(429).json({
      ok: false,
      code: 'RATE_LIMITED',
      error: 'Too many verification attempts. Please wait a few minutes and try again.',
      message: 'Too many verification attempts. Please wait a few minutes and try again.',
    });
  }
  const anonSb = createAnonSupabaseClient();
  const result = await employeeInvitationService.exchangeInvitationAuthSession({
    anonSb,
    tokenHash: req.body?.token_hash ?? req.body?.tokenHash,
    type: req.body?.type,
    code: req.body?.code,
  });
  if (!result.ok) {
    return res.status(result.status || 400).json({
      ok: false,
      code: result.code || 'EXCHANGE_FAILED',
      error: result.detail,
      message: result.detail,
    });
  }
  return res.json({
    ok: true,
    accessToken: result.accessToken,
    email: result.email,
    type: result.type,
  });
});

app.get('/api/invitations/validate', async (req, res) => {
  const token = String(req.query?.token || '').trim();
  const authHeader = String(req.headers.authorization || '');
  const accessToken = authHeader.startsWith('Bearer ') ? authHeader.slice(7).trim() || null : null;
  const serviceSb = createServiceSupabaseClient();
  const result = await employeeInvitationService.validateInvitationToken({
    serviceSb,
    rawToken: token,
    accessToken,
  });
  if (!result.ok) {
    return res.status(result.status || 400).json({
      ok: false,
      code: result.code || 'INVALID_INVITATION',
      error: result.detail,
      message: result.detail,
    });
  }
  return res.json({
    ok: true,
    invitation: result.invitation,
  });
});

app.post('/api/invitations/accept', async (req, res) => {
  const ip = String(req.headers['x-forwarded-for'] || req.ip || '').split(',')[0].trim();
  if (!checkInviteRateLimit(ip)) {
    return res.status(429).json({
      ok: false,
      code: 'RATE_LIMITED',
      error: 'Too many activation attempts. Please wait a few minutes and try again.',
      message: 'Too many activation attempts. Please wait a few minutes and try again.',
    });
  }
  const { token, password, confirm_password, confirmPassword } = req.body || {};
  const authHeader = String(req.headers.authorization || '');
  const accessToken = authHeader.startsWith('Bearer ') ? authHeader.slice(7).trim() || null : null;
  const serviceSb = createServiceSupabaseClient();
  const anonSb = createAnonSupabaseClient();
  const result = await employeeInvitationService.acceptInvitation({
    serviceSb,
    anonSb,
    accessToken,
    rawToken: String(token || '').trim(),
    password: String(password || ''),
    confirmPassword: String(confirm_password ?? confirmPassword ?? ''),
  });
  if (!result.ok) {
    return res.status(result.status || 400).json({
      ok: false,
      code: result.code || 'ACTIVATION_FAILED',
      error: result.detail,
      message: result.detail,
      ...(result.checks ? { checks: result.checks } : {}),
    });
  }
  broadcastDirectoryChange(result.companyId, {
    type: 'employee_activated',
    employeeId: result.employeeId,
    at: Date.now(),
  });
  return res.json({
    ok: true,
    companyName: result.companyName,
    employeeName: result.employeeName,
    email: result.email,
    linkedExistingAuth: Boolean(result.linkedExistingAuth),
    sessionSignedOut: Boolean(result.sessionSignedOut),
    message: result.linkedExistingAuth
      ? `Your existing account has been verified and activated for ${result.companyName}.`
      : `Your employee account at ${result.companyName} has been successfully activated.`,
  });
});

app.post('/api/invitations/request-resend', async (req, res) => {
  const ip = String(req.headers['x-forwarded-for'] || req.ip || '').split(',')[0].trim();
  if (!checkInviteRateLimit(ip)) {
    return res.status(429).json({
      ok: false,
      code: 'RATE_LIMITED',
      error: 'Too many resend requests. Please wait a few minutes and try again.',
      message: 'Too many resend requests. Please wait a few minutes and try again.',
    });
  }
  const email = String(req.body?.email || '').trim().toLowerCase();
  const token = String(req.body?.token || '').trim();
  if (!email && !token) {
    return res.status(400).json({
      ok: false,
      code: 'EMAIL_REQUIRED',
      error: 'Please enter your invited work email address.',
      message: 'Please enter your invited work email address.',
    });
  }
  const serviceSb = createServiceSupabaseClient();
  const anonSb = createAnonSupabaseClient();
  const result = await employeeInvitationService.requestInvitationResend({
    serviceSb,
    anonSb,
    email,
    rawToken: token,
    appOrigin: getRequestOrigin(req),
  });
  if (!result.ok) {
    return res.status(result.status || 503).json({
      ok: false,
      code: result.code || 'RESEND_FAILED',
      error: result.detail,
      message: result.detail,
    });
  }
  if (result.sent && result.companyId && result.employeeId) {
    broadcastDirectoryChange(result.companyId, {
      type: 'invitation_sent',
      employeeId: result.employeeId,
      at: Date.now(),
    });
  }
  return res.json({
    ok: true,
    message: result.message,
  });
});

app.post('/api/invitations/resend', requireAuth, async (req, res) => {
  if (!req.supabaseClient) return supabaseRequired(res, req, 'Resend employee invitation', 'migrations 0001–0008');
  const policy = getPolicyForUser(req.demoEmp);
  if (!policy.capabilities.editProfiles && !policy.capabilities.createManageAdmins) {
    return apiError(res, 403, 'PERMISSION_DENIED', 'Profile editing permission is required to resend invitations.');
  }
  const employeeId = String(req.body?.employee_id || req.body?.uu || '').trim();
  if (!employeeInvitationService.isUuid(employeeId)) {
    return apiError(res, 400, 'VALIDATION_ERROR', 'A valid employee ID is required.');
  }
  const { data: emp, error } = await req.supabaseClient
    .from('employees')
    .select('id, company_id, auth_user_id, first_name, middle_name, last_name, official_email, employment_status')
    .eq('company_id', req.demoEmp.company_id)
    .eq('id', employeeId)
    .maybeSingle();
  if (error || !emp) {
    return apiError(res, 404, 'EMPLOYEE_NOT_FOUND', 'Employee not found in your organization.');
  }
  const serviceSb = createServiceSupabaseClient();
  const anonSb = createAnonSupabaseClient();
  const invRes = await employeeInvitationService.issueAndSendInvitation({
    sb: req.supabaseClient,
    serviceSb,
    anonSb,
    actorUser: req.demoEmp,
    employee: emp,
    appOrigin: getRequestOrigin(req),
    resend: true,
  });
  if (!invRes.ok && !invRes.skipped) {
    return res.status(invRes.code === 'MIGRATION_0008_REQUIRED' ? 503 : 502).json({
      ok: false,
      code: invRes.code,
      error: invRes.detail,
      message: invRes.detail,
    });
  }
  if (invRes.sent) {
    broadcastDirectoryChange(req.demoEmp.company_id, {
      type: 'invitation_sent',
      employeeId,
      at: Date.now(),
    });
  }
  return res.json({
    ok: true,
    sent: Boolean(invRes.sent),
    skipped: Boolean(invRes.skipped),
    code: invRes.code || null,
    authFlow: invRes.authFlow || null,
    authMethod: invRes.authMethod || null,
    expiresAt: invRes.expiresAt || null,
    message: invRes.sent
      ? invRes.authFlow === 'existing_user_verification'
        ? `Existing confirmed account detected — verification sign-in link sent to ${emp.official_email} (not an Invite User email).`
        : invRes.authFlow === 'recovery_resend'
          ? `Password-setup link sent to ${emp.official_email}.`
          : `Invite User email sent to ${emp.official_email}.`
      : invRes.detail || 'Invitation skipped.',
  });
});

app.get('/kapi/v1/company/directory/managers/', requireAuth, async (req, res) => {
  if (req.supabaseClient) {
    const result = await supabaseStore.getManagersListPayload(req.supabaseClient, req.demoEmp);
    if (!result.ok) return res.status(result.status || 400).json({ status: 'error', message: result.detail });
    return res.json(result.body);
  }
  const managers = store
    .getAllEmployees()
    .filter((e) => e.isManager)
    .map((e) => ({ uu: e.id, id: e.id, name: e.name, label: e.name, employee_number: e.employee_number }));
  return res.json({ status: 'success', data: managers, message: 'OK' });
});

// 3. CEO, Manager & Employee Dashboards
app.get('/kapi/v1/company/dashboard/ceo/', requireAuth, async (req, res) => {
  const authz = authorizeApiRequest(req.path, req.method, req.demoEmp);
  if (!authz.allowed) {
    return res.status(403).json({ status: 'error', error: { code: authz.code, detail: authz.detail }, message: authz.detail });
  }
  if (req.supabaseClient) {
    const result = await supabaseStore.getCeoDashboardPayload(req.supabaseClient, req.demoEmp);
    if (!result.ok) return res.status(result.status || 400).json({ status: 'error', message: result.detail });
    return res.json(result.body);
  }
  const found = getSanitizedResponse('/kapi/v1/company/dashboard/ceo');
  return res.json(found && found.isJson ? found.body : { status: 'success', data: {}, message: 'OK' });
});

app.get('/kapi/v1/company/dashboard/manager/', requireAuth, async (req, res) => {
  const authz = authorizeApiRequest(req.path, req.method, req.demoEmp);
  if (!authz.allowed) {
    return res.status(403).json({ status: 'error', error: { code: authz.code, detail: authz.detail }, message: authz.detail });
  }
  if (req.supabaseClient) {
    const result = await supabaseStore.getManagerDashboardPayload(req.supabaseClient, req.demoEmp);
    if (!result.ok) return res.status(result.status || 400).json({ status: 'error', message: result.detail });
    return res.json(result.body);
  }
  return res.json(store.getManagerDashboardPayload(req.demoEmp));
});

app.get('/kapi/v1/attendance/attendanceLog/manager_team_members/', requireAuth, async (req, res) => {
  const authz = authorizeApiRequest(req.path, req.method, req.demoEmp);
  if (!authz.allowed) {
    return res.status(403).json({ status: 'error', error: { code: authz.code, detail: authz.detail }, message: authz.detail });
  }
  if (req.supabaseClient) {
    const result = await supabaseStore.getManagerTeamMembersPayload(req.supabaseClient, req.demoEmp);
    if (!result.ok) return res.status(result.status || 400).json({ status: 'error', message: result.detail });
    return res.json(result.body);
  }
  return res.json(store.getManagerTeamMembersPayload(req.demoEmp));
});

app.get('/kapi/v1/company/dashboard/employee/', requireAuth, async (req, res) => {
  if (req.supabaseClient) {
    const result = await supabaseStore.getEmployeeDashboardPayload(req.supabaseClient, req.demoEmp);
    if (!result.ok) return res.status(result.status || 400).json({ status: 'error', message: result.detail });
    return res.json(result.body);
  }
  return res.json(store.getEmployeeDashboardPayload(req.demoEmp));
});

// 4. Leave Rules, Assignments, Balance, Apply Leave & Approvals
app.get('/kapi/v1/leave/balances/me/', requireAuth, async (req, res) => {
  if (req.supabaseClient) {
    const result = await supabaseStore.getLeaveBalancesMePayload(req.supabaseClient, req.demoEmp);
    if (!result.ok) return res.status(result.status || 400).json({ status: 'error', message: result.detail });
    return res.json(result.body);
  }
  return res.json(store.getLeaveBalancesMePayload(req.demoEmp));
});

app.get('/kapi/v1/leave/rules/', requireAuth, async (req, res) => {
  if (req.supabaseClient) {
    const result = await supabaseStore.getLeaveRulesPayload(req.supabaseClient, req.demoEmp);
    if (!result.ok) return res.status(result.status || 400).json({ status: 'error', message: result.detail });
    return res.json(result.body);
  }
  const found = getSanitizedResponse('/kapi/v1/leave/rules');
  return res.json(found && found.isJson ? found.body : { status: 'success', data: { rules: [] }, message: 'OK' });
});

app.get('/kapi/v1/leave/assignments/', requireAuth, async (req, res) => {
  if (req.supabaseClient) {
    const result = await supabaseStore.getLeaveAssignmentsPayload(req.supabaseClient, req.demoEmp);
    if (!result.ok) return res.status(result.status || 400).json({ status: 'error', message: result.detail });
    return res.json(result.body);
  }
  const found = getSanitizedResponse('/kapi/v1/leave/assignments');
  return res.json(found && found.isJson ? found.body : { status: 'success', data: { assignments: [] }, message: 'OK' });
});

app.post('/kapi/v1/leave/assignments/', requireAuth, async (req, res) => {
  if (req.supabaseClient) {
    const result = await supabaseStore.assignLeaveRule(req.supabaseClient, req.demoEmp, req.body || {});
    if (!result.ok) return apiError(res, result.status || 403, result.code || 'ERROR', result.detail);
    return res.status(201).json({ status: 'success', data: result.assignment, message: 'Leave rule assigned' });
  }
  return supabaseRequired(res, req, 'Leave rule assignment', 'migrations 0001–0002');
});

app.get('/kapi/v1/leave/requests/', requireAuth, async (req, res) => {
  const result = req.supabaseClient
    ? await supabaseStore.getLeaveRequestsPayload(req.supabaseClient, req.demoEmp, req.query || {})
    : store.getLeaveRequestsPayload(req.demoEmp, req.query || {});
  if (!result.ok) {
    return res.status(result.status || 403).json({ status: 'error', error: { code: result.code, detail: result.detail }, message: result.detail });
  }
  return res.json(result.body);
});

app.get('/kapi/v1/leave/requests/pending-count/', requireAuth, async (req, res) => {
  const resObj = req.supabaseClient
    ? await supabaseStore.getLeaveRequestsPayload(req.supabaseClient, req.demoEmp, { scope: 'approvals', status: '0' })
    : store.getLeaveRequestsPayload(req.demoEmp, { scope: 'approvals', status: '0' });
  const count = resObj.ok ? resObj.body.data.count : 0;
  return res.json({ status: 'success', data: { pending_count: count, count }, message: 'OK' });
});

app.post('/kapi/v1/leave/requests/', requireAuth, async (req, res) => {
  const result = req.supabaseClient
    ? await supabaseStore.createLeaveRequest(req.supabaseClient, req.demoEmp, req.body || {})
    : store.createLeaveRequest(req.demoEmp, req.body || {});
  if (!result.ok) return res.status(result.status || 400).json({ status: 'error', message: result.detail });
  return res.status(201).json({ status: 'success', data: result.request, message: 'Leave request submitted' });
});

app.post('/kapi/v1/leave/requests/:uu/:action/', requireAuth, async (req, res) => {
  const { uu, action } = req.params;
  if (!['approve', 'reject', 'manager-decision', 'admin-decision'].includes(action)) {
    return res.status(404).json({ status: 'error', message: 'Unknown leave action' });
  }
  const decision = action === 'reject' ? 'reject' : action === 'approve' ? 'approve' : (req.body?.decision || req.body?.action || req.body?.status || 'approve');
  if (req.supabaseClient) {
    const result = await supabaseStore.decideLeaveRequest(req.supabaseClient, uu, decision, req.body?.reason_for_reject || req.body?.reason);
    if (!result.ok) {
      return res.status(result.status || 403).json({ status: 'error', error: { code: result.code, detail: result.detail }, message: result.detail });
    }
    return res.json({ status: 'success', data: result.request, message: decision === 'reject' ? 'Leave request rejected' : 'Leave request approved' });
  }
  const result = store.decideLeaveRequest(req.demoEmp, uu, decision);
  if (!result.ok) {
    return res.status(result.status || 403).json({ status: 'error', error: { code: result.code, detail: result.detail }, message: result.detail });
  }
  return res.json({ status: 'success', data: result.request, message: `Leave request ${result.request.status_label.toLowerCase()}` });
});

// 5. Timesheet Projects, Tasks & Logs (real Supabase rows when migrated)
app.get('/kapi/v1/timesheet/projects/', requireAuth, async (req, res) => {
  if (req.supabaseClient) {
    const result = await supabaseStore.getTimesheetProjectsPayload(req.supabaseClient, req.demoEmp);
    if (!result.ok) return res.status(result.status || 400).json({ status: 'error', message: result.detail });
    return res.json(result.body);
  }
  const found = getSanitizedResponse('/kapi/v1/timesheet/projects');
  return res.json(found && found.isJson ? found.body : { status: 'success', data: { items: [], count: 0 }, message: 'OK' });
});

app.post('/kapi/v1/timesheet/projects/', requireAuth, async (req, res) => {
  if (!req.supabaseClient) {
    return supabaseRequired(res, req, 'Project creation', 'migrations 0001–0002');
  }
  const result = await supabaseStore.createTimesheetProject(req.supabaseClient, req.demoEmp, req.body || {});
  if (!result.ok) return apiError(res, result.status || 400, result.code || 'ERROR', result.detail);
  return res.status(201).json({ status: 'success', data: result.project, message: 'Project created' });
});

app.get('/kapi/v1/timesheet/tasks/', requireAuth, async (req, res) => {
  if (req.supabaseClient) {
    const result = await supabaseStore.getTimesheetTasksPayload(req.supabaseClient, req.demoEmp, req.query?.project_id);
    if (!result.ok) return apiError(res, result.status || 400, result.code || 'ERROR', result.detail);
    return res.json(result.body);
  }
  const found = getSanitizedResponse('/kapi/v1/timesheet/tasks');
  return res.json(found && found.isJson ? found.body : { status: 'success', data: { items: [], count: 0 }, message: 'OK' });
});

app.post('/kapi/v1/timesheet/tasks/', requireAuth, async (req, res) => {
  if (!req.supabaseClient) {
    return supabaseRequired(res, req, 'Task creation', 'migrations 0001–0002');
  }
  const result = await supabaseStore.createTimesheetTask(req.supabaseClient, req.demoEmp, req.body || {});
  if (!result.ok) return apiError(res, result.status || 400, result.code || 'ERROR', result.detail);
  return res.status(201).json({ status: 'success', data: result.task, message: 'Task created' });
});

app.get('/kapi/v1/timesheet/logs/', requireAuth, async (req, res) => {
  if (req.supabaseClient) {
    const result = await supabaseStore.getTimesheetLogsPayload(req.supabaseClient, req.demoEmp, req.query || {});
    if (!result.ok) return apiError(res, result.status || 400, result.code || 'ERROR', result.detail);
    return res.json(result.body);
  }
  const found = getSanitizedResponse('/kapi/v1/timesheet/logs');
  return res.json(found && found.isJson ? found.body : { status: 'success', data: { items: [], count: 0 }, message: 'OK' });
});

app.post('/kapi/v1/timesheet/logs/', requireAuth, async (req, res) => {
  if (!req.supabaseClient) {
    return supabaseRequired(res, req, 'Timesheet entry', 'migrations 0001–0002');
  }
  const result = await supabaseStore.createTimesheetLog(req.supabaseClient, req.demoEmp, req.body || {});
  if (!result.ok) return apiError(res, result.status || 400, result.code || 'ERROR', result.detail);
  return res.status(201).json({ status: 'success', data: result.log, message: 'Timesheet entry saved' });
});

// --- Complete HRMS Profile, Directory, Holiday, Leave, Attendance, Timesheet, Payroll & Biometric Write Routes ---
// Note: Express matches routes regardless of trailing slash by default (strict routing is false).

// Employee Profile: Personal Info PUT (fixes PUT /kapi/v1/me/personal/ -> 501)
app.put('/kapi/v1/me/personal/', requireAuth, async (req, res) => {
  if (!req.supabaseClient) return supabaseRequired(res, req, 'Personal information update', 'migrations 0001–0002');
  const result = await profileSectionsStore.updatePersonalProfile(req.supabaseClient, req.demoEmp, req.demoEmp.id, req.body || {});
  if (!result.ok) return apiError(res, result.status || 400, result.code || 'ERROR', result.detail);
  return res.json(result.body);
});

app.put('/kapi/v1/employees/:uu/personal/', requireAuth, async (req, res) => {
  if (!req.supabaseClient) return supabaseRequired(res, req, 'Employee personal information update', 'migrations 0001–0002');
  const result = await profileSectionsStore.updatePersonalProfile(req.supabaseClient, req.demoEmp, String(req.params.uu || '').trim(), req.body || {});
  if (!result.ok) return apiError(res, result.status || 400, result.code || 'ERROR', result.detail);
  return res.json(result.body);
});

// Employee Addresses, Work Basic, Work Info, Team, Policies, Resignation/Exit
for (const scope of ['me', 'employees/:uu']) {
  const prefix = `/kapi/v1/${scope}`;
  const getTargetId = (req) => (scope === 'me' ? req.demoEmp.id : String(req.params.uu || '').trim());

  app.get(`${prefix}/addresses/`, requireAuth, async (req, res) => {
    if (!req.supabaseClient) return res.json({ status: 'success', data: { addresses: [] }, message: 'OK' });
    const result = await profileSectionsStore.getEmployeeAddressesPayload(req.supabaseClient, req.demoEmp, getTargetId(req));
    if (!result.ok) return apiError(res, result.status, result.code, result.detail);
    return res.json(result.body);
  });

  app.put(`${prefix}/addresses/`, requireAuth, async (req, res) => {
    if (!req.supabaseClient) return supabaseRequired(res, req, 'Employee address update', 'migrations 0001–0002');
    const result = await profileSectionsStore.updateEmployeeAddresses(req.supabaseClient, req.demoEmp, getTargetId(req), req.body || {});
    if (!result.ok) return apiError(res, result.status, result.code, result.detail);
    return res.json(result.body);
  });

  app.get(`${prefix}/work/basic/`, requireAuth, async (req, res) => {
    if (!req.supabaseClient) {
      const found = getSanitizedResponse('/kapi/v1/me/work/basic');
      return res.json(found && found.isJson ? found.body : { status: 'success', data: { work: null }, message: 'OK' });
    }
    const result = await profileSectionsStore.getWorkBasicPayload(req.supabaseClient, req.demoEmp, getTargetId(req));
    if (!result.ok) return apiError(res, result.status, result.code, result.detail);
    return res.json(result.body);
  });

  app.put(`${prefix}/work/basic/`, requireAuth, async (req, res) => {
    if (!req.supabaseClient) return supabaseRequired(res, req, 'Employee work details update', 'migrations 0001–0002');
    const result = await profileSectionsStore.updateWorkBasic(req.supabaseClient, req.demoEmp, getTargetId(req), req.body || {});
    if (!result.ok) return apiError(res, result.status, result.code, result.detail);
    return res.json(result.body);
  });

  app.get(`${prefix}/work/info/`, requireAuth, async (req, res) => {
    if (!req.supabaseClient) {
      const found = getSanitizedResponse('/kapi/v1/me/work/info');
      return res.json(found && found.isJson ? found.body : { status: 'success', data: { work_info: null }, message: 'OK' });
    }
    const result = await profileSectionsStore.getWorkInfoPayload(req.supabaseClient, req.demoEmp, getTargetId(req));
    if (!result.ok) return apiError(res, result.status, result.code, result.detail);
    return res.json(result.body);
  });

  app.put(`${prefix}/work/info/`, requireAuth, async (req, res) => {
    if (!req.supabaseClient) return supabaseRequired(res, req, 'Employee work info update', 'migrations 0001–0002');
    const result = await profileSectionsStore.updateWorkInfo(req.supabaseClient, req.demoEmp, getTargetId(req), req.body || {});
    if (!result.ok) return apiError(res, result.status, result.code, result.detail);
    return res.json(result.body);
  });

  app.get(`${prefix}/team/`, requireAuth, async (req, res) => {
    if (!req.supabaseClient) return res.json({ status: 'success', data: { team: { managers: [], reportees: [], total_reportees: 0 } }, message: 'OK' });
    const result = await profileSectionsStore.getEmployeeTeamPayload(req.supabaseClient, req.demoEmp, getTargetId(req));
    if (!result.ok) return apiError(res, result.status, result.code, result.detail);
    return res.json(result.body);
  });

  app.post(`${prefix}/team/`, requireAuth, async (req, res) => {
    if (!req.supabaseClient) return supabaseRequired(res, req, 'Reporting manager update', 'migrations 0001–0002');
    const mgrId = req.body?.manager_uu || req.body?.reporting_manager_id || req.body?.manager_id;
    const result = await profileSectionsStore.setReportingManager(req.supabaseClient, req.demoEmp, getTargetId(req), mgrId);
    if (!result.ok) return apiError(res, result.status, result.code, result.detail);
    return res.json(result.body);
  });

  app.delete(`${prefix}/team/`, requireAuth, async (req, res) => {
    if (!req.supabaseClient) return supabaseRequired(res, req, 'Reporting manager removal', 'migrations 0001–0002');
    const result = await profileSectionsStore.setReportingManager(req.supabaseClient, req.demoEmp, getTargetId(req), null);
    if (!result.ok) return apiError(res, result.status, result.code, result.detail);
    return res.json(result.body);
  });

  app.get(`${prefix}/policies/`, requireAuth, async (req, res) => {
    if (!req.supabaseClient) return res.json({ status: 'success', data: { policies: { leave_rules: [], attendance_rules: [], work_week_rules: [] } }, message: 'OK' });
    const result = await profileSectionsStore.getEmployeePoliciesPayload(req.supabaseClient, req.demoEmp, getTargetId(req));
    if (!result.ok) return apiError(res, result.status, result.code, result.detail);
    return res.json(result.body);
  });

  app.put(`${prefix}/resignation/`, requireAuth, async (req, res) => {
    if (!req.supabaseClient) return supabaseRequired(res, req, 'Employee status/resignation update', 'migrations 0001–0002');
    const status = req.body?.employment_status || (req.body?.resignation_status === 'exited' ? 'exited' : 'inactive');
    const serviceSb = createServiceSupabaseClient();
    const result = await profileSectionsStore.updateEmployeeEmploymentStatus(req.supabaseClient, req.demoEmp, getTargetId(req), status, serviceSb);
    if (!result.ok && !result.partialFailure) return apiError(res, result.status, result.code, result.detail);
    return res.status(result.status || 200).json({
      status: result.partialFailure ? 'partial' : 'success',
      data: {
        ...result.employee,
        auth_revoked: result.authRevoked || 0,
        auth_errors: result.authErrors || [],
        seat_summary: result.seatSummary || null,
      },
      message: result.partialFailure
        ? `Employment status updated to ${result.employee.employment_status} (app access blocked), but Supabase Auth could not be updated: ${result.authErrors[0]?.error || 'Auth sync failed.'}`
        : 'Employment status updated',
    });
  });

  app.post(`${prefix}/exit/`, requireAuth, async (req, res) => {
    if (!req.supabaseClient) return supabaseRequired(res, req, 'Employee exit', 'migrations 0001–0002');
    const serviceSb = createServiceSupabaseClient();
    const result = await profileSectionsStore.updateEmployeeEmploymentStatus(req.supabaseClient, req.demoEmp, getTargetId(req), 'exited', serviceSb);
    if (!result.ok && !result.partialFailure) return apiError(res, result.status, result.code, result.detail);
    return res.status(result.status || 200).json({
      status: result.partialFailure ? 'partial' : 'success',
      data: {
        ...result.employee,
        auth_revoked: result.authRevoked || 0,
        auth_errors: result.authErrors || [],
        seat_summary: result.seatSummary || null,
      },
      message: result.partialFailure
        ? `Employee marked exited (app access blocked), but Supabase Auth could not be updated: ${result.authErrors[0]?.error || 'Auth sync failed.'}`
        : 'Employee marked exited',
    });
  });

  // Honest 503 for profile sections whose tables do not exist in migrations 0001–0005 yet
  for (const section of ['education', 'family', 'emergency-contacts', 'documents', 'work/custom-fields']) {
    app.all(`${prefix}/${section}/`, requireAuth, (req, res) => {
      if (req.method === 'GET') {
        const key = section === 'emergency-contacts' ? 'emergency_contacts' : section === 'work/custom-fields' ? 'custom_fields' : section;
        return res.json({ status: 'success', data: { [key]: [] }, message: `No table exists yet for ${section} in migrations 0001–0005 (run optional migration 0006 to enable persistence).` });
      }
      return apiError(
        res,
        503,
        'SCHEMA_MIGRATION_REQUIRED',
        `Saving ${section} (${req.method} ${req.originalUrl.split('?')[0]}) requires optional migration 0006 (table for ${section} does not exist yet in migrations 0001–0005).`
      );
    });
  }
}

// Directory & Search real Supabase routes
app.post('/kapi/v1/company/directory/add-employee/check/', requireAuth, async (req, res) => {
  if (!req.supabaseClient) return res.json({ status: 'success', data: { available: true, conflicts: {} }, message: 'OK' });
  const result = await profileSectionsStore.checkEmployeeUniqueness(req.supabaseClient, req.demoEmp, req.body || {});
  if (!result.ok) return apiError(res, result.status, result.code, result.detail);
  return res.json(result.body);
});

app.get('/kapi/v1/company/directory/overview/', requireAuth, async (req, res) => {
  if (!req.supabaseClient) {
    const found = getSanitizedResponse('/kapi/v1/company/directory/overview');
    return res.json(found && found.isJson ? found.body : { status: 'success', data: {}, message: 'OK' });
  }
  const result = await profileSectionsStore.getDirectoryOverviewPayload(req.supabaseClient, req.demoEmp);
  if (!result.ok) return apiError(res, result.status, result.code, result.detail);
  return res.json(result.body);
});

app.get('/kapi/v1/company/directory/org-chart/', requireAuth, async (req, res) => {
  if (!req.supabaseClient) {
    const found = getSanitizedResponse('/kapi/v1/company/directory/org-chart');
    return res.json(found && found.isJson ? found.body : { status: 'success', data: { nodes: [], total: 0 }, message: 'OK' });
  }
  const result = await profileSectionsStore.getDirectoryOrgChartPayload(req.supabaseClient, req.demoEmp);
  if (!result.ok) return apiError(res, result.status, result.code, result.detail);
  return res.json(result.body);
});

app.get('/kapi/v1/company/directory/bootstrap/', requireAuth, async (req, res) => {
  if (!req.supabaseClient) {
    const found = getSanitizedResponse('/kapi/v1/company/directory/bootstrap');
    return res.json(found && found.isJson ? found.body : { status: 'success', data: { filters: {} }, message: 'OK' });
  }
  const result = await profileSectionsStore.getDirectoryBootstrapPayload(req.supabaseClient, req.demoEmp);
  if (!result.ok) return apiError(res, result.status, result.code, result.detail);
  return res.json(result.body);
});

app.get('/kapi/v1/company/directory/lifecycle/', requireAuth, async (req, res) => {
  if (!req.supabaseClient) {
    const found = getSanitizedResponse('/kapi/v1/company/directory/lifecycle');
    return res.json(found && found.isJson ? found.body : { status: 'success', data: { stages: {} }, message: 'OK' });
  }
  const result = await profileSectionsStore.getDirectoryLifecyclePayload(req.supabaseClient, req.demoEmp);
  if (!result.ok) return apiError(res, result.status, result.code, result.detail);
  return res.json(result.body);
});

app.get('/kapi/v1/company/directory/lifecycle/stage/', requireAuth, async (req, res) => {
  if (!req.supabaseClient) {
    return res.json({ status: 'success', data: { stage: String(req.query?.stage || 'act'), page: 1, count: 0, people: [], has_more: false }, message: 'OK' });
  }
  const result = await profileSectionsStore.getDirectoryLifecycleStagePayload(req.supabaseClient, req.demoEmp, req.query || {});
  if (!result.ok) return apiError(res, result.status, result.code, result.detail);
  return res.json(result.body);
});

app.get('/kapi/v1/company/directory/settings/', requireAuth, async (req, res) => {
  const result = await profileSectionsStore.getDirectorySettingsPayload();
  return res.json(result.body);
});

app.post('/kapi/v1/company/directory/bulk-edit/', requireAuth, async (req, res) => {
  if (!req.supabaseClient) return supabaseRequired(res, req, 'Bulk employee edit', 'migrations 0001–0002');
  const result = await profileSectionsStore.bulkEditEmployees(req.supabaseClient, req.demoEmp, req.body || {});
  if (!result.ok && !result.partialFailure) return apiError(res, result.status, result.code, result.detail);
  return res.status(result.status || 200).json({
    status: result.partialFailure ? 'partial' : 'success',
    data: {
      updated: result.updated,
      skipped: result.skipped || [],
      auth_errors: result.authErrors || [],
    },
    message: result.partialFailure
      ? `${result.updated} employee(s) updated, but Auth account sync failed for ${result.authErrors.length} employee(s).`
      : `${result.updated} employee(s) updated`,
  });
});

app.post('/kapi/v1/company/directory/bulk-delete/', requireAuth, async (req, res) => {
  if (!req.supabaseClient) return supabaseRequired(res, req, 'Bulk employee deactivation', 'migrations 0001–0009');
  const serviceSb = createServiceSupabaseClient();
  const result = await employeeLifecycle.deactivateEmployees({
    sb: req.supabaseClient,
    serviceSb,
    actorUser: req.demoEmp,
    body: req.body || {},
  });
  if (!result.ok && !result.partialFailure) return apiError(res, result.status, result.code, result.detail);
  const authErrors = result.authErrors || [];
  const message = result.partialFailure
    ? `${result.updated} employee(s) moved to Inactive (app access blocked & seats released), but Supabase Auth could not be disabled for ${authErrors.length} account(s): ${authErrors[0]?.error || 'Auth sync failed.'}`
    : result.updated > 0
      ? `${result.updated} employee(s) moved to Inactive`
      : result.skipped[0]?.reason || 'No employees deactivated.';
  if (result.updated > 0) {
    broadcastDirectoryChange(req.demoEmp.company_id, {
      type: 'employees_deactivated',
      count: result.updated,
      at: Date.now(),
    });
  }
  return res.status(result.status || 200).json({
    status: result.partialFailure ? 'partial' : 'success',
    data: {
      updated: result.updated,
      deactivated: result.deactivated,
      skipped: result.skipped,
      auth_revoked: result.authRevoked,
      auth_errors: authErrors,
      seat_summary: result.seatSummary,
    },
    message,
  });
});

app.get('/kapi/v1/company/directory/seats/', requireAuth, async (req, res) => {
  if (!req.supabaseClient) return supabaseRequired(res, req, 'Company seat summary', 'migrations 0001–0009');
  const summary = await employeeLifecycle.getCompanySeatSummary(req.supabaseClient, req.demoEmp.company_id);
  return res.json({
    status: 'success',
    data: {
      max_employees: summary.maxEmployees,
      active_count: summary.activeCount,
      prejoinee_count: summary.prejoineeCount,
      inactive_count: summary.inactiveCount,
      exited_count: summary.exitedCount || 0,
      seats_used: summary.seatsUsed,
      available_seats: summary.availableSeats,
      over_limit: Boolean(summary.overLimit),
      limit_enforced: summary.limitEnforced,
    },
    message: 'OK',
  });
});

// Permanent Employee Deletion endpoints (CEO / HR Admin only, inactive employees only)
app.get('/kapi/v1/company/directory/deletion-requests/', requireAuth, async (_req, res) => {
  return res.json({ status: 'success', data: { results: [] }, message: 'OK' });
});

app.post('/kapi/v1/company/directory/deletion-requests/preview/', requireAuth, async (req, res) => {
  if (!req.supabaseClient) return supabaseRequired(res, req, 'Permanent deletion preview', 'migrations 0001–0009');
  const result = await employeeLifecycle.previewPermanentDelete({
    sb: req.supabaseClient,
    actorUser: req.demoEmp,
    body: req.body || {},
  });
  if (!result.ok) return apiError(res, result.status, result.code, result.detail);
  return res.json({ status: 'success', data: result.data, message: 'OK' });
});

app.post('/kapi/v1/company/directory/deletion-requests/', requireAuth, async (req, res) => {
  if (!req.supabaseClient) return supabaseRequired(res, req, 'Permanent employee deletion', 'migrations 0001–0009');
  const serviceSb = createServiceSupabaseClient();
  const result = await employeeLifecycle.permanentlyDeleteEmployees({
    sb: req.supabaseClient,
    serviceSb,
    actorUser: req.demoEmp,
    body: req.body || {},
  });
  if (!result.ok && !result.partialFailure) {
    return apiError(res, result.status || 400, result.code || 'PERMANENT_DELETE_FAILED', result.detail);
  }
  const msg = result.partialFailure
    ? `Deleted ${result.deletedCount} employee record(s), but some associated Storage/Auth cleanup failed.`
    : `${result.deletedCount} inactive employee(s) permanently deleted.`;
  if (result.deletedCount > 0) {
    broadcastDirectoryChange(req.demoEmp.company_id, {
      type: 'employees_deleted',
      count: result.deletedCount,
      at: Date.now(),
    });
  }
  return res.status(result.status || 200).json({
    status: result.partialFailure ? 'partial' : 'success',
    data: {
      created: result.created,
      auto_deleted: result.auto_deleted,
      deleted_count: result.deletedCount,
      deleted_ids: result.deletedIds,
      pending: 0,
      storage_deleted: result.storageDeleted,
      storage_errors: result.storageErrors,
      auth_deleted: result.authDeleted,
      auth_errors: result.authErrors,
      errors: result.errors,
      seat_summary: result.seatSummary,
    },
    message: msg,
  });
});

app.get('/kapi/v1/company/directory/import/', requireAuth, (_req, res) => {
  res.setHeader('Content-Type', 'text/csv; charset=utf-8');
  res.setHeader('Content-Disposition', 'attachment; filename="employee-import-sample.csv"');
  return res.send(employeeInvitationService.SAMPLE_EMPLOYEE_IMPORT_CSV);
});

app.post('/kapi/v1/company/directory/import/', requireAuth, (req, res, next) => {
  csvUpload.single('csv_file')(req, res, (err) => {
    if (err) {
      const msg = err.code === 'LIMIT_FILE_SIZE'
        ? 'Uploaded file exceeds the 5 MB size limit.'
        : 'Invalid file upload. Please upload a CSV file.';
      return apiError(res, 400, 'UPLOAD_ERROR', msg);
    }
    return next();
  });
}, async (req, res) => {
  if (!req.supabaseClient) return supabaseRequired(res, req, 'Bulk employee import', 'migrations 0001–0008');
  const policy = getPolicyForUser(req.demoEmp);
  if (!policy.capabilities.editProfiles) {
    return apiError(res, 403, 'PERMISSION_DENIED', 'Profile editing permission is required to import employees.');
  }
  if (!req.file || !req.file.buffer) {
    return apiError(res, 400, 'MISSING_FILE', 'Please select a CSV file to upload.');
  }
  const serviceSb = createServiceSupabaseClient();
  const anonSb = createAnonSupabaseClient();
  const result = await employeeInvitationService.bulkImportEmployeesWithInvitations({
    sb: req.supabaseClient,
    serviceSb,
    anonSb,
    actorUser: req.demoEmp,
    fileBuffer: req.file.buffer,
    appOrigin: getRequestOrigin(req),
  });
  if (!result.ok) {
    return apiError(res, result.status || 400, result.code || 'IMPORT_FAILED', result.detail);
  }
  const invSummary = result.invitations;
  const msgParts = [`${result.created} employee(s) imported`];
  if (result.failed > 0) msgParts.push(`${result.failed} skipped/failed`);
  if (invSummary.sent > 0) msgParts.push(`${invSummary.sent} invitation(s) sent`);
  if (invSummary.failed > 0) msgParts.push(`${invSummary.failed} invitation(s) failed`);
  const seatSummary = await employeeLifecycle.getCompanySeatSummary(req.supabaseClient, req.demoEmp.company_id);
  if (result.created > 0) {
    broadcastDirectoryChange(req.demoEmp.company_id, {
      type: 'employees_imported',
      count: result.created,
      at: Date.now(),
    });
  }
  return res.json({
    status: 'success',
    data: {
      created: result.created,
      failed: result.failed,
      queued: false,
      errors: result.errors,
      invitations: invSummary,
      seat_summary: seatSummary,
    },
    message: msgParts.join(', '),
  });
});

app.post('/kapi/v1/company/directory/bulk-mail/', requireAuth, async (req, res) => {
  if (!req.supabaseClient) return supabaseRequired(res, req, 'Bulk invitation mail', 'migrations 0001–0008');
  const policy = getPolicyForUser(req.demoEmp);
  if (!policy.capabilities.editProfiles && !policy.capabilities.createManageAdmins) {
    return apiError(res, 403, 'PERMISSION_DENIED', 'Profile editing permission is required to send invitation emails.');
  }
  const body = req.body || {};
  const selectAll = Boolean(body.select_all);
  const excludeSet = new Set(
    Array.isArray(body.exclude_uuids) ? body.exclude_uuids.map((x) => String(x || '').trim()) : []
  );

  let query = req.supabaseClient
    .from('employees')
    .select('id, company_id, auth_user_id, first_name, middle_name, last_name, official_email, employment_status')
    .eq('company_id', req.demoEmp.company_id)
    .neq('employment_status', 'exited');

  if (selectAll) {
    query = query.is('auth_user_id', null);
  } else {
    const targetIds = Array.isArray(body.uuids || body.employee_uus || body.ids)
      ? (body.uuids || body.employee_uus || body.ids).filter((id) => employeeInvitationService.isUuid(id))
      : [];
    if (!targetIds.length) {
      return apiError(res, 400, 'VALIDATION_ERROR', 'Please select at least one employee to invite.');
    }
    query = query.in('id', targetIds);
  }

  const { data: rows, error } = await query;
  if (error) {
    return apiError(res, 500, 'QUERY_FAILED', error.message || 'Failed to load employees for invitation.');
  }

  const targets = (rows || []).filter((r) => !excludeSet.has(r.id));
  const serviceSb = createServiceSupabaseClient();
  const anonSb = createAnonSupabaseClient();
  const origin = getRequestOrigin(req);
  let sent = 0;
  let skipped = 0;
  let failed = 0;
  const results = [];

  for (const emp of targets) {
    const invRes = await employeeInvitationService.issueAndSendInvitation({
      sb: req.supabaseClient,
      serviceSb,
      anonSb,
      actorUser: req.demoEmp,
      employee: emp,
      appOrigin: origin,
      resend: true,
    });
    if (invRes.sent) sent += 1;
    else if (invRes.skipped) skipped += 1;
    else failed += 1;
    results.push({
      employee_id: emp.id,
      email: emp.official_email,
      status: invRes.sent ? 'sent' : invRes.skipped ? 'skipped' : 'failed',
      code: invRes.code || null,
      auth_flow: invRes.authFlow || null,
      auth_method: invRes.authMethod || null,
      detail: invRes.detail || null,
    });
  }

  if (sent > 0) {
    broadcastDirectoryChange(req.demoEmp.company_id, {
      type: 'invitations_sent',
      count: sent,
      at: Date.now(),
    });
  }

  const allActivated = results.length > 0 && results.every((r) => r.code === 'ALREADY_ACTIVATED');
  const firstProblem = results.find((r) => r.status === 'failed') || results.find((r) => r.status === 'skipped');
  const sentResults = results.filter((r) => r.status === 'sent');
  const sentExisting = sentResults.filter((r) => r.auth_flow === 'existing_user_verification').length;
  const sentRecovery = sentResults.filter((r) => r.auth_flow === 'recovery_resend').length;
  const sentInvite = sent - sentExisting - sentRecovery;
  const httpStatus = sent === 0 && failed > 0 ? 502 : sent > 0 && failed > 0 ? 207 : 200;
  const bodyStatus = sent === 0 && failed > 0 ? 'error' : sent > 0 && failed > 0 ? 'partial' : 'success';
  const sentParts = [];
  if (sentInvite > 0) sentParts.push(`Invite User email sent to ${sentInvite} employee(s)`);
  if (sentRecovery > 0) sentParts.push(`password-setup link sent to ${sentRecovery} employee(s)`);
  if (sentExisting > 0) sentParts.push(`existing-account verification link sent to ${sentExisting} employee(s) (not Invite User email)`);
  const sentSummary = sentParts.join('; ');
  const message =
    sent > 0 && failed > 0
      ? `${sentSummary}; ${failed} failed (${firstProblem?.detail || 'email delivery failed'}).`
      : sent > 0
        ? `${sentSummary}.`
        : failed > 0
          ? `Could not send invitation email (${firstProblem?.detail || firstProblem?.code || 'email delivery failed'}).`
          : allActivated
            ? 'All selected employees have already activated their account.'
            : firstProblem?.detail || 'No pending employees required an invitation.';

  return res.status(httpStatus).json({
    status: bodyStatus,
    data: { sent, skipped, failed, results },
    message,
  });
});

app.get('/kapi/v1/company/dashboard/employee-search/', requireAuth, async (req, res) => {
  if (!req.supabaseClient) {
    const found = getSanitizedResponse('/kapi/v1/company/dashboard/employee-search');
    return res.json(found && found.isJson ? found.body : { status: 'success', data: { results: [] }, message: 'OK' });
  }
  const result = await profileSectionsStore.searchEmployees(req.supabaseClient, req.demoEmp, req.query?.q || req.query?.search || '');
  if (!result.ok) return apiError(res, result.status, result.code, result.detail);
  return res.json(result.body);
});

app.get('/kapi/v1/search/', requireAuth, async (req, res) => {
  if (!req.supabaseClient) return res.json({ status: 'success', data: { results: [], items: [], count: 0 }, message: 'OK' });
  const result = await profileSectionsStore.searchEmployees(req.supabaseClient, req.demoEmp, req.query?.q || req.query?.search || '');
  if (!result.ok) return apiError(res, result.status, result.code, result.detail);
  return res.json(result.body);
});

app.get('/kapi/v1/company/dashboard/announcements/', requireAuth, async (req, res) => {
  if (!req.supabaseClient) {
    const found = getSanitizedResponse('/kapi/v1/company/dashboard/announcements');
    return res.json(found && found.isJson ? found.body : { status: 'success', data: { announcements: [] }, message: 'OK' });
  }
  const result = await hrmsOps.listDashboardAnnouncements(req.supabaseClient, req.demoEmp);
  if (!result.ok) return apiError(res, result.status, result.code, result.detail);
  return res.json({ status: 'success', data: { announcements: result.announcements, items: result.announcements }, message: 'OK' });
});

// Holidays CRUD & Calendar (public.holidays)
app.get('/kapi/v1/holiday/ping/', requireAuth, (_req, res) => {
  res.json({ status: 'success', data: { ok: true }, message: 'OK' });
});

app.get('/kapi/v1/holiday/holidays/', requireAuth, async (req, res) => {
  if (!req.supabaseClient) {
    const found = getSanitizedResponse('/kapi/v1/holiday/holidays');
    return res.json(found && found.isJson ? found.body : { status: 'success', data: { year: new Date().getUTCFullYear(), available_years: [], holidays: [], kpis: { total: 0, mandatory: 0, optional: 0, mixed: 0, locations_covered: 0, long_weekends: 0 }, warnings: { no_location: [], duplicate_cities: [], uncovered_locations: [] } }, message: 'OK' });
  }
  const result = await hrmsOps.listHolidaysPayload(req.supabaseClient, req.demoEmp, req.query?.year);
  if (!result.ok) return apiError(res, result.status, result.code, result.detail);
  return res.json(result.body);
});

app.get('/kapi/v1/holiday/me/holidays/', requireAuth, async (req, res) => {
  if (!req.supabaseClient) return res.json({ status: 'success', data: { year: new Date().getUTCFullYear(), holidays: [] }, message: 'OK' });
  const result = await hrmsOps.listHolidaysPayload(req.supabaseClient, req.demoEmp, req.query?.year);
  if (!result.ok) return apiError(res, result.status, result.code, result.detail);
  return res.json(result.body);
});

app.get('/kapi/v1/holiday/calendar/year/', requireAuth, async (req, res) => {
  if (!req.supabaseClient) return res.json({ status: 'success', data: { year: Number(req.query?.year) || new Date().getUTCFullYear(), months: {}, meta: { week_starts_on: 1, city: null, total: 0, optional: 0, mandatory: 0 } }, message: 'OK' });
  const result = await hrmsOps.getHolidayCalendarYearPayload(req.supabaseClient, req.demoEmp, req.query?.year, req.query?.city);
  if (!result.ok) return apiError(res, result.status, result.code, result.detail);
  return res.json(result.body);
});

app.post('/kapi/v1/holiday/holidays/', requireAuth, async (req, res) => {
  if (!req.supabaseClient) return supabaseRequired(res, req, 'Holiday creation', 'migrations 0001–0002');
  const result = await hrmsOps.createHoliday(req.supabaseClient, req.demoEmp, req.body || {});
  if (!result.ok) return apiError(res, result.status, result.code, result.detail);
  return res.status(201).json({ status: 'success', data: result.holiday, message: 'Holiday created' });
});

app.post('/kapi/v1/holiday/holidays/bulk-delete/', requireAuth, async (req, res) => {
  if (!req.supabaseClient) return supabaseRequired(res, req, 'Holiday bulk delete', 'migrations 0001–0002');
  const result = await hrmsOps.bulkDeleteHolidays(req.supabaseClient, req.demoEmp, req.body?.holiday_uus || req.body?.ids);
  if (!result.ok) return apiError(res, result.status, result.code, result.detail);
  return res.json({ status: 'success', data: { deleted: result.deleted }, message: 'Holidays deleted' });
});

app.put('/kapi/v1/holiday/holidays/:id/', requireAuth, async (req, res) => {
  if (!req.supabaseClient) return supabaseRequired(res, req, 'Holiday update', 'migrations 0001–0002');
  const result = await hrmsOps.updateHoliday(req.supabaseClient, req.demoEmp, String(req.params.id || ''), req.body || {});
  if (!result.ok) return apiError(res, result.status, result.code, result.detail);
  return res.json({ status: 'success', data: result.holiday, message: 'Holiday updated' });
});

app.delete('/kapi/v1/holiday/holidays/:id/', requireAuth, async (req, res) => {
  if (!req.supabaseClient) return supabaseRequired(res, req, 'Holiday deletion', 'migrations 0001–0002');
  const result = await hrmsOps.deleteHoliday(req.supabaseClient, req.demoEmp, String(req.params.id || ''));
  if (!result.ok) return apiError(res, result.status, result.code, result.detail);
  return res.json({ status: 'success', data: { id: result.id }, message: 'Holiday deleted' });
});

// Leave Rules CRUD, Balance Adjustments & Cancellation
app.post('/kapi/v1/leave/rules/', requireAuth, async (req, res) => {
  if (!req.supabaseClient) return supabaseRequired(res, req, 'Leave rule creation', 'migrations 0001–0002');
  const result = await hrmsOps.createLeaveRule(req.supabaseClient, req.demoEmp, req.body || {});
  if (!result.ok) return apiError(res, result.status, result.code, result.detail);
  return res.status(201).json({ status: 'success', data: result.rule, message: 'Leave rule created' });
});

app.put('/kapi/v1/leave/rules/:id/', requireAuth, async (req, res) => {
  if (!req.supabaseClient) return supabaseRequired(res, req, 'Leave rule update', 'migrations 0001–0002');
  const result = await hrmsOps.updateLeaveRule(req.supabaseClient, req.demoEmp, String(req.params.id || ''), req.body || {});
  if (!result.ok) return apiError(res, result.status, result.code, result.detail);
  return res.json({ status: 'success', data: result.rule, message: 'Leave rule updated' });
});

app.post('/kapi/v1/leave/balances/adjust/', requireAuth, async (req, res) => {
  if (!req.supabaseClient) return supabaseRequired(res, req, 'Leave balance adjustment', 'migrations 0001–0002');
  const result = await hrmsOps.adjustLeaveBalance(req.supabaseClient, req.demoEmp, req.body || {});
  if (!result.ok) return apiError(res, result.status, result.code, result.detail);
  return res.status(201).json({ status: 'success', data: result.transaction, message: 'Leave balance updated' });
});

app.post('/kapi/v1/leave/requests/:uu/cancel/', requireAuth, async (req, res) => {
  if (!req.supabaseClient) return supabaseRequired(res, req, 'Leave cancellation', 'migrations 0001–0002');
  const result = await hrmsOps.cancelLeaveRequest(req.supabaseClient, req.demoEmp, String(req.params.uu || ''), 'cancel');
  if (!result.ok) return apiError(res, result.status, result.code, result.detail);
  return res.json({ status: 'success', data: result.request, message: 'Leave request cancelled' });
});

app.post('/kapi/v1/leave/requests/:uu/withdraw/', requireAuth, async (req, res) => {
  if (!req.supabaseClient) return supabaseRequired(res, req, 'Leave withdrawal', 'migrations 0001–0002');
  const result = await hrmsOps.cancelLeaveRequest(req.supabaseClient, req.demoEmp, String(req.params.uu || ''), 'withdraw');
  if (!result.ok) return apiError(res, result.status, result.code, result.detail);
  return res.json({ status: 'success', data: result.request, message: 'Leave request withdrawn' });
});

// Attendance Rules CRUD, Records, Live Dashboard Counts & Work-Week CRUD
app.get('/kapi/v1/attendance/attendanceLog/', requireAuth, async (req, res) => {
  if (!req.supabaseClient) {
    const found = getSanitizedResponse('/kapi/v1/attendance/attendanceLog');
    return res.json(found && found.isJson ? found.body : { status: 'success', data: { records: [], results: [], count: 0 }, message: 'OK' });
  }
  const result = await hrmsOps.listAttendanceRecordsPayload(req.supabaseClient, req.demoEmp, req.query || {});
  if (!result.ok) return apiError(res, result.status, result.code, result.detail);
  return res.json(result.body);
});

app.post('/kapi/v1/attendance/attendanceLog/get_dashboard_attendance_count/', requireAuth, async (req, res) => {
  if (!req.supabaseClient) {
    const found = getSanitizedResponse('/kapi/v1/attendance/attendanceLog/get_dashboard_attendance_count');
    return res.json(found && found.isJson ? found.body : { status: 'success', data: { total: 0, present: 0, absent: 0, leave: 0, wfh: 0 }, message: 'OK' });
  }
  const result = await hrmsOps.getDashboardAttendanceCountPayload(req.supabaseClient, req.demoEmp, req.body || {});
  if (!result.ok) return apiError(res, result.status, result.code, result.detail);
  return res.json(result.body);
});

app.post('/kapi/v1/attendance/attendanceLog/admin_attendance_page/', requireAuth, async (req, res) => {
  if (!req.supabaseClient) {
    const found = getSanitizedResponse('/kapi/v1/attendance/attendanceLog/admin_attendance_page');
    return res.json(found && found.isJson ? found.body : { status: 'success', data: { records: [], results: [], count: 0 }, message: 'OK' });
  }
  const result = await hrmsOps.listAttendanceRecordsPayload(req.supabaseClient, req.demoEmp, req.body || {});
  if (!result.ok) return apiError(res, result.status, result.code, result.detail);
  return res.json(result.body);
});

app.post('/kapi/v1/attendance/attendanceLog/admin_rules/', requireAuth, async (req, res) => {
  if (!req.supabaseClient) return supabaseRequired(res, req, 'Attendance rule creation', 'migrations 0001–0002');
  const result = await hrmsOps.createAttendanceRule(req.supabaseClient, req.demoEmp, req.body || {});
  if (!result.ok) return apiError(res, result.status, result.code, result.detail);
  return res.status(201).json({ status: 'success', data: result.rule, message: 'Attendance rule created' });
});

app.put('/kapi/v1/attendance/attendanceLog/admin_rules/:id/', requireAuth, async (req, res) => {
  if (!req.supabaseClient) return supabaseRequired(res, req, 'Attendance rule update', 'migrations 0001–0002');
  const result = await hrmsOps.updateAttendanceRule(req.supabaseClient, req.demoEmp, String(req.params.id || ''), req.body || {});
  if (!result.ok) return apiError(res, result.status, result.code, result.detail);
  return res.json({ status: 'success', data: result.rule, message: 'Attendance rule updated' });
});

app.post('/kapi/v1/attendance/attendanceLog/updateAttendanceLog/', requireAuth, async (req, res) => {
  if (!req.supabaseClient) return supabaseRequired(res, req, 'Attendance log update', 'migrations 0001–0002');
  const result = await hrmsOps.updateAttendanceRecord(req.supabaseClient, req.demoEmp, req.body || {});
  if (!result.ok) return apiError(res, result.status, result.code, result.detail);
  return res.json({ status: 'success', data: result.record, message: 'Attendance log saved' });
});

app.put('/kapi/v1/attendance/attendanceLog/updateAttendanceLog/', requireAuth, async (req, res) => {
  if (!req.supabaseClient) return supabaseRequired(res, req, 'Attendance log update', 'migrations 0001–0002');
  const result = await hrmsOps.updateAttendanceRecord(req.supabaseClient, req.demoEmp, req.body || {});
  if (!result.ok) return apiError(res, result.status, result.code, result.detail);
  return res.json({ status: 'success', data: result.record, message: 'Attendance log saved' });
});

app.post('/kapi/v1/company/settings/workweek/', requireAuth, async (req, res) => {
  if (!req.supabaseClient) return supabaseRequired(res, req, 'Work-week rule creation', 'migrations 0001–0002');
  const result = await hrmsOps.createWorkWeekRule(req.supabaseClient, req.demoEmp, req.body || {});
  if (!result.ok) return apiError(res, result.status, result.code, result.detail);
  return res.status(201).json({ status: 'success', data: result.rule, message: 'Work-week rule created' });
});

app.put('/kapi/v1/company/settings/workweek/:id/', requireAuth, async (req, res) => {
  if (!req.supabaseClient) return supabaseRequired(res, req, 'Work-week rule update', 'migrations 0001–0002');
  const result = await hrmsOps.updateWorkWeekRule(req.supabaseClient, req.demoEmp, String(req.params.id || ''), req.body || {});
  if (!result.ok) return apiError(res, result.status, result.code, result.detail);
  return res.json({ status: 'success', data: result.rule, message: 'Work-week rule updated' });
});

// Timesheet Project Members, Updates & Log Approval
app.put('/kapi/v1/timesheet/projects/:id/', requireAuth, async (req, res) => {
  if (!req.supabaseClient) return supabaseRequired(res, req, 'Project update', 'migrations 0001–0002');
  const result = await hrmsOps.updateTimesheetProject(req.supabaseClient, req.demoEmp, String(req.params.id || ''), req.body || {});
  if (!result.ok) return apiError(res, result.status, result.code, result.detail);
  return res.json({ status: 'success', data: result.project, message: 'Project updated' });
});

app.get('/kapi/v1/timesheet/projects/:id/members/', requireAuth, async (req, res) => {
  if (!req.supabaseClient) return res.json({ status: 'success', data: { members: [] }, message: 'OK' });
  const result = await hrmsOps.listProjectMembers(req.supabaseClient, req.demoEmp, String(req.params.id || ''));
  if (!result.ok) return apiError(res, result.status, result.code, result.detail);
  return res.json({ status: 'success', data: { members: result.members }, message: 'OK' });
});

app.post('/kapi/v1/timesheet/projects/:id/members/', requireAuth, async (req, res) => {
  if (!req.supabaseClient) return supabaseRequired(res, req, 'Project member assignment', 'migrations 0001–0002');
  const result = await hrmsOps.addProjectMember(req.supabaseClient, req.demoEmp, String(req.params.id || ''), req.body || {});
  if (!result.ok) return apiError(res, result.status, result.code, result.detail);
  return res.status(201).json({ status: 'success', data: result.member, message: 'Member assigned to project' });
});

app.delete('/kapi/v1/timesheet/projects/:id/members/:empId/', requireAuth, async (req, res) => {
  if (!req.supabaseClient) return supabaseRequired(res, req, 'Project member removal', 'migrations 0001–0002');
  const result = await hrmsOps.removeProjectMember(req.supabaseClient, req.demoEmp, String(req.params.id || ''), String(req.params.empId || ''));
  if (!result.ok) return apiError(res, result.status, result.code, result.detail);
  return res.json({ status: 'success', data: { employee_id: result.employee_id }, message: 'Member removed' });
});

app.put('/kapi/v1/timesheet/tasks/:id/', requireAuth, async (req, res) => {
  if (!req.supabaseClient) return supabaseRequired(res, req, 'Task update', 'migrations 0001–0002');
  const result = await hrmsOps.updateTimesheetTask(req.supabaseClient, req.demoEmp, String(req.params.id || ''), req.body || {});
  if (!result.ok) return apiError(res, result.status, result.code, result.detail);
  return res.json({ status: 'success', data: result.task, message: 'Task updated' });
});

app.post('/kapi/v1/timesheet/logs/:id/:action/', requireAuth, async (req, res) => {
  if (!req.supabaseClient) return supabaseRequired(res, req, 'Timesheet log action', 'migrations 0001–0002');
  const actionMap = { approve: 'approved', reject: 'rejected', submit: 'submitted' };
  const nextStatus = actionMap[String(req.params.action || '').toLowerCase()];
  if (!nextStatus) return apiError(res, 404, 'UNKNOWN_ACTION', 'Unknown timesheet log action.');
  const result = await hrmsOps.decideTimesheetLog(req.supabaseClient, req.demoEmp, String(req.params.id || ''), nextStatus);
  if (!result.ok) return apiError(res, result.status, result.code, result.detail);
  return res.json({ status: 'success', data: result.log, message: `Timesheet entry ${nextStatus}` });
});

// Payroll Cycles & Payslips (public.payroll_cycles, public.payroll_payslips)
app.get('/kapi/v1/payroll/cycles/', requireAuth, async (req, res) => {
  if (!req.supabaseClient) return res.json({ status: 'success', data: { cycles: [], count: 0 }, message: 'OK' });
  const result = await hrmsOps.listPayrollCycles(req.supabaseClient, req.demoEmp);
  if (!result.ok) return apiError(res, result.status, result.code, result.detail);
  return res.json(result.body);
});

app.post('/kapi/v1/payroll/cycles/', requireAuth, async (req, res) => {
  if (!req.supabaseClient) return supabaseRequired(res, req, 'Payroll cycle creation', 'migrations 0001–0002');
  const result = await hrmsOps.createPayrollCycle(req.supabaseClient, req.demoEmp, req.body || {});
  if (!result.ok) return apiError(res, result.status, result.code, result.detail);
  return res.status(201).json({ status: 'success', data: result.cycle, message: 'Payroll cycle created' });
});

app.get('/kapi/v1/payroll/payslips/', requireAuth, async (req, res) => {
  if (!req.supabaseClient) return res.json({ status: 'success', data: { payslips: [], count: 0 }, message: 'OK' });
  const result = await hrmsOps.listPayslips(req.supabaseClient, req.demoEmp, false);
  if (!result.ok) return apiError(res, result.status, result.code, result.detail);
  return res.json(result.body);
});

app.get('/kapi/v1/payroll/payslips/me/', requireAuth, async (req, res) => {
  if (!req.supabaseClient) return res.json({ status: 'success', data: { payslips: [], count: 0 }, message: 'OK' });
  const result = await hrmsOps.listPayslips(req.supabaseClient, req.demoEmp, true);
  if (!result.ok) return apiError(res, result.status, result.code, result.detail);
  return res.json(result.body);
});

// Biometric Devices (strictly CEO-only)
app.get('/kapi/v1/biometric/devices/', requireAuth, async (req, res) => {
  if (!req.supabaseClient) return res.json({ status: 'success', data: { devices: [], count: 0 }, message: 'OK' });
  const result = await hrmsOps.listBiometricDevices(req.supabaseClient, req.demoEmp);
  if (!result.ok) return apiError(res, result.status, result.code, result.detail);
  return res.json(result.body);
});

app.post('/kapi/v1/biometric/devices/', requireAuth, async (req, res) => {
  if (!req.supabaseClient) return supabaseRequired(res, req, 'Biometric device registration', 'migrations 0001–0002');
  const result = await hrmsOps.createBiometricDevice(req.supabaseClient, req.demoEmp, req.body || {});
  if (!result.ok) return apiError(res, result.status, result.code, result.detail);
  return res.status(201).json({ status: 'success', data: result.device, message: 'Biometric device registered' });
});

// Local in-memory UI tour/guide preferences per demo user
const READ_ONLY_POST_PATHS = new Set([
  '/kapi/v1/attendance/attendanceLog/get_dashboard_attendance_count',
  '/kapi/v1/attendance/attendanceLog/admin_attendance_page',
]);

app.put('/kapi/v1/guide/state/', requireAuth, (req, res) => {
  const u = req.demoSession.user;
  const prev = guideStates.get(u.id) || {};
  const next = req.body && typeof req.body === 'object' ? { ...prev, ...req.body } : prev;
  guideStates.set(u.id, next);
  return res.json({ status: 'success', data: { exists: true, data: next }, message: 'Updated' });
});

app.get('/kapi/v1/guide/state/', requireAuth, (req, res) => {
  const u = req.demoSession.user;
  const saved = guideStates.get(u.id);
  if (saved) {
    return res.json({ status: 'success', data: { exists: true, data: saved }, message: 'OK' });
  }
  const found = getSanitizedResponse('/kapi/v1/guide/state');
  return res.json(found && found.isJson ? found.body : { status: 'success', data: { exists: false, data: {} }, message: 'OK' });
});

app.post('/kapi/v1/guide/events/', requireAuth, (req, res) => {
  const events = req.body && Array.isArray(req.body.events) ? req.body.events.length : 0;
  return res.json({ status: 'success', data: { accepted: events, dropped: 0 }, message: 'OK' });
});

app.get('/ai/website/widget.js', (_req, res) => {
  res.type('application/javascript').send('/* unavailable in local preview */');
});

// Generic sanitized handler for all remaining captured /kapi/*, /ai/*, /notifications/, /payroll/run_payroll/
app.use(['/kapi', '/ai', '/notifications', '/payroll/run_payroll'], (req, res, next) => {
  if (req.method === 'GET' && req.baseUrl === '/notifications' && String(req.headers.accept || '').includes('text/html')) {
    return next();
  }
  return requireAuth(req, res, () => {
    const cleanPath = req.originalUrl.split('?')[0].replace(/\/+$/, '');
    const authz = authorizeApiRequest(cleanPath, req.method, req.demoEmp);
    if (!authz.allowed) {
      return res.status(authz.status || 403).json({
        status: 'error',
        error: { code: authz.code || 'PERMISSION_DENIED', detail: authz.detail || 'Forbidden' },
        message: authz.detail || 'Forbidden',
      });
    }
    const isReadOnlyPost = req.method === 'POST' && READ_ONLY_POST_PATHS.has(cleanPath);
    if (req.method !== 'GET' && !isReadOnlyPost) {
      const msg = `${req.method} ${cleanPath}/ is not yet implemented on this server.`;
      return apiError(res, 501, 'ENDPOINT_NOT_IMPLEMENTED', msg);
    }
    const found = getSanitizedResponse(cleanPath);
    if (found) {
      if (found.isJson) return res.json(found.body);
      return res.type('text/plain').send(found.body);
    }
    return res.json({ status: 'success', data: {}, message: 'Not captured in reference archive' });
  });
});

// Employee invitation route reuses the EXISTING sign-in page with invitation-aware behaviour.
app.get(['/invite', '/invite/', '/invite/index.html'], (_req, res) => {
  res.setHeader('Cache-Control', 'no-cache');
  return res.sendFile(path.join(publicDir, 'login', 'index.html'));
});

// Static assets ONLY from /public (NEVER expose /reference/!)
app.use(
  express.static(publicDir, {
    index: false,
    redirect: false,
    setHeaders: (res, filePath) => {
      if (filePath.endsWith('.woff2')) {
        res.setHeader('Content-Type', 'font/woff2');
        res.setHeader('Cache-Control', 'public, max-age=31536000, immutable');
      } else if (filePath.endsWith('.webp')) {
        res.setHeader('Content-Type', 'image/webp');
      } else if (filePath.endsWith('.js')) {
        res.setHeader('Cache-Control', 'no-cache');
      }
    },
  })
);

const staticHtmlRoutes = new Set([
  '/login',
  '/register',
  '/pricing',
  '/about-us',
  '/contact',
  '/tools',
  '/insurance',
  '/lending',
  '/benefits',
  '/hrms-software',
  '/hrms-payroll-software',
  '/payroll-software',
  '/attendance-management-system',
  '/leave-management',
  '/performance-management-software',
  '/compliance',
  '/expense-management',
  '/recruitment-software',
  '/peoplexp',
]);

const KREDILY_APP_PREFIXES = [
  '/dashboard', '/onboarding', '/directory', '/people', '/company-profile', '/my-profile',
  '/letters', '/insurance', '/exit', '/joining', '/joiners', '/attendance', '/leave',
  '/timesheet', '/holiday', '/biometric', '/payroll', '/expense', '/assets', '/loans',
  '/ca-inputs', '/peoplexp', '/verification', '/pms', '/hiring', '/learn', '/surveys',
  '/wi', '/reports', '/statutory', '/kaihub', '/referrals', '/idstudio', '/settings',
  '/subscription', '/my-gift-cards', '/notifications',
];

const STATIC_EXT_RE = /\.(js|mjs|css|png|jpg|jpeg|webp|gif|svg|ico|woff|woff2|ttf|otf|json|webmanifest|map|pdf|txt|xml)$/i;

app.use((req, res, next) => {
  if (req.method !== 'GET') return next();
  const normalized = req.path.replace(/\/+$/, '') || '/';

  if (normalized === '/') {
    const qType = String(req.query?.type || '').trim().toLowerCase();
    const qToken = String(req.query?.token || '').trim();
    const qTokenHash = String(req.query?.token_hash || '').trim();
    const qCode = String(req.query?.code || '').trim();
    const qErr = String(req.query?.error || '').trim().toLowerCase();
    const qErrCode = String(req.query?.error_code || '').trim().toLowerCase();
    const isInviteCallback =
      qType !== 'recovery' &&
      (qType === 'invite' ||
        employeeInvitationService.isValidInvitationTokenFormat(qToken) ||
        Boolean((qTokenHash || qCode) && (!qType || qType === 'signup' || qType === 'magiclink')) ||
        qErrCode === 'otp_expired' ||
        qErr === 'access_denied');
    if (isInviteCallback) {
      const qs = req.originalUrl.includes('?') ? req.originalUrl.slice(req.originalUrl.indexOf('?')) : '';
      return res.redirect(302, `/invite${qs}`);
    }
    return res.sendFile(path.join(publicDir, 'index.html'));
  }

  if (normalized === '/signup') {
    return res.redirect(302, '/register');
  }

  if (staticHtmlRoutes.has(normalized)) {
    const file = path.join(publicDir, normalized.slice(1), 'index.html');
    if (fs.existsSync(file)) return res.sendFile(file);
  }

  const isAppRoute =
    !STATIC_EXT_RE.test(normalized) &&
    KREDILY_APP_PREFIXES.some((p) => normalized === p || normalized.startsWith(p + '/'));
  if (isAppRoute && fs.existsSync(realDashboardHtml)) {
    return res.sendFile(realDashboardHtml);
  }

  next();
});

app.get('/favicon.ico', (_req, res) => {
  res.sendFile(path.join(publicDir, 'assets', 'kredflow-logo.png'));
});

app.get('/health', async (_req, res) => {
  const live = await isSupabaseLive();
  res.json({ status: 'ok', app: 'kredflow-hrms', dataMode: live ? 'supabase-live' : 'demo-in-memory' });
});

app.use((req, res) => {
  if (req.accepts('html') && !req.path.includes('.')) {
    return res.sendFile(path.join(publicDir, 'index.html'));
  }
  res.status(404).send('Not Found');
});

const server = app.listen(PORT, HOST, () => {
  console.log(`Server running at http://${HOST}:${PORT}`);
  startEmployeesRealtimeListener();
});

server.on('error', (err) => {
  console.error('Server error:', err);
  process.exit(1);
});
