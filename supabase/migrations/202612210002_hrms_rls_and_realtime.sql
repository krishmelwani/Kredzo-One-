-- =============================================================================
-- Kredily HRMS — RLS Policies, Transactional RPCs & Realtime Publication (0002)
-- =============================================================================
-- Security invariants:
-- 1. Strict company isolation via public.current_employee_company_id().
-- 2. Exact 8-capability permission matrix via public.has_capability(text).
-- 3. Never rely on a single is_admin flag.
-- 4. Atomic row-locked RPCs for leave approval deduction & clock-in/out.
-- 5. NO CRM or generic audit-log tables.
-- =============================================================================

-- ---------- Identity & Capability Helpers ----------
CREATE OR REPLACE FUNCTION public.current_employee_id()
RETURNS UUID
LANGUAGE sql
STABLE
SECURITY DEFINER
SET search_path = public
AS $$
  SELECT id FROM public.employees WHERE auth_user_id = auth.uid() LIMIT 1;
$$;

CREATE OR REPLACE FUNCTION public.current_employee_company_id()
RETURNS UUID
LANGUAGE sql
STABLE
SECURITY DEFINER
SET search_path = public
AS $$
  SELECT company_id FROM public.employees WHERE auth_user_id = auth.uid() LIMIT 1;
$$;

CREATE OR REPLACE FUNCTION public.current_employee_admin_role()
RETURNS public.admin_role_type
LANGUAGE sql
STABLE
SECURITY DEFINER
SET search_path = public
AS $$
  SELECT admin_role FROM public.employees WHERE auth_user_id = auth.uid() LIMIT 1;
$$;

CREATE OR REPLACE FUNCTION public.current_employee_is_manager()
RETURNS BOOLEAN
LANGUAGE sql
STABLE
SECURITY DEFINER
SET search_path = public
AS $$
  SELECT COALESCE((SELECT is_manager FROM public.employees WHERE auth_user_id = auth.uid() LIMIT 1), FALSE);
$$;

-- Exact 8-capability matrix enforced directly inside PostgreSQL!
CREATE OR REPLACE FUNCTION public.has_capability(cap TEXT)
RETURNS BOOLEAN
LANGUAGE sql
STABLE
SECURITY DEFINER
SET search_path = public
AS $$
  SELECT CASE public.current_employee_admin_role()
    WHEN 'ceo' THEN cap IN (
      'view_all_profiles', 'view_sensitive_info', 'edit_profiles',
      'approve_attendance_leave', 'salary_bank_details', 'payroll_access',
      'create_manage_admins', 'attendance_device_setup'
    )
    WHEN 'hr_admin' THEN cap IN (
      'view_all_profiles', 'view_sensitive_info', 'edit_profiles',
      'approve_attendance_leave', 'salary_bank_details', 'payroll_access',
      'create_manage_admins'
    )
    WHEN 'finance_admin' THEN cap IN (
      'view_sensitive_info', 'salary_bank_details', 'payroll_access'
    )
    WHEN 'hr_executive' THEN cap IN (
      'view_all_profiles', 'view_sensitive_info', 'edit_profiles',
      'approve_attendance_leave'
    )
    ELSE FALSE
  END;
$$;

CREATE OR REPLACE FUNCTION public.is_direct_report(target_employee_id UUID)
RETURNS BOOLEAN
LANGUAGE sql
STABLE
SECURITY DEFINER
SET search_path = public
AS $$
  SELECT EXISTS (
    SELECT 1
    FROM public.employees e
    WHERE e.id = target_employee_id
      AND e.company_id = public.current_employee_company_id()
      AND e.reporting_manager_id = public.current_employee_id()
  );
$$;

-- ---------- Enable RLS on ALL Company-Owned Tables ----------
ALTER TABLE public.companies ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.departments ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.designations ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.employees ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.employee_sensitive_details ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.employee_compensation ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.holidays ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.work_week_rules ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.employee_work_week_assignments ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.attendance_rules ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.employee_attendance_rule_assignments ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.attendance_records ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.attendance_break_events ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.leave_rules ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.leave_rule_assignments ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.leave_requests ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.leave_balance_transactions ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.timesheet_projects ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.timesheet_project_members ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.timesheet_tasks ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.timesheet_logs ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.payroll_cycles ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.payroll_payslips ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.biometric_devices ENABLE ROW LEVEL SECURITY;

-- ---------- Policies: Organization Core ----------
DROP POLICY IF EXISTS companies_select ON public.companies;
CREATE POLICY companies_select ON public.companies
  FOR SELECT USING (id = public.current_employee_company_id());

DROP POLICY IF EXISTS departments_select ON public.departments;
CREATE POLICY departments_select ON public.departments
  FOR SELECT USING (company_id = public.current_employee_company_id());
DROP POLICY IF EXISTS departments_write ON public.departments;
CREATE POLICY departments_write ON public.departments
  FOR ALL USING (company_id = public.current_employee_company_id() AND public.has_capability('edit_profiles'))
  WITH CHECK (company_id = public.current_employee_company_id() AND public.has_capability('edit_profiles'));

DROP POLICY IF EXISTS designations_select ON public.designations;
CREATE POLICY designations_select ON public.designations
  FOR SELECT USING (company_id = public.current_employee_company_id());
DROP POLICY IF EXISTS designations_write ON public.designations;
CREATE POLICY designations_write ON public.designations
  FOR ALL USING (company_id = public.current_employee_company_id() AND public.has_capability('edit_profiles'))
  WITH CHECK (company_id = public.current_employee_company_id() AND public.has_capability('edit_profiles'));

-- Employees: same-company directory read; write strictly requires edit_profiles (no self role escalation!).
DROP POLICY IF EXISTS employees_select ON public.employees;
CREATE POLICY employees_select ON public.employees
  FOR SELECT USING (
    company_id = public.current_employee_company_id()
    AND (
      id = public.current_employee_id()
      OR reporting_manager_id = public.current_employee_id()
      OR public.has_capability('view_all_profiles')
      OR public.has_capability('salary_bank_details')
    )
  );
DROP POLICY IF EXISTS employees_insert ON public.employees;
CREATE POLICY employees_insert ON public.employees
  FOR INSERT WITH CHECK (
    company_id = public.current_employee_company_id()
    AND public.has_capability('edit_profiles')
    AND admin_role IS NULL
    AND is_manager = FALSE
  );
DROP POLICY IF EXISTS employees_update ON public.employees;
CREATE POLICY employees_update ON public.employees
  FOR UPDATE USING (
    company_id = public.current_employee_company_id()
    AND (
      id = public.current_employee_id()
      OR public.has_capability('edit_profiles')
      OR public.has_capability('create_manage_admins')
    )
  )
  WITH CHECK (
    company_id = public.current_employee_company_id()
  );

-- Column-level privilege guard: prevents self-escalation, protects admin_role changes
-- (strictly create_manage_admins; CEO assignment/removal strictly CEO), and protects is_manager.
CREATE OR REPLACE FUNCTION public.enforce_employee_role_guard()
RETURNS TRIGGER
LANGUAGE plpgsql
SECURITY DEFINER
SET search_path = public
AS $$
DECLARE
  v_actor_id UUID := public.current_employee_id();
  v_actor_role public.admin_role_type := public.current_employee_admin_role();
BEGIN
  -- Service-role / SQL migrations run without auth.uid(); allow trusted maintenance.
  IF auth.uid() IS NULL THEN
    RETURN NEW;
  END IF;

  IF NEW.company_id IS DISTINCT FROM OLD.company_id THEN
    RAISE EXCEPTION 'Cannot move employee across companies';
  END IF;

  IF NEW.auth_user_id IS DISTINCT FROM OLD.auth_user_id AND v_actor_role IS DISTINCT FROM 'ceo' THEN
    RAISE EXCEPTION 'Permission denied: cannot modify linked auth account';
  END IF;

  IF NEW.admin_role IS DISTINCT FROM OLD.admin_role THEN
    IF NOT public.has_capability('create_manage_admins') THEN
      RAISE EXCEPTION 'Permission denied: create_manage_admins required to change admin roles';
    END IF;
    IF (NEW.admin_role = 'ceo' OR OLD.admin_role = 'ceo') AND v_actor_role IS DISTINCT FROM 'ceo' THEN
      RAISE EXCEPTION 'Permission denied: only CEO can assign or transfer the CEO role';
    END IF;
  END IF;

  IF NEW.is_manager IS DISTINCT FROM OLD.is_manager THEN
    IF NOT (public.has_capability('edit_profiles') OR public.has_capability('create_manage_admins')) THEN
      RAISE EXCEPTION 'Permission denied: edit_profiles or create_manage_admins required to change manager designation';
    END IF;
  END IF;

  -- Self-service update restriction when actor lacks edit_profiles/create_manage_admins
  IF NOT (public.has_capability('edit_profiles') OR public.has_capability('create_manage_admins')) THEN
    IF OLD.id <> v_actor_id THEN
      RAISE EXCEPTION 'Permission denied: cannot edit another employee profile';
    END IF;
    IF NEW.employee_number IS DISTINCT FROM OLD.employee_number
       OR NEW.official_email IS DISTINCT FROM OLD.official_email
       OR NEW.department_id IS DISTINCT FROM OLD.department_id
       OR NEW.designation_id IS DISTINCT FROM OLD.designation_id
       OR NEW.reporting_manager_id IS DISTINCT FROM OLD.reporting_manager_id
       OR NEW.date_of_join IS DISTINCT FROM OLD.date_of_join
       OR NEW.employment_status IS DISTINCT FROM OLD.employment_status
       OR NEW.employment_type IS DISTINCT FROM OLD.employment_type THEN
      RAISE EXCEPTION 'Permission denied: employees can only update personal contact and location fields';
    END IF;
  END IF;

  RETURN NEW;
END;
$$;

DROP TRIGGER IF EXISTS trg_employees_role_guard ON public.employees;
CREATE TRIGGER trg_employees_role_guard
  BEFORE UPDATE ON public.employees
  FOR EACH ROW
  EXECUTE FUNCTION public.enforce_employee_role_guard();

-- Sensitive IDs (PAN, Aadhaar, DOB, etc.)
DROP POLICY IF EXISTS emp_sensitive_select ON public.employee_sensitive_details;
CREATE POLICY emp_sensitive_select ON public.employee_sensitive_details
  FOR SELECT USING (
    company_id = public.current_employee_company_id()
    AND (employee_id = public.current_employee_id() OR public.has_capability('view_sensitive_info'))
  );
DROP POLICY IF EXISTS emp_sensitive_write ON public.employee_sensitive_details;
CREATE POLICY emp_sensitive_write ON public.employee_sensitive_details
  FOR ALL USING (company_id = public.current_employee_company_id() AND public.has_capability('edit_profiles'))
  WITH CHECK (company_id = public.current_employee_company_id() AND public.has_capability('edit_profiles'));

-- Salary & Bank details (HR Executive strictly excluded!)
DROP POLICY IF EXISTS emp_comp_select ON public.employee_compensation;
CREATE POLICY emp_comp_select ON public.employee_compensation
  FOR SELECT USING (
    company_id = public.current_employee_company_id()
    AND (employee_id = public.current_employee_id() OR public.has_capability('salary_bank_details'))
  );
DROP POLICY IF EXISTS emp_comp_write ON public.employee_compensation;
CREATE POLICY emp_comp_write ON public.employee_compensation
  FOR ALL USING (company_id = public.current_employee_company_id() AND public.has_capability('salary_bank_details'))
  WITH CHECK (company_id = public.current_employee_company_id() AND public.has_capability('salary_bank_details'));

-- ---------- Policies: Holidays, Work-Week & Attendance ----------
DROP POLICY IF EXISTS holidays_select ON public.holidays;
CREATE POLICY holidays_select ON public.holidays
  FOR SELECT USING (company_id = public.current_employee_company_id());
DROP POLICY IF EXISTS holidays_write ON public.holidays;
CREATE POLICY holidays_write ON public.holidays
  FOR ALL USING (company_id = public.current_employee_company_id() AND public.has_capability('approve_attendance_leave'))
  WITH CHECK (company_id = public.current_employee_company_id() AND public.has_capability('approve_attendance_leave'));

DROP POLICY IF EXISTS ww_rules_select ON public.work_week_rules;
CREATE POLICY ww_rules_select ON public.work_week_rules
  FOR SELECT USING (company_id = public.current_employee_company_id());
DROP POLICY IF EXISTS ww_rules_write ON public.work_week_rules;
CREATE POLICY ww_rules_write ON public.work_week_rules
  FOR ALL USING (company_id = public.current_employee_company_id() AND public.has_capability('approve_attendance_leave'))
  WITH CHECK (company_id = public.current_employee_company_id() AND public.has_capability('approve_attendance_leave'));

DROP POLICY IF EXISTS emp_ww_select ON public.employee_work_week_assignments;
CREATE POLICY emp_ww_select ON public.employee_work_week_assignments
  FOR SELECT USING (
    company_id = public.current_employee_company_id()
    AND (
      employee_id = public.current_employee_id()
      OR public.is_direct_report(employee_id)
      OR public.has_capability('approve_attendance_leave')
      OR public.has_capability('view_all_profiles')
    )
  );
DROP POLICY IF EXISTS emp_ww_write ON public.employee_work_week_assignments;
CREATE POLICY emp_ww_write ON public.employee_work_week_assignments
  FOR ALL USING (company_id = public.current_employee_company_id() AND public.has_capability('approve_attendance_leave'))
  WITH CHECK (company_id = public.current_employee_company_id() AND public.has_capability('approve_attendance_leave'));

DROP POLICY IF EXISTS att_rules_select ON public.attendance_rules;
CREATE POLICY att_rules_select ON public.attendance_rules
  FOR SELECT USING (company_id = public.current_employee_company_id());
DROP POLICY IF EXISTS att_rules_write ON public.attendance_rules;
CREATE POLICY att_rules_write ON public.attendance_rules
  FOR ALL USING (company_id = public.current_employee_company_id() AND public.has_capability('approve_attendance_leave'))
  WITH CHECK (company_id = public.current_employee_company_id() AND public.has_capability('approve_attendance_leave'));

DROP POLICY IF EXISTS emp_att_rules_select ON public.employee_attendance_rule_assignments;
CREATE POLICY emp_att_rules_select ON public.employee_attendance_rule_assignments
  FOR SELECT USING (
    company_id = public.current_employee_company_id()
    AND (
      employee_id = public.current_employee_id()
      OR public.is_direct_report(employee_id)
      OR public.has_capability('approve_attendance_leave')
      OR public.has_capability('view_all_profiles')
    )
  );
DROP POLICY IF EXISTS emp_att_rules_write ON public.employee_attendance_rule_assignments;
CREATE POLICY emp_att_rules_write ON public.employee_attendance_rule_assignments
  FOR ALL USING (company_id = public.current_employee_company_id() AND public.has_capability('approve_attendance_leave'))
  WITH CHECK (company_id = public.current_employee_company_id() AND public.has_capability('approve_attendance_leave'));

DROP POLICY IF EXISTS att_records_select ON public.attendance_records;
CREATE POLICY att_records_select ON public.attendance_records
  FOR SELECT USING (
    company_id = public.current_employee_company_id()
    AND (
      employee_id = public.current_employee_id()
      OR public.is_direct_report(employee_id)
      OR public.has_capability('approve_attendance_leave')
    )
  );
DROP POLICY IF EXISTS att_records_admin_write ON public.attendance_records;
CREATE POLICY att_records_admin_write ON public.attendance_records
  FOR ALL USING (company_id = public.current_employee_company_id() AND public.has_capability('approve_attendance_leave'))
  WITH CHECK (company_id = public.current_employee_company_id() AND public.has_capability('approve_attendance_leave'));

DROP POLICY IF EXISTS att_breaks_select ON public.attendance_break_events;
CREATE POLICY att_breaks_select ON public.attendance_break_events
  FOR SELECT USING (
    company_id = public.current_employee_company_id()
    AND EXISTS (
      SELECT 1 FROM public.attendance_records r
      WHERE r.id = attendance_break_events.attendance_record_id
        AND (r.employee_id = public.current_employee_id() OR public.is_direct_report(r.employee_id) OR public.has_capability('approve_attendance_leave'))
    )
  );

-- ---------- Policies: Leave Management ----------
DROP POLICY IF EXISTS leave_rules_select ON public.leave_rules;
CREATE POLICY leave_rules_select ON public.leave_rules
  FOR SELECT USING (company_id = public.current_employee_company_id());
DROP POLICY IF EXISTS leave_rules_write ON public.leave_rules;
CREATE POLICY leave_rules_write ON public.leave_rules
  FOR ALL USING (company_id = public.current_employee_company_id() AND public.has_capability('approve_attendance_leave'))
  WITH CHECK (company_id = public.current_employee_company_id() AND public.has_capability('approve_attendance_leave'));

DROP POLICY IF EXISTS leave_assign_select ON public.leave_rule_assignments;
CREATE POLICY leave_assign_select ON public.leave_rule_assignments
  FOR SELECT USING (
    company_id = public.current_employee_company_id()
    AND (
      employee_id = public.current_employee_id()
      OR public.is_direct_report(employee_id)
      OR public.has_capability('approve_attendance_leave')
    )
  );
DROP POLICY IF EXISTS leave_assign_write ON public.leave_rule_assignments;
CREATE POLICY leave_assign_write ON public.leave_rule_assignments
  FOR ALL USING (company_id = public.current_employee_company_id() AND public.has_capability('approve_attendance_leave'))
  WITH CHECK (company_id = public.current_employee_company_id() AND public.has_capability('approve_attendance_leave'));

DROP POLICY IF EXISTS leave_req_select ON public.leave_requests;
CREATE POLICY leave_req_select ON public.leave_requests
  FOR SELECT USING (
    company_id = public.current_employee_company_id()
    AND (
      employee_id = public.current_employee_id()
      OR reporting_manager_id = public.current_employee_id()
      OR public.is_direct_report(employee_id)
      OR public.has_capability('approve_attendance_leave')
    )
  );
DROP POLICY IF EXISTS leave_req_insert_self ON public.leave_requests;
CREATE POLICY leave_req_insert_self ON public.leave_requests
  FOR INSERT WITH CHECK (
    company_id = public.current_employee_company_id()
    AND employee_id = public.current_employee_id()
    AND request_status = '0'
  );

DROP POLICY IF EXISTS leave_tx_select ON public.leave_balance_transactions;
CREATE POLICY leave_tx_select ON public.leave_balance_transactions
  FOR SELECT USING (
    company_id = public.current_employee_company_id()
    AND (
      employee_id = public.current_employee_id()
      OR public.is_direct_report(employee_id)
      OR public.has_capability('approve_attendance_leave')
    )
  );
DROP POLICY IF EXISTS leave_tx_admin_insert ON public.leave_balance_transactions;
CREATE POLICY leave_tx_admin_insert ON public.leave_balance_transactions
  FOR INSERT WITH CHECK (
    company_id = public.current_employee_company_id()
    AND public.has_capability('approve_attendance_leave')
  );

-- ---------- Policies: Projects, Tasks & Timesheets ----------
DROP POLICY IF EXISTS ts_projects_select ON public.timesheet_projects;
CREATE POLICY ts_projects_select ON public.timesheet_projects
  FOR SELECT USING (
    company_id = public.current_employee_company_id()
    AND (
      public.has_capability('view_all_profiles')
      OR public.current_employee_is_manager()
      OR EXISTS (
        SELECT 1 FROM public.timesheet_project_members m
        WHERE m.project_id = timesheet_projects.id AND m.employee_id = public.current_employee_id()
      )
    )
  );
DROP POLICY IF EXISTS ts_projects_write ON public.timesheet_projects;
CREATE POLICY ts_projects_write ON public.timesheet_projects
  FOR ALL USING (
    company_id = public.current_employee_company_id()
    AND (public.has_capability('edit_profiles') OR public.current_employee_is_manager())
  )
  WITH CHECK (
    company_id = public.current_employee_company_id()
    AND (public.has_capability('edit_profiles') OR public.current_employee_is_manager())
  );

DROP POLICY IF EXISTS ts_members_select ON public.timesheet_project_members;
CREATE POLICY ts_members_select ON public.timesheet_project_members
  FOR SELECT USING (
    company_id = public.current_employee_company_id()
    AND (
      employee_id = public.current_employee_id()
      OR public.is_direct_report(employee_id)
      OR public.has_capability('view_all_profiles')
      OR public.current_employee_is_manager()
    )
  );
DROP POLICY IF EXISTS ts_members_write ON public.timesheet_project_members;
CREATE POLICY ts_members_write ON public.timesheet_project_members
  FOR ALL USING (
    company_id = public.current_employee_company_id()
    AND (public.has_capability('edit_profiles') OR public.current_employee_is_manager())
  )
  WITH CHECK (
    company_id = public.current_employee_company_id()
    AND (public.has_capability('edit_profiles') OR public.current_employee_is_manager())
  );

DROP POLICY IF EXISTS ts_tasks_select ON public.timesheet_tasks;
CREATE POLICY ts_tasks_select ON public.timesheet_tasks
  FOR SELECT USING (
    company_id = public.current_employee_company_id()
    AND (
      assigned_to_id = public.current_employee_id()
      OR public.is_direct_report(assigned_to_id)
      OR public.has_capability('view_all_profiles')
      OR EXISTS (
        SELECT 1 FROM public.timesheet_project_members m
        WHERE m.project_id = timesheet_tasks.project_id AND m.employee_id = public.current_employee_id()
      )
    )
  );
DROP POLICY IF EXISTS ts_tasks_write ON public.timesheet_tasks;
CREATE POLICY ts_tasks_write ON public.timesheet_tasks
  FOR ALL USING (
    company_id = public.current_employee_company_id()
    AND (public.has_capability('edit_profiles') OR public.current_employee_is_manager())
  )
  WITH CHECK (
    company_id = public.current_employee_company_id()
    AND (public.has_capability('edit_profiles') OR public.current_employee_is_manager())
  );

DROP POLICY IF EXISTS ts_logs_select ON public.timesheet_logs;
CREATE POLICY ts_logs_select ON public.timesheet_logs
  FOR SELECT USING (
    company_id = public.current_employee_company_id()
    AND (
      employee_id = public.current_employee_id()
      OR public.is_direct_report(employee_id)
      OR public.has_capability('approve_attendance_leave')
    )
  );
DROP POLICY IF EXISTS ts_logs_insert_self ON public.timesheet_logs;
CREATE POLICY ts_logs_insert_self ON public.timesheet_logs
  FOR INSERT WITH CHECK (
    company_id = public.current_employee_company_id()
    AND employee_id = public.current_employee_id()
    AND status IN ('draft', 'submitted')
  );
DROP POLICY IF EXISTS ts_logs_update ON public.timesheet_logs;
CREATE POLICY ts_logs_update ON public.timesheet_logs
  FOR UPDATE USING (
    company_id = public.current_employee_company_id()
    AND (
      (employee_id = public.current_employee_id() AND status IN ('draft', 'submitted'))
      OR public.is_direct_report(employee_id)
      OR public.has_capability('approve_attendance_leave')
    )
  )
  WITH CHECK (
    company_id = public.current_employee_company_id()
    AND (
      (employee_id = public.current_employee_id() AND status IN ('draft', 'submitted'))
      OR public.is_direct_report(employee_id)
      OR public.has_capability('approve_attendance_leave')
    )
  );

-- ---------- Policies: Payroll & Biometric ----------
DROP POLICY IF EXISTS payroll_cycles_select ON public.payroll_cycles;
CREATE POLICY payroll_cycles_select ON public.payroll_cycles
  FOR SELECT USING (company_id = public.current_employee_company_id() AND public.has_capability('payroll_access'));
DROP POLICY IF EXISTS payroll_cycles_write ON public.payroll_cycles;
CREATE POLICY payroll_cycles_write ON public.payroll_cycles
  FOR ALL USING (company_id = public.current_employee_company_id() AND public.has_capability('payroll_access'))
  WITH CHECK (company_id = public.current_employee_company_id() AND public.has_capability('payroll_access'));

DROP POLICY IF EXISTS payroll_payslips_select ON public.payroll_payslips;
CREATE POLICY payroll_payslips_select ON public.payroll_payslips
  FOR SELECT USING (
    company_id = public.current_employee_company_id()
    AND (employee_id = public.current_employee_id() OR public.has_capability('payroll_access'))
  );

-- Strictly CEO ONLY!
DROP POLICY IF EXISTS biometric_ceo_only ON public.biometric_devices;
CREATE POLICY biometric_ceo_only ON public.biometric_devices
  FOR ALL USING (company_id = public.current_employee_company_id() AND public.has_capability('attendance_device_setup'))
  WITH CHECK (company_id = public.current_employee_company_id() AND public.has_capability('attendance_device_setup'));

-- ---------- Transactional RPC: Leave Approval / Rejection (Zero Double Deductions!) ----------
CREATE OR REPLACE FUNCTION public.decide_leave_request(
  p_request_id UUID,
  p_decision TEXT,
  p_reason TEXT DEFAULT NULL
)
RETURNS public.leave_requests
LANGUAGE plpgsql
SECURITY DEFINER
SET search_path = public
AS $$
DECLARE
  v_actor_id UUID := public.current_employee_id();
  v_company_id UUID := public.current_employee_company_id();
  v_role public.admin_role_type := public.current_employee_admin_role();
  v_req public.leave_requests%ROWTYPE;
BEGIN
  IF v_actor_id IS NULL THEN
    RAISE EXCEPTION 'Authentication required';
  END IF;

  SELECT * INTO v_req
  FROM public.leave_requests
  WHERE id = p_request_id AND company_id = v_company_id
  FOR UPDATE;

  IF NOT FOUND THEN
    RAISE EXCEPTION 'Leave request not found';
  END IF;

  IF v_req.request_status <> '0' THEN
    RAISE EXCEPTION 'Leave request has already been processed (status=%)', v_req.request_status;
  END IF;

  -- Check approver authority: HR/CEO capability OR direct reporting manager
  IF NOT (
    public.has_capability('approve_attendance_leave')
    OR v_req.reporting_manager_id = v_actor_id
    OR public.is_direct_report(v_req.employee_id)
  ) THEN
    RAISE EXCEPTION 'Permission denied: cannot approve or reject this leave request';
  END IF;

  -- Prevent self-approval unless CEO
  IF v_req.employee_id = v_actor_id AND v_role IS DISTINCT FROM 'ceo' THEN
    RAISE EXCEPTION 'Cannot approve your own leave request';
  END IF;

  IF lower(p_decision) = 'approve' THEN
    UPDATE public.leave_requests
    SET request_status = '1',
        actioned_by_id = v_actor_id,
        actioned_at = now(),
        updated_at = now()
    WHERE id = v_req.id
    RETURNING * INTO v_req;

    -- Idempotent single deduction via unique index (leave_request_id, tx_type)
    INSERT INTO public.leave_balance_transactions (
      company_id, employee_id, leave_rule_id, leave_type,
      tx_type, amount, effective_date, leave_request_id,
      note, created_by_id
    )
    VALUES (
      v_req.company_id, v_req.employee_id, v_req.leave_rule_id, v_req.leave_type,
      'approved_deduction', -ABS(v_req.total_days), v_req.start_date, v_req.id,
      'Approved leave deduction', v_actor_id
    )
    ON CONFLICT (leave_request_id, tx_type) WHERE leave_request_id IS NOT NULL DO NOTHING;
  ELSIF lower(p_decision) = 'reject' THEN
    UPDATE public.leave_requests
    SET request_status = '2',
        reason_for_reject = p_reason,
        actioned_by_id = v_actor_id,
        actioned_at = now(),
        updated_at = now()
    WHERE id = v_req.id
    RETURNING * INTO v_req;
  ELSE
    RAISE EXCEPTION 'Invalid decision: expected approve or reject';
  END IF;

  RETURN v_req;
END;
$$;

-- ---------- Transactional RPC: Clock-In & Clock-Out (Requires Assigned Shift Rule!) ----------
CREATE OR REPLACE FUNCTION public.clock_in_employee(
  p_source TEXT DEFAULT 'web',
  p_status public.attendance_status_type DEFAULT 'present'
)
RETURNS public.attendance_records
LANGUAGE plpgsql
SECURITY DEFINER
SET search_path = public
AS $$
DECLARE
  v_emp_id UUID := public.current_employee_id();
  v_company_id UUID := public.current_employee_company_id();
  v_rule public.attendance_rules%ROWTYPE;
  v_rec public.attendance_records%ROWTYPE;
  v_now TIMESTAMPTZ := now();
  v_today DATE := (now() AT TIME ZONE 'Asia/Kolkata')::date;
  v_late INT := 0;
BEGIN
  IF v_emp_id IS NULL THEN
    RAISE EXCEPTION 'Authentication required';
  END IF;

  -- Prevent duplicate open session
  IF EXISTS (
    SELECT 1 FROM public.attendance_records
    WHERE company_id = v_company_id AND employee_id = v_emp_id
      AND clock_in_at IS NOT NULL AND clock_out_at IS NULL
  ) THEN
    RAISE EXCEPTION 'You are already clocked in. Please clock out first.';
  END IF;

  -- Lookup effective assigned attendance/shift rule (never invent shift timings!)
  SELECT r.* INTO v_rule
  FROM public.employee_attendance_rule_assignments a
  JOIN public.attendance_rules r ON r.id = a.attendance_rule_id
  WHERE a.company_id = v_company_id AND a.employee_id = v_emp_id
    AND a.effective_date <= v_today
  ORDER BY a.effective_date DESC
  LIMIT 1;

  IF NOT FOUND THEN
    RAISE EXCEPTION 'No attendance/shift rule is assigned to your profile. Please ask HR to assign a shift rule before clocking in.';
  END IF;

  IF p_source = 'web' AND NOT v_rule.allow_web_clock_in THEN
    RAISE EXCEPTION 'Web clock-in is not permitted by your assigned attendance rule.';
  END IF;

  IF p_source = 'mobile' AND NOT v_rule.allow_mobile_clock_in THEN
    RAISE EXCEPTION 'Mobile clock-in is not permitted by your assigned attendance rule.';
  END IF;

  -- Calculate late arrival relative to shift_start_time + grace_minutes
  v_late := GREATEST(0, FLOOR(EXTRACT(EPOCH FROM (
    (v_now AT TIME ZONE 'Asia/Kolkata')::time - (v_rule.shift_start_time + make_interval(mins => v_rule.grace_minutes))
  )) / 60)::int);

  INSERT INTO public.attendance_records (
    company_id, employee_id, attendance_date, attendance_rule_id,
    status, source, clock_in_at, late_minutes
  )
  VALUES (
    v_company_id, v_emp_id, v_today, v_rule.id,
    p_status, p_source, v_now, v_late
  )
  ON CONFLICT (company_id, employee_id, attendance_date) DO UPDATE
    SET clock_in_at = COALESCE(public.attendance_records.clock_in_at, EXCLUDED.clock_in_at),
        attendance_rule_id = EXCLUDED.attendance_rule_id,
        status = EXCLUDED.status,
        source = EXCLUDED.source,
        late_minutes = EXCLUDED.late_minutes,
        updated_at = now()
  RETURNING * INTO v_rec;

  RETURN v_rec;
END;
$$;

CREATE OR REPLACE FUNCTION public.clock_out_employee()
RETURNS public.attendance_records
LANGUAGE plpgsql
SECURITY DEFINER
SET search_path = public
AS $$
DECLARE
  v_emp_id UUID := public.current_employee_id();
  v_company_id UUID := public.current_employee_company_id();
  v_rec public.attendance_records%ROWTYPE;
  v_rule public.attendance_rules%ROWTYPE;
  v_now TIMESTAMPTZ := now();
  v_gross_mins INT := 0;
  v_break_mins INT := 0;
  v_work_mins INT := 0;
  v_ot INT := 0;
BEGIN
  IF v_emp_id IS NULL THEN
    RAISE EXCEPTION 'Authentication required';
  END IF;

  SELECT * INTO v_rec
  FROM public.attendance_records
  WHERE company_id = v_company_id AND employee_id = v_emp_id
    AND clock_in_at IS NOT NULL AND clock_out_at IS NULL
  FOR UPDATE;

  IF NOT FOUND THEN
    RAISE EXCEPTION 'No active clock-in session found.';
  END IF;

  SELECT COALESCE(SUM(duration_minutes), 0)::int INTO v_break_mins
  FROM public.attendance_break_events
  WHERE attendance_record_id = v_rec.id;

  v_gross_mins := GREATEST(0, FLOOR(EXTRACT(EPOCH FROM (v_now - v_rec.clock_in_at)) / 60)::int);
  v_work_mins := GREATEST(0, v_gross_mins - v_break_mins);

  IF v_rec.attendance_rule_id IS NOT NULL THEN
    SELECT * INTO v_rule FROM public.attendance_rules WHERE id = v_rec.attendance_rule_id;
    IF FOUND AND v_work_mins > v_rule.required_work_minutes THEN
      v_ot := v_work_mins - v_rule.required_work_minutes;
    END IF;
  END IF;

  UPDATE public.attendance_records
  SET clock_out_at = v_now,
      break_duration_minutes = v_break_mins,
      work_duration_minutes = v_work_mins,
      overtime_minutes = v_ot,
      updated_at = now()
  WHERE id = v_rec.id
  RETURNING * INTO v_rec;

  RETURN v_rec;
END;
$$;

-- ---------- Realtime Publication (Company-Scoped via RLS) ----------
DO $$
DECLARE
  t TEXT;
BEGIN
  FOREACH t IN ARRAY ARRAY[
    'employees',
    'leave_rule_assignments',
    'leave_requests',
    'leave_balance_transactions',
    'employee_work_week_assignments',
    'employee_attendance_rule_assignments',
    'attendance_records',
    'timesheet_projects',
    'timesheet_project_members',
    'timesheet_tasks',
    'timesheet_logs'
  ] LOOP
    BEGIN
      EXECUTE format('ALTER PUBLICATION supabase_realtime ADD TABLE public.%I', t);
    EXCEPTION WHEN duplicate_object THEN NULL;
    END;
  END LOOP;
END $$;
