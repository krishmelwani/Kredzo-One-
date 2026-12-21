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
const store = require('./lib/demo-rbac-store');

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
const sseClients = new Map(); // userId -> Set<res>

// Push live permission updates over SSE to any connected session for that user
store.onPermissionChange((evt) => {
  const conns = sseClients.get(evt.userId);
  if (!conns || conns.size === 0) return;
  const payload = `event: permissions\ndata: ${JSON.stringify(evt)}\n\n`;
  for (const res of conns) {
    try {
      res.write(payload);
    } catch {
      conns.delete(res);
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

function getSession(req) {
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

function requireAuth(req, res, next) {
  const found = getSession(req);
  if (!found) return res.status(401).json({ status: 'error', error: 'Authentication required' });
  req.demoSession = found;
  req.demoEmp = found.emp;
  req.demoToken = found.token;
  next();
}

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
  if (!sseClients.has(userId)) sseClients.set(userId, new Set());
  sseClients.get(userId).add(res);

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
      conns.delete(res);
      if (conns.size === 0) sseClients.delete(userId);
    }
  });
});

// --- Local Demo Auth Routes ---
app.post('/api/demo/login', (req, res) => {
  const email = String(req.body?.email || '').trim().toLowerCase();
  const password = String(req.body?.password || '');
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
  return res.json({ ok: true, token, user: store.toPublicUser(emp) });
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

app.post('/api/demo/manager-designation', requireAuth, (req, res) => {
  const { uuid, is_manager } = req.body || {};
  const result = store.setManagerDesignation(req.demoEmp, String(uuid || ''), Boolean(is_manager));
  if (!result.ok) {
    return res.status(result.status || 403).json({
      ok: false,
      error: { code: result.code, detail: result.detail },
      message: result.detail,
    });
  }
  return res.json(result);
});

app.post('/api/demo/admin-roles/assign', requireAuth, (req, res) => {
  const { uuid, role_key } = req.body || {};
  const result = store.assignAdminRole(req.demoEmp, String(uuid || ''), String(role_key || ''));
  if (!result.ok) {
    return res.status(result.status || 403).json({
      ok: false,
      error: { code: result.code, detail: result.detail },
      message: result.detail,
    });
  }
  return res.json(result);
});

app.post('/api/demo/admin-roles/remove', requireAuth, (req, res) => {
  const { uuid } = req.body || {};
  const result = store.removeAdminRole(req.demoEmp, String(uuid || ''));
  if (!result.ok) {
    return res.status(result.status || 403).json({
      ok: false,
      error: { code: result.code, detail: result.detail },
      message: result.detail,
    });
  }
  return res.json(result);
});

app.post('/api/demo/employees', requireAuth, (req, res) => {
  const result = store.createEmployee(req.demoEmp, req.body || {});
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
app.get('/api/me/', requireAuth, (req, res) => {
  const base = getSanitizedResponse('/api/me');
  const data = base && base.isJson && base.body && base.body.data ? { ...base.body.data } : {};
  const u = req.demoSession.user;
  const perms = buildMePermissions(req.demoEmp);
  return res.json({
    data: {
      ...data,
      id: u.id,
      name: u.name,
      logo: '',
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
      org: { id: '1001', name: 'Acme Technologies Pvt Ltd', logo: '' },
    },
  });
});

// Local interactive clock state merged cleanly into captured dashboard bootstrap schema
app.get('/kapi/v1/company/dashboard/bootstrap/', requireAuth, (req, res) => {
  const base = getSanitizedResponse(req.path);
  if (!base || !base.isJson) return res.status(404).json({ status: 'error', error: 'Missing bootstrap schema' });
  const payload = JSON.parse(JSON.stringify(base.body));
  const u = req.demoSession.user;
  const policy = getPolicyForUser(req.demoEmp);
  const clk = clockStates.get(u.id) || { clocked_in: false, time_in: null };
  if (payload.data && payload.data.shell) {
    payload.data.shell.company_name = 'Acme Technologies Pvt Ltd';
    payload.data.shell.company_logo = '';
    payload.data.shell.company_domain = 'acme-demo.local';
    payload.data.shell.employee_name = u.name;
    payload.data.shell.employee_logo = '';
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

app.post('/kapi/v1/company/dashboard/clock/', requireAuth, (req, res) => {
  const u = req.demoSession.user;
  const cur = clockStates.get(u.id) || { clocked_in: false, time_in: null };
  const next = cur.clocked_in
    ? { clocked_in: false, time_in: null }
    : { clocked_in: true, time_in: new Date().toLocaleTimeString('en-US', { hour: '2-digit', minute: '2-digit' }) };
  clockStates.set(u.id, next);
  return res.json({ status: 'success', data: next, message: 'Updated' });
});

// --- Stateful Role-Based Kredily Endpoints (exact original paths & schemas) ---
// 1. Admin Roles Manager (Company Profile -> Admin tab)
app.get('/kapi/v1/company/profile/admins/', requireAuth, (req, res) => {
  const authz = authorizeApiRequest(req.path, req.method, req.demoEmp);
  if (!authz.allowed) {
    return res.status(403).json({ status: 'error', error: { code: authz.code, detail: authz.detail }, message: authz.detail });
  }
  return res.json(store.getAdminsPayload());
});

app.post('/kapi/v1/company/profile/admins/', requireAuth, (req, res) => {
  const { role_key, uuid } = req.body || {};
  const result = store.assignAdminRole(req.demoEmp, String(uuid || ''), String(role_key || ''));
  if (!result.ok) {
    return res.status(result.status || 403).json({ status: 'error', error: { code: result.code, detail: result.detail }, message: result.detail });
  }
  return res.json(result.admins);
});

app.delete('/kapi/v1/company/profile/admins/', requireAuth, (req, res) => {
  const { uuid } = req.body || {};
  const result = store.removeAdminRole(req.demoEmp, String(uuid || ''));
  if (!result.ok) {
    return res.status(result.status || 403).json({ status: 'error', error: { code: result.code, detail: result.detail }, message: result.detail });
  }
  return res.json(result.admins);
});

app.get('/kapi/v1/company/profile/overview/', requireAuth, (_req, res) => {
  const base = getSanitizedResponse('/kapi/v1/company/profile/overview');
  const payload = base && base.isJson ? JSON.parse(JSON.stringify(base.body)) : { status: 'success', data: {} };
  if (payload.data && payload.data.stats) {
    payload.data.stats.employees = store.getAllEmployees().length;
  }
  return res.json(payload);
});

// 2. Directory & Self-Service Profile (field-level redaction enforced!)
app.post('/kapi/v1/company/directory/employees/', requireAuth, (req, res) => {
  return res.json(store.getDirectoryEmployeesPayload(req.demoEmp, req.body || {}));
});

app.get('/kapi/v1/company/directory/me/', requireAuth, (req, res) => {
  return res.json(store.getDirectoryMePayload(req.demoEmp));
});

app.put('/kapi/v1/company/directory/me/', requireAuth, (req, res) => {
  const result = store.updateOwnProfile(req.demoEmp, req.body || {});
  if (!result.ok) return res.status(result.status || 400).json({ status: 'error', message: result.detail });
  return res.json({ status: 'success', data: result.profile, message: 'Profile updated' });
});

app.patch('/kapi/v1/company/directory/me/', requireAuth, (req, res) => {
  const result = store.updateOwnProfile(req.demoEmp, req.body || {});
  if (!result.ok) return res.status(result.status || 400).json({ status: 'error', message: result.detail });
  return res.json({ status: 'success', data: result.profile, message: 'Profile updated' });
});

app.post('/kapi/v1/company/directory/add-employee/', requireAuth, (req, res) => {
  const result = store.createEmployee(req.demoEmp, req.body || {});
  if (!result.ok) {
    return res.status(result.status || 403).json({ status: 'error', error: { code: result.code, detail: result.detail }, message: result.detail });
  }
  return res.status(201).json({ status: 'success', data: result.employee, message: 'Employee created with default basic employee access.' });
});

app.get('/kapi/v1/company/directory/managers/', requireAuth, (_req, res) => {
  const managers = store
    .getAllEmployees()
    .filter((e) => e.isManager)
    .map((e) => ({ uu: e.id, id: e.id, name: e.name, label: e.name, employee_number: e.employee_number }));
  return res.json({ status: 'success', data: managers, message: 'OK' });
});

// 3. Manager & Employee Dashboards
app.get('/kapi/v1/company/dashboard/manager/', requireAuth, (req, res) => {
  const authz = authorizeApiRequest(req.path, req.method, req.demoEmp);
  if (!authz.allowed) {
    return res.status(403).json({ status: 'error', error: { code: authz.code, detail: authz.detail }, message: authz.detail });
  }
  return res.json(store.getManagerDashboardPayload(req.demoEmp));
});

app.get('/kapi/v1/attendance/attendanceLog/manager_team_members/', requireAuth, (req, res) => {
  const authz = authorizeApiRequest(req.path, req.method, req.demoEmp);
  if (!authz.allowed) {
    return res.status(403).json({ status: 'error', error: { code: authz.code, detail: authz.detail }, message: authz.detail });
  }
  return res.json(store.getManagerTeamMembersPayload(req.demoEmp));
});

app.get('/kapi/v1/company/dashboard/employee/', requireAuth, (req, res) => {
  return res.json(store.getEmployeeDashboardPayload(req.demoEmp));
});

// 4. Leave Balance, Apply Leave & Approvals
app.get('/kapi/v1/leave/balances/me/', requireAuth, (req, res) => {
  return res.json(store.getLeaveBalancesMePayload(req.demoEmp));
});

app.get('/kapi/v1/leave/requests/', requireAuth, (req, res) => {
  const result = store.getLeaveRequestsPayload(req.demoEmp, req.query || {});
  if (!result.ok) {
    return res.status(result.status || 403).json({ status: 'error', error: { code: result.code, detail: result.detail }, message: result.detail });
  }
  return res.json(result.body);
});

app.get('/kapi/v1/leave/requests/pending-count/', requireAuth, (req, res) => {
  const resObj = store.getLeaveRequestsPayload(req.demoEmp, { scope: 'approvals', status: '0' });
  const count = resObj.ok ? resObj.body.data.count : 0;
  return res.json({ status: 'success', data: { pending_count: count, count }, message: 'OK' });
});

app.post('/kapi/v1/leave/requests/', requireAuth, (req, res) => {
  const result = store.createLeaveRequest(req.demoEmp, req.body || {});
  if (!result.ok) return res.status(result.status || 400).json({ status: 'error', message: result.detail });
  return res.status(201).json({ status: 'success', data: result.request, message: 'Leave request submitted' });
});

app.post('/kapi/v1/leave/requests/:uu/:action/', requireAuth, (req, res) => {
  const { uu, action } = req.params;
  if (!['approve', 'reject', 'manager-decision', 'admin-decision'].includes(action)) {
    return res.status(404).json({ status: 'error', message: 'Unknown leave action' });
  }
  const decision = action === 'reject' ? 'reject' : action === 'approve' ? 'approve' : (req.body?.decision || req.body?.action || req.body?.status || 'approve');
  const result = store.decideLeaveRequest(req.demoEmp, uu, decision);
  if (!result.ok) {
    return res.status(result.status || 403).json({ status: 'error', error: { code: result.code, detail: result.detail }, message: result.detail });
  }
  return res.json({ status: 'success', data: result.request, message: `Leave request ${result.request.status_label.toLowerCase()}` });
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
      return res.status(501).json({
        status: 'error',
        message: 'Backend write endpoint unavailable in local reference capture.',
      });
    }
    const found = getSanitizedResponse(cleanPath);
    if (found) {
      if (found.isJson) return res.json(found.body);
      return res.type('text/plain').send(found.body);
    }
    return res.json({ status: 'success', data: {}, message: 'Not captured in reference archive' });
  });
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
      }
    },
  })
);

const staticHtmlRoutes = new Set([
  '/login',
  '/payroll-software',
  '/attendance-management-system',
  '/performance-management-software',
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
    return res.sendFile(path.join(publicDir, 'index.html'));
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
  res.sendFile(path.join(publicDir, 'favicon-32x32.png'));
});

app.get('/health', (_req, res) => {
  res.json({ status: 'ok', app: 'kredily-original-spa' });
});

app.use((req, res) => {
  if (req.accepts('html') && !req.path.includes('.')) {
    return res.sendFile(path.join(publicDir, 'index.html'));
  }
  res.status(404).send('Not Found');
});

const server = app.listen(PORT, HOST, () => {
  console.log(`Server running at http://${HOST}:${PORT}`);
});

server.on('error', (err) => {
  console.error('Server error:', err);
  process.exit(1);
});
