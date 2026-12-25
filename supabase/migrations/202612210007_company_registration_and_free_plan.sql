-- =============================================================================
-- Kredily HRMS — Company Registration & Automatic Free Forever Plan (0007)
-- =============================================================================
-- Non-destructive, additive migration.
-- Provides:
--   1. Registration metadata columns on public.companies (team_size, country_code,
--      phone_verified DEFAULT FALSE for temporary OTP skip, plan_key).
--   2. public.company_subscriptions (independent Free Forever / future plans
--      per company, RLS read-only to company members — no client self-upgrade!).
--   3. Atomic SECURITY DEFINER RPC public.register_company_and_ceo(...) that
--      creates the company, CEO employee record, Free Forever subscription, and
--      company_settings row inside ONE transaction (zero orphaned records!).
--
-- NO CRM tables and NO audit-log tables.
-- =============================================================================

-- 1. Extend public.companies safely
ALTER TABLE public.companies
  ADD COLUMN IF NOT EXISTS team_size TEXT,
  ADD COLUMN IF NOT EXISTS country_code TEXT NOT NULL DEFAULT '+91',
  ADD COLUMN IF NOT EXISTS phone_verified BOOLEAN NOT NULL DEFAULT FALSE,
  ADD COLUMN IF NOT EXISTS plan_key TEXT NOT NULL DEFAULT 'free_forever';

-- 2. Per-company subscription table (server/RPC managed)
CREATE TABLE IF NOT EXISTS public.company_subscriptions (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  company_id UUID NOT NULL UNIQUE REFERENCES public.companies(id) ON DELETE CASCADE,
  plan_key TEXT NOT NULL DEFAULT 'free_forever',
  plan_name TEXT NOT NULL DEFAULT 'Free Forever',
  price_monthly NUMERIC(12,2) NOT NULL DEFAULT 0 CHECK (price_monthly >= 0),
  currency TEXT NOT NULL DEFAULT 'INR',
  status TEXT NOT NULL DEFAULT 'active' CHECK (status IN ('active', 'trial', 'grace', 'expired', 'cancelled')),
  is_free_forever BOOLEAN NOT NULL DEFAULT TRUE,
  starts_on TIMESTAMPTZ NOT NULL DEFAULT now(),
  ends_on TIMESTAMPTZ NULL, -- NULL = no expiry (Free Forever)
  enabled_features JSONB NOT NULL DEFAULT '["core_hrms_payroll_attendance_leave","statutory_pf_esi_pt_tds","employee_self_service_mobile","web_mobile_clock_in"]'::jsonb,
  created_at TIMESTAMPTZ NOT NULL DEFAULT now(),
  updated_at TIMESTAMPTZ NOT NULL DEFAULT now()
);

CREATE INDEX IF NOT EXISTS idx_company_subscriptions_company
  ON public.company_subscriptions (company_id);

ALTER TABLE public.company_subscriptions ENABLE ROW LEVEL SECURITY;

-- Company members can read ONLY their own company's subscription.
-- Clients CANNOT insert/update/delete subscriptions directly (prevents self-upgrades).
DROP POLICY IF EXISTS company_subscriptions_select ON public.company_subscriptions;
CREATE POLICY company_subscriptions_select ON public.company_subscriptions
  FOR SELECT TO authenticated
  USING (company_id = public.current_employee_company_id());

-- Backfill existing companies to Free Forever only if they do not have a subscription row yet
INSERT INTO public.company_subscriptions (
  company_id, plan_key, plan_name, price_monthly, currency, status, is_free_forever, ends_on, enabled_features
)
SELECT
  c.id,
  'free_forever',
  'Free Forever',
  0,
  COALESCE(c.currency, 'INR'),
  'active',
  TRUE,
  NULL,
  '["core_hrms_payroll_attendance_leave","statutory_pf_esi_pt_tds","employee_self_service_mobile","web_mobile_clock_in"]'::jsonb
FROM public.companies c
WHERE NOT EXISTS (
  SELECT 1 FROM public.company_subscriptions s WHERE s.company_id = c.id
);

-- 3. Atomic self-serve registration RPC (creates Company + CEO + Free Forever Plan in 1 transaction)
CREATE OR REPLACE FUNCTION public.register_company_and_ceo(
  p_first_name   TEXT,
  p_last_name    TEXT,
  p_email        TEXT,
  p_country_code TEXT,
  p_phone        TEXT,
  p_team_size    TEXT,
  p_company_name TEXT DEFAULT NULL
)
RETURNS JSONB
LANGUAGE plpgsql
SECURITY DEFINER
SET search_path = public
AS $$
DECLARE
  v_auth_uid      UUID := auth.uid();
  v_auth_email    TEXT;
  v_first_name    TEXT := btrim(COALESCE(p_first_name, ''));
  v_last_name     TEXT := btrim(COALESCE(p_last_name, ''));
  v_email         TEXT := lower(btrim(COALESCE(p_email, '')));
  v_country_code  TEXT := btrim(COALESCE(p_country_code, '+91'));
  v_phone         TEXT := regexp_replace(COALESCE(p_phone, ''), '[^0-9]', '', 'g');
  v_team_size     TEXT := btrim(COALESCE(p_team_size, ''));
  v_company_name  TEXT;
  v_company_id    UUID;
  v_employee_id   UUID;
  v_sub_id        UUID;
BEGIN
  IF v_auth_uid IS NULL THEN
    RAISE EXCEPTION 'Authentication required to register a company.' USING ERRCODE = '42501';
  END IF;

  -- Prevent duplicate registration for the same Auth user
  IF EXISTS (SELECT 1 FROM public.employees WHERE auth_user_id = v_auth_uid) THEN
    RAISE EXCEPTION 'ACCOUNT_ALREADY_REGISTERED' USING ERRCODE = '23505';
  END IF;

  -- Verify supplied email matches authenticated Auth user email
  SELECT lower(email) INTO v_auth_email FROM auth.users WHERE id = v_auth_uid;
  IF v_auth_email IS NULL OR v_auth_email <> v_email THEN
    RAISE EXCEPTION 'Registered email must match authenticated user email.' USING ERRCODE = '42501';
  END IF;

  IF v_first_name = '' OR v_last_name = '' THEN
    RAISE EXCEPTION 'First name and last name are required.' USING ERRCODE = '22023';
  END IF;

  IF length(v_phone) < 7 OR length(v_phone) > 15 THEN
    RAISE EXCEPTION 'A valid mobile number (7–15 digits) is required.' USING ERRCODE = '22023';
  END IF;

  IF v_team_size NOT IN ('1-10', '11-20', '21-50', '51-100', '101-200', '201-500', '500+') THEN
    RAISE EXCEPTION 'Please select a valid team size.' USING ERRCODE = '22023';
  END IF;

  v_company_name := NULLIF(btrim(COALESCE(p_company_name, '')), '');
  IF v_company_name IS NULL THEN
    v_company_name := v_first_name || ' ' || v_last_name || '''s Company';
  END IF;

  -- 1. Create Company (phone_verified intentionally FALSE until OTP is enabled)
  INSERT INTO public.companies (
    name,
    official_email,
    official_contact,
    country_code,
    team_size,
    phone_verified,
    plan_key
  )
  VALUES (
    v_company_name,
    v_email,
    v_country_code || ' ' || v_phone,
    v_country_code,
    v_team_size,
    FALSE,
    'free_forever'
  )
  RETURNING id INTO v_company_id;

  -- 2. Create CEO Employee linked to Auth user & new Company
  INSERT INTO public.employees (
    company_id,
    auth_user_id,
    employee_number,
    first_name,
    last_name,
    official_email,
    phone,
    employment_status,
    employment_type,
    admin_role,
    is_manager
  )
  VALUES (
    v_company_id,
    v_auth_uid,
    'EMP-001',
    v_first_name,
    v_last_name,
    v_email,
    v_country_code || ' ' || v_phone,
    'active',
    'full_time',
    'ceo',
    TRUE
  )
  RETURNING id INTO v_employee_id;

  -- 3. Automatically activate Free Forever plan (₹0/month, no expiry, exact 4 feature groups)
  INSERT INTO public.company_subscriptions (
    company_id,
    plan_key,
    plan_name,
    price_monthly,
    currency,
    status,
    is_free_forever,
    starts_on,
    ends_on,
    enabled_features
  )
  VALUES (
    v_company_id,
    'free_forever',
    'Free Forever',
    0,
    'INR',
    'active',
    TRUE,
    now(),
    NULL,
    '["core_hrms_payroll_attendance_leave","statutory_pf_esi_pt_tds","employee_self_service_mobile","web_mobile_clock_in"]'::jsonb
  )
  RETURNING id INTO v_sub_id;

  -- 4. Initialize empty company_settings row (if table exists from migration 0005)
  IF EXISTS (
    SELECT 1 FROM information_schema.tables
    WHERE table_schema = 'public' AND table_name = 'company_settings'
  ) THEN
    INSERT INTO public.company_settings (company_id)
    VALUES (v_company_id)
    ON CONFLICT (company_id) DO NOTHING;
  END IF;

  RETURN jsonb_build_object(
    'company_id', v_company_id,
    'employee_id', v_employee_id,
    'subscription_id', v_sub_id,
    'plan_key', 'free_forever',
    'plan_name', 'Free Forever',
    'price_monthly', 0,
    'status', 'active',
    'is_free_forever', TRUE,
    'phone_verified', FALSE
  );
END;
$$;

REVOKE ALL ON FUNCTION public.register_company_and_ceo(TEXT, TEXT, TEXT, TEXT, TEXT, TEXT, TEXT) FROM PUBLIC;
GRANT EXECUTE ON FUNCTION public.register_company_and_ceo(TEXT, TEXT, TEXT, TEXT, TEXT, TEXT, TEXT) TO authenticated;
