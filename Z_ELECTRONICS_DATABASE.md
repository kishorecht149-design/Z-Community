# Z Electronics Database Schema (`Z_ELECTRONICS_DATABASE.md`)

Persisted in `EcosystemDatabase` (`src/lib/data/ecosystem-store.ts` & `src/types/ecosystem.ts`, backed by `/tmp/z-electronics-ecosystem-db.json` + Supabase migrations):
- **E-Commerce**: `categories`, `brands`, `products`, `orders`, `stock_movements`, `suppliers`, `purchase_orders`, `promotions`, `support_tickets`.
- **Engineering & Projects**: `projects` (featured blueprints), `project_requests`, `active_projects`, `project_tasks`, `quotations`, `component_allocations`, `workspace_deliverables`.
- **Team, Operations & Governance**: `team_members`, `assignments`, `audits`, `conversations`, `messages`, `notifications`, `activity_logs`, `ai_recommendations`, `site_settings`, `admin_roles`.
