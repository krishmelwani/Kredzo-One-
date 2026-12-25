'use strict';

/**
 * Supabase Storage profile-photo validation, upload, and signed URL helper.
 *
 * Security invariants:
 * - Bucket `profile-photos` is PRIVATE (never public); browser renders short-lived signed URLs.
 * - Object path is strictly `{company_id}/{employee_id}/profile-photo.{png|jpg|webp}` with UUID checks.
 * - Image format is verified by magic bytes (PNG/JPEG/WebP), never trusted from filename alone.
 * - File size is strictly capped at 2 MB.
 * - Never stores Base64 image data in PostgreSQL; only stores the Storage object path in `employee_logo`.
 * - Never reports success until BOTH Storage upload AND employee DB update succeed.
 */

const PROFILE_PHOTO_BUCKET = 'profile-photos';
const MAX_PHOTO_BYTES = 2 * 1024 * 1024; // 2 MB server ceiling (cropper selects < 1 MB originals)
const SIGNED_URL_EXPIRES_SEC = 3600; // 1 hour
const UUID_RE = /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i;
const VALID_EXTENSIONS = ['png', 'jpg', 'webp'];
const CANONICAL_PATH_RE = /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}\/[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}\/profile-photo\.(png|jpg|webp)$/i;
const CANONICAL_COMPANY_LOGO_PATH_RE = /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}\/company-logo\/logo\.(png|jpg|webp)$/i;

function detectImageFormat(buffer) {
  if (!Buffer.isBuffer(buffer) || buffer.length < 12) return null;

  // PNG: 89 50 4E 47 0D 0A 1A 0A
  if (
    buffer[0] === 0x89 &&
    buffer[1] === 0x50 &&
    buffer[2] === 0x4e &&
    buffer[3] === 0x47 &&
    buffer[4] === 0x0d &&
    buffer[5] === 0x0a &&
    buffer[6] === 0x1a &&
    buffer[7] === 0x0a
  ) {
    return { ext: 'png', mime: 'image/png' };
  }

  // JPEG: FF D8 FF
  if (buffer[0] === 0xff && buffer[1] === 0xd8 && buffer[2] === 0xff) {
    return { ext: 'jpg', mime: 'image/jpeg' };
  }

  // WebP: RIFF .... WEBP
  if (
    buffer.toString('ascii', 0, 4) === 'RIFF' &&
    buffer.toString('ascii', 8, 12) === 'WEBP'
  ) {
    return { ext: 'webp', mime: 'image/webp' };
  }

  return null;
}

function normalizeImageType(raw) {
  return String(raw || 'square').trim().toLowerCase() === 'rect' ? 'rect' : 'square';
}

function validateProfilePhotoFile(file, imageTypeRaw) {
  if (!file || !Buffer.isBuffer(file.buffer) || file.buffer.length === 0) {
    return {
      ok: false,
      status: 400,
      code: 'IMAGE_MISSING',
      detail: 'No image file was provided. Please select and crop a PNG, JPEG, or WebP image.',
    };
  }
  if (file.buffer.length > MAX_PHOTO_BYTES) {
    return {
      ok: false,
      status: 400,
      code: 'IMAGE_TOO_LARGE',
      detail: 'Profile image exceeds the maximum allowed size of 2 MB.',
    };
  }
  const format = detectImageFormat(file.buffer);
  if (!format) {
    return {
      ok: false,
      status: 400,
      code: 'INVALID_IMAGE_FORMAT',
      detail: 'Invalid or corrupted image file. Only PNG, JPEG, and WebP images are supported.',
    };
  }
  return {
    ok: true,
    ext: format.ext,
    mime: format.mime,
    imageType: normalizeImageType(imageTypeRaw),
    buffer: file.buffer,
    size: file.buffer.length,
  };
}

function buildProfilePhotoPath(companyId, employeeId, ext) {
  const cId = String(companyId || '').trim();
  const eId = String(employeeId || '').trim();
  const cleanExt = String(ext || '').trim().toLowerCase();
  if (!UUID_RE.test(cId)) {
    throw new Error('Invalid company_id for profile photo storage path.');
  }
  if (!UUID_RE.test(eId)) {
    throw new Error('Invalid employee_id for profile photo storage path.');
  }
  if (!VALID_EXTENSIONS.includes(cleanExt)) {
    throw new Error('Unsupported image extension for profile photo storage path.');
  }
  return `${cId}/${eId}/profile-photo.${cleanExt}`;
}

function isValidStoragePath(p) {
  return typeof p === 'string' && CANONICAL_PATH_RE.test(p.trim());
}

function buildCompanyLogoPath(companyId, ext) {
  const cId = String(companyId || '').trim();
  const cleanExt = String(ext || '').trim().toLowerCase();
  if (!UUID_RE.test(cId)) {
    throw new Error('Invalid company_id for company logo storage path.');
  }
  if (!VALID_EXTENSIONS.includes(cleanExt)) {
    throw new Error('Unsupported image extension for company logo storage path.');
  }
  return `${cId}/company-logo/logo.${cleanExt}`;
}

function isValidCompanyLogoPath(p) {
  return typeof p === 'string' && CANONICAL_COMPANY_LOGO_PATH_RE.test(p.trim());
}

function classifyStorageError(error, fallbackMessage) {
  const rawMsg = String(error?.message || fallbackMessage || 'Storage operation failed.');
  const statusCode = Number(error?.statusCode || error?.status || 0);
  if (/row-level security|permission denied|not authorized|unauthorized/i.test(rawMsg) || statusCode === 403) {
    return { status: 403, code: 'STORAGE_PERMISSION_DENIED', detail: `Storage permission denied: ${rawMsg}` };
  }
  if (statusCode === 401 || /jwt|session|auth/i.test(rawMsg)) {
    return { status: 401, code: 'AUTH_ERROR', detail: `Authentication failed for storage access: ${rawMsg}` };
  }
  if (/bucket not found|does not exist/i.test(rawMsg) || statusCode === 404) {
    return {
      status: 503,
      code: 'BUCKET_NOT_FOUND',
      detail: "Storage bucket 'profile-photos' does not exist yet. Run migration 202612210003_profile_photos_storage.sql in Supabase SQL Editor.",
    };
  }
  if (/payload too large|file size|exceeds/i.test(rawMsg) || statusCode === 413) {
    return { status: 400, code: 'IMAGE_TOO_LARGE', detail: 'Uploaded image exceeds Supabase Storage bucket size limit (2 MB).' };
  }
  return { status: 502, code: 'STORAGE_UPLOAD_FAILED', detail: rawMsg };
}

async function ensureProfilePhotoBucket(serviceClient) {
  if (!serviceClient) return { ok: true, skipped: true };
  try {
    const { data, error } = await serviceClient.storage.getBucket(PROFILE_PHOTO_BUCKET);
    if (!error && data) return { ok: true, created: false };
    const { error: createErr } = await serviceClient.storage.createBucket(PROFILE_PHOTO_BUCKET, {
      public: false,
      fileSizeLimit: MAX_PHOTO_BYTES,
      allowedMimeTypes: ['image/png', 'image/jpeg', 'image/webp'],
    });
    if (createErr && !/already exists|duplicate/i.test(createErr.message || '')) {
      return { ok: false, error: createErr };
    }
    return { ok: true, created: true };
  } catch (err) {
    return { ok: false, error: err };
  }
}

async function signProfilePhotoUrl(sb, storagePath, expiresSec = SIGNED_URL_EXPIRES_SEC) {
  if (!sb || !isValidStoragePath(storagePath)) return '';
  try {
    const { data, error } = await sb.storage
      .from(PROFILE_PHOTO_BUCKET)
      .createSignedUrl(storagePath.trim(), expiresSec);
    if (error || !data?.signedUrl) return '';
    return data.signedUrl;
  } catch {
    return '';
  }
}

async function signCompanyLogoUrl(sb, storagePath, expiresSec = SIGNED_URL_EXPIRES_SEC) {
  if (!sb || !isValidCompanyLogoPath(storagePath)) return '';
  try {
    const { data, error } = await sb.storage
      .from(PROFILE_PHOTO_BUCKET)
      .createSignedUrl(storagePath.trim(), expiresSec);
    if (error || !data?.signedUrl) return '';
    return data.signedUrl;
  } catch {
    return '';
  }
}

async function signProfilePhotoMap(sb, storagePaths, expiresSec = SIGNED_URL_EXPIRES_SEC) {
  const map = new Map();
  if (!sb || !Array.isArray(storagePaths)) return map;
  const uniqueValid = [...new Set(storagePaths.filter(isValidStoragePath).map((p) => p.trim()))];
  if (uniqueValid.length === 0) return map;
  try {
    const { data, error } = await sb.storage
      .from(PROFILE_PHOTO_BUCKET)
      .createSignedUrls(uniqueValid, expiresSec);
    if (!error && Array.isArray(data)) {
      for (const item of data) {
        if (item?.path && item?.signedUrl) {
          map.set(item.path, item.signedUrl);
        }
      }
    }
  } catch {
    // Graceful degradation: avatars fall back to initials if signing fails transiently
  }
  return map;
}

/**
 * Atomically validate -> ensure bucket -> upload to Storage -> update employee record -> return signed URL.
 * Never reports success if either Storage upload or DB update fails.
 */
async function uploadEmployeeProfilePhoto({
  sb,
  serviceClient = null,
  companyId,
  employeeId,
  previousPath = null,
  file,
  imageTypeRaw,
}) {
  const validated = validateProfilePhotoFile(file, imageTypeRaw);
  if (!validated.ok) return validated;

  let storagePath;
  try {
    storagePath = buildProfilePhotoPath(companyId, employeeId, validated.ext);
  } catch (err) {
    return { ok: false, status: 400, code: 'INVALID_IDENTITY', detail: err.message };
  }

  // Ensure bucket exists only if server-side service role client is configured
  if (serviceClient) {
    const bucketRes = await ensureProfilePhotoBucket(serviceClient);
    if (!bucketRes.ok) {
      const mapped = classifyStorageError(bucketRes.error, 'Could not initialize profile-photos bucket.');
      return { ok: false, ...mapped };
    }
  }

  // 1. Upload final cropped binary to private Supabase Storage bucket
  let uploadResult;
  try {
    uploadResult = await sb.storage
      .from(PROFILE_PHOTO_BUCKET)
      .upload(storagePath, validated.buffer, {
        contentType: validated.mime,
        upsert: true,
        cacheControl: '0',
      });
  } catch (err) {
    return {
      ok: false,
      status: 502,
      code: 'NETWORK_ERROR',
      detail: `Network error uploading photo to Supabase Storage: ${err.message}`,
    };
  }

  if (uploadResult.error) {
    const mapped = classifyStorageError(uploadResult.error, 'Failed to upload photo to Supabase Storage.');
    return { ok: false, ...mapped };
  }

  // 2. Update existing `employees.employee_logo` column (storage path ONLY, never Base64)
  let dbUpdate;
  try {
    dbUpdate = await sb
      .from('employees')
      .update({
        employee_logo: storagePath,
        employee_logo_type: validated.imageType,
        updated_at: new Date().toISOString(),
      })
      .eq('id', employeeId)
      .eq('company_id', companyId)
      .select('id, company_id, employee_logo, employee_logo_type, updated_at')
      .single();
  } catch (err) {
    return {
      ok: false,
      status: 502,
      code: 'PROFILE_UPDATE_FAILED',
      detail: `Image uploaded, but failed to update employee profile record: ${err.message}`,
    };
  }

  if (dbUpdate.error) {
    // Best-effort cleanup of newly created object if there was no previous object at this path
    if (previousPath !== storagePath) {
      try {
        await sb.storage.from(PROFILE_PHOTO_BUCKET).remove([storagePath]);
      } catch {
        // Ignore cleanup failure; surface DB error accurately
      }
    }
    const status = dbUpdate.error.code === '42501' || /permission denied/i.test(dbUpdate.error.message || '') ? 403 : 500;
    const msg = /column .*employee_logo.* does not exist/i.test(dbUpdate.error.message || '')
      ? "Database column 'employees.employee_logo' is missing. Run migration 202612210003_profile_photos_storage.sql in Supabase SQL Editor."
      : `Failed to save profile photo path on employee record: ${dbUpdate.error.message}`;
    return { ok: false, status, code: 'PROFILE_UPDATE_FAILED', detail: msg };
  }

  // 3. Remove orphaned sibling file if extension changed (e.g. .jpg -> .png)
  if (isValidStoragePath(previousPath) && previousPath.trim() !== storagePath) {
    try {
      await sb.storage.from(PROFILE_PHOTO_BUCKET).remove([previousPath.trim()]);
    } catch {
      // Non-fatal cleanup
    }
  }

  // 4. Generate short-lived signed URL for immediate display
  const signedUrl = await signProfilePhotoUrl(sb, storagePath, SIGNED_URL_EXPIRES_SEC);

  return {
    ok: true,
    storagePath,
    signedUrl,
    imageType: validated.imageType,
    mime: validated.mime,
    size: validated.size,
    updatedAt: dbUpdate.data?.updated_at || new Date().toISOString(),
  };
}

/**
 * Atomically validate -> ensure bucket -> upload to Storage -> update companies record -> return signed URL.
 * Stores canonical path `{company_id}/company-logo/logo.{ext}` (NEVER Base64).
 */
async function uploadCompanyLogo({
  sb,
  serviceClient = null,
  companyId,
  previousPath = null,
  file,
  imageTypeRaw,
}) {
  const validated = validateProfilePhotoFile(file, imageTypeRaw);
  if (!validated.ok) return validated;

  let storagePath;
  try {
    storagePath = buildCompanyLogoPath(companyId, validated.ext);
  } catch (err) {
    return { ok: false, status: 400, code: 'INVALID_IDENTITY', detail: err.message };
  }

  if (serviceClient) {
    const bucketRes = await ensureProfilePhotoBucket(serviceClient);
    if (!bucketRes.ok) {
      const mapped = classifyStorageError(bucketRes.error, 'Could not initialize profile-photos bucket.');
      return { ok: false, ...mapped };
    }
  }

  // 1. Upload cropped logo binary to private Supabase Storage bucket
  let uploadResult;
  try {
    uploadResult = await sb.storage
      .from(PROFILE_PHOTO_BUCKET)
      .upload(storagePath, validated.buffer, {
        contentType: validated.mime,
        upsert: true,
        cacheControl: '0',
      });
  } catch (err) {
    return {
      ok: false,
      status: 502,
      code: 'NETWORK_ERROR',
      detail: `Network error uploading company logo to Supabase Storage: ${err.message}`,
    };
  }

  if (uploadResult.error) {
    const mapped = classifyStorageError(uploadResult.error, 'Failed to upload company logo to Supabase Storage.');
    return { ok: false, ...mapped };
  }

  // 2. Update `companies.logo` & `companies.logo_type` (storage path ONLY, never Base64)
  let dbUpdate;
  try {
    dbUpdate = await sb
      .from('companies')
      .update({
        logo: storagePath,
        logo_type: validated.imageType,
        updated_at: new Date().toISOString(),
      })
      .eq('id', companyId)
      .select('id, logo, logo_type, updated_at')
      .single();
  } catch (err) {
    return {
      ok: false,
      status: 502,
      code: 'COMPANY_UPDATE_FAILED',
      detail: `Logo uploaded, but failed to update company record: ${err.message}`,
    };
  }

  if (dbUpdate.error) {
    if (previousPath !== storagePath) {
      try {
        await sb.storage.from(PROFILE_PHOTO_BUCKET).remove([storagePath]);
      } catch {
        // Ignore cleanup failure; surface DB error accurately
      }
    }
    const status = dbUpdate.error.code === '42501' || /permission denied/i.test(dbUpdate.error.message || '') ? 403 : 500;
    const msg = /column .*logo.* does not exist/i.test(dbUpdate.error.message || '')
      ? "Database column 'companies.logo' is missing. Run migration 202612210004_company_logo_storage.sql in Supabase SQL Editor."
      : `Failed to save company logo path on company record: ${dbUpdate.error.message}`;
    return { ok: false, status, code: 'COMPANY_UPDATE_FAILED', detail: msg };
  }

  // 3. Remove orphaned sibling file if extension changed (e.g. .jpg -> .png)
  if (isValidCompanyLogoPath(previousPath) && previousPath.trim() !== storagePath) {
    try {
      await sb.storage.from(PROFILE_PHOTO_BUCKET).remove([previousPath.trim()]);
    } catch {
      // Non-fatal cleanup
    }
  }

  // 4. Generate short-lived signed URL for immediate display
  const signedUrl = await signCompanyLogoUrl(sb, storagePath, SIGNED_URL_EXPIRES_SEC);

  return {
    ok: true,
    storagePath,
    signedUrl,
    imageType: validated.imageType,
    mime: validated.mime,
    size: validated.size,
    updatedAt: dbUpdate.data?.updated_at || new Date().toISOString(),
  };
}

module.exports = {
  PROFILE_PHOTO_BUCKET,
  MAX_PHOTO_BYTES,
  SIGNED_URL_EXPIRES_SEC,
  detectImageFormat,
  normalizeImageType,
  validateProfilePhotoFile,
  buildProfilePhotoPath,
  isValidStoragePath,
  buildCompanyLogoPath,
  isValidCompanyLogoPath,
  classifyStorageError,
  ensureProfilePhotoBucket,
  signProfilePhotoUrl,
  signCompanyLogoUrl,
  signProfilePhotoMap,
  uploadEmployeeProfilePhoto,
  uploadCompanyLogo,
};
