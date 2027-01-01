-- Z-Electronics Dual-Vertical & Automation Schema Extension (004)
-- Adds Procurement, Engineering Services, Community Applications, Payouts, and Automation Logs

CREATE TABLE IF NOT EXISTS brands (
  id TEXT PRIMARY KEY,
  name TEXT NOT NULL,
  slug TEXT UNIQUE NOT NULL,
  website TEXT,
  description TEXT,
  status TEXT NOT NULL DEFAULT 'active',
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

CREATE TABLE IF NOT EXISTS suppliers (
  id TEXT PRIMARY KEY,
  name TEXT NOT NULL,
  contact_person TEXT,
  email TEXT,
  phone TEXT,
  address TEXT,
  payment_terms TEXT DEFAULT 'Net 30 Days',
  status TEXT NOT NULL DEFAULT 'active',
  notes TEXT,
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

CREATE TABLE IF NOT EXISTS purchase_orders (
  id TEXT PRIMARY KEY,
  po_number TEXT UNIQUE NOT NULL,
  supplier_id TEXT REFERENCES suppliers(id),
  total_cost_inr NUMERIC(12,2) NOT NULL DEFAULT 0,
  status TEXT NOT NULL DEFAULT 'ordered',
  payment_status TEXT NOT NULL DEFAULT 'unpaid',
  expected_date DATE,
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

CREATE TABLE IF NOT EXISTS engineer_applications (
  id TEXT PRIMARY KEY,
  full_name TEXT NOT NULL,
  email TEXT NOT NULL,
  phone TEXT,
  education_or_background TEXT,
  specialisation TEXT NOT NULL,
  skills TEXT[] NOT NULL DEFAULT '{}',
  experience_years INTEGER NOT NULL DEFAULT 0,
  portfolio_url TEXT,
  github_url TEXT,
  linkedin_url TEXT,
  availability TEXT DEFAULT 'part_time',
  areas_of_interest TEXT,
  status TEXT NOT NULL DEFAULT 'pending',
  reviewed_by TEXT,
  review_notes TEXT,
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

CREATE TABLE IF NOT EXISTS engineering_projects (
  id TEXT PRIMARY KEY,
  project_code TEXT UNIQUE NOT NULL,
  request_id TEXT,
  title TEXT NOT NULL,
  customer_name TEXT NOT NULL,
  customer_email TEXT NOT NULL,
  category TEXT NOT NULL,
  description TEXT,
  budget_inr NUMERIC(12,2) NOT NULL DEFAULT 0,
  status TEXT NOT NULL DEFAULT 'approved',
  priority TEXT NOT NULL DEFAULT 'medium',
  progress_percent INTEGER NOT NULL DEFAULT 0,
  expected_completion DATE,
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

CREATE TABLE IF NOT EXISTS project_tasks (
  id TEXT PRIMARY KEY,
  project_id TEXT REFERENCES engineering_projects(id) ON DELETE CASCADE,
  title TEXT NOT NULL,
  description TEXT,
  assigned_engineer_id TEXT,
  priority TEXT NOT NULL DEFAULT 'medium',
  status TEXT NOT NULL DEFAULT 'todo',
  progress_percent INTEGER NOT NULL DEFAULT 0,
  due_date DATE,
  milestone_order INTEGER NOT NULL DEFAULT 1
);

CREATE TABLE IF NOT EXISTS engineering_quotations (
  id TEXT PRIMARY KEY,
  quote_number TEXT UNIQUE NOT NULL,
  project_id TEXT REFERENCES engineering_projects(id),
  customer_name TEXT NOT NULL,
  customer_email TEXT NOT NULL,
  project_title TEXT NOT NULL,
  total_inr NUMERIC(12,2) NOT NULL DEFAULT 0,
  paid_inr NUMERIC(12,2) NOT NULL DEFAULT 0,
  status TEXT NOT NULL DEFAULT 'draft',
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

CREATE TABLE IF NOT EXISTS component_allocations (
  id TEXT PRIMARY KEY,
  allocation_code TEXT UNIQUE NOT NULL,
  project_id TEXT REFERENCES engineering_projects(id) ON DELETE CASCADE,
  product_id TEXT NOT NULL,
  requested_qty INTEGER NOT NULL,
  allocated_qty INTEGER NOT NULL DEFAULT 0,
  consumed_qty INTEGER NOT NULL DEFAULT 0,
  returned_qty INTEGER NOT NULL DEFAULT 0,
  unit_cost_inr NUMERIC(12,2) NOT NULL DEFAULT 0,
  status TEXT NOT NULL DEFAULT 'requested',
  requested_by TEXT NOT NULL,
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

CREATE TABLE IF NOT EXISTS engineer_payouts (
  id TEXT PRIMARY KEY,
  payout_code TEXT UNIQUE NOT NULL,
  project_id TEXT REFERENCES engineering_projects(id),
  member_id TEXT NOT NULL,
  milestone_title TEXT NOT NULL,
  amount_inr NUMERIC(12,2) NOT NULL,
  status TEXT NOT NULL DEFAULT 'pending',
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

CREATE TABLE IF NOT EXISTS notification_logs (
  id TEXT PRIMARY KEY,
  event_type TEXT NOT NULL,
  channel TEXT NOT NULL,
  recipient TEXT NOT NULL,
  subject TEXT NOT NULL,
  body TEXT NOT NULL,
  status TEXT NOT NULL,
  provider_message_id TEXT,
  error TEXT,
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

CREATE INDEX IF NOT EXISTS idx_notif_logs_event ON notification_logs(event_type, created_at DESC);
CREATE INDEX IF NOT EXISTS idx_eng_apps_status ON engineer_applications(status, created_at DESC);
