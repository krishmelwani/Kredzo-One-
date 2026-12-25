-- =============================================================================
-- KredFlow HRMS — Company Seat Limit & Transactional Permanent Deletion (0009)
-- =============================================================================
-- Non-destructive, additive migration.
--
-- Subscription & Seat Policy:
--   * Free Plan starts with EXACTLY 6 employee seats (default = 6).
--   * public.companies.team_size selected during registration is INFORMATIONAL ONLY
--     and NEVER increases or calculates max_employees.
--   * Only 'active' and 'prejoinee' employees consume seats.
--   * 'inactive' and 'exited' employees do NOT consume seats.
--   * Authenticated company users (CEO, HR Admin, HR Executive, Employees) CANNOT
--     directly modify public.companies.max_employees.
--   * Only trusted server-side / service_role billing or admin operations can update
--     max_employees for legitimate purchased seats or plan upgrades.
--
-- Provides:
--   1. public.companies.max_employees (DEFAULT 6, NOT NULL, CHECK >= 1).
--      Non-destructive backfill sets NULL rows to GREATEST(seated_count, 6) without
--      ever overwriting an existing purchased/configured limit or reading team_size.
--   2. public.guard_company_max_employees() trigger blocking authenticated client
--      changes to max_employees and forcing Free Plan inserts to 6 seats.
--   3. Updated public.register_company_and_ceo(...) explicitly assigning 6 seats
--      for every newly registered Free Forever company regardless of team_size.
--   4. Atomic row-locked trigger public.enforce_company_employee_limit() preventing
--      concurrent Add Person / Bulk Upload / Reactivation from exceeding max_employees.
--   5. Hardened 4-arg SECURITY DEFINER RPC public.permanently_delete_employees(...)
--      restricted strictly to service_role. Uses public.admin_role_type, cross-checks
--      actor auth_user_id, deletes ONLY inactive/exited employees belonging to the
--      verified company, and defensively collects Auth user IDs & Storage paths.
-- =============================================================================

-- 1. Real company seat limit column on existing public.companies table
ALTER TABLE public.companies
  ADD COLUMN IF NOT EXISTS max_employees INTEGER;

-- Non-destructive backfill for companies whose max_employees is still NULL.
-- NEVER overwrites an existing purchased/configured max_employees value.
-- NEVER derives seat limits from team_size.
UPDATE public.companies c
SET max_employees = GREATEST(
  COALESCE((
    SELECT COUNT(*)::INTEGER
    FROM public.employees e
    WHERE e.company_id = c.id
      AND e.employment_status IN ('active', 'prejoinee')
  ), 0),
  6
)
WHERE c.max_employees IS NULL;

-- Ensure future Free Plan companies default to exactly 6 seats
ALTER TABLE public.companies
  ALTER COLUMN max_employees SET DEFAULT 6,
  ALTER COLUMN max_employees SET NOT NULL;

DO $$
BEGIN
  IF NOT EXISTS (
    SELECT 1 FROM pg_constraint
    WHERE conname = 'companies_max_employees_positive'
      AND conrelid = 'public.companies'::regclass
  ) THEN
    ALTER TABLE public.companies
      ADD CONSTRAINT companies_max_employees_positive CHECK (max_employees >= 1);
  END IF;
END $$;

-- 2. Protect public.companies.max_employees against direct client manipulation
--    and guarantee non-service-role company inserts always start at 6 seats.
CREATE OR REPLACE FUNCTION public.guard_company_max_employees()
RETURNS TRIGGER
LANGUAGE plpgsql
SECURITY DEFINER
SET search_path = public
AS $$
DECLARE
  v_jwt_role TEXT := lower(COALESCE(current_setting('request.jwt.claim.role', true), ''));
  v_is_client_context BOOLEAN := (auth.uid() IS NOT NULL) OR (v_jwt_role IN ('anon', 'authenticated'));
BEGIN
  IF TG_OP = 'INSERT' THEN
    IF NEW.max_employees IS NULL OR v_is_client_context THEN
      NEW.max_employees := 6;
    END IF;
    RETURN NEW;
  END IF;

  -- UPDATE: preserve unrelated company profile/logo updates; block client edits to max_employees
  IF NEW.max_employees IS DISTINCT FROM OLD.max_employees AND v_is_client_context THEN
    RAISE EXCEPTION 'PERMISSION_DENIED: Company employee seat limit (max_employees) can only be updated by trusted billing or server administration.'
      USING ERRCODE = '42501';
  END IF;

  RETURN NEW;
END;
$$;

DROP TRIGGER IF EXISTS trg_guard_company_max_employees ON public.companies;
CREATE TRIGGER trg_guard_company_max_employees
  BEFORE INSERT OR UPDATE
  ON public.companies
  FOR EACH ROW
  EXECUTE FUNCTION public.guard_company_max_employees();

-- 3. Update register_company_and_ceo(...) so every new company explicitly starts on
--    Free Forever with max_employees = 6 (team_size is stored as informational metadata only).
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

  -- 1. Create Company on Free Forever plan with EXACTLY 6 seats
  --    (team_size is informational only and never increases max_employees)
  INSERT INTO public.companies (
    name,
    official_email,
    official_contact,
    country_code,
    team_size,
    phone_verified,
    plan_key,
    max_employees
  )
  VALUES (
    v_company_name,
    v_email,
    v_country_code || ' ' || v_phone,
    v_country_code,
    v_team_size,
    FALSE,
    'free_forever',
    6
  )
  RETURNING id INTO v_company_id;

  -- 2. Create CEO Employee linked to Auth user & new Company (uses 1 of 6 seats)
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
  IF to_regclass('public.company_subscriptions') IS NOT NULL THEN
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
  END IF;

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
    'phone_verified', FALSE,
    'max_employees', 6
  );
END;
$$;

REVOKE ALL ON FUNCTION public.register_company_and_ceo(TEXT, TEXT, TEXT, TEXT, TEXT, TEXT, TEXT) FROM PUBLIC;
GRANT EXECUTE ON FUNCTION public.register_company_and_ceo(TEXT, TEXT, TEXT, TEXT, TEXT, TEXT, TEXT) TO authenticated;

-- 4. Race-condition-proof seat enforcement trigger on public.employees
-- Locks the parent public.companies row FOR UPDATE so simultaneous Add Person,
-- Bulk Upload, and Reactivation requests serialize cleanly and can NEVER exceed max_employees.
-- Only 'active' and 'prejoinee' consume seats; 'inactive' and 'exited' do NOT.
CREATE OR REPLACE FUNCTION public.enforce_company_employee_limit()
RETURNS TRIGGER
LANGUAGE plpgsql
SECURITY DEFINER
SET search_path = public
AS $$
DECLARE
  v_limit        INTEGER;
  v_active_count INTEGER;
  v_was_seated   BOOLEAN := FALSE;
  v_is_seated    BOOLEAN := FALSE;
BEGIN
  v_is_seated := NEW.employment_status IN ('active', 'prejoinee');

  IF TG_OP = 'UPDATE' THEN
    v_was_seated := OLD.employment_status IN ('active', 'prejoinee');
    -- Only enforce when transitioning INTO a seat-consuming status (or changing company)
    IF v_was_seated AND v_is_seated AND OLD.company_id = NEW.company_id THEN
      RETURN NEW;
    END IF;
  END IF;

  IF NOT v_is_seated THEN
    RETURN NEW;
  END IF;

  -- Transaction-scoped row lock prevents concurrent race conditions
  SELECT c.max_employees
  INTO v_limit
  FROM public.companies c
  WHERE c.id = NEW.company_id
  FOR UPDATE;

  IF v_limit IS NULL THEN
    RETURN NEW;
  END IF;

  SELECT COUNT(*)::INTEGER
  INTO v_active_count
  FROM public.employees e
  WHERE e.company_id = NEW.company_id
    AND e.employment_status IN ('active', 'prejoinee')
    AND (TG_OP = 'INSERT' OR e.id <> NEW.id);

  IF v_active_count >= v_limit THEN
    RAISE EXCEPTION 'EMPLOYEE_SEAT_LIMIT_REACHED: Company employee limit reached (%/% seats used). Deactivate an employee or upgrade your plan to free a seat.',
      v_active_count, v_limit
      USING ERRCODE = '23514';
  END IF;

  RETURN NEW;
END;
$$;

DROP TRIGGER IF EXISTS trg_enforce_company_employee_limit ON public.employees;
CREATE TRIGGER trg_enforce_company_employee_limit
  BEFORE INSERT OR UPDATE OF employment_status, company_id
  ON public.employees
  FOR EACH ROW
  EXECUTE FUNCTION public.enforce_company_employee_limit();

-- 5. Transactional permanent deletion RPC (service_role only, hardened 4-arg signature)
-- Safely removes any previous 3-argument overload.
DROP FUNCTION IF EXISTS public.permanently_delete_employees(UUID, UUID[], UUID);

CREATE OR REPLACE FUNCTION public.permanently_delete_employees(
  p_company_id         UUID,
  p_employee_ids       UUID[],
  p_actor_employee_id  UUID,
  p_actor_auth_user_id UUID
)
RETURNS JSONB
LANGUAGE plpgsql
SECURITY DEFINER
SET search_path = public
AS $$
DECLARE
  v_actor_role    public.admin_role_type;
  v_actor_status  TEXT;
  v_target_ids    UUID[];
  v_missing_count INTEGER;
  v_auth_user_ids UUID[];
  v_storage_paths TEXT[] := ARRAY[]::TEXT[];
  v_doc_paths     TEXT[] := ARRAY[]::TEXT[];
  v_deleted_count INTEGER := 0;
  v_emp           RECORD;
BEGIN
  IF p_company_id IS NULL OR p_actor_employee_id IS NULL OR p_actor_auth_user_id IS NULL THEN
    RAISE EXCEPTION 'INVALID_DELETE_REQUEST: Company, actor employee ID, and actor auth user ID are required.'
      USING ERRCODE = '22023';
  END IF;

  IF p_employee_ids IS NULL OR array_length(p_employee_ids, 1) IS NULL THEN
    RAISE EXCEPTION 'INVALID_DELETE_REQUEST: At least one employee ID is required.'
      USING ERRCODE = '22023';
  END IF;

  -- Deduplicate requested IDs
  SELECT COALESCE(array_agg(DISTINCT x), ARRAY[]::UUID[])
  INTO v_target_ids
  FROM unnest(p_employee_ids) AS x
  WHERE x IS NOT NULL;

  IF array_length(v_target_ids, 1) IS NULL THEN
    RAISE EXCEPTION 'INVALID_DELETE_REQUEST: At least one valid employee ID is required.'
      USING ERRCODE = '22023';
  END IF;

  -- Verify actor belongs to p_company_id, matches verified auth_user_id, is active,
  -- and holds CEO or HR Admin role (using public.admin_role_type enum).
  SELECT e.admin_role, e.employment_status
  INTO v_actor_role, v_actor_status
  FROM public.employees e
  WHERE e.id = p_actor_employee_id
    AND e.company_id = p_company_id
    AND e.auth_user_id = p_actor_auth_user_id;

  IF v_actor_role IS NULL OR v_actor_role NOT IN ('ceo', 'hr_admin') OR v_actor_status <> 'active' THEN
    RAISE EXCEPTION 'PERMISSION_DENIED: Only an active CEO or HR Admin can permanently delete employees.'
      USING ERRCODE = '42501';
  END IF;

  -- Never permit self-deletion
  IF p_actor_employee_id = ANY(v_target_ids) THEN
    RAISE EXCEPTION 'SELF_DELETE_FORBIDDEN: You cannot permanently delete your own account.'
      USING ERRCODE = '42501';
  END IF;

  -- Lock target rows and verify 100% belong to p_company_id
  SELECT COUNT(*)::INTEGER
  INTO v_missing_count
  FROM (
    SELECT e.id
    FROM public.employees e
    WHERE e.id = ANY(v_target_ids)
      AND e.company_id = p_company_id
    FOR UPDATE
  ) locked;

  IF v_missing_count <> array_length(v_target_ids, 1) THEN
    RAISE EXCEPTION 'CROSS_COMPANY_OR_NOT_FOUND: One or more selected employees do not belong to your organization.'
      USING ERRCODE = '42501';
  END IF;

  -- Strictly refuse to permanently delete active or prejoinee employees
  FOR v_emp IN
    SELECT id, employment_status, first_name, last_name
    FROM public.employees
    WHERE id = ANY(v_target_ids)
      AND company_id = p_company_id
  LOOP
    IF v_emp.employment_status NOT IN ('inactive', 'exited') THEN
      RAISE EXCEPTION 'EMPLOYEE_MUST_BE_INACTIVE: Only inactive or exited employees can be permanently deleted (% % is currently %).',
        v_emp.first_name, v_emp.last_name, v_emp.employment_status
        USING ERRCODE = '23514';
    END IF;
  END LOOP;

  -- Collect Auth user IDs linked EXCLUSIVELY to these target employees
  SELECT COALESCE(array_agg(DISTINCT e.auth_user_id), ARRAY[]::UUID[])
  INTO v_auth_user_ids
  FROM public.employees e
  WHERE e.id = ANY(v_target_ids)
    AND e.company_id = p_company_id
    AND e.auth_user_id IS NOT NULL
    AND NOT EXISTS (
      SELECT 1 FROM public.employees other_e
      WHERE other_e.auth_user_id = e.auth_user_id
        AND NOT (other_e.id = ANY(v_target_ids))
    );

  -- Defensively collect employee profile photo / logo Storage paths (column from 0003)
  IF EXISTS (
    SELECT 1 FROM information_schema.columns
    WHERE table_schema = 'public' AND table_name = 'employees' AND column_name = 'employee_logo'
  ) THEN
    EXECUTE $sql$
      SELECT COALESCE(array_agg(DISTINCT NULLIF(btrim(e.employee_logo), '')), ARRAY[]::TEXT[])
      FROM public.employees e
      WHERE e.id = ANY($1)
        AND e.company_id = $2
        AND NULLIF(btrim(e.employee_logo), '') IS NOT NULL
    $sql$
    INTO v_storage_paths
    USING v_target_ids, p_company_id;
  END IF;

  -- Defensively collect employee document Storage paths (table from 0006)
  IF to_regclass('public.employee_documents') IS NOT NULL THEN
    EXECUTE $sql$
      SELECT COALESCE(array_agg(DISTINCT NULLIF(btrim(d.storage_path), '')), ARRAY[]::TEXT[])
      FROM public.employee_documents d
      WHERE d.employee_id = ANY($1)
        AND d.company_id = $2
        AND NULLIF(btrim(d.storage_path), '') IS NOT NULL
    $sql$
    INTO v_doc_paths
    USING v_target_ids, p_company_id;
  END IF;

  SELECT COALESCE(array_agg(DISTINCT p), ARRAY[]::TEXT[])
  INTO v_storage_paths
  FROM unnest(COALESCE(v_storage_paths, ARRAY[]::TEXT[]) || COALESCE(v_doc_paths, ARRAY[]::TEXT[])) AS p
  WHERE p IS NOT NULL;

  -- Atomic delete: PostgreSQL FK ON DELETE CASCADE removes all employee-owned tables
  -- (sensitive_details, compensation, work_week_assignments, attendance_rule_assignments,
  -- attendance_records & breaks, leave_rule_assignments, leave_requests, leave_balance_transactions,
  -- timesheet_project_members, timesheet_logs, payroll_payslips, education, family_members,
  -- emergency_contacts, documents, custom_field_values, employee_invitations).
  -- Shared references (departments.head_employee_id, company_announcements.created_by_id,
  -- employees.reporting_manager_id, leave/timesheet approver IDs, etc.) use ON DELETE SET NULL
  -- and remain completely intact.
  DELETE FROM public.employees
  WHERE id = ANY(v_target_ids)
    AND company_id = p_company_id
    AND employment_status IN ('inactive', 'exited');

  GET DIAGNOSTICS v_deleted_count = ROW_COUNT;

  IF v_deleted_count <> array_length(v_target_ids, 1) THEN
    RAISE EXCEPTION 'PARTIAL_DELETE_ABORTED: Expected to delete % employee(s), matched %.',
      array_length(v_target_ids, 1), v_deleted_count
      USING ERRCODE = 'P0001';
  END IF;

  RETURN jsonb_build_object(
    'deleted_count', v_deleted_count,
    'deleted_ids', to_jsonb(v_target_ids),
    'auth_user_ids', to_jsonb(v_auth_user_ids),
    'storage_paths', to_jsonb(v_storage_paths)
  );
END;
$$;

REVOKE ALL ON FUNCTION public.permanently_delete_employees(UUID, UUID[], UUID, UUID) FROM PUBLIC;
REVOKE ALL ON FUNCTION public.permanently_delete_employees(UUID, UUID[], UUID, UUID) FROM anon;
REVOKE ALL ON FUNCTION public.permanently_delete_employees(UUID, UUID[], UUID, UUID) FROM authenticated;
GRANT EXECUTE ON FUNCTION public.permanently_delete_employees(UUID, UUID[], UUID, UUID) TO service_role;
