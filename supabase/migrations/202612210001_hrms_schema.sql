-- =============================================================================
-- Kredily HRMS — Supabase PostgreSQL Schema Migration (0001)
-- =============================================================================
-- Scope: Strictly existing HRMS modules verified in the application & archives.
-- Explicitly EXCLUDED: CRM, generic audit-log module/tables.
-- Multi-tenant: Every company-owned table includes company_id with strict FKs.
-- Separate role concepts:
--   1. Basic Employee (default: admin_role IS NULL, is_manager = false)
--   2. Manager designation (is_manager boolean, independent of admin_role)
--   3. Admin Role (admin_role: 'ceo' | 'hr_admin' | 'finance_admin' | 'hr_executive')
-- =============================================================================

CREATE EXTENSION IF NOT EXISTS pgcrypto;

-- ---------- Enumerations ----------
DO $$ BEGIN
  CREATE TYPE public.admin_role_type AS ENUM (
    'ceo',
    'hr_admin',
    'finance_admin',
    'hr_executive'
  );
EXCEPTION WHEN duplicate_object THEN NULL; END $$;

DO $$ BEGIN
  CREATE TYPE public.leave_tx_type AS ENUM (
    'opening',
    'carry_forward',
    'accrual',
    'adjustment',
    'approved_deduction',
    'penalty',
    'reversal'
  );
EXCEPTION WHEN duplicate_object THEN NULL; END $$;

DO $$ BEGIN
  CREATE TYPE public.attendance_status_type AS ENUM (
    'present',
    'absent',
    'leave',
    'wfh',
    'half_day',
    'holiday',
    'weekly_off'
  );
EXCEPTION WHEN duplicate_object THEN NULL; END $$;

DO $$ BEGIN
  CREATE TYPE public.timesheet_log_status AS ENUM (
    'draft',
    'submitted',
    'approved',
    'rejected'
  );
EXCEPTION WHEN duplicate_object THEN NULL; END $$;

-- ---------- 1. Organization Core ----------
CREATE TABLE IF NOT EXISTS public.companies (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  name TEXT NOT NULL,
  legal_name TEXT,
  domain_name TEXT,
  website TEXT,
  timezone TEXT NOT NULL DEFAULT 'Asia/Kolkata',
  currency TEXT NOT NULL DEFAULT 'INR',
  created_at TIMESTAMPTZ NOT NULL DEFAULT now(),
  updated_at TIMESTAMPTZ NOT NULL DEFAULT now()
);

CREATE TABLE IF NOT EXISTS public.departments (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  company_id UUID NOT NULL REFERENCES public.companies(id) ON DELETE CASCADE,
  name TEXT NOT NULL,
  created_at TIMESTAMPTZ NOT NULL DEFAULT now(),
  UNIQUE (company_id, name)
);

CREATE TABLE IF NOT EXISTS public.designations (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  company_id UUID NOT NULL REFERENCES public.companies(id) ON DELETE CASCADE,
  name TEXT NOT NULL,
  created_at TIMESTAMPTZ NOT NULL DEFAULT now(),
  UNIQUE (company_id, name)
);

-- Single source of truth for Employee, Manager designation, and Admin Role.
CREATE TABLE IF NOT EXISTS public.employees (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  company_id UUID NOT NULL REFERENCES public.companies(id) ON DELETE CASCADE,
  auth_user_id UUID UNIQUE REFERENCES auth.users(id) ON DELETE SET NULL,
  employee_number TEXT NOT NULL,
  first_name TEXT NOT NULL,
  middle_name TEXT,
  last_name TEXT NOT NULL DEFAULT '',
  official_email TEXT NOT NULL,
  phone TEXT,
  work_location TEXT,
  department_id UUID REFERENCES public.departments(id) ON DELETE SET NULL,
  designation_id UUID REFERENCES public.designations(id) ON DELETE SET NULL,
  reporting_manager_id UUID REFERENCES public.employees(id) ON DELETE SET NULL,
  date_of_join DATE NOT NULL DEFAULT CURRENT_DATE,
  employment_status TEXT NOT NULL DEFAULT 'active' CHECK (employment_status IN ('active', 'inactive', 'exited', 'prejoinee')),
  employment_type TEXT NOT NULL DEFAULT 'full_time',
  -- Strictly separate role concepts (never a single is_admin boolean!)
  admin_role public.admin_role_type NULL,
  is_manager BOOLEAN NOT NULL DEFAULT FALSE,
  permission_version INTEGER NOT NULL DEFAULT 1,
  created_at TIMESTAMPTZ NOT NULL DEFAULT now(),
  updated_at TIMESTAMPTZ NOT NULL DEFAULT now(),
  UNIQUE (company_id, employee_number),
  UNIQUE (company_id, official_email)
);

-- Enforce single CEO per company at the database level.
CREATE UNIQUE INDEX IF NOT EXISTS uq_employees_single_ceo_per_company
  ON public.employees (company_id)
  WHERE admin_role = 'ceo';

CREATE INDEX IF NOT EXISTS idx_employees_company_manager
  ON public.employees (company_id, reporting_manager_id);

CREATE INDEX IF NOT EXISTS idx_employees_auth_user
  ON public.employees (auth_user_id)
  WHERE auth_user_id IS NOT NULL;

-- Sensitive identity details (isolated table for strict RLS!)
CREATE TABLE IF NOT EXISTS public.employee_sensitive_details (
  employee_id UUID PRIMARY KEY REFERENCES public.employees(id) ON DELETE CASCADE,
  company_id UUID NOT NULL REFERENCES public.companies(id) ON DELETE CASCADE,
  pan_number TEXT,
  aadhaar_number TEXT,
  passport_number TEXT,
  uan TEXT,
  pf_number TEXT,
  esic_number TEXT,
  date_of_birth DATE,
  personal_email TEXT,
  personal_phone TEXT,
  current_address TEXT,
  permanent_address TEXT,
  updated_at TIMESTAMPTZ NOT NULL DEFAULT now()
);

-- Salary & bank details (isolated table — HR Executive CANNOT read!)
CREATE TABLE IF NOT EXISTS public.employee_compensation (
  employee_id UUID PRIMARY KEY REFERENCES public.employees(id) ON DELETE CASCADE,
  company_id UUID NOT NULL REFERENCES public.companies(id) ON DELETE CASCADE,
  annual_ctc NUMERIC(14,2),
  monthly_gross NUMERIC(14,2),
  bank_name TEXT,
  bank_account_number TEXT,
  ifsc_code TEXT,
  upi_id TEXT,
  updated_at TIMESTAMPTZ NOT NULL DEFAULT now()
);

-- ---------- 2. Holidays, Work-Week & Attendance Rules ----------
CREATE TABLE IF NOT EXISTS public.holidays (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  company_id UUID NOT NULL REFERENCES public.companies(id) ON DELETE CASCADE,
  holiday_date DATE NOT NULL,
  name TEXT NOT NULL,
  location TEXT,
  is_optional BOOLEAN NOT NULL DEFAULT FALSE,
  created_at TIMESTAMPTZ NOT NULL DEFAULT now(),
  UNIQUE (company_id, holiday_date, name)
);

CREATE TABLE IF NOT EXISTS public.work_week_rules (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  company_id UUID NOT NULL REFERENCES public.companies(id) ON DELETE CASCADE,
  name TEXT NOT NULL,
  description TEXT NOT NULL DEFAULT '',
  -- 5x7 matrix matching Kredily's /kapi/v1/company/settings/workweek/ grid
  grid JSONB NOT NULL,
  is_default BOOLEAN NOT NULL DEFAULT FALSE,
  created_at TIMESTAMPTZ NOT NULL DEFAULT now(),
  updated_at TIMESTAMPTZ NOT NULL DEFAULT now(),
  UNIQUE (company_id, name)
);

CREATE TABLE IF NOT EXISTS public.employee_work_week_assignments (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  company_id UUID NOT NULL REFERENCES public.companies(id) ON DELETE CASCADE,
  employee_id UUID NOT NULL REFERENCES public.employees(id) ON DELETE CASCADE,
  work_week_rule_id UUID NOT NULL REFERENCES public.work_week_rules(id) ON DELETE RESTRICT,
  effective_date DATE NOT NULL DEFAULT CURRENT_DATE,
  created_at TIMESTAMPTZ NOT NULL DEFAULT now(),
  UNIQUE (employee_id, effective_date)
);

CREATE INDEX IF NOT EXISTS idx_emp_ww_lookup
  ON public.employee_work_week_assignments (company_id, employee_id, effective_date DESC);

CREATE TABLE IF NOT EXISTS public.attendance_rules (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  company_id UUID NOT NULL REFERENCES public.companies(id) ON DELETE CASCADE,
  rule_set_name TEXT NOT NULL,
  shift_start_time TIME NOT NULL,
  shift_end_time TIME NOT NULL,
  grace_minutes INTEGER NOT NULL DEFAULT 0 CHECK (grace_minutes >= 0),
  required_work_minutes INTEGER NOT NULL CHECK (required_work_minutes > 0),
  break_minutes INTEGER NOT NULL DEFAULT 0 CHECK (break_minutes >= 0),
  half_day_minutes INTEGER CHECK (half_day_minutes IS NULL OR half_day_minutes > 0),
  full_day_minutes INTEGER CHECK (full_day_minutes IS NULL OR full_day_minutes > 0),
  allow_web_clock_in BOOLEAN NOT NULL DEFAULT TRUE,
  allow_mobile_clock_in BOOLEAN NOT NULL DEFAULT TRUE,
  allow_biometric BOOLEAN NOT NULL DEFAULT FALSE,
  is_default BOOLEAN NOT NULL DEFAULT FALSE,
  effective_date DATE NOT NULL DEFAULT CURRENT_DATE,
  created_at TIMESTAMPTZ NOT NULL DEFAULT now(),
  updated_at TIMESTAMPTZ NOT NULL DEFAULT now(),
  UNIQUE (company_id, rule_set_name)
);

CREATE TABLE IF NOT EXISTS public.employee_attendance_rule_assignments (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  company_id UUID NOT NULL REFERENCES public.companies(id) ON DELETE CASCADE,
  employee_id UUID NOT NULL REFERENCES public.employees(id) ON DELETE CASCADE,
  attendance_rule_id UUID NOT NULL REFERENCES public.attendance_rules(id) ON DELETE RESTRICT,
  effective_date DATE NOT NULL DEFAULT CURRENT_DATE,
  created_at TIMESTAMPTZ NOT NULL DEFAULT now(),
  UNIQUE (employee_id, effective_date)
);

CREATE INDEX IF NOT EXISTS idx_emp_att_rule_lookup
  ON public.employee_attendance_rule_assignments (company_id, employee_id, effective_date DESC);

CREATE TABLE IF NOT EXISTS public.attendance_records (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  company_id UUID NOT NULL REFERENCES public.companies(id) ON DELETE CASCADE,
  employee_id UUID NOT NULL REFERENCES public.employees(id) ON DELETE CASCADE,
  attendance_date DATE NOT NULL,
  attendance_rule_id UUID REFERENCES public.attendance_rules(id) ON DELETE SET NULL,
  status public.attendance_status_type NOT NULL DEFAULT 'present',
  source TEXT NOT NULL DEFAULT 'web' CHECK (source IN ('web', 'mobile', 'biometric', 'edited')),
  clock_in_at TIMESTAMPTZ,
  clock_out_at TIMESTAMPTZ,
  work_duration_minutes INTEGER NOT NULL DEFAULT 0 CHECK (work_duration_minutes >= 0),
  break_duration_minutes INTEGER NOT NULL DEFAULT 0 CHECK (break_duration_minutes >= 0),
  late_minutes INTEGER NOT NULL DEFAULT 0 CHECK (late_minutes >= 0),
  early_departure_minutes INTEGER NOT NULL DEFAULT 0 CHECK (early_departure_minutes >= 0),
  overtime_minutes INTEGER NOT NULL DEFAULT 0 CHECK (overtime_minutes >= 0),
  notes TEXT,
  created_at TIMESTAMPTZ NOT NULL DEFAULT now(),
  updated_at TIMESTAMPTZ NOT NULL DEFAULT now(),
  UNIQUE (company_id, employee_id, attendance_date),
  CHECK (clock_out_at IS NULL OR clock_in_at IS NULL OR clock_out_at >= clock_in_at)
);

-- Prevent multiple simultaneous active clock-in sessions per employee.
CREATE UNIQUE INDEX IF NOT EXISTS uq_attendance_one_open_session
  ON public.attendance_records (company_id, employee_id)
  WHERE clock_in_at IS NOT NULL AND clock_out_at IS NULL;

CREATE TABLE IF NOT EXISTS public.attendance_break_events (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  company_id UUID NOT NULL REFERENCES public.companies(id) ON DELETE CASCADE,
  attendance_record_id UUID NOT NULL REFERENCES public.attendance_records(id) ON DELETE CASCADE,
  break_start_at TIMESTAMPTZ NOT NULL,
  break_end_at TIMESTAMPTZ,
  duration_minutes INTEGER NOT NULL DEFAULT 0 CHECK (duration_minutes >= 0),
  created_at TIMESTAMPTZ NOT NULL DEFAULT now(),
  CHECK (break_end_at IS NULL OR break_end_at >= break_start_at)
);

-- ---------- 3. Leave Management (Transaction-Based Single Source of Truth) ----------
CREATE TABLE IF NOT EXISTS public.leave_rules (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  company_id UUID NOT NULL REFERENCES public.companies(id) ON DELETE CASCADE,
  leave_type TEXT NOT NULL,
  leave_name TEXT NOT NULL,
  leave_short_name TEXT,
  leave_description TEXT NOT NULL DEFAULT '',
  accrual_frequency TEXT NOT NULL DEFAULT 'yearly' CHECK (accrual_frequency IN ('monthly', 'quarterly', 'half_yearly', 'yearly', 'none')),
  accrual_period TEXT NOT NULL DEFAULT 'start' CHECK (accrual_period IN ('start', 'end')),
  annual_quota NUMERIC(6,2) NOT NULL DEFAULT 0 CHECK (annual_quota >= 0),
  carry_forward_enabled BOOLEAN NOT NULL DEFAULT FALSE,
  max_carry_forward NUMERIC(6,2) NOT NULL DEFAULT 0 CHECK (max_carry_forward >= 0),
  count_weekends BOOLEAN NOT NULL DEFAULT FALSE,
  is_creditable_on_accrual_basis BOOLEAN NOT NULL DEFAULT FALSE,
  is_active BOOLEAN NOT NULL DEFAULT TRUE,
  created_at TIMESTAMPTZ NOT NULL DEFAULT now(),
  updated_at TIMESTAMPTZ NOT NULL DEFAULT now(),
  UNIQUE (company_id, leave_type, leave_name)
);

CREATE TABLE IF NOT EXISTS public.leave_rule_assignments (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  company_id UUID NOT NULL REFERENCES public.companies(id) ON DELETE CASCADE,
  employee_id UUID NOT NULL REFERENCES public.employees(id) ON DELETE CASCADE,
  leave_rule_id UUID NOT NULL REFERENCES public.leave_rules(id) ON DELETE RESTRICT,
  effective_date DATE NOT NULL DEFAULT CURRENT_DATE,
  end_date DATE,
  created_at TIMESTAMPTZ NOT NULL DEFAULT now(),
  UNIQUE (employee_id, leave_rule_id, effective_date),
  CHECK (end_date IS NULL OR end_date >= effective_date)
);

CREATE INDEX IF NOT EXISTS idx_leave_assignments_emp
  ON public.leave_rule_assignments (company_id, employee_id, effective_date DESC);

CREATE TABLE IF NOT EXISTS public.leave_requests (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  company_id UUID NOT NULL REFERENCES public.companies(id) ON DELETE CASCADE,
  employee_id UUID NOT NULL REFERENCES public.employees(id) ON DELETE CASCADE,
  leave_rule_id UUID NOT NULL REFERENCES public.leave_rules(id) ON DELETE RESTRICT,
  leave_type TEXT NOT NULL,
  start_date DATE NOT NULL,
  end_date DATE NOT NULL,
  no_of_full_days INTEGER NOT NULL DEFAULT 0 CHECK (no_of_full_days >= 0),
  no_of_half_days INTEGER NOT NULL DEFAULT 0 CHECK (no_of_half_days >= 0),
  total_days NUMERIC(6,2) NOT NULL CHECK (total_days > 0),
  start_day_session TEXT CHECK (start_day_session IS NULL OR start_day_session IN ('1', '2')),
  end_day_session TEXT CHECK (end_day_session IS NULL OR end_day_session IN ('1', '2')),
  reason_for_leave TEXT NOT NULL,
  reason_for_reject TEXT,
  -- Matches Kredily SPA enum: '0' pending, '1' approved, '2' rejected, '3' cancelled, '4' withdrawn
  request_status TEXT NOT NULL DEFAULT '0' CHECK (request_status IN ('0', '1', '2', '3', '4')),
  reporting_manager_id UUID REFERENCES public.employees(id) ON DELETE SET NULL,
  actioned_by_id UUID REFERENCES public.employees(id) ON DELETE SET NULL,
  applied_at TIMESTAMPTZ NOT NULL DEFAULT now(),
  actioned_at TIMESTAMPTZ,
  updated_at TIMESTAMPTZ NOT NULL DEFAULT now(),
  CHECK (end_date >= start_date)
);

CREATE INDEX IF NOT EXISTS idx_leave_requests_lookup
  ON public.leave_requests (company_id, employee_id, request_status, applied_at DESC);

CREATE TABLE IF NOT EXISTS public.leave_balance_transactions (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  company_id UUID NOT NULL REFERENCES public.companies(id) ON DELETE CASCADE,
  employee_id UUID NOT NULL REFERENCES public.employees(id) ON DELETE CASCADE,
  leave_rule_id UUID NOT NULL REFERENCES public.leave_rules(id) ON DELETE RESTRICT,
  leave_type TEXT NOT NULL,
  tx_type public.leave_tx_type NOT NULL,
  -- Positive for credits/accruals/reversals, negative for approved deductions/penalties.
  amount NUMERIC(7,2) NOT NULL,
  effective_date DATE NOT NULL DEFAULT CURRENT_DATE,
  leave_request_id UUID REFERENCES public.leave_requests(id) ON DELETE SET NULL,
  note TEXT,
  created_by_id UUID REFERENCES public.employees(id) ON DELETE SET NULL,
  created_at TIMESTAMPTZ NOT NULL DEFAULT now()
);

-- Prevent duplicate deduction or reversal transactions for the same leave request.
CREATE UNIQUE INDEX IF NOT EXISTS uq_leave_tx_request_type
  ON public.leave_balance_transactions (leave_request_id, tx_type)
  WHERE leave_request_id IS NOT NULL;

CREATE INDEX IF NOT EXISTS idx_leave_tx_balance
  ON public.leave_balance_transactions (company_id, employee_id, leave_rule_id);

-- Dynamic balance view — single source of truth across Employee, Manager & Admin dashboards.
CREATE OR REPLACE VIEW public.leave_balances_v
WITH (security_invoker = true) AS
SELECT
  a.company_id,
  a.employee_id,
  a.leave_rule_id,
  r.leave_type,
  r.leave_name,
  r.leave_short_name,
  r.annual_quota AS total_allowed,
  COALESCE(SUM(CASE WHEN t.tx_type = 'carry_forward' THEN t.amount ELSE 0 END), 0) AS carry_forward,
  COALESCE(SUM(CASE WHEN t.tx_type IN ('opening', 'accrual', 'adjustment') THEN t.amount ELSE 0 END), 0) AS accrued,
  COALESCE(ABS(SUM(CASE WHEN t.tx_type = 'approved_deduction' THEN t.amount ELSE 0 END)), 0) AS availed,
  COALESCE(ABS(SUM(CASE WHEN t.tx_type = 'penalty' THEN t.amount ELSE 0 END)), 0) AS penalties,
  COALESCE(SUM(t.amount), 0) AS balance
FROM public.leave_rule_assignments a
JOIN public.leave_rules r ON r.id = a.leave_rule_id
LEFT JOIN public.leave_balance_transactions t
  ON t.company_id = a.company_id
  AND t.employee_id = a.employee_id
  AND t.leave_rule_id = a.leave_rule_id
WHERE a.effective_date <= CURRENT_DATE
  AND (a.end_date IS NULL OR a.end_date >= CURRENT_DATE)
  AND r.is_active = TRUE
GROUP BY a.company_id, a.employee_id, a.leave_rule_id, r.leave_type, r.leave_name, r.leave_short_name, r.annual_quota;

-- ---------- 4. Projects, Tasks & Timesheets (Confirmed in Existing SPA) ----------
CREATE TABLE IF NOT EXISTS public.timesheet_projects (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  company_id UUID NOT NULL REFERENCES public.companies(id) ON DELETE CASCADE,
  name TEXT NOT NULL,
  client_name TEXT,
  is_billable BOOLEAN NOT NULL DEFAULT TRUE,
  is_active BOOLEAN NOT NULL DEFAULT TRUE,
  budget_minutes INTEGER CHECK (budget_minutes IS NULL OR budget_minutes >= 0),
  created_by_id UUID REFERENCES public.employees(id) ON DELETE SET NULL,
  created_at TIMESTAMPTZ NOT NULL DEFAULT now(),
  updated_at TIMESTAMPTZ NOT NULL DEFAULT now(),
  UNIQUE (company_id, name)
);

CREATE TABLE IF NOT EXISTS public.timesheet_project_members (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  company_id UUID NOT NULL REFERENCES public.companies(id) ON DELETE CASCADE,
  project_id UUID NOT NULL REFERENCES public.timesheet_projects(id) ON DELETE CASCADE,
  employee_id UUID NOT NULL REFERENCES public.employees(id) ON DELETE CASCADE,
  hourly_rate NUMERIC(10,2),
  created_at TIMESTAMPTZ NOT NULL DEFAULT now(),
  UNIQUE (project_id, employee_id)
);

CREATE TABLE IF NOT EXISTS public.timesheet_tasks (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  company_id UUID NOT NULL REFERENCES public.companies(id) ON DELETE CASCADE,
  project_id UUID NOT NULL REFERENCES public.timesheet_projects(id) ON DELETE CASCADE,
  name TEXT NOT NULL,
  assigned_to_id UUID REFERENCES public.employees(id) ON DELETE SET NULL,
  is_billable BOOLEAN NOT NULL DEFAULT TRUE,
  status TEXT NOT NULL DEFAULT 'open' CHECK (status IN ('open', 'in_progress', 'completed')),
  due_date DATE,
  created_at TIMESTAMPTZ NOT NULL DEFAULT now(),
  updated_at TIMESTAMPTZ NOT NULL DEFAULT now()
);

CREATE TABLE IF NOT EXISTS public.timesheet_logs (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  company_id UUID NOT NULL REFERENCES public.companies(id) ON DELETE CASCADE,
  employee_id UUID NOT NULL REFERENCES public.employees(id) ON DELETE CASCADE,
  project_id UUID NOT NULL REFERENCES public.timesheet_projects(id) ON DELETE RESTRICT,
  task_id UUID REFERENCES public.timesheet_tasks(id) ON DELETE SET NULL,
  log_date DATE NOT NULL,
  start_at TIMESTAMPTZ,
  end_at TIMESTAMPTZ,
  duration_minutes INTEGER NOT NULL CHECK (duration_minutes > 0),
  is_billable BOOLEAN NOT NULL DEFAULT TRUE,
  notes TEXT,
  status public.timesheet_log_status NOT NULL DEFAULT 'draft',
  approved_by_id UUID REFERENCES public.employees(id) ON DELETE SET NULL,
  approved_at TIMESTAMPTZ,
  created_at TIMESTAMPTZ NOT NULL DEFAULT now(),
  updated_at TIMESTAMPTZ NOT NULL DEFAULT now()
);

-- ---------- 5. Payroll Runs (Only real computed records — no fake defaults) ----------
CREATE TABLE IF NOT EXISTS public.payroll_cycles (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  company_id UUID NOT NULL REFERENCES public.companies(id) ON DELETE CASCADE,
  year INTEGER NOT NULL,
  month INTEGER NOT NULL CHECK (month BETWEEN 1 AND 12),
  status TEXT NOT NULL DEFAULT 'draft' CHECK (status IN ('draft', 'processing', 'locked', 'paid')),
  total_gross NUMERIC(16,2) NOT NULL DEFAULT 0,
  total_deductions NUMERIC(16,2) NOT NULL DEFAULT 0,
  total_net NUMERIC(16,2) NOT NULL DEFAULT 0,
  employee_count INTEGER NOT NULL DEFAULT 0,
  created_at TIMESTAMPTZ NOT NULL DEFAULT now(),
  updated_at TIMESTAMPTZ NOT NULL DEFAULT now(),
  UNIQUE (company_id, year, month)
);

CREATE TABLE IF NOT EXISTS public.payroll_payslips (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  company_id UUID NOT NULL REFERENCES public.companies(id) ON DELETE CASCADE,
  cycle_id UUID NOT NULL REFERENCES public.payroll_cycles(id) ON DELETE CASCADE,
  employee_id UUID NOT NULL REFERENCES public.employees(id) ON DELETE CASCADE,
  gross_amount NUMERIC(14,2) NOT NULL,
  deductions_amount NUMERIC(14,2) NOT NULL,
  net_amount NUMERIC(14,2) NOT NULL,
  breakdown_json JSONB NOT NULL DEFAULT '{}'::jsonb,
  created_at TIMESTAMPTZ NOT NULL DEFAULT now(),
  UNIQUE (cycle_id, employee_id)
);

-- ---------- 6. Biometric Device Config (Strictly CEO Only via RLS!) ----------
CREATE TABLE IF NOT EXISTS public.biometric_devices (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  company_id UUID NOT NULL REFERENCES public.companies(id) ON DELETE CASCADE,
  name TEXT NOT NULL,
  serial_number TEXT NOT NULL,
  site_name TEXT,
  is_active BOOLEAN NOT NULL DEFAULT TRUE,
  created_at TIMESTAMPTZ NOT NULL DEFAULT now(),
  UNIQUE (company_id, serial_number)
);
