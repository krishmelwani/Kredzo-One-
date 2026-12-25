'use strict';

const test = require('node:test');
const assert = require('node:assert/strict');
const {
  OTP_TTL_SECONDS,
  OTP_TTL_MS,
  escapeHtml,
  maskEmail,
  buildOtpEmailContent,
  createEmailOtpService,
} = require('./email-otp-service');

function sampleReg(overrides = {}) {
  return {
    first_name: 'Asha',
    last_name: 'Verma',
    email: 'asha.verma@acme.com',
    country_code: '+91',
    phone: '9876543210',
    password: 'Password1',
    team_size: '11-20',
    company_name: 'Acme Pvt Ltd',
    consent: true,
    ...overrides,
  };
}

function makeFakeMailer() {
  const sent = [];
  return {
    sent,
    async sendMail(msg) {
      sent.push(msg);
      return { messageId: `msg-${sent.length}` };
    },
  };
}

test('OTP TTL is exactly 119 seconds (01:59)', () => {
  assert.equal(OTP_TTL_SECONDS, 119);
  assert.equal(OTP_TTL_MS, 119_000);
});

test('maskEmail masks local part and domain head cleanly', () => {
  assert.equal(maskEmail('asha.verma@acme.com'), 'as***@a***e.com');
  assert.equal(maskEmail('k@gmail.com'), 'k***@g***l.com');
  assert.equal(maskEmail('not-an-email'), '***');
});

test('escapeHtml neutralizes HTML injection in OTP email template', () => {
  assert.equal(escapeHtml('<script>alert("x")</script>'), '&lt;script&gt;alert(&quot;x&quot;)&lt;/script&gt;');
  const mail = buildOtpEmailContent({
    firstName: '<img src=x onerror=alert(1)>',
    otp: '123456',
  });
  assert.equal(mail.html.includes('<img'), false);
  assert.equal(mail.html.includes('&lt;img'), true);
  assert.equal(mail.html.includes('123456'), true);
  assert.equal(mail.text.includes('01:59'), true);
});

test('returns honest 503 GMAIL_NOT_CONFIGURED when mailer is null (never fakes delivery)', async () => {
  const svc = createEmailOtpService({
    getMailer: () => null,
  });
  const res = await svc.issueOtp({ registrationData: sampleReg(), ip: '127.0.0.1' });
  assert.equal(res.ok, false);
  assert.equal(res.status, 503);
  assert.equal(res.code, 'GMAIL_NOT_CONFIGURED');
  assert.equal('otp' in res, false);
});

test('happy path: issues OTP, verifies within 119s, rejects replay', async () => {
  let now = 1_000_000;
  const mailer = makeFakeMailer();
  const svc = createEmailOtpService({
    now: () => now,
    getMailer: () => mailer,
    generateOtp: () => '482913',
  });

  const issued = await svc.issueOtp({ registrationData: sampleReg(), ip: '10.0.0.1' });
  assert.equal(issued.ok, true);
  assert.equal(issued.expiresInSeconds, 119);
  assert.equal(issued.expiresAt, now + 119_000);
  assert.equal(issued.maskedEmail, 'as***@a***e.com');
  assert.equal('otp' in issued, false);
  assert.equal(mailer.sent.length, 1);
  assert.equal(mailer.sent[0].to, 'asha.verma@acme.com');

  // At exactly 119s it is still valid
  now += 119_000;
  const verified = svc.verifyOtp({
    challengeId: issued.challengeId,
    email: 'asha.verma@acme.com',
    otp: '482913',
  });
  assert.equal(verified.ok, true);
  assert.equal(verified.registrationData.email, 'asha.verma@acme.com');

  // Replay is rejected
  const replay = svc.verifyOtp({
    challengeId: issued.challengeId,
    email: 'asha.verma@acme.com',
    otp: '482913',
  });
  assert.equal(replay.ok, false);
  assert.equal(replay.code, 'OTP_ALREADY_USED');
});

test('rejects expired OTP after 119 seconds', async () => {
  let now = 2_000_000;
  const mailer = makeFakeMailer();
  const svc = createEmailOtpService({
    now: () => now,
    getMailer: () => mailer,
    generateOtp: () => '654321',
  });

  const issued = await svc.issueOtp({ registrationData: sampleReg(), ip: '10.0.0.2' });
  assert.equal(issued.ok, true);

  // Advance 119s + 1ms past expiry
  now += 119_001;
  const res = svc.verifyOtp({
    challengeId: issued.challengeId,
    email: 'asha.verma@acme.com',
    otp: '654321',
  });
  assert.equal(res.ok, false);
  assert.equal(res.code, 'OTP_EXPIRED');
});

test('resending OTP immediately invalidates previous OTP', async () => {
  let now = 3_000_000;
  const codes = ['111222', '999888'];
  let idx = 0;
  const mailer = makeFakeMailer();
  const svc = createEmailOtpService({
    now: () => now,
    resendCooldownMs: 10_000,
    getMailer: () => mailer,
    generateOtp: () => codes[idx++],
  });

  const first = await svc.issueOtp({ registrationData: sampleReg(), ip: '10.0.0.3' });
  assert.equal(first.ok, true);

  // Cooldown blocks instant spam resend
  const tooSoon = await svc.resendOtp({ challengeId: first.challengeId, email: 'asha.verma@acme.com', ip: '10.0.0.3' });
  assert.equal(tooSoon.ok, false);
  assert.equal(tooSoon.code, 'RESEND_COOLDOWN');

  now += 10_001;
  const second = await svc.resendOtp({ challengeId: first.challengeId, email: 'asha.verma@acme.com', ip: '10.0.0.3' });
  assert.equal(second.ok, true);
  assert.notEqual(second.challengeId, first.challengeId);
  assert.equal(second.expiresAt, now + 119_000);
  assert.equal(mailer.sent.length, 2);

  // Old challenge & old OTP must be rejected
  const oldTry = svc.verifyOtp({
    challengeId: first.challengeId,
    email: 'asha.verma@acme.com',
    otp: '111222',
  });
  assert.equal(oldTry.ok, false);
  assert.equal(oldTry.code, 'OTP_INVALIDATED');

  // Old OTP on new challenge must be rejected
  const oldCodeOnNew = svc.verifyOtp({
    challengeId: second.challengeId,
    email: 'asha.verma@acme.com',
    otp: '111222',
  });
  assert.equal(oldCodeOnNew.ok, false);
  assert.equal(oldCodeOnNew.code, 'OTP_INVALID');

  // New OTP succeeds
  const validNew = svc.verifyOtp({
    challengeId: second.challengeId,
    email: 'asha.verma@acme.com',
    otp: '999888',
  });
  assert.equal(validNew.ok, true);
});

test('locks OTP after max failed verification attempts', async () => {
  const mailer = makeFakeMailer();
  const svc = createEmailOtpService({
    maxAttempts: 5,
    getMailer: () => mailer,
    generateOtp: () => '777111',
  });
  const issued = await svc.issueOtp({ registrationData: sampleReg(), ip: '10.0.0.4' });
  for (let i = 1; i <= 4; i++) {
    const fail = svc.verifyOtp({ challengeId: issued.challengeId, email: 'asha.verma@acme.com', otp: '000000' });
    assert.equal(fail.ok, false);
    assert.equal(fail.code, 'OTP_INVALID');
    assert.equal(fail.attemptsRemaining, 5 - i);
  }
  const locked = svc.verifyOtp({ challengeId: issued.challengeId, email: 'asha.verma@acme.com', otp: '000000' });
  assert.equal(locked.ok, false);
  assert.equal(locked.code, 'OTP_LOCKED');

  // Even correct OTP is now rejected until a new OTP is requested
  const afterLock = svc.verifyOtp({ challengeId: issued.challengeId, email: 'asha.verma@acme.com', otp: '777111' });
  assert.equal(afterLock.ok, false);
  assert.equal(afterLock.code, 'OTP_LOCKED');
});

test('enforces hourly send rate limit per email', async () => {
  let now = 5_000_000;
  const mailer = makeFakeMailer();
  const svc = createEmailOtpService({
    now: () => now,
    resendCooldownMs: 0,
    maxSendsPerEmailHour: 3,
    getMailer: () => mailer,
    generateOtp: () => '123456',
  });
  for (let i = 0; i < 3; i++) {
    const r = await svc.issueOtp({ registrationData: sampleReg(), ip: '10.0.0.5' });
    assert.equal(r.ok, true);
    now += 1000;
  }
  const blocked = await svc.issueOtp({ registrationData: sampleReg(), ip: '10.0.0.5' });
  assert.equal(blocked.ok, false);
  assert.equal(blocked.status, 429);
  assert.equal(blocked.code, 'RATE_LIMITED');
});
