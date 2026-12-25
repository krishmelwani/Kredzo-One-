'use strict';

const test = require('node:test');
const assert = require('node:assert/strict');
const {
  validateAddressPayload,
  updateAddress,
  createAddress,
  listBankAccounts,
} = require('./company-profile-store');

const CEO = { id: 'u-ceo', company_id: 'c-1', roleKey: 'ceo', isAdmin: true, isCeo: true, isManager: true };
const HR_EXEC = { id: 'u-hrx', company_id: 'c-1', roleKey: 'hr_executive', isAdmin: true, isCeo: false, isManager: false };
const BASIC = { id: 'u-emp', company_id: 'c-1', roleKey: 'employee', isAdmin: false, isCeo: false, isManager: false };

function makeFakeDb({ row = { id: 'addr-1', city: 'Jaipur' }, error = null } = {}) {
  const calls = [];
  const sb = {
    from(table) {
      const state = { table, op: null, patch: null, filters: {} };
      const chain = {
        insert(payload) { state.op = 'insert'; state.patch = payload; return chain; },
        update(payload) { state.op = 'update'; state.patch = payload; return chain; },
        select() { return chain; },
        eq(k, v) { state.filters[k] = v; return chain; },
        async single() { calls.push(state); return { data: error ? null : { ...state.patch, ...row }, error }; },
        async maybeSingle() { calls.push(state); return { data: error ? null : { ...state.patch, ...row }, error }; },
      };
      return chain;
    },
  };
  return { sb, calls };
}

test('validateAddressPayload enforces required fields and id on update', () => {
  assert.equal(validateAddressPayload({}, false).ok, false);
  assert.equal(validateAddressPayload({ address_line_1: '12 Main St', city: 'Jaipur', state: 'RJ', pin: '302001' }, true).ok, false);
  const ok = validateAddressPayload({ id: 'addr-1', address_line_1: '12 Main St', city: 'Jaipur', state: 'RJ', pin: '302001', is_reg_office: true }, true);
  assert.equal(ok.ok, true);
  assert.equal(ok.fields.title, 'Registered Office');
  assert.equal(ok.fields.is_reg_office, true);
});

test('company-profile-store enforces RBAC on address and bank-account operations', async () => {
  const { sb, calls } = makeFakeDb();
  const deniedAddr = await createAddress(sb, BASIC, { address_line_1: '12 Main St', city: 'Jaipur', state: 'RJ', pin: '302001' });
  assert.equal(deniedAddr.ok, false);
  assert.equal(deniedAddr.status, 403);

  const deniedBank = await listBankAccounts(sb, HR_EXEC);
  assert.equal(deniedBank.ok, false);
  assert.equal(deniedBank.status, 403);
  assert.equal(calls.length, 0);
});

test('updateAddress scopes update by company_id and id and reports missing table honestly', async () => {
  const { sb, calls } = makeFakeDb();
  const ok = await updateAddress(sb, CEO, {
    id: 'addr-1',
    title: 'Registered Office',
    address_line_1: '267 Sindhi Colony',
    city: 'Jaipur',
    state: 'Rajasthan',
    pin: '302004',
    is_reg_office: true,
  });
  assert.equal(ok.ok, true);
  assert.equal(calls[0].table, 'company_addresses');
  assert.equal(calls[0].filters.company_id, 'c-1');
  assert.equal(calls[0].filters.id, 'addr-1');

  const missing = makeFakeDb({ error: { message: 'relation "public.company_addresses" does not exist' } });
  const fail = await updateAddress(missing.sb, CEO, {
    id: 'addr-1',
    address_line_1: '267 Sindhi Colony',
    city: 'Jaipur',
    state: 'Rajasthan',
    pin: '302004',
  });
  assert.equal(fail.ok, false);
  assert.equal(fail.status, 503);
  assert.equal(fail.code, 'SUPABASE_SCHEMA_NOT_READY');
});
