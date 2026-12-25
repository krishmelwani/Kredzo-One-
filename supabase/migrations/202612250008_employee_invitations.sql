-- KredFlow HRMS — Dynamic Employee Invitations & Account Activation
-- Migration: 202612250008_employee_invitations.sql
--
-- Purpose:
--   Stores hashed invitation tokens for newly created/imported employees so they can
--   activate their accounts and set their own password via /invite?token=<rawToken>.
--   Raw invitation tokens and passwords are NEVER stored in PostgreSQL.

CREATE TABLE IF NOT EXISTS public.employee_invitations (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  company_id UUID NOT NULL REFERENCES public.companies(id) ON DELETE CASCADE,
  employee_id UUID NOT NULL REFERENCES public.employees(id) ON DELETE CASCADE,
  email TEXT NOT NULL,
  token_hash TEXT NOT NULL UNIQUE,
  status TEXT NOT NULL DEFAULT 'pending'
    CHECK (status IN ('pending', 'accepted', 'expired', 'revoked')),
  delivery_status TEXT NOT NULL DEFAULT 'pending'
    CHECK (delivery_status IN ('pending', 'sent', 'failed')),
  delivery_error TEXT,
  expires_at TIMESTAMPTZ NOT NULL,
  sent_at TIMESTAMPTZ,
  accepted_at TIMESTAMPTZ,
  invited_by_employee_id UUID REFERENCES public.employees(id) ON DELETE SET NULL,
  created_at TIMESTAMPTZ NOT NULL DEFAULT now(),
  updated_at TIMESTAMPTZ NOT NULL DEFAULT now()
);

-- Guarantee at most ONE active pending invitation per employee at any time.
CREATE UNIQUE INDEX IF NOT EXISTS uq_employee_invitations_active_pending
  ON public.employee_invitations (employee_id)
  WHERE status = 'pending';

CREATE INDEX IF NOT EXISTS idx_employee_invitations_company_status
  ON public.employee_invitations (company_id, status, created_at DESC);

CREATE INDEX IF NOT EXISTS idx_employee_invitations_employee
  ON public.employee_invitations (employee_id, created_at DESC);

CREATE INDEX IF NOT EXISTS idx_employee_invitations_email_lower
  ON public.employee_invitations (lower(email));

-- Enable strict Row-Level Security.
-- Anonymous / public visitors CANNOT query invitations directly; token validation
-- and account activation happen strictly on the backend using the service role key.
ALTER TABLE public.employee_invitations ENABLE ROW LEVEL SECURITY;

DROP POLICY IF EXISTS employee_invitations_select ON public.employee_invitations;
CREATE POLICY employee_invitations_select ON public.employee_invitations
  FOR SELECT
  TO authenticated
  USING (
    company_id = public.current_employee_company_id()
    AND (
      public.has_capability('edit_profiles')
      OR public.has_capability('create_manage_admins')
    )
  );

DROP POLICY IF EXISTS employee_invitations_insert ON public.employee_invitations;
CREATE POLICY employee_invitations_insert ON public.employee_invitations
  FOR INSERT
  TO authenticated
  WITH CHECK (
    company_id = public.current_employee_company_id()
    AND (
      public.has_capability('edit_profiles')
      OR public.has_capability('create_manage_admins')
    )
  );

DROP POLICY IF EXISTS employee_invitations_update ON public.employee_invitations;
CREATE POLICY employee_invitations_update ON public.employee_invitations
  FOR UPDATE
  TO authenticated
  USING (
    company_id = public.current_employee_company_id()
    AND (
      public.has_capability('edit_profiles')
      OR public.has_capability('create_manage_admins')
    )
  )
  WITH CHECK (
    company_id = public.current_employee_company_id()
    AND (
      public.has_capability('edit_profiles')
      OR public.has_capability('create_manage_admins')
    )
  );

DROP POLICY IF EXISTS employee_invitations_delete ON public.employee_invitations;
CREATE POLICY employee_invitations_delete ON public.employee_invitations
  FOR DELETE
  TO authenticated
  USING (false);
