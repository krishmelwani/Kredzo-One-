-- =============================================================================
-- Kredily HRMS — Company Logo Storage & RLS Migration (0004)
-- =============================================================================
-- Scope: Implements existing Company Profile logo upload endpoint:
--   POST /kapi/v1/company/profile/upload-logo/
-- Distinct from employee profile pictures (POST /kapi/v1/me/upload-photo/).
-- Bucket: reuses private `profile-photos` bucket (never public; signed URLs).
-- Path convention: {company_id}/company-logo/logo.{png|jpg|webp}
-- No Base64 stored in PostgreSQL; only the storage object path is stored.
-- =============================================================================

ALTER TABLE public.companies
  ADD COLUMN IF NOT EXISTS logo TEXT,
  ADD COLUMN IF NOT EXISTS logo_type TEXT NOT NULL DEFAULT 'square'
    CHECK (logo_type IN ('square', 'rect'));

-- Allow authorized company admins (create_manage_admins or edit_profiles) to update own company row.
DROP POLICY IF EXISTS companies_update ON public.companies;
CREATE POLICY companies_update ON public.companies
  FOR UPDATE TO authenticated
  USING (
    id = public.current_employee_company_id()
    AND (
      public.has_capability('create_manage_admins')
      OR public.has_capability('edit_profiles')
    )
  )
  WITH CHECK (
    id = public.current_employee_company_id()
    AND (
      public.has_capability('create_manage_admins')
      OR public.has_capability('edit_profiles')
    )
  );

-- ---------- Storage RLS Policies for company logo objects ----------
-- Path layout: {company_id}/company-logo/logo.(png|jpg|webp)
DROP POLICY IF EXISTS company_logo_select ON storage.objects;
CREATE POLICY company_logo_select ON storage.objects
  FOR SELECT TO authenticated
  USING (
    bucket_id = 'profile-photos'
    AND public.storage_object_company_id(name) = public.current_employee_company_id()
    AND split_part(name, '/', 2) = 'company-logo'
  );

DROP POLICY IF EXISTS company_logo_insert ON storage.objects;
CREATE POLICY company_logo_insert ON storage.objects
  FOR INSERT TO authenticated
  WITH CHECK (
    bucket_id = 'profile-photos'
    AND public.storage_object_company_id(name) = public.current_employee_company_id()
    AND split_part(name, '/', 2) = 'company-logo'
    AND (
      public.has_capability('create_manage_admins')
      OR public.has_capability('edit_profiles')
    )
  );

DROP POLICY IF EXISTS company_logo_update ON storage.objects;
CREATE POLICY company_logo_update ON storage.objects
  FOR UPDATE TO authenticated
  USING (
    bucket_id = 'profile-photos'
    AND public.storage_object_company_id(name) = public.current_employee_company_id()
    AND split_part(name, '/', 2) = 'company-logo'
    AND (
      public.has_capability('create_manage_admins')
      OR public.has_capability('edit_profiles')
    )
  )
  WITH CHECK (
    bucket_id = 'profile-photos'
    AND public.storage_object_company_id(name) = public.current_employee_company_id()
    AND split_part(name, '/', 2) = 'company-logo'
    AND (
      public.has_capability('create_manage_admins')
      OR public.has_capability('edit_profiles')
    )
  );

DROP POLICY IF EXISTS company_logo_delete ON storage.objects;
CREATE POLICY company_logo_delete ON storage.objects
  FOR DELETE TO authenticated
  USING (
    bucket_id = 'profile-photos'
    AND public.storage_object_company_id(name) = public.current_employee_company_id()
    AND split_part(name, '/', 2) = 'company-logo'
    AND (
      public.has_capability('create_manage_admins')
      OR public.has_capability('edit_profiles')
    )
  );
