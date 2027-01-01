# Z Electronics — Database Architecture (`Z_DATABASE_ARCHITECTURE.md`)

## 1. Existing Schema (`supabase/migrations/001_initial_schema.sql`)
Already defines core tables: `categories`, `products`, `orders`, `order_items`, `core_team_members`, `assignments`, `audits`, `activity_logs`, `stock_movements`.

## 2. Target Relational Extensions (`004_dual_vertical_and_automation.sql`)
- **E-Commerce & Procurement**: `brands`, `suppliers`, `purchase_orders`, `purchase_order_items`, `promotions`, `support_tickets`, `returns_refunds`.
- **Engineering Services**: `project_requests`, `engineering_projects`, `project_assignments`, `project_tasks`, `engineering_quotations`, `component_allocations`, `workspace_deliverables`, `engineer_payouts`.
- **Engineering Community**: `engineer_applications` (`id`, `full_name`, `email`, `phone`, `skills`, `specialisation`, `experience_years`, `portfolio_url`, `github_url`, `linkedin_url`, `availability`, `status`: `pending | approved | rejected`, `reviewed_by`, `created_at`).
- **Automation Engine**: `notification_logs` (`id`, `event_type`, `channel`: `email | whatsapp | in_app`, `recipient`, `subject`, `payload`, `status`: `sent | queued | failed | unconfigured`, `provider_ref`, `error_message`, `created_at`).
