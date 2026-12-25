-- =============================================================================
-- Kredily HRMS — OPTIONAL Migration (0006): Profile Sub-Sections & Self-Service RLS
-- =============================================================================
-- Status: NOT executed automatically. Review and run in Supabase SQL Editor ONLY
-- if you want to enable:
--   1. Basic employees updating their own DOB, personal email/phone, and addresses
--      inside public.employee_sensitive_details (without granting PAN/Aadhaar edits).
--   2. Persistent tables for Education, Family, Emergency Contacts, Documents,
--      and Employee Custom Field Values.
--   3. Write policy for payroll_payslips (for payroll_access admins).
--
-- Non-destructive: Uses IF NOT EXISTS and DROP POLICY IF EXISTS. No CRM, no audit logs.
-- =============================================================================

-- 1. Allow employees to insert/update their own row in employee_sensitive_details
--    (Existing emp_sensitive_select already allows self-select; HR/CEO keep full edit_profiles access.)
DROP POLICY IF EXISTS emp_sensitive_self_insert ON public.employee_sensitive_details;
CREATE POLICY emp_sensitive_self_insert ON public.employee_sensitive_details
  FOR INSERT TO authenticated
  WITH CHECK (
    company_id = public.current_employee_company_id()
    AND employee_id = public.current_employee_id()
  );

DROP POLICY IF EXISTS emp_sensitive_self_update ON public.employee_sensitive_details;
CREATE POLICY emp_sensitive_self_update ON public.employee_sensitive_details
  FOR UPDATE TO authenticated
  USING (
    company_id = public.current_employee_company_id()
    AND employee_id = public.current_employee_id()
  )
  WITH CHECK (
    company_id = public.current_employee_company_id()
    AND employee_id = public.current_employee_id()
  );

-- 2. Payroll payslips write policy for payroll_access roles
DROP POLICY IF EXISTS payroll_payslips_write ON public.payroll_payslips;
CREATE POLICY payroll_payslips_write ON public.payroll_payslips
  FOR ALL TO authenticated
  USING (company_id = public.current_employee_company_id() AND public.has_capability('payroll_access'))
  WITH CHECK (company_id = public.current_employee_company_id() AND public.has_capability('payroll_access'));

-- 3. Employee Education
CREATE TABLE IF NOT EXISTS public.employee_education (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  company_id UUID NOT NULL REFERENCES public.companies(id) ON DELETE CASCADE,
  employee_id UUID NOT NULL REFERENCES public.employees(id) ON DELETE CASCADE,
  qualification_type TEXT NOT NULL DEFAULT '',
  course_name TEXT NOT NULL DEFAULT '',
  course_type TEXT NOT NULL DEFAULT '',
  stream TEXT NOT NULL DEFAULT '',
  institute_name TEXT NOT NULL DEFAULT '',
  university_name TEXT NOT NULL DEFAULT '',
  start_date DATE,
  end_date DATE,
  score TEXT NOT NULL DEFAULT '',
  created_at TIMESTAMPTZ NOT NULL DEFAULT now(),
  updated_at TIMESTAMPTZ NOT NULL DEFAULT now()
);

-- 4. Employee Family Members
CREATE TABLE IF NOT EXISTS public.employee_family_members (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  company_id UUID NOT NULL REFERENCES public.companies(id) ON DELETE CASCADE,
  employee_id UUID NOT NULL REFERENCES public.employees(id) ON DELETE CASCADE,
  name TEXT NOT NULL,
  relationship TEXT NOT NULL DEFAULT '',
  date_of_birth DATE,
  is_dependent BOOLEAN NOT NULL DEFAULT FALSE,
  phone TEXT NOT NULL DEFAULT '',
  created_at TIMESTAMPTZ NOT NULL DEFAULT now(),
  updated_at TIMESTAMPTZ NOT NULL DEFAULT now()
);

-- 5. Employee Emergency Contacts
CREATE TABLE IF NOT EXISTS public.employee_emergency_contacts (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  company_id UUID NOT NULL REFERENCES public.companies(id) ON DELETE CASCADE,
  employee_id UUID NOT NULL REFERENCES public.employees(id) ON DELETE CASCADE,
  name TEXT NOT NULL,
  relationship TEXT NOT NULL DEFAULT '',
  phone_number TEXT NOT NULL,
  alt_phone_number TEXT NOT NULL DEFAULT '',
  address TEXT NOT NULL DEFAULT '',
  created_at TIMESTAMPTZ NOT NULL DEFAULT now(),
  updated_at TIMESTAMPTZ NOT NULL DEFAULT now()
);

-- 6. Employee Documents metadata (files stored privately in Supabase Storage)
CREATE TABLE IF NOT EXISTS public.employee_documents (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  company_id UUID NOT NULL REFERENCES public.companies(id) ON DELETE CASCADE,
  employee_id UUID NOT NULL REFERENCES public.employees(id) ON DELETE CASCADE,
  document_type TEXT NOT NULL DEFAULT 'general',
  title TEXT NOT NULL,
  storage_path TEXT,
  is_verified BOOLEAN NOT NULL DEFAULT FALSE,
  verified_by_id UUID REFERENCES public.employees(id) ON DELETE SET NULL,
  verified_at TIMESTAMPTZ,
  created_at TIMESTAMPTZ NOT NULL DEFAULT now(),
  updated_at TIMESTAMPTZ NOT NULL DEFAULT now()
);

-- 7. Employee Custom Field Values (references public.company_custom_fields from 0005)
CREATE TABLE IF NOT EXISTS public.employee_custom_field_values (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  company_id UUID NOT NULL REFERENCES public.companies(id) ON DELETE CASCADE,
  employee_id UUID NOT NULL REFERENCES public.employees(id) ON DELETE CASCADE,
  field_id UUID NOT NULL REFERENCES public.company_custom_fields(id) ON DELETE CASCADE,
  value_text TEXT,
  updated_at TIMESTAMPTZ NOT NULL DEFAULT now(),
  UNIQUE (employee_id, field_id)
);

-- Enable RLS + self-or-admin policies on the 5 new tables
DO $$
DECLARE
  t TEXT;
BEGIN
  FOREACH t IN ARRAY ARRAY[
    'employee_education',
    'employee_family_members',
    'employee_emergency_contacts',
    'employee_documents',
    'employee_custom_field_values'
  ] LOOP
    EXECUTE format('ALTER TABLE public.%I ENABLE ROW LEVEL SECURITY', t);
    EXECUTE format('DROP POLICY IF EXISTS %I_select ON public.%I', t, t);
    EXECUTE format(
      'CREATE POLICY %I_select ON public.%I FOR SELECT TO authenticated USING (company_id = public.current_employee_company_id() AND (employee_id = public.current_employee_id() OR public.has_capability(''view_sensitive_info'') OR public.has_capability(''edit_profiles'')))',
      t, t
    );
    EXECUTE format('DROP POLICY IF EXISTS %I_write ON public.%I', t, t);
    EXECUTE format(
      'CREATE POLICY %I_write ON public.%I FOR ALL TO authenticated USING (company_id = public.current_employee_company_id() AND (employee_id = public.current_employee_id() OR public.has_capability(''edit_profiles''))) WITH CHECK (company_id = public.current_employee_company_id() AND (employee_id = public.current_employee_id() OR public.has_capability(''edit_profiles'')))',
      t, t
    );
  END LOOP;
END $$;
