'use strict';

const test = require('node:test');
const assert = require('node:assert/strict');
const svc = require('./employee-invitation-service');
const supabaseStore = require('./supabase-store');

function createMockDb(initial = {}) {
  const tables = {
    companies: [...(initial.companies || [])],
    employees: [...(initial.employees || [])],
    departments: [...(initial.departments || [])],
    designations: [...(initial.designations || [])],
    employee_invitations: [...(initial.employee_invitations || [])],
  };
  const authUsers = [...(initial.authUsers || [])];
  let seq = 1;
  const nextId = (prefix) => `00000000-0000-4000-8000-${String(seq++).padStart(12, '0')}`;

  function matches(row, filters) {
    return filters.every(([op, col, val]) => {
      if (op === 'eq') return row[col] === val;
      if (op === 'neq') return row[col] !== val;
      if (op === 'ilike') return String(row[col] || '').toLowerCase() === String(val || '').toLowerCase();
      if (op === 'in') return val.includes(row[col]);
      if (op === 'is') return val === null ? row[col] === null || row[col] === undefined : row[col] === val;
      return true;
    });
  }

  function makeQuery(tableName) {
    const state = {
      op: 'select',
      filters: [],
      patch: null,
      insertRow: null,
      orderCol: null,
      orderAsc: true,
      limitN: null,
      mode: 'many',
      wantCount: false,
      headOnly: false,
    };

    const q = {
      select(_cols, opts) {
        if (opts?.count === 'exact') state.wantCount = true;
        if (opts?.head) state.headOnly = true;
        return q;
      },
      insert(row) { state.op = 'insert'; state.insertRow = row; return q; },
      update(patch) { state.op = 'update'; state.patch = patch; return q; },
      eq(col, val) { state.filters.push(['eq', col, val]); return q; },
      neq(col, val) { state.filters.push(['neq', col, val]); return q; },
      ilike(col, val) { state.filters.push(['ilike', col, val]); return q; },
      in(col, vals) { state.filters.push(['in', col, vals]); return q; },
      is(col, val) { state.filters.push(['is', col, val]); return q; },
      order(col, opts) { state.orderCol = col; state.orderAsc = opts?.ascending !== false; return q; },
      limit(n) { state.limitN = n; return q; },
      single() { state.mode = 'single'; return execute(); },
      maybeSingle() { state.mode = 'maybe'; return execute(); },
      then(resolve, reject) { return execute().then(resolve, reject); },
    };

    async function execute() {
      const list = tables[tableName] || (tables[tableName] = []);
      if (state.op === 'insert') {
        const rec = { id: state.insertRow.id || nextId(tableName), ...state.insertRow };
        list.push(rec);
        return { data: state.mode === 'many' ? [rec] : { ...rec }, error: null };
      }
      if (state.op === 'update') {
        const updated = [];
        for (const row of list) {
          if (matches(row, state.filters)) {
            Object.assign(row, state.patch);
            updated.push({ ...row });
          }
        }
        if (state.mode === 'single') return { data: updated[0] || null, error: updated[0] ? null : { message: 'Not found' } };
        if (state.mode === 'maybe') return { data: updated[0] || null, error: null };
        return { data: updated, error: null };
      }
      let out = list.filter((r) => matches(r, state.filters)).map((r) => ({ ...r }));
      const totalCount = out.length;
      if (state.orderCol) {
        out.sort((a, b) => {
          const av = String(a[state.orderCol] || '');
          const bv = String(b[state.orderCol] || '');
          return state.orderAsc ? av.localeCompare(bv) : bv.localeCompare(av);
        });
      }
      if (state.limitN !== null) out = out.slice(0, state.limitN);
      if (state.headOnly) return { data: null, count: totalCount, error: null };
      if (state.mode === 'single') return { data: out[0] || null, count: totalCount, error: out[0] ? null : { message: 'Not found' } };
      if (state.mode === 'maybe') return { data: out[0] || null, count: totalCount, error: null };
      return { data: out, count: state.wantCount ? totalCount : undefined, error: null };
    }

    return q;
  }

  const authEvents = [];
  let otpErrorOverride = null;
  return {
    tables,
    authUsers,
    authEvents,
    setOtpError(err) { otpErrorOverride = err; },
    from(tableName) {
      return makeQuery(tableName);
    },
    storage: {
      from() {
        return {
          async createSignedUrl(path, expiresSec) {
            return { data: { signedUrl: `https://signed.example.test/${path}?exp=${expiresSec}` }, error: null };
          },
        };
      },
    },
    auth: {
      async getUser(token) {
        const found = authUsers.find((u) => u.accessToken === token || u.id === token || `tok-${u.id}` === token);
        if (!found) return { data: { user: null }, error: { message: 'Invalid token' } };
        return { data: { user: { id: found.id, email: found.email } }, error: null };
      },
      async signInWithPassword({ email, password }) {
        const found = authUsers.find(
          (u) => u.email.toLowerCase() === String(email || '').toLowerCase() && u.password === password
        );
        if (!found) return { data: { user: null, session: null }, error: { message: 'Invalid login credentials' } };
        return { data: { user: { id: found.id, email: found.email }, session: { access_token: `tok-${found.id}` } }, error: null };
      },
      async signInWithOtp({ email, options }) {
        authEvents.push({ type: 'signInWithOtp', email, options });
        if (otpErrorOverride) return { data: null, error: otpErrorOverride };
        const found = authUsers.find((u) => u.email.toLowerCase() === String(email || '').toLowerCase());
        if (!found) return { data: null, error: { code: 'otp_disabled', message: 'Signups not allowed for otp' } };
        return { data: { user: null, session: null }, error: null };
      },
      async resetPasswordForEmail(email, options) {
        authEvents.push({ type: 'resetPasswordForEmail', email, options });
        return { data: {}, error: null };
      },
      admin: {
        async listUsers() {
          return { data: { users: [...authUsers] }, error: null };
        },
        async inviteUserByEmail(email, options) {
          authEvents.push({ type: 'inviteUserByEmail', email, options });
          const existing = authUsers.find((u) => u.email.toLowerCase() === email.toLowerCase());
          if (existing) {
            if (existing.email_confirmed_at) {
              return { data: { user: null }, error: { status: 422, code: 'email_exists', message: 'A user with this email address has already been registered' } };
            }
            existing.invited_at = new Date().toISOString();
            existing.user_metadata = { ...(existing.user_metadata || {}), ...(options?.data || {}) };
            return { data: { user: existing }, error: null };
          }
          const user = {
            id: nextId('auth'),
            email,
            password: null,
            email_confirmed_at: null,
            invited_at: new Date().toISOString(),
            last_sign_in_at: null,
            user_metadata: options?.data || {},
          };
          authUsers.push(user);
          return { data: { user }, error: null };
        },
        async createUser({ email, password, email_confirm, user_metadata }) {
          if (authUsers.some((u) => u.email.toLowerCase() === email.toLowerCase())) {
            return { data: null, error: { message: 'User already registered' } };
          }
          const user = {
            id: nextId('auth'),
            email,
            password,
            email_confirmed_at: email_confirm ? new Date().toISOString() : null,
            user_metadata: user_metadata || {},
          };
          authUsers.push(user);
          return { data: { user }, error: null };
        },
        async updateUserById(id, patch) {
          authEvents.push({ type: 'updateUserById', id, patch });
          const user = authUsers.find((u) => u.id === id);
          if (!user) return { data: { user: null }, error: { message: 'User not found' } };
          if (patch.password !== undefined) user.password = patch.password;
          if (patch.email_confirm) user.email_confirmed_at = new Date().toISOString();
          if (patch.user_metadata) user.user_metadata = { ...(user.user_metadata || {}), ...patch.user_metadata };
          return { data: { user }, error: null };
        },
        async deleteUser(id) {
          const idx = authUsers.findIndex((u) => u.id === id);
          if (idx >= 0) authUsers.splice(idx, 1);
          return { data: null, error: null };
        },
      },
    },
  };
}

test('buildEmployeeInvitationEmail uses exact KredFlow footer logo, tagline, dynamic employer branding, and escapes HTML', () => {
  const email = svc.buildEmployeeInvitationEmail({
    companyName: 'Acme <Corp> & Co',
    companyLogoUrl: 'https://cdn.example.com/acme-logo.png',
    employeeName: 'Rohan "RJ" Sharma',
    acceptUrl: 'https://hr.example.com/invite?token=abc123',
    expiresInDays: 7,
  });

  assert.equal(email.subject, "You're Invited to Join Acme <Corp> & Co");
  assert.ok(email.html.includes('https://pcnrpyqatlpyenwgemvc.supabase.co/storage/v1/object/public/email-assets/kredflow-logo.png'));
  assert.ok(email.html.includes('Onboarding Se Exit Tak Sab Hua Aasaan'));
  assert.ok(!email.html.includes('Ab Payroll Hua Aasaan'));
  assert.ok(email.html.includes('Powered by KredFlow Technologies'));
  assert.ok(email.html.includes('© KredFlow Technologies. All rights reserved.'));
  assert.ok(email.html.includes('https://cdn.example.com/acme-logo.png'));
  assert.ok(email.html.includes('Acme &lt;Corp&gt; &amp; Co'));
  assert.ok(!email.html.includes('Acme <Corp>'));
  assert.ok(email.html.includes('Rohan &quot;RJ&quot; Sharma'));
  assert.ok(email.html.includes('Accept Invitation'));
  assert.ok(email.html.includes('https://hr.example.com/invite?token=abc123'));
  assert.ok(email.text.includes('Onboarding Se Exit Tak Sab Hua Aasaan'));
});

test('buildEmployeeInvitationEmail falls back cleanly to company name when no logo is provided', () => {
  const email = svc.buildEmployeeInvitationEmail({
    companyName: 'Orbit Logistics',
    companyLogoUrl: null,
    employeeName: 'Priya Nair',
    acceptUrl: 'https://hr.example.com/invite?token=def456',
  });
  assert.ok(email.html.includes('Orbit Logistics'));
  assert.ok(!email.html.includes('src=""'));
  assert.ok(email.html.includes('You&#39;re Invited to Join Orbit Logistics'));
});

test('issueAndSendInvitation stores hashed token only, prevents duplicate sends, and revokes on resend', async () => {
  const companyId = '11111111-1111-4111-8111-111111111111';
  const empId = '22222222-2222-4222-8222-222222222222';
  const db = createMockDb({
    companies: [{ id: companyId, name: 'Nova Health', brand_name: 'NovaCare', logo: `${companyId}/company-logo/logo.png`, logo_type: 'rect' }],
    employees: [{ id: empId, company_id: companyId, auth_user_id: null, first_name: 'Asha', last_name: 'Rao', official_email: 'asha@novacare.test', employment_status: 'prejoinee' }],
  });

  const sentMails = [];
  const mailer = {
    async sendMail(msg) { sentMails.push(msg); return { messageId: 'm1' }; },
  };

  let clock = Date.parse('2026-12-25T10:00:00Z');
  const first = await svc.issueAndSendInvitation({
    sb: db,
    serviceSb: db,
    actorUser: { id: '33333333-3333-4333-8333-333333333333', company_id: companyId },
    employee: db.tables.employees[0],
    appOrigin: 'https://app.kredflow.test',
    mailer,
    now: () => clock,
  });

  assert.equal(first.ok, true);
  assert.equal(first.sent, true);
  assert.equal(sentMails.length, 1);
  assert.ok(sentMails[0].html.includes('NovaCare'));
  assert.ok(sentMails[0].html.includes('exp=604800')); // 7-day signed URL
  const tokenMatch = sentMails[0].html.match(/\/invite\?token=([a-f0-9]{64})/);
  assert.ok(tokenMatch, 'email must contain a 64-hex invitation token');
  const rawToken1 = tokenMatch[1];
  // Stored row must NEVER contain plaintext token
  assert.notEqual(db.tables.employee_invitations[0].token_hash, rawToken1);
  assert.equal(db.tables.employee_invitations[0].token_hash, svc.hashInvitationToken(rawToken1));

  // Duplicate call with resend=false must skip
  const dup = await svc.issueAndSendInvitation({
    sb: db,
    serviceSb: db,
    actorUser: { id: '33333333-3333-4333-8333-333333333333', company_id: companyId },
    employee: db.tables.employees[0],
    appOrigin: 'https://app.kredflow.test',
    mailer,
    resend: false,
    now: () => clock + 1000,
  });
  assert.equal(dup.skipped, true);
  assert.equal(dup.code, 'ALREADY_INVITED');
  assert.equal(sentMails.length, 1);

  // Resend revokes old token and issues a new one
  const resent = await svc.issueAndSendInvitation({
    sb: db,
    serviceSb: db,
    actorUser: { id: '33333333-3333-4333-8333-333333333333', company_id: companyId },
    employee: db.tables.employees[0],
    appOrigin: 'https://app.kredflow.test',
    mailer,
    resend: true,
    now: () => clock + 2000,
  });
  assert.equal(resent.sent, true);
  assert.equal(sentMails.length, 2);
  assert.equal(db.tables.employee_invitations[0].status, 'revoked');

  const oldCheck = await svc.validateInvitationToken({ serviceSb: db, rawToken: rawToken1, now: () => clock + 3000 });
  assert.equal(oldCheck.ok, false);
  assert.equal(oldCheck.code, 'INVITATION_REVOKED');
});

test('issueAndSendInvitation uses Supabase Auth SMTP (never Gmail SMTP) for new users, resends, and existing unlinked users', async () => {
  const companyId = '11111111-1111-4111-8111-111111111111';
  const empId = '22222222-2222-4222-8222-222222222222';
  const db = createMockDb({
    companies: [{ id: companyId, name: 'Demo Org' }],
    employees: [{ id: empId, company_id: companyId, auth_user_id: null, first_name: 'Dev', last_name: 'Patel', official_email: 'dev@demo.test', employment_status: 'prejoinee' }],
  });

  // 1. Brand-new employee -> uses serviceSb.auth.admin.inviteUserByEmail (NEVER signInWithOtp!)
  const first = await svc.issueAndSendInvitation({
    sb: db,
    serviceSb: db,
    anonSb: db,
    actorUser: { id: empId, company_id: companyId },
    employee: db.tables.employees[0],
    appOrigin: 'https://app.kredflow.test',
    resend: true,
  });
  assert.equal(first.ok, true);
  assert.equal(first.sent, true);
  assert.equal(first.provider, 'supabase_auth');
  assert.equal(first.authFlow, 'invite');
  assert.equal(first.authMethod, 'inviteUserByEmail');
  assert.equal(db.tables.employee_invitations[0].delivery_status, 'sent');
  assert.equal(db.tables.employees[0].employment_status, 'prejoinee');
  assert.equal(db.tables.employees[0].auth_user_id, null);
  assert.equal(db.authUsers.length, 1);
  assert.equal(db.authEvents.filter((e) => e.type === 'signInWithOtp').length, 0);
  const invEvt = db.authEvents.find((e) => e.type === 'inviteUserByEmail');
  assert.ok(invEvt);
  assert.equal(invEvt.email, 'dev@demo.test');
  assert.equal(invEvt.options.redirectTo, 'https://app.kredflow.test/invite');
  assert.match(invEvt.options.data.accept_url, /^https:\/\/app\.kredflow\.test\/invite\?token=[a-f0-9]{64}$/);
  assert.equal(invEvt.options.data.company_name, 'Demo Org');
  assert.equal(invEvt.options.data.company_logo_url, '');
  assert.equal(invEvt.options.data.employee_name, 'Dev Patel');

  // 2. Resend to unconfirmed invited user -> calls inviteUserByEmail AGAIN (Invite User template, NO duplicate, NEVER signInWithOtp!)
  const resend1 = await svc.issueAndSendInvitation({
    sb: db,
    serviceSb: db,
    anonSb: db,
    actorUser: { id: empId, company_id: companyId },
    employee: db.tables.employees[0],
    appOrigin: 'https://app.kredflow.test',
    resend: true,
  });
  assert.equal(resend1.ok, true);
  assert.equal(resend1.sent, true);
  assert.equal(resend1.provider, 'supabase_auth');
  assert.equal(resend1.authFlow, 'invite');
  assert.equal(resend1.authMethod, 'inviteUserByEmail');
  assert.equal(db.authUsers.length, 1);
  assert.equal(db.authEvents.filter((e) => e.type === 'inviteUserByEmail').length, 2);
  assert.equal(db.authEvents.filter((e) => e.type === 'signInWithOtp').length, 0);

  // 3. If user already clicked invite email link (confirmed) WITHOUT setting password yet -> resetPasswordForEmail (still NEVER signInWithOtp!)
  db.authUsers[0].email_confirmed_at = new Date().toISOString();
  const resend2 = await svc.issueAndSendInvitation({
    sb: db,
    serviceSb: db,
    anonSb: db,
    actorUser: { id: empId, company_id: companyId },
    employee: db.tables.employees[0],
    appOrigin: 'https://app.kredflow.test',
    resend: true,
  });
  assert.equal(resend2.ok, true);
  assert.equal(resend2.sent, true);
  assert.equal(resend2.authFlow, 'recovery_resend');
  assert.equal(resend2.authMethod, 'resetPasswordForEmail');
  assert.equal(db.authEvents.filter((e) => e.type === 'signInWithOtp').length, 0);
  const recEvt = db.authEvents.find((e) => e.type === 'resetPasswordForEmail');
  assert.ok(recEvt);
  assert.equal(recEvt.options.redirectTo, 'https://app.kredflow.test/invite');
  const latestAccessToken = `tok-${db.authUsers[0].id}`;

  // 4. Validate treats unconfirmed invited Auth user as NEW password onboarding (not existing-password!)
  const preview = await svc.validateInvitationToken({ serviceSb: db, rawToken: '', accessToken: latestAccessToken });
  assert.equal(preview.ok, true);
  assert.equal(preview.invitation.requiresExistingAuthSignIn, false);

  // 5. Accept sets password via updateUserById, confirms email, links auth_user_id, activates as Basic Employee
  const accepted = await svc.acceptInvitation({
    serviceSb: db,
    anonSb: db,
    rawToken: '',
    accessToken: latestAccessToken,
    password: 'StrongPassword1',
    confirmPassword: 'StrongPassword1',
  });
  assert.equal(accepted.ok, true);
  assert.equal(db.authUsers.length, 1);
  assert.equal(db.authUsers[0].password, 'StrongPassword1');
  assert.ok(db.authUsers[0].email_confirmed_at);
  assert.equal(db.authUsers[0].user_metadata.password_set, true);
  assert.equal(db.tables.employees[0].auth_user_id, db.authUsers[0].id);
  assert.equal(db.tables.employees[0].employment_status, 'active');
  assert.equal(db.tables.employees[0].admin_role, null);
  assert.equal(db.tables.employees[0].is_manager, false);
});

test('issueAndSendInvitation blocks cross-company Auth user before sending Supabase email and supports verified accessToken for existing unlinked user', async () => {
  const companyA = '11111111-1111-4111-8111-111111111111';
  const companyB = '22222222-2222-4222-8222-222222222222';
  const empA = '33333333-3333-4333-8333-333333333333';
  const empB = '44444444-4444-4444-8444-444444444444';
  const authA = '55555555-5555-4555-8555-555555555555';
  const krishEmp = '66666666-6666-4666-8666-666666666666';
  const krishAuth = '77777777-7777-4777-8777-777777777777';
  const db = createMockDb({
    companies: [
      { id: companyA, name: 'Company A' },
      { id: companyB, name: 'Company B' },
    ],
    employees: [
      { id: empA, company_id: companyA, auth_user_id: authA, first_name: 'Alice', official_email: 'alice@shared.test', employment_status: 'active', admin_role: null },
      { id: empB, company_id: companyB, auth_user_id: null, first_name: 'Alice', official_email: 'alice@shared.test', employment_status: 'prejoinee', admin_role: null },
      { id: krishEmp, company_id: companyB, auth_user_id: null, first_name: 'Krish', last_name: 'Melwani', official_email: 'krrishmelwanii917@gmail.com', employment_status: 'prejoinee', admin_role: null },
    ],
    authUsers: [
      { id: authA, email: 'alice@shared.test', password: 'CompanyAPassword1', email_confirmed_at: '2026-01-01T00:00:00Z' },
      { id: krishAuth, email: 'krrishmelwanii917@gmail.com', password: 'KrishPassword1', email_confirmed_at: '2026-01-01T00:00:00Z', last_sign_in_at: '2026-01-02T00:00:00Z' },
    ],
  });

  // Cross-company email must be blocked without sending any Supabase Auth email
  const cross = await svc.issueAndSendInvitation({
    sb: db,
    serviceSb: db,
    anonSb: db,
    actorUser: { id: empB, company_id: companyB },
    employee: db.tables.employees[1],
    appOrigin: 'https://app.kredflow.test',
    resend: true,
  });
  assert.equal(cross.skipped, true);
  assert.equal(cross.code, 'ACCOUNT_BELONGS_TO_ANOTHER_ORG');
  assert.equal(db.authEvents.length, 0);

  // Existing unlinked Auth user (Krish Melwani) receives magic link via Supabase Auth without creating duplicates
  const krishInv = await svc.issueAndSendInvitation({
    sb: db,
    serviceSb: db,
    anonSb: db,
    actorUser: { id: empB, company_id: companyB },
    employee: db.tables.employees[2],
    appOrigin: 'https://app.kredflow.test',
    resend: true,
  });
  assert.equal(krishInv.ok, true);
  assert.equal(krishInv.sent, true);
  assert.equal(krishInv.authFlow, 'existing_user_verification');
  assert.equal(krishInv.authMethod, 'signInWithOtp');
  assert.match(krishInv.detail, /not an Invite User email/i);
  assert.equal(db.authUsers.length, 2);
  assert.equal(db.tables.employees[2].employment_status, 'prejoinee');
  assert.equal(db.tables.employees[2].auth_user_id, null);
  assert.equal(db.authEvents[0].options.emailRedirectTo, 'https://app.kredflow.test/invite');
  const krishToken = db.authEvents[0].options.data.accept_url.match(/\/invite\?token=([a-f0-9]{64})/)[1];

  // Validate with verified accessToken shows existingAuthVerified: true
  const preview = await svc.validateInvitationToken({ serviceSb: db, rawToken: krishToken, accessToken: `tok-${krishAuth}` });
  assert.equal(preview.ok, true);
  assert.equal(preview.invitation.requiresExistingAuthSignIn, true);
  assert.equal(preview.invitation.existingAuthVerified, true);

  // Accept with verified accessToken links cleanly without requiring password or overwriting it
  const linked = await svc.acceptInvitation({
    serviceSb: db,
    anonSb: db,
    accessToken: `tok-${krishAuth}`,
    rawToken: krishToken,
  });
  assert.equal(linked.ok, true);
  assert.equal(linked.linkedExistingAuth, true);
  assert.equal(db.authUsers[1].password, 'KrishPassword1');
  assert.equal(db.tables.employees[2].auth_user_id, krishAuth);
  assert.equal(db.tables.employees[2].employment_status, 'active');
  assert.equal(db.tables.employees[2].admin_role, null);
});

test('acceptInvitation creates Auth user, activates employee without elevating privileges, and blocks token reuse', async () => {
  const companyId = '11111111-1111-4111-8111-111111111111';
  const deptId = '44444444-4444-4444-8444-444444444444';
  const desigId = '55555555-5555-4555-8555-555555555555';
  const mgrId = '66666666-6666-4666-8666-666666666666';
  const empId = '22222222-2222-4222-8222-222222222222';

  const db = createMockDb({
    companies: [{ id: companyId, name: 'Zenith Systems' }],
    employees: [{
      id: empId,
      company_id: companyId,
      auth_user_id: null,
      first_name: 'Karan',
      last_name: 'Mehta',
      official_email: 'karan@zenith.test',
      department_id: deptId,
      designation_id: desigId,
      reporting_manager_id: mgrId,
      employment_status: 'prejoinee',
      admin_role: null,
      is_manager: false,
    }],
  });

  const sentMails = [];
  const clock = Date.parse('2026-12-25T10:00:00Z');
  await svc.issueAndSendInvitation({
    sb: db,
    serviceSb: db,
    actorUser: { id: mgrId, company_id: companyId },
    employee: db.tables.employees[0],
    appOrigin: 'https://app.kredflow.test',
    mailer: { async sendMail(m) { sentMails.push(m); } },
    now: () => clock,
  });

  const rawToken = sentMails[0].html.match(/\/invite\?token=([a-f0-9]{64})/)[1];

  // Weak password rejected
  const weak = await svc.acceptInvitation({
    serviceSb: db,
    rawToken,
    password: 'weak',
    confirmPassword: 'weak',
    now: () => clock + 1000,
  });
  assert.equal(weak.ok, false);
  assert.equal(weak.code, 'WEAK_PASSWORD');

  // Mismatch rejected
  const mismatch = await svc.acceptInvitation({
    serviceSb: db,
    rawToken,
    password: 'StrongPassword1',
    confirmPassword: 'StrongPassword2',
    now: () => clock + 1000,
  });
  assert.equal(mismatch.ok, false);
  assert.equal(mismatch.code, 'PASSWORD_MISMATCH');

  // Valid acceptance activates account and preserves org placement & non-admin role
  const accepted = await svc.acceptInvitation({
    serviceSb: db,
    rawToken,
    password: 'StrongPassword1',
    confirmPassword: 'StrongPassword1',
    now: () => clock + 5000,
  });
  assert.equal(accepted.ok, true);
  assert.equal(accepted.companyName, 'Zenith Systems');

  const emp = db.tables.employees[0];
  assert.ok(emp.auth_user_id);
  assert.equal(emp.employment_status, 'active');
  assert.equal(emp.company_id, companyId);
  assert.equal(emp.department_id, deptId);
  assert.equal(emp.designation_id, desigId);
  assert.equal(emp.reporting_manager_id, mgrId);
  assert.equal(emp.admin_role, null);
  assert.equal(emp.is_manager, false);
  assert.equal(emp.password, undefined);
  assert.equal(db.tables.employee_invitations[0].status, 'accepted');

  // Reuse rejected
  const replay = await svc.acceptInvitation({
    serviceSb: db,
    rawToken,
    password: 'AnotherPassword1',
    confirmPassword: 'AnotherPassword1',
    now: () => clock + 9000,
  });
  assert.equal(replay.ok, false);
  assert.equal(replay.code, 'INVITATION_ALREADY_USED');
});

test('acceptInvitation rejects expired token, refuses wrong password for existing Auth user, and safely links on valid password without overwriting it', async () => {
  const companyId = '11111111-1111-4111-8111-111111111111';
  const empId = '22222222-2222-4222-8222-222222222222';
  const existingAuthId = '99999999-9999-4999-8999-999999999999';
  const db = createMockDb({
    companies: [{ id: companyId, name: 'Pulse Labs' }],
    employees: [{ id: empId, company_id: companyId, auth_user_id: null, first_name: 'Neha', official_email: 'neha@pulse.test', employment_status: 'prejoinee', admin_role: 'ceo', is_manager: true }],
    authUsers: [{ id: existingAuthId, email: 'neha@pulse.test', password: 'ExistingPassword1', email_confirmed_at: '2026-01-01T00:00:00Z', last_sign_in_at: '2026-01-02T00:00:00Z' }],
  });

  const sentMails = [];
  const clock = Date.parse('2026-12-25T10:00:00Z');
  await svc.issueAndSendInvitation({
    sb: db,
    serviceSb: db,
    actorUser: { id: empId, company_id: companyId },
    employee: db.tables.employees[0],
    appOrigin: 'https://app.kredflow.test',
    mailer: { async sendMail(m) { sentMails.push(m); } },
    ttlHours: 1,
    now: () => clock,
  });
  const rawToken = sentMails[0].html.match(/\/invite\?token=([a-f0-9]{64})/)[1];

  // Validate detects existing unlinked Supabase Auth account
  const preview = await svc.validateInvitationToken({ serviceSb: db, rawToken, now: () => clock + 500 });
  assert.equal(preview.ok, true);
  assert.equal(preview.invitation.requiresExistingAuthSignIn, true);

  // Wrong password must be rejected and MUST NOT overwrite existing password
  const wrongPw = await svc.acceptInvitation({
    serviceSb: db,
    anonSb: db,
    rawToken,
    password: 'NewPassword1',
    confirmPassword: 'NewPassword1',
    now: () => clock + 1000,
  });
  assert.equal(wrongPw.ok, false);
  assert.equal(wrongPw.code, 'INVALID_CREDENTIALS');
  assert.equal(db.authUsers[0].password, 'ExistingPassword1');
  assert.equal(db.tables.employees[0].auth_user_id, null);

  // Expired link check
  const expired = await svc.validateInvitationToken({
    serviceSb: db,
    rawToken,
    now: () => clock + 2 * 60 * 60 * 1000,
  });
  assert.equal(expired.ok, false);
  assert.equal(expired.code, 'INVITATION_EXPIRED');

  // Resending after expiry marks old row 'expired' and issues a fresh link
  const resent = await svc.issueAndSendInvitation({
    sb: db,
    serviceSb: db,
    actorUser: { id: empId, company_id: companyId },
    employee: db.tables.employees[0],
    appOrigin: 'https://app.kredflow.test',
    mailer: { async sendMail(m) { sentMails.push(m); } },
    resend: true,
    ttlHours: 24,
    now: () => clock + 3 * 60 * 60 * 1000,
  });
  assert.equal(resent.sent, true);
  assert.equal(db.tables.employee_invitations[0].status, 'expired');
  const rawToken2 = sentMails[1].html.match(/\/invite\?token=([a-f0-9]{64})/)[1];

  // Correct existing password links existing Auth user without creating duplicates or granting admin/manager privileges
  const linked = await svc.acceptInvitation({
    serviceSb: db,
    anonSb: db,
    rawToken: rawToken2,
    password: 'ExistingPassword1',
    now: () => clock + 3 * 60 * 60 * 1000 + 5000,
  });
  assert.equal(linked.ok, true);
  assert.equal(linked.linkedExistingAuth, true);
  assert.equal(db.authUsers.length, 1);
  assert.equal(db.authUsers[0].password, 'ExistingPassword1');
  assert.equal(db.tables.employees[0].auth_user_id, existingAuthId);
  assert.equal(db.tables.employees[0].employment_status, 'active');
  assert.equal(db.tables.employees[0].admin_role, null);
  assert.equal(db.tables.employees[0].is_manager, false);
});

test('parseEmployeeCsv rejects binary Excel buffers and parses quoted CSV rows cleanly', () => {
  const xlsxBuf = Buffer.from([0x50, 0x4b, 0x03, 0x04, 0x14, 0x00]);
  const rejected = svc.parseEmployeeCsv(xlsxBuf);
  assert.equal(rejected.ok, false);
  assert.equal(rejected.code, 'UNSUPPORTED_BINARY_FORMAT');

  const csv = [
    'First Name,Last Name,Email,Department,Work Location',
    '"Riya","Kapoor",riya@acme.test,"People & Culture","Mumbai, MH"',
  ].join('\r\n');
  const parsed = svc.parseEmployeeCsv(Buffer.from(csv, 'utf8'));
  assert.equal(parsed.ok, true);
  assert.equal(parsed.rows.length, 1);
  assert.equal(parsed.rows[0].official_email, 'riya@acme.test');
  assert.equal(parsed.rows[0].work_location, 'Mumbai, MH');
});

test('bulkImportEmployeesWithInvitations creates valid employees only and sends invitations strictly for newly created rows', async () => {
  const companyId = '11111111-1111-4111-8111-111111111111';
  const db = createMockDb({
    companies: [{ id: companyId, name: 'Vertex Foods' }],
    employees: [{ id: '88888888-8888-4888-8888-888888888888', company_id: companyId, employee_number: 'EMP-001', official_email: 'existing@vertex.test', employment_status: 'active' }],
  });

  const sentMails = [];
  const csv = [
    'first_name,last_name,official_email,employee_id,department,designation',
    'Amit,Shah,amit@vertex.test,EMP-101,Sales,Manager',
    'Existing,User,existing@vertex.test,EMP-102,Sales,Rep',
    'Bad,Email,not-an-email,EMP-103,Sales,Rep',
    'Meera,Iyer,meera@vertex.test,EMP-104,Finance,Analyst',
    'Dup,Batch,amit@vertex.test,EMP-105,Sales,Rep',
  ].join('\n');

  const result = await svc.bulkImportEmployeesWithInvitations({
    sb: db,
    serviceSb: db,
    actorUser: { id: '88888888-8888-4888-8888-888888888888', company_id: companyId },
    fileBuffer: Buffer.from(csv, 'utf8'),
    appOrigin: 'https://app.kredflow.test',
    mailer: { async sendMail(m) { sentMails.push(m); } },
  });

  assert.equal(result.ok, true);
  assert.equal(result.created, 2);
  assert.equal(result.failed, 3);
  assert.equal(result.invitations.sent, 2);
  assert.equal(result.invitations.failed, 0);
  assert.deepEqual(sentMails.map((m) => m.to).sort(), ['amit@vertex.test', 'meera@vertex.test']);
  assert.ok(sentMails.every((m) => m.html.includes('Vertex Foods')));
  assert.ok(db.tables.employees.filter((e) => e.official_email !== 'existing@vertex.test').every((e) => e.admin_role === null && e.is_manager === false));
});

test('createEmployee starts employee as Pending (prejoinee), allows reinvite even with stale accepted row, and enforces Basic Employee on sign-in after activation', async () => {
  const companyId = '11111111-1111-4111-8111-111111111111';
  const ceoId = '33333333-3333-4333-8333-333333333333';
  const db = createMockDb({
    companies: [{ id: companyId, name: 'KredFlow Demo Org', max_employees: 6 }],
    employees: [{ id: ceoId, company_id: companyId, auth_user_id: '77777777-7777-4777-8777-777777777777', first_name: 'CEO', official_email: 'ceo@kredflow.test', employment_status: 'active', admin_role: 'ceo', is_manager: false }],
  });

  // Scenario 1: brand-new employee starts as prejoinee (never active just because row exists)
  const created = await supabaseStore.createEmployee(
    db,
    { id: ceoId, company_id: companyId, roleKey: 'ceo', isAdmin: true, isCeo: true, isManager: false },
    { first_name: 'Krish', last_name: 'Melwani', official_email: 'krrishmelwanii917@gmail.com' },
    { serviceClient: null }
  );
  assert.equal(created.ok, true);
  assert.equal(created.employee.employment_status, 'prejoinee');
  assert.equal(created.employee.auth_user_id, undefined);
  const empRow = db.tables.employees.find((e) => e.official_email === 'krrishmelwanii917@gmail.com');
  assert.equal(empRow.employment_status, 'prejoinee');
  assert.equal(empRow.auth_user_id, undefined);

  // Scenario 4 (stale accepted row): unlinked employee with stale accepted row MUST still allow reinvite
  db.tables.employee_invitations.push({
    id: 'aaaaaaaa-aaaa-4aaa-8aaa-aaaaaaaaaaaa',
    company_id: companyId,
    employee_id: empRow.id,
    email: empRow.official_email,
    token_hash: 'stalehash',
    status: 'accepted',
    delivery_status: 'sent',
    expires_at: new Date(Date.now() + 86400000).toISOString(),
    created_at: new Date(Date.now() - 86400000).toISOString(),
  });
  const sentMails = [];
  const reinv = await svc.issueAndSendInvitation({
    sb: db,
    serviceSb: db,
    actorUser: { id: ceoId, company_id: companyId },
    employee: empRow,
    appOrigin: 'https://app.kredflow.test',
    mailer: { async sendMail(m) { sentMails.push(m); } },
    resend: true,
  });
  assert.equal(reinv.ok, true);
  assert.equal(reinv.sent, true);

  // Scenario 5: accept onboarding -> activated as Basic Employee
  const rawToken = sentMails[0].html.match(/\/invite\?token=([a-f0-9]{64})/)[1];
  const accepted = await svc.acceptInvitation({
    serviceSb: db,
    rawToken,
    password: 'StrongPassword1',
    confirmPassword: 'StrongPassword1',
  });
  assert.equal(accepted.ok, true);
  assert.equal(empRow.employment_status, 'active');
  assert.ok(empRow.auth_user_id);
  assert.equal(empRow.admin_role, null);
  assert.equal(empRow.is_manager, false);

  // Scenario 6: sign-in loadCurrentEmployee returns Basic Employee role & active status
  const loaded = await supabaseStore.loadCurrentEmployee(db, empRow.auth_user_id);
  assert.equal(loaded.ok, true);
  assert.equal(loaded.user.roleKey, 'employee');
  assert.equal(loaded.user.isAdmin, false);
  assert.equal(loaded.user.employment_status, 'active');

  // Scenario 7: reinvite after real activation is properly skipped with ALREADY_ACTIVATED
  const afterActive = await svc.issueAndSendInvitation({
    sb: db,
    serviceSb: db,
    actorUser: { id: ceoId, company_id: companyId },
    employee: empRow,
    appOrigin: 'https://app.kredflow.test',
    mailer: { async sendMail(m) { sentMails.push(m); } },
    resend: true,
  });
  assert.equal(afterActive.skipped, true);
  assert.equal(afterActive.code, 'ALREADY_ACTIVATED');
});

test('cross-company protection blocks existing Auth users from another org and rejects tampered email/company links', async () => {
  const companyA = '11111111-1111-4111-8111-111111111111';
  const companyB = '22222222-2222-4222-8222-222222222222';
  const empA = '33333333-3333-4333-8333-333333333333';
  const empB = '44444444-4444-4444-8444-444444444444';
  const authA = '55555555-5555-4555-8555-555555555555';
  const db = createMockDb({
    companies: [
      { id: companyA, name: 'Company A' },
      { id: companyB, name: 'Company B' },
    ],
    employees: [
      { id: empA, company_id: companyA, auth_user_id: authA, first_name: 'Alice', official_email: 'alice@shared.test', employment_status: 'active', admin_role: null },
      { id: empB, company_id: companyB, auth_user_id: null, first_name: 'Alice', official_email: 'alice@shared.test', employment_status: 'prejoinee', admin_role: null },
    ],
    authUsers: [{ id: authA, email: 'alice@shared.test', password: 'CompanyAPassword1', email_confirmed_at: '2026-01-01T00:00:00Z', last_sign_in_at: '2026-01-02T00:00:00Z' }],
  });

  const sentMails = [];
  await svc.issueAndSendInvitation({
    sb: db,
    serviceSb: db,
    actorUser: { id: empB, company_id: companyB },
    employee: db.tables.employees[1],
    appOrigin: 'https://app.kredflow.test',
    mailer: { async sendMail(m) { sentMails.push(m); } },
    resend: true,
  });
  const tokenB = sentMails[0].html.match(/\/invite\?token=([a-f0-9]{64})/)[1];

  // Validate blocks cross-org assignment
  const valCross = await svc.validateInvitationToken({ serviceSb: db, rawToken: tokenB });
  assert.equal(valCross.ok, false);
  assert.equal(valCross.code, 'ACCOUNT_BELONGS_TO_ANOTHER_ORG');

  // Accept also blocks cross-org assignment even with valid password
  const accCross = await svc.acceptInvitation({
    serviceSb: db,
    anonSb: db,
    rawToken: tokenB,
    password: 'CompanyAPassword1',
  });
  assert.equal(accCross.ok, false);
  assert.equal(accCross.code, 'ACCOUNT_BELONGS_TO_ANOTHER_ORG');
  assert.equal(db.tables.employees[1].auth_user_id, null);

  // Tampered/changed employee email invalidates token
  const empC = '66666666-6666-4666-8666-666666666666';
  db.tables.employees.push({ id: empC, company_id: companyB, auth_user_id: null, first_name: 'Bob', official_email: 'bob@b.test', employment_status: 'prejoinee' });
  await svc.issueAndSendInvitation({
    sb: db,
    serviceSb: db,
    actorUser: { id: empB, company_id: companyB },
    employee: db.tables.employees[2],
    appOrigin: 'https://app.kredflow.test',
    mailer: { async sendMail(m) { sentMails.push(m); } },
    resend: true,
  });
  const tokenC = sentMails[1].html.match(/\/invite\?token=([a-f0-9]{64})/)[1];
  db.tables.employees[2].official_email = 'changed@b.test';
  const mismatch = await svc.validateInvitationToken({ serviceSb: db, rawToken: tokenC });
  assert.equal(mismatch.ok, false);
  assert.equal(mismatch.code, 'INVITATION_EMAIL_MISMATCH');
});

test('app-url resolves production URLs safely and never falls back to localhost in production', () => {
  const { resolveAppOrigin, normalizeAppOrigin } = require('./app-url');

  // 1. Explicit APP_URL takes priority when request host is internal localhost
  assert.equal(
    resolveAppOrigin(
      { headers: { host: 'localhost:3000' }, protocol: 'http' },
      { env: { APP_URL: 'https://hrms.kredflow.com/' }, isProduction: true }
    ),
    'https://hrms.kredflow.com'
  );

  // 2. Reverse-proxy x-forwarded-host enforces https for non-local hosts
  assert.equal(
    resolveAppOrigin(
      { headers: { 'x-forwarded-host': 'ais-pre-example.asia-northeast1.run.app', 'x-forwarded-proto': 'http' } },
      { env: {}, isProduction: true }
    ),
    'https://ais-pre-example.asia-northeast1.run.app'
  );

  // 3. Falls back to Origin header when Host is localhost:3000
  assert.equal(
    resolveAppOrigin(
      { headers: { host: 'localhost:3000', origin: 'https://ais-dev-example.asia-northeast1.run.app' } },
      { env: {}, isProduction: true }
    ),
    'https://ais-dev-example.asia-northeast1.run.app'
  );

  // 4. Production runtime with NO APP_URL and ONLY localhost returns null (never localhost!)
  assert.equal(
    resolveAppOrigin(
      { headers: { host: 'localhost:3000' }, protocol: 'http' },
      { env: {}, isProduction: true }
    ),
    null
  );
  assert.equal(
    normalizeAppOrigin('http://localhost:3000', { env: {}, isProduction: true }),
    null
  );
});

test('issueAndSendInvitation refuses localhost redirect in production and returns APP_URL_NOT_CONFIGURED', async () => {
  const prevProd = process.env.NODE_ENV;
  const prevUrl = process.env.APP_URL;
  process.env.NODE_ENV = 'production';
  delete process.env.APP_URL;
  try {
    const companyId = '11111111-1111-4111-8111-111111111111';
    const empId = '22222222-2222-4222-8222-222222222222';
    const db = createMockDb({
      companies: [{ id: companyId, name: 'Prod Org' }],
      employees: [{ id: empId, company_id: companyId, auth_user_id: null, first_name: 'Ana', official_email: 'ana@prod.test', employment_status: 'prejoinee' }],
    });
    const res = await svc.issueAndSendInvitation({
      sb: db,
      serviceSb: db,
      anonSb: db,
      actorUser: { id: empId, company_id: companyId },
      employee: db.tables.employees[0],
      appOrigin: 'http://localhost:3000',
      resend: true,
    });
    assert.equal(res.ok, false);
    assert.equal(res.sent, false);
    assert.equal(res.code, 'APP_URL_NOT_CONFIGURED');
    assert.equal(db.authEvents.length, 0);
  } finally {
    if (prevProd === undefined) delete process.env.NODE_ENV;
    else process.env.NODE_ENV = prevProd;
    if (prevUrl === undefined) delete process.env.APP_URL;
    else process.env.APP_URL = prevUrl;
  }
});

test('validateInvitationToken and acceptInvitation support Supabase accessToken callback without ?token=', async () => {
  const companyId = '11111111-1111-4111-8111-111111111111';
  const empId = '22222222-2222-4222-8222-222222222222';
  const db = createMockDb({
    companies: [{ id: companyId, name: 'Callback Org' }],
    employees: [{ id: empId, company_id: companyId, auth_user_id: null, first_name: 'Ravi', last_name: 'Kumar', official_email: 'ravi@callback.test', employment_status: 'prejoinee' }],
  });

  const sent = await svc.issueAndSendInvitation({
    sb: db,
    serviceSb: db,
    anonSb: db,
    actorUser: { id: empId, company_id: companyId },
    employee: db.tables.employees[0],
    appOrigin: 'https://ais-pre-kredflow.asia-northeast1.run.app',
    resend: true,
  });
  assert.equal(sent.ok, true);
  assert.equal(db.authUsers.length, 1);
  const accessToken = `tok-${db.authUsers[0].id}`;

  // Validate WITHOUT raw ?token=, using only verified Supabase accessToken from #access_token=...&type=invite
  const val = await svc.validateInvitationToken({ serviceSb: db, rawToken: '', accessToken });
  assert.equal(val.ok, true);
  assert.equal(val.invitation.companyName, 'Callback Org');
  assert.equal(val.invitation.email, 'ravi@callback.test');
  assert.equal(val.invitation.requiresExistingAuthSignIn, false);

  // Accept WITHOUT raw ?token=, sets password, links auth_user_id, activates employee, marks invitation accepted
  const acc = await svc.acceptInvitation({
    serviceSb: db,
    anonSb: db,
    rawToken: '',
    accessToken,
    password: 'StrongPassword1',
    confirmPassword: 'StrongPassword1',
  });
  assert.equal(acc.ok, true);
  assert.equal(db.tables.employees[0].auth_user_id, db.authUsers[0].id);
  assert.equal(db.tables.employees[0].employment_status, 'active');
  assert.equal(db.tables.employees[0].admin_role, null);
  assert.equal(db.tables.employee_invitations[0].status, 'accepted');
});

test('exchangeInvitationAuthSession handles token_hash verifyOtp and otp_expired errors cleanly', async () => {
  const okClient = {
    auth: {
      async verifyOtp({ token_hash, type }) {
        assert.equal(token_hash, 'hash-123');
        assert.equal(type, 'invite');
        return { data: { session: { access_token: 'jwt-abc' }, user: { email: 'new@kredflow.test' } }, error: null };
      },
    },
  };
  const okRes = await svc.exchangeInvitationAuthSession({ anonSb: okClient, tokenHash: 'hash-123', type: 'invite' });
  assert.equal(okRes.ok, true);
  assert.equal(okRes.accessToken, 'jwt-abc');
  assert.equal(okRes.email, 'new@kredflow.test');

  const expClient = {
    auth: {
      async verifyOtp() {
        return { data: null, error: { code: 'otp_expired', message: 'Email link is invalid or has expired' } };
      },
    },
  };
  const expRes = await svc.exchangeInvitationAuthSession({ anonSb: expClient, tokenHash: 'bad-hash', type: 'invite' });
  assert.equal(expRes.ok, false);
  assert.equal(expRes.code, 'OTP_EXPIRED');
  assert.equal(expRes.status, 410);
});

test('issueAndSendInvitation uses exact origin + /invite redirectTo and acceptInvitation signs out temporary session', async () => {
  const companyId = '11111111-1111-4111-8111-111111111111';
  const empId = '22222222-2222-4222-8222-222222222222';
  const db = createMockDb({
    companies: [{ id: companyId, name: 'KredFlow Demo' }],
    employees: [{ id: empId, company_id: companyId, auth_user_id: null, first_name: 'Meera', last_name: 'Nair', official_email: 'meera@kredflow.test', employment_status: 'prejoinee' }],
  });
  const signOutCalls = [];
  db.auth.admin.signOut = async (jwt, scope) => {
    signOutCalls.push({ jwt, scope });
    return { error: null };
  };

  const sent = await svc.issueAndSendInvitation({
    sb: db,
    serviceSb: db,
    anonSb: db,
    actorUser: { id: empId, company_id: companyId },
    employee: db.tables.employees[0],
    appOrigin: 'https://ais-pre-kredflow.asia-northeast1.run.app',
    resend: true,
  });
  assert.equal(sent.ok, true);
  assert.equal(sent.sent, true);
  const invEvent = db.authEvents.find((e) => e.type === 'inviteUserByEmail');
  assert.ok(invEvent);
  assert.equal(invEvent.options.redirectTo, 'https://ais-pre-kredflow.asia-northeast1.run.app/invite');

  const accessToken = `tok-${db.authUsers[0].id}`;
  const acc = await svc.acceptInvitation({
    serviceSb: db,
    anonSb: db,
    rawToken: '',
    accessToken,
    password: 'StrongPassword1',
    confirmPassword: 'StrongPassword1',
  });
  assert.equal(acc.ok, true);
  assert.equal(acc.sessionSignedOut, true);
  assert.equal(signOutCalls.length, 1);
  assert.equal(signOutCalls[0].jwt, accessToken);
  assert.equal(signOutCalls[0].scope, 'local');
  assert.equal(db.tables.employees[0].employment_status, 'active');
  assert.equal(db.tables.employees[0].admin_role, null);
  assert.equal(db.tables.employees[0].is_manager, false);
});

test('requestInvitationResend enforces cooldown, refuses activated/unknown emails, and reuses inviteUserByEmail', async () => {
  const companyId = '11111111-1111-4111-8111-111111111111';
  const empId = '22222222-2222-4222-8222-222222222222';
  let nowMs = Date.parse('2026-12-25T10:00:00.000Z');
  const db = createMockDb({
    companies: [{ id: companyId, name: 'Resend Org' }],
    employees: [{ id: empId, company_id: companyId, auth_user_id: null, first_name: 'Dev', official_email: 'dev@resend.test', employment_status: 'prejoinee' }],
  });

  // Initial invite
  await svc.issueAndSendInvitation({
    sb: db,
    serviceSb: db,
    anonSb: db,
    actorUser: { id: empId, company_id: companyId },
    employee: db.tables.employees[0],
    appOrigin: 'https://ais-pre-kredflow.asia-northeast1.run.app',
    resend: true,
    now: () => nowMs,
  });
  const countAfterFirst = db.authEvents.filter((e) => e.type === 'inviteUserByEmail').length;
  assert.equal(countAfterFirst, 1);

  // Unknown email returns generic ok without sending anything
  const unknownRes = await svc.requestInvitationResend({
    serviceSb: db,
    anonSb: db,
    email: 'nobody@unknown.test',
    appOrigin: 'https://ais-pre-kredflow.asia-northeast1.run.app',
    now: () => nowMs + 10 * 60 * 1000,
  });
  assert.equal(unknownRes.ok, true);
  assert.equal(db.authEvents.filter((e) => e.type === 'inviteUserByEmail').length, 1);

  // Within 5-minute cooldown: generic ok, NO duplicate email sent
  const coolRes = await svc.requestInvitationResend({
    serviceSb: db,
    anonSb: db,
    email: 'dev@resend.test',
    appOrigin: 'https://ais-pre-kredflow.asia-northeast1.run.app',
    now: () => nowMs + 60 * 1000,
  });
  assert.equal(coolRes.ok, true);
  assert.equal(db.authEvents.filter((e) => e.type === 'inviteUserByEmail').length, 1);

  // After 5-minute cooldown: resends via inviteUserByEmail with exact origin + /invite redirectTo
  const afterCoolRes = await svc.requestInvitationResend({
    serviceSb: db,
    anonSb: db,
    email: 'dev@resend.test',
    appOrigin: 'https://ais-pre-kredflow.asia-northeast1.run.app',
    now: () => nowMs + 6 * 60 * 1000,
  });
  assert.equal(afterCoolRes.ok, true);
  assert.equal(afterCoolRes.sent, true);
  const invEvents = db.authEvents.filter((e) => e.type === 'inviteUserByEmail');
  assert.equal(invEvents.length, 2);
  assert.equal(invEvents[1].options.redirectTo, 'https://ais-pre-kredflow.asia-northeast1.run.app/invite');

  // Once employee is activated, resend is refused silently (generic ok, no email sent)
  db.tables.employees[0].auth_user_id = db.authUsers[0].id;
  db.tables.employees[0].employment_status = 'active';
  const activeRes = await svc.requestInvitationResend({
    serviceSb: db,
    anonSb: db,
    email: 'dev@resend.test',
    appOrigin: 'https://ais-pre-kredflow.asia-northeast1.run.app',
    now: () => nowMs + 20 * 60 * 1000,
  });
  assert.equal(activeRes.ok, true);
  assert.equal(db.authEvents.filter((e) => e.type === 'inviteUserByEmail').length, 2);
});
