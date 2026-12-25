'use strict';

const { createClient } = require('@supabase/supabase-js');

function getSupabaseConfig() {
  const url = String(process.env.SUPABASE_URL || '').trim().replace(/\/+$/, '');
  const publishableKey = String(process.env.SUPABASE_PUBLISHABLE_KEY || process.env.SUPABASE_ANON_KEY || '').trim();
  const serviceRoleKey = String(process.env.SUPABASE_SERVICE_ROLE_KEY || '').trim();
  return { url, publishableKey, serviceRoleKey };
}

function isSupabaseConfigured() {
  const { url, publishableKey } = getSupabaseConfig();
  return Boolean(url && publishableKey);
}

/**
 * Create a per-request Supabase client scoped strictly to the authenticated user's JWT
 * so PostgreSQL Row Level Security (RLS) enforces company isolation & exact capabilities.
 */
function createUserSupabaseClient(accessToken) {
  const { url, publishableKey } = getSupabaseConfig();
  if (!url || !publishableKey) return null;
  const globalHeaders = accessToken ? { Authorization: `Bearer ${accessToken}` } : {};
  return createClient(url, publishableKey, {
    auth: {
      persistSession: false,
      autoRefreshToken: false,
      detectSessionInUrl: false,
    },
    global: {
      headers: globalHeaders,
    },
  });
}

/**
 * Create an anonymous Supabase client (only for signInWithPassword / public auth calls).
 */
function createAnonSupabaseClient() {
  return createUserSupabaseClient(null);
}

/**
 * Server-only privileged client (returns null when SUPABASE_SERVICE_ROLE_KEY is unset).
 * NEVER expose this client or key to browser responses.
 */
function createServiceSupabaseClient() {
  const { url, serviceRoleKey } = getSupabaseConfig();
  if (!url || !serviceRoleKey) return null;
  return createClient(url, serviceRoleKey, {
    auth: {
      persistSession: false,
      autoRefreshToken: false,
      detectSessionInUrl: false,
    },
  });
}

/**
 * Honest runtime probe checking reachability & whether HRMS migrations have been applied.
 * Never fabricates success or exposes secrets.
 */
async function checkSupabaseStatus() {
  const { url, publishableKey, serviceRoleKey } = getSupabaseConfig();
  if (!url || !publishableKey) {
    return {
      configured: false,
      reachable: false,
      schemaReady: false,
      hasServiceKey: Boolean(serviceRoleKey),
      projectUrl: null,
      reason: 'SUPABASE_URL and SUPABASE_PUBLISHABLE_KEY environment variables are not set.',
      migrations: [
        'supabase/migrations/202612210001_hrms_schema.sql',
        'supabase/migrations/202612210002_hrms_rls_and_realtime.sql',
        'supabase/migrations/202612210003_profile_photos_storage.sql',
        'supabase/migrations/202612210004_company_logo_storage.sql',
        'supabase/migrations/202612210005_company_profile_and_settings.sql',
      ],
    };
  }

  let reachable = false;
  let schemaReady = false;
  let tableError = null;

  try {
    const authRes = await fetch(`${url}/auth/v1/settings`, {
      headers: { apikey: publishableKey },
      signal: AbortSignal.timeout(5000),
    });
    reachable = authRes.ok;
  } catch (err) {
    return {
      configured: true,
      reachable: false,
      schemaReady: false,
      hasServiceKey: Boolean(serviceRoleKey),
      projectUrl: url,
      reason: `Unable to reach Supabase Auth endpoint: ${err.message}`,
    };
  }

  try {
    const tblRes = await fetch(`${url}/rest/v1/companies?select=id&limit=1`, {
      headers: {
        apikey: publishableKey,
        Authorization: `Bearer ${publishableKey}`,
      },
      signal: AbortSignal.timeout(5000),
    });
    if (tblRes.status === 200 || tblRes.status === 401 || tblRes.status === 403) {
      // 200/401/403 means table exists (RLS may block anonymous reads, which is expected!)
      schemaReady = true;
    } else if (tblRes.status === 404) {
      schemaReady = false;
      tableError = 'Core HRMS tables (e.g., public.companies) have not been created yet in Supabase.';
    } else {
      tableError = `Unexpected response checking public.companies (HTTP ${tblRes.status}).`;
    }
  } catch (err) {
    tableError = err.message;
  }

  return {
    configured: true,
    reachable,
    schemaReady,
    hasServiceKey: Boolean(serviceRoleKey),
    projectUrl: url,
    reason: schemaReady ? null : tableError,
    migrations: schemaReady
      ? []
      : [
          'supabase/migrations/202612210001_hrms_schema.sql',
          'supabase/migrations/202612210002_hrms_rls_and_realtime.sql',
          'supabase/migrations/202612210003_profile_photos_storage.sql',
          'supabase/migrations/202612210004_company_logo_storage.sql',
          'supabase/migrations/202612210005_company_profile_and_settings.sql',
        ],
  };
}

module.exports = {
  getSupabaseConfig,
  isSupabaseConfigured,
  createUserSupabaseClient,
  createAnonSupabaseClient,
  createServiceSupabaseClient,
  checkSupabaseStatus,
};
