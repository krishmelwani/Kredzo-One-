-- =============================================================================
-- Kredily HRMS — Company Profile & Settings Persistence Migration (0005)
-- =============================================================================
-- Scope: Backs existing Company Profile & Settings write endpoints so they save
-- permanently to Supabase PostgreSQL with strict company isolation and RLS:
--   - PUT  /kapi/v1/company/profile/overview/
--   - PUT  /kapi/v1/company/profile/domain/
--   - GET/POST/PUT/DELETE /kapi/v1/company/profile/addresses/
--   - GET/POST/PUT/DELETE /kapi/v1/company/profile/departments/ (reuses public.departments)
--   - GET/POST/PUT/DELETE /kapi/v1/company/profile/designations/ (reuses public.designations)
--   - GET/POST/PUT/DELETE /kapi/v1/company/profile/grades/ (+ PUT /grades/enabled/)
--   - GET/POST/PUT/DELETE /kapi/v1/company/profile/announcements/
--   - GET/POST/PUT/DELETE /kapi/v1/company/profile/custom-fields/
--   - GET/POST/PUT/DELETE /kapi/v1/company/profile/bank-account/ (restricted capability)
--   - PUT  /kapi/v1/company/settings/(localization|modules|controls)/
--
-- NO CRM tables and NO generic audit-log tables.
-- =============================================================================

-- Extend existing public.companies with fields edited by Company Profile -> Overview
ALTER TABLE public.companies
  ADD COLUMN IF NOT EXISTS brand_name TEXT,
  ADD COLUMN IF NOT EXISTS official_email TEXT,
  ADD COLUMN IF NOT EXISTS official_contact TEXT,
  ADD COLUMN IF NOT EXISTS industry_type_label TEXT,
  ADD COLUMN IF NOT EXISTS social_linkedin TEXT,
  ADD COLUMN IF NOT EXISTS social_facebook TEXT,
  ADD COLUMN IF NOT EXISTS social_twitter TEXT,
  ADD COLUMN IF NOT EXISTS grades_enabled BOOLEAN NOT NULL DEFAULT FALSE;

-- Reuse existing public.departments and add optional head link
ALTER TABLE public.departments
  ADD COLUMN IF NOT EXISTS head_employee_id UUID REFERENCES public.employees(id) ON DELETE SET NULL;

-- 1. Registered / Corporate / Branch Office Addresses
CREATE TABLE IF NOT EXISTS public.company_addresses (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  company_id UUID NOT NULL REFERENCES public.companies(id) ON DELETE CASCADE,
  title TEXT NOT NULL,
  address_line_1 TEXT NOT NULL,
  address_line_2 TEXT NOT NULL DEFAULT '',
  city TEXT NOT NULL,
  state TEXT NOT NULL,
  country TEXT NOT NULL DEFAULT 'India',
  pin TEXT NOT NULL,
  is_reg_office BOOLEAN NOT NULL DEFAULT FALSE,
  is_corp_office BOOLEAN NOT NULL DEFAULT FALSE,
  is_branch BOOLEAN NOT NULL DEFAULT FALSE,
  created_at TIMESTAMPTZ NOT NULL DEFAULT now(),
  updated_at TIMESTAMPTZ NOT NULL DEFAULT now()
);

CREATE INDEX IF NOT EXISTS idx_company_addresses_company
  ON public.company_addresses (company_id);

-- 2. Organization Grades
CREATE TABLE IF NOT EXISTS public.company_grades (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  company_id UUID NOT NULL REFERENCES public.companies(id) ON DELETE CASCADE,
  name TEXT NOT NULL,
  description TEXT NOT NULL DEFAULT '',
  created_at TIMESTAMPTZ NOT NULL DEFAULT now(),
  updated_at TIMESTAMPTZ NOT NULL DEFAULT now(),
  UNIQUE (company_id, name)
);

-- 3. Company Announcements
CREATE TABLE IF NOT EXISTS public.company_announcements (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  company_id UUID NOT NULL REFERENCES public.companies(id) ON DELETE CASCADE,
  message TEXT NOT NULL,
  is_active BOOLEAN NOT NULL DEFAULT TRUE,
  created_by_id UUID REFERENCES public.employees(id) ON DELETE SET NULL,
  created_at TIMESTAMPTZ NOT NULL DEFAULT now(),
  updated_at TIMESTAMPTZ NOT NULL DEFAULT now()
);

-- 4. Custom Fields for Employee Directory
CREATE TABLE IF NOT EXISTS public.company_custom_fields (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  company_id UUID NOT NULL REFERENCES public.companies(id) ON DELETE CASCADE,
  label TEXT NOT NULL,
  field_type TEXT NOT NULL DEFAULT 'text',
  section TEXT NOT NULL DEFAULT 'personal',
  required BOOLEAN NOT NULL DEFAULT FALSE,
  options JSONB NOT NULL DEFAULT '[]'::jsonb,
  created_at TIMESTAMPTZ NOT NULL DEFAULT now(),
  updated_at TIMESTAMPTZ NOT NULL DEFAULT now(),
  UNIQUE (company_id, label)
);

-- 5. Company Bank Accounts (strictly restricted to salary_bank_details / create_manage_admins)
CREATE TABLE IF NOT EXISTS public.company_bank_accounts (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  company_id UUID NOT NULL REFERENCES public.companies(id) ON DELETE CASCADE,
  account_holder_name TEXT NOT NULL,
  bank_name TEXT NOT NULL,
  account_number TEXT NOT NULL,
  ifsc_code TEXT NOT NULL,
  branch TEXT NOT NULL DEFAULT '',
  account_type TEXT NOT NULL DEFAULT 'current',
  is_primary BOOLEAN NOT NULL DEFAULT FALSE,
  created_at TIMESTAMPTZ NOT NULL DEFAULT now(),
  updated_at TIMESTAMPTZ NOT NULL DEFAULT now()
);

-- 6. Company Settings (localization, enabled modules, access controls)
CREATE TABLE IF NOT EXISTS public.company_settings (
  company_id UUID PRIMARY KEY REFERENCES public.companies(id) ON DELETE CASCADE,
  localization JSONB NOT NULL DEFAULT '{}'::jsonb,
  modules JSONB NOT NULL DEFAULT '{}'::jsonb,
  controls JSONB NOT NULL DEFAULT '{}'::jsonb,
  updated_at TIMESTAMPTZ NOT NULL DEFAULT now()
);

-- ---------- Enable RLS ----------
ALTER TABLE public.company_addresses ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.company_grades ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.company_announcements ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.company_custom_fields ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.company_bank_accounts ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.company_settings ENABLE ROW LEVEL SECURITY;

-- Addresses: same-company read; write restricted to edit_profiles or create_manage_admins
DROP POLICY IF EXISTS company_addresses_select ON public.company_addresses;
CREATE POLICY company_addresses_select ON public.company_addresses
  FOR SELECT TO authenticated
  USING (company_id = public.current_employee_company_id());

DROP POLICY IF EXISTS company_addresses_write ON public.company_addresses;
CREATE POLICY company_addresses_write ON public.company_addresses
  FOR ALL TO authenticated
  USING (
    company_id = public.current_employee_company_id()
    AND (public.has_capability('edit_profiles') OR public.has_capability('create_manage_admins'))
  )
  WITH CHECK (
    company_id = public.current_employee_company_id()
    AND (public.has_capability('edit_profiles') OR public.has_capability('create_manage_admins'))
  );

-- Grades
DROP POLICY IF EXISTS company_grades_select ON public.company_grades;
CREATE POLICY company_grades_select ON public.company_grades
  FOR SELECT TO authenticated
  USING (company_id = public.current_employee_company_id());

DROP POLICY IF EXISTS company_grades_write ON public.company_grades;
CREATE POLICY company_grades_write ON public.company_grades
  FOR ALL TO authenticated
  USING (
    company_id = public.current_employee_company_id()
    AND (public.has_capability('edit_profiles') OR public.has_capability('create_manage_admins'))
  )
  WITH CHECK (
    company_id = public.current_employee_company_id()
    AND (public.has_capability('edit_profiles') OR public.has_capability('create_manage_admins'))
  );

-- Announcements
DROP POLICY IF EXISTS company_announcements_select ON public.company_announcements;
CREATE POLICY company_announcements_select ON public.company_announcements
  FOR SELECT TO authenticated
  USING (company_id = public.current_employee_company_id());

DROP POLICY IF EXISTS company_announcements_write ON public.company_announcements;
CREATE POLICY company_announcements_write ON public.company_announcements
  FOR ALL TO authenticated
  USING (
    company_id = public.current_employee_company_id()
    AND (public.has_capability('edit_profiles') OR public.has_capability('create_manage_admins'))
  )
  WITH CHECK (
    company_id = public.current_employee_company_id()
    AND (public.has_capability('edit_profiles') OR public.has_capability('create_manage_admins'))
  );

-- Custom fields
DROP POLICY IF EXISTS company_custom_fields_select ON public.company_custom_fields;
CREATE POLICY company_custom_fields_select ON public.company_custom_fields
  FOR SELECT TO authenticated
  USING (company_id = public.current_employee_company_id());

DROP POLICY IF EXISTS company_custom_fields_write ON public.company_custom_fields;
CREATE POLICY company_custom_fields_write ON public.company_custom_fields
  FOR ALL TO authenticated
  USING (
    company_id = public.current_employee_company_id()
    AND (public.has_capability('edit_profiles') OR public.has_capability('create_manage_admins'))
  )
  WITH CHECK (
    company_id = public.current_employee_company_id()
    AND (public.has_capability('edit_profiles') OR public.has_capability('create_manage_admins'))
  );

-- Company bank accounts: strictly sensitive (salary_bank_details or create_manage_admins ONLY!)
DROP POLICY IF EXISTS company_bank_accounts_select ON public.company_bank_accounts;
CREATE POLICY company_bank_accounts_select ON public.company_bank_accounts
  FOR SELECT TO authenticated
  USING (
    company_id = public.current_employee_company_id()
    AND (public.has_capability('salary_bank_details') OR public.has_capability('create_manage_admins'))
  );

DROP POLICY IF EXISTS company_bank_accounts_write ON public.company_bank_accounts;
CREATE POLICY company_bank_accounts_write ON public.company_bank_accounts
  FOR ALL TO authenticated
  USING (
    company_id = public.current_employee_company_id()
    AND (public.has_capability('salary_bank_details') OR public.has_capability('create_manage_admins'))
  )
  WITH CHECK (
    company_id = public.current_employee_company_id()
    AND (public.has_capability('salary_bank_details') OR public.has_capability('create_manage_admins'))
  );

-- Company settings
DROP POLICY IF EXISTS company_settings_select ON public.company_settings;
CREATE POLICY company_settings_select ON public.company_settings
  FOR SELECT TO authenticated
  USING (company_id = public.current_employee_company_id());

DROP POLICY IF EXISTS company_settings_write ON public.company_settings;
CREATE POLICY company_settings_write ON public.company_settings
  FOR ALL TO authenticated
  USING (
    company_id = public.current_employee_company_id()
    AND public.has_capability('create_manage_admins')
  )
  WITH CHECK (
    company_id = public.current_employee_company_id()
    AND public.has_capability('create_manage_admins')
  );

-- Add to Realtime publication safely
DO $$
BEGIN
  IF EXISTS (SELECT 1 FROM pg_publication WHERE pubname = 'supabase_realtime') THEN
    BEGIN ALTER PUBLICATION supabase_realtime ADD TABLE public.company_addresses; EXCEPTION WHEN duplicate_object THEN NULL; END;
    BEGIN ALTER PUBLICATION supabase_realtime ADD TABLE public.company_announcements; EXCEPTION WHEN duplicate_object THEN NULL; END;
    BEGIN ALTER PUBLICATION supabase_realtime ADD TABLE public.company_grades; EXCEPTION WHEN duplicate_object THEN NULL; END;
    BEGIN ALTER PUBLICATION supabase_realtime ADD TABLE public.company_custom_fields; EXCEPTION WHEN duplicate_object THEN NULL; END;
    BEGIN ALTER PUBLICATION supabase_realtime ADD TABLE public.departments; EXCEPTION WHEN duplicate_object THEN NULL; END;
    BEGIN ALTER PUBLICATION supabase_realtime ADD TABLE public.designations; EXCEPTION WHEN duplicate_object THEN NULL; END;
  END IF;
END $$;
