# Supabase Setup for Kredily HRMS

This project preserves the original Kredily React SPA and connects its existing API endpoints to Supabase PostgreSQL + Supabase Auth + Supabase Realtime without adding CRM or generic audit-log modules.

## 1. Apply Migrations in Supabase

Open your Supabase project SQL Editor (`https://supabase.com/dashboard/project/pcnrpyqatlpyenwgemvc/sql/new`) and execute the five migration files in order:

1. `supabase/migrations/202612210001_hrms_schema.sql` — creates company-isolated tables for employees, roles/manager designation, sensitive/compensation split tables, work-week rules & assignments, attendance rules & records, leave rules/assignments/ledger/requests, existing timesheet projects/tasks/logs, payroll cycles/payslips, and CEO-only biometric devices.
2. `supabase/migrations/202612210002_hrms_rls_and_realtime.sql` — enables strict Row Level Security matching the exact 8-capability matrix, adds transactional RPCs (`decide_leave_request`, `clock_in_employee`, `clock_out_employee`), and enables Supabase Realtime for the live dashboard tables.
3. `supabase/migrations/202612210003_profile_photos_storage.sql` — adds `employee_logo` and `employee_logo_type` columns on `public.employees`, creates the private `profile-photos` Supabase Storage bucket (2 MB ceiling, PNG/JPEG/WebP only), and enforces company-isolated Storage RLS policies.
4. `supabase/migrations/202612210004_company_logo_storage.sql` — adds `logo` and `logo_type` columns on `public.companies`, adds the admin-only `companies_update` RLS policy, and adds company-logo Storage RLS policies under `{company_id}/company-logo/logo.{ext}` inside the private `profile-photos` bucket.
5. `supabase/migrations/202612210005_company_profile_and_settings.sql` — adds company overview/social columns on `public.companies`, adds `head_employee_id` on `public.departments`, and creates RLS-protected tables for `company_addresses` (Registered/Corporate/Branch Office), `company_grades`, `company_announcements`, `company_custom_fields`, `company_bank_accounts`, and `company_settings`.

## 2. Configure Environment Variables

Set these environment variables in AI Studio Secrets (or local `.env`, never commit real keys):

- `SUPABASE_URL` — your Supabase project URL (`https://pcnrpyqatlpyenwgemvc.supabase.co`)
- `SUPABASE_PUBLISHABLE_KEY` — your Supabase publishable key (`sb_publishable_...`)
- `SUPABASE_SERVICE_ROLE_KEY` *(optional, server-side only)* — required only for privileged server-side onboarding of new Supabase Auth accounts without disrupting the logged-in admin session.

## 3. Create Your First Company & CEO Account

After running both migrations, create your first Auth user in Supabase Auth (or sign up) and link it to a `companies` row and an `employees` row with `admin_role = 'ceo'`. All subsequent employees created via HR default strictly to `admin_role = NULL, is_manager = false` (Basic Employee).

## 4. How the Backend Handles Unmigrated vs. Live Mode

- While `SUPABASE_URL` / `SUPABASE_PUBLISHABLE_KEY` are configured and the HRMS tables exist, the server executes live Supabase Auth + PostgreSQL queries (enforcing RLS and emitting real-time permission/data updates).
- Until those migrations are run in Supabase, the server clearly reports the database status via `/api/supabase/status` and does **not** fake database writes or fabricate Supabase success responses.
