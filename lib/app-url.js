'use strict';

const LOCALHOST_HOSTS = new Set(['localhost', '127.0.0.1', '::1', '[::1]', '0.0.0.0']);

function parseValidOrigin(raw, { forceHttpsForNonLocal = false } = {}) {
  const s = String(raw || '').trim().replace(/\/+$/, '');
  if (!s) return null;
  try {
    const parsed = new URL(s);
    if (parsed.protocol !== 'http:' && parsed.protocol !== 'https:') return null;
    if (forceHttpsForNonLocal && !isLocalhostHost(parsed.hostname) && parsed.protocol === 'http:') {
      parsed.protocol = 'https:';
    }
    return parsed.origin;
  } catch {
    return null;
  }
}

function isLocalhostHost(hostname) {
  const h = String(hostname || '').trim().toLowerCase();
  if (!h) return false;
  if (LOCALHOST_HOSTS.has(h)) return true;
  if (h.startsWith('127.')) return true;
  return false;
}

function isLocalhostOrigin(rawOrigin) {
  const origin = parseValidOrigin(rawOrigin);
  if (!origin) return false;
  try {
    return isLocalhostHost(new URL(origin).hostname);
  } catch {
    return false;
  }
}

function isProductionRuntime(env = process.env) {
  const nodeEnv = String(env.NODE_ENV || '').trim().toLowerCase();
  return Boolean(
    nodeEnv === 'production' ||
    env.K_SERVICE ||
    env.K_REVISION ||
    env.GOOGLE_CLOUD_PROJECT ||
    env.CLOUD_RUN_JOB ||
    env.RENDER ||
    env.VERCEL ||
    env.RAILWAY_ENVIRONMENT
  );
}

function getConfiguredAppOrigin(env = process.env) {
  const candidates = [env.APP_URL, env.PUBLIC_APP_URL, env.SITE_URL];
  for (const raw of candidates) {
    const origin = parseValidOrigin(raw, { forceHttpsForNonLocal: true });
    if (origin) return origin;
  }
  return null;
}

function extractHostOrigin(rawProto, rawHost) {
  const host = String(rawHost || '').split(',')[0].trim();
  if (!host || /[\s\\/@]/.test(host)) return null;
  const protoRaw = String(rawProto || '').split(',')[0].trim().toLowerCase();
  const hostnameOnly = host.startsWith('[') ? host.slice(0, host.indexOf(']') + 1) : host.split(':')[0];
  const defaultProto = isLocalhostHost(hostnameOnly) ? 'http' : 'https';
  const proto = protoRaw === 'https' || protoRaw === 'http' ? protoRaw : defaultProto;
  return parseValidOrigin(`${proto}://${host}`, { forceHttpsForNonLocal: true });
}

/**
 * Resolve the canonical public application origin for redirects (invitations, password reset, etc.).
 * Priority:
 *   1. Non-localhost APP_URL / PUBLIC_APP_URL / SITE_URL env var
 *   2. Non-localhost request origin (x-forwarded-host, origin, referer, host)
 *   3. Localhost origin ONLY when NOT in production (or when allowLocalhost is explicitly true)
 *   4. null (caller MUST fail loudly rather than emailing a broken http://localhost:3000 link)
 */
function resolveAppOrigin(req, options = {}) {
  const env = options.env || process.env;
  const isProd = options.isProduction !== undefined ? Boolean(options.isProduction) : isProductionRuntime(env);
  const allowLocalhost = options.allowLocalhost !== undefined ? Boolean(options.allowLocalhost) : !isProd;

  const configured = getConfiguredAppOrigin(env);
  if (configured && !isLocalhostOrigin(configured)) {
    return configured;
  }

  const headers = req?.headers || {};
  const requestCandidates = [
    extractHostOrigin(headers['x-forwarded-proto'] || req?.protocol, headers['x-forwarded-host']),
    parseValidOrigin(headers.origin, { forceHttpsForNonLocal: true }),
    parseValidOrigin(headers.referer, { forceHttpsForNonLocal: true }),
    extractHostOrigin(headers['x-forwarded-proto'] || req?.protocol, headers.host || (typeof req?.get === 'function' ? req.get('host') : '')),
  ].filter(Boolean);

  const publicCandidate = requestCandidates.find((origin) => !isLocalhostOrigin(origin));
  if (publicCandidate) return publicCandidate;

  if (allowLocalhost) {
    if (configured) return configured;
    if (requestCandidates.length > 0) return requestCandidates[0];
    const port = Number(env.PORT) || 3000;
    return `http://localhost:${port}`;
  }

  return null;
}

/**
 * Normalize an origin passed into invitation/email services.
 * Never silently falls back to http://localhost:3000 in production.
 */
function normalizeAppOrigin(rawOrigin, options = {}) {
  const env = options.env || process.env;
  const isProd = options.isProduction !== undefined ? Boolean(options.isProduction) : isProductionRuntime(env);
  const allowLocalhost = options.allowLocalhost !== undefined ? Boolean(options.allowLocalhost) : !isProd;

  const configured = getConfiguredAppOrigin(env);
  const parsedRaw = parseValidOrigin(rawOrigin, { forceHttpsForNonLocal: true });

  if (configured && !isLocalhostOrigin(configured)) {
    // Allow explicit non-localhost rawOrigin when it matches a valid request URL (e.g. Preview vs Published)
    if (parsedRaw && !isLocalhostOrigin(parsedRaw)) return parsedRaw;
    return configured;
  }

  if (parsedRaw && !isLocalhostOrigin(parsedRaw)) {
    return parsedRaw;
  }

  if (allowLocalhost) {
    if (parsedRaw) return parsedRaw;
    if (configured) return configured;
    const port = Number(env.PORT) || 3000;
    return `http://localhost:${port}`;
  }

  return null;
}

module.exports = {
  isLocalhostHost,
  isLocalhostOrigin,
  isProductionRuntime,
  getConfiguredAppOrigin,
  resolveAppOrigin,
  normalizeAppOrigin,
};
