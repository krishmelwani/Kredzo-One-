-- =============================================================================
-- Kredily HRMS — Profile Photos Storage Bucket & Columns Migration (0003)
-- =============================================================================
-- Scope: Fixes existing POST /kapi/v1/me/upload-photo/ endpoint using Supabase Storage.
-- Bucket: private `profile-photos` bucket (never public; accessed via signed URLs).
-- Path convention: {company_id}/{employee_id}/profile-photo.{ext}
-- No Base64 stored in PostgreSQL; only the storage object path is stored on employees.
-- =============================================================================

-- Reuse existing profile-picture field name (`employee_logo`) expected by the SPA.
ALTER TABLE public.employees
  ADD COLUMN IF NOT EXISTS employee_logo TEXT,
  ADD COLUMN IF NOT EXISTS employee_logo_type TEXT NOT NULL DEFAULT 'square'
    CHECK (employee_logo_type IN ('square', 'rect'));

-- Create private `profile-photos` bucket only if it does not already exist.
INSERT INTO storage.buckets (id, name, public, file_size_limit, allowed_mime_types)
VALUES (
  'profile-photos',
  'profile-photos',
  FALSE,
  2097152, -- 2 MB ceiling (frontend enforces < 1 MB on original selection)
  ARRAY['image/png', 'image/jpeg', 'image/webp']
)
ON CONFLICT (id) DO NOTHING;

-- Helper: verify storage object path belongs to the caller's company.
-- Path layout: {company_id}/{employee_id}/profile-photo.(png|jpg|webp)
CREATE OR REPLACE FUNCTION public.storage_object_company_id(object_name TEXT)
RETURNS UUID
LANGUAGE sql
IMMUTABLE
AS $$
  SELECT CASE
    WHEN split_part(object_name, '/', 1) ~* '^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$'
    THEN split_part(object_name, '/', 1)::uuid
    ELSE NULL
  END;
$$;

CREATE OR REPLACE FUNCTION public.storage_object_employee_id(object_name TEXT)
RETURNS UUID
LANGUAGE sql
IMMUTABLE
AS $$
  SELECT CASE
    WHEN split_part(object_name, '/', 2) ~* '^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$'
    THEN split_part(object_name, '/', 2)::uuid
    ELSE NULL
  END;
$$;

-- ---------- Storage RLS Policies (bucket_id = 'profile-photos') ----------
DROP POLICY IF EXISTS profile_photos_select ON storage.objects;
CREATE POLICY profile_photos_select ON storage.objects
  FOR SELECT TO authenticated
  USING (
    bucket_id = 'profile-photos'
    AND public.storage_object_company_id(name) = public.current_employee_company_id()
    AND (
      public.storage_object_employee_id(name) = public.current_employee_id()
      OR public.is_direct_report(public.storage_object_employee_id(name))
      OR public.has_capability('view_all_profiles')
      OR public.has_capability('salary_bank_details')
      OR public.current_employee_is_manager()
    )
  );

DROP POLICY IF EXISTS profile_photos_insert ON storage.objects;
CREATE POLICY profile_photos_insert ON storage.objects
  FOR INSERT TO authenticated
  WITH CHECK (
    bucket_id = 'profile-photos'
    AND public.storage_object_company_id(name) = public.current_employee_company_id()
    AND (
      public.storage_object_employee_id(name) = public.current_employee_id()
      OR public.has_capability('edit_profiles')
    )
  );

DROP POLICY IF EXISTS profile_photos_update ON storage.objects;
CREATE POLICY profile_photos_update ON storage.objects
  FOR UPDATE TO authenticated
  USING (
    bucket_id = 'profile-photos'
    AND public.storage_object_company_id(name) = public.current_employee_company_id()
    AND (
      public.storage_object_employee_id(name) = public.current_employee_id()
      OR public.has_capability('edit_profiles')
    )
  )
  WITH CHECK (
    bucket_id = 'profile-photos'
    AND public.storage_object_company_id(name) = public.current_employee_company_id()
    AND (
      public.storage_object_employee_id(name) = public.current_employee_id()
      OR public.has_capability('edit_profiles')
    )
  );

DROP POLICY IF EXISTS profile_photos_delete ON storage.objects;
CREATE POLICY profile_photos_delete ON storage.objects
  FOR DELETE TO authenticated
  USING (
    bucket_id = 'profile-photos'
    AND public.storage_object_company_id(name) = public.current_employee_company_id()
    AND (
      public.storage_object_employee_id(name) = public.current_employee_id()
      OR public.has_capability('edit_profiles')
    )
  );

-- Allow employees to update ONLY their own employee_logo & employee_logo_type
-- (already permitted by employees_update + trg_employees_role_guard; no extra table needed).
