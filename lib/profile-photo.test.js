'use strict';

const test = require('node:test');
const assert = require('node:assert/strict');
const {
  MAX_PHOTO_BYTES,
  detectImageFormat,
  validateProfilePhotoFile,
  buildProfilePhotoPath,
  isValidStoragePath,
  buildCompanyLogoPath,
  isValidCompanyLogoPath,
  uploadEmployeeProfilePhoto,
  uploadCompanyLogo,
} = require('./profile-photo');

const COMPANY_ID = '11111111-1111-4111-8111-111111111111';
const EMPLOYEE_ID = '22222222-2222-4222-8222-222222222222';

const PNG_BYTES = Buffer.from([
  0x89, 0x50, 0x4e, 0x47, 0x0d, 0x0a, 0x1a, 0x0a,
  0x00, 0x00, 0x00, 0x0d, 0x49, 0x48, 0x44, 0x52,
]);
const JPEG_BYTES = Buffer.from([
  0xff, 0xd8, 0xff, 0xe0, 0x00, 0x10, 0x4a, 0x46,
  0x49, 0x46, 0x00, 0x01,
]);
const WEBP_BYTES = Buffer.concat([
  Buffer.from('RIFF'),
  Buffer.from([0x10, 0x00, 0x00, 0x00]),
  Buffer.from('WEBP'),
  Buffer.from('VP8 '),
]);

test('detectImageFormat detects PNG, JPEG, and WebP by magic bytes and rejects disguised files', () => {
  assert.deepEqual(detectImageFormat(PNG_BYTES), { ext: 'png', mime: 'image/png' });
  assert.deepEqual(detectImageFormat(JPEG_BYTES), { ext: 'jpg', mime: 'image/jpeg' });
  assert.deepEqual(detectImageFormat(WEBP_BYTES), { ext: 'webp', mime: 'image/webp' });
  assert.equal(detectImageFormat(Buffer.from('<svg><script>alert(1)</script></svg>')), null);
  assert.equal(detectImageFormat(Buffer.from('not an image file')), null);
});

test('validateProfilePhotoFile rejects missing, oversized, and invalid images', () => {
  assert.equal(validateProfilePhotoFile(null, 'square').ok, false);
  assert.equal(validateProfilePhotoFile({ buffer: Buffer.alloc(MAX_PHOTO_BYTES + 1) }, 'square').code, 'IMAGE_TOO_LARGE');
  assert.equal(validateProfilePhotoFile({ buffer: Buffer.from('fake png bytes here!') }, 'square').code, 'INVALID_IMAGE_FORMAT');

  const ok = validateProfilePhotoFile({ buffer: PNG_BYTES }, 'rect');
  assert.equal(ok.ok, true);
  assert.equal(ok.ext, 'png');
  assert.equal(ok.mime, 'image/png');
  assert.equal(ok.imageType, 'rect');
});

test('buildProfilePhotoPath enforces UUID segments and rejects path traversal', () => {
  const path = buildProfilePhotoPath(COMPANY_ID, EMPLOYEE_ID, 'png');
  assert.equal(path, `${COMPANY_ID}/${EMPLOYEE_ID}/profile-photo.png`);
  assert.equal(isValidStoragePath(path), true);
  assert.equal(isValidStoragePath('data:image/png;base64,abc'), false);
  assert.equal(isValidStoragePath('../other/profile-photo.png'), false);
  assert.throws(() => buildProfilePhotoPath('../evil', EMPLOYEE_ID, 'png'));
  assert.throws(() => buildProfilePhotoPath(COMPANY_ID, EMPLOYEE_ID, 'svg'));
});

function makeFakeSupabase({ uploadError = null, dbError = null, signedUrl = 'https://signed.example/photo' } = {}) {
  const calls = { uploads: [], removes: [], updates: [] };
  const sb = {
    storage: {
      from(bucket) {
        return {
          async upload(path, buffer, opts) {
            calls.uploads.push({ bucket, path, size: buffer.length, opts });
            return { data: uploadError ? null : { path }, error: uploadError };
          },
          async remove(paths) {
            calls.removes.push({ bucket, paths });
            return { data: paths, error: null };
          },
          async createSignedUrl(path, expiresSec) {
            return { data: { signedUrl: `${signedUrl}?path=${encodeURIComponent(path)}&exp=${expiresSec}` }, error: null };
          },
        };
      },
    },
    from(table) {
      return {
        update(patch) {
          const filters = {};
          const builder = {
            eq(col, val) {
              filters[col] = val;
              return builder;
            },
            select() {
              return {
                async single() {
                  calls.updates.push({ table, patch, filters: { ...filters } });
                  if (dbError) return { data: null, error: dbError };
                  return { data: { ...patch, updated_at: '2026-12-21T02:30:00Z' }, error: null };
                },
              };
            },
          };
          return builder;
        },
      };
    },
  };
  return { sb, calls };
}

test('uploadEmployeeProfilePhoto uploads cropped image, stores path (not base64), removes old ext, and returns signed URL', async () => {
  const { sb, calls } = makeFakeSupabase();
  const prevPath = `${COMPANY_ID}/${EMPLOYEE_ID}/profile-photo.jpg`;
  const res = await uploadEmployeeProfilePhoto({
    sb,
    companyId: COMPANY_ID,
    employeeId: EMPLOYEE_ID,
    previousPath: prevPath,
    file: { buffer: PNG_BYTES },
    imageTypeRaw: 'square',
  });
  assert.equal(res.ok, true);
  assert.equal(res.storagePath, `${COMPANY_ID}/${EMPLOYEE_ID}/profile-photo.png`);
  assert.ok(res.signedUrl.includes('profile-photo.png'));
  assert.equal(calls.uploads.length, 1);
  assert.equal(calls.uploads[0].bucket, 'profile-photos');
  assert.equal(calls.uploads[0].opts.contentType, 'image/png');
  assert.equal(calls.updates.length, 1);
  assert.equal(calls.updates[0].patch.employee_logo, res.storagePath);
  assert.ok(!String(calls.updates[0].patch.employee_logo).startsWith('data:'));
  assert.equal(calls.removes.length, 1);
  assert.deepEqual(calls.removes[0].paths, [prevPath]);
});

test('uploadEmployeeProfilePhoto never updates DB when Storage upload is denied', async () => {
  const { sb, calls } = makeFakeSupabase({
    uploadError: { statusCode: 403, message: 'new row violates row-level security policy' },
  });
  const res = await uploadEmployeeProfilePhoto({
    sb,
    companyId: COMPANY_ID,
    employeeId: EMPLOYEE_ID,
    file: { buffer: PNG_BYTES },
    imageTypeRaw: 'square',
  });
  assert.equal(res.ok, false);
  assert.equal(res.status, 403);
  assert.equal(res.code, 'STORAGE_PERMISSION_DENIED');
  assert.equal(calls.updates.length, 0);
});

test('uploadEmployeeProfilePhoto reports missing bucket clearly and suggests migration 0003', async () => {
  const { sb } = makeFakeSupabase({
    uploadError: { statusCode: 404, message: 'Bucket not found' },
  });
  const res = await uploadEmployeeProfilePhoto({
    sb,
    companyId: COMPANY_ID,
    employeeId: EMPLOYEE_ID,
    file: { buffer: PNG_BYTES },
    imageTypeRaw: 'square',
  });
  assert.equal(res.ok, false);
  assert.equal(res.status, 503);
  assert.equal(res.code, 'BUCKET_NOT_FOUND');
  assert.match(res.detail, /202612210003_profile_photos_storage\.sql/);
});

test('uploadEmployeeProfilePhoto cleans up uploaded object and fails if employee DB update fails', async () => {
  const { sb, calls } = makeFakeSupabase({
    dbError: { message: 'column employees.employee_logo does not exist' },
  });
  const res = await uploadEmployeeProfilePhoto({
    sb,
    companyId: COMPANY_ID,
    employeeId: EMPLOYEE_ID,
    file: { buffer: PNG_BYTES },
    imageTypeRaw: 'square',
  });
  assert.equal(res.ok, false);
  assert.equal(res.code, 'PROFILE_UPDATE_FAILED');
  assert.match(res.detail, /202612210003_profile_photos_storage\.sql/);
  assert.equal(calls.removes.length, 1);
  assert.deepEqual(calls.removes[0].paths, [`${COMPANY_ID}/${EMPLOYEE_ID}/profile-photo.png`]);
});

test('buildCompanyLogoPath enforces company UUID and valid image extension', () => {
  const path = buildCompanyLogoPath(COMPANY_ID, 'png');
  assert.equal(path, `${COMPANY_ID}/company-logo/logo.png`);
  assert.equal(isValidCompanyLogoPath(path), true);
  assert.equal(isValidCompanyLogoPath(`${COMPANY_ID}/${EMPLOYEE_ID}/profile-photo.png`), false);
  assert.equal(isValidCompanyLogoPath('data:image/png;base64,abc'), false);
  assert.throws(() => buildCompanyLogoPath('../evil', 'png'));
  assert.throws(() => buildCompanyLogoPath(COMPANY_ID, 'svg'));
});

test('uploadCompanyLogo uploads logo, updates companies.logo path, removes old ext, and returns signed URL', async () => {
  const { sb, calls } = makeFakeSupabase({ signedUrl: 'https://signed.example/company-logo' });
  const prevPath = `${COMPANY_ID}/company-logo/logo.jpg`;
  const res = await uploadCompanyLogo({
    sb,
    companyId: COMPANY_ID,
    previousPath: prevPath,
    file: { buffer: PNG_BYTES },
    imageTypeRaw: 'rect',
  });
  assert.equal(res.ok, true);
  assert.equal(res.storagePath, `${COMPANY_ID}/company-logo/logo.png`);
  assert.equal(res.imageType, 'rect');
  assert.ok(res.signedUrl.includes('company-logo%2Flogo.png'));
  assert.equal(calls.uploads.length, 1);
  assert.equal(calls.uploads[0].bucket, 'profile-photos');
  assert.equal(calls.updates.length, 1);
  assert.equal(calls.updates[0].table, 'companies');
  assert.equal(calls.updates[0].patch.logo, res.storagePath);
  assert.equal(calls.updates[0].patch.logo_type, 'rect');
  assert.equal(calls.removes.length, 1);
  assert.deepEqual(calls.removes[0].paths, [prevPath]);
});

test('uploadCompanyLogo never updates DB when Storage upload is denied', async () => {
  const { sb, calls } = makeFakeSupabase({
    uploadError: { statusCode: 403, message: 'new row violates row-level security policy' },
  });
  const res = await uploadCompanyLogo({
    sb,
    companyId: COMPANY_ID,
    file: { buffer: PNG_BYTES },
    imageTypeRaw: 'square',
  });
  assert.equal(res.ok, false);
  assert.equal(res.status, 403);
  assert.equal(res.code, 'STORAGE_PERMISSION_DENIED');
  assert.equal(calls.updates.length, 0);
});

test('uploadCompanyLogo cleans up uploaded object and reports missing companies.logo column', async () => {
  const { sb, calls } = makeFakeSupabase({
    dbError: { message: 'column companies.logo does not exist' },
  });
  const res = await uploadCompanyLogo({
    sb,
    companyId: COMPANY_ID,
    file: { buffer: PNG_BYTES },
    imageTypeRaw: 'square',
  });
  assert.equal(res.ok, false);
  assert.equal(res.code, 'COMPANY_UPDATE_FAILED');
  assert.match(res.detail, /202612210004_company_logo_storage\.sql/);
  assert.equal(calls.removes.length, 1);
  assert.deepEqual(calls.removes[0].paths, [`${COMPANY_ID}/company-logo/logo.png`]);
});
