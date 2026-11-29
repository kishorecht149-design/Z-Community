# Z-Electronics Digital Ecosystem

**Tagline:** *FROM COMPONENTS TO CREATIONS.*

A unified Next.js + TypeScript + Tailwind CSS + Three.js + Supabase PostgreSQL ecosystem connecting three synchronized applications:

1. **Customer Storefront (`/`)** — Editorial component marketplace, interactive Three.js 3D PCB experience, 14 engineering categories, component compatibility finder, tutorials & datasheets, Razorpay checkout with backend HMAC-SHA256 verification, GST-ready invoices, order tracking, custom project requests, and Z-Intelligence technical assistant.
2. **Core Team Portal (`/team`)** — Invitation-only internal engineering workspace (using **Core Team / Core Members / Core Community** terminology), assigned order execution, real-time channels & order threads, quality audit submissions with evidence, and transparent 35/25/20/20 performance scoring.
3. **Admin Command Centre (`/admin`)** — Super Admin **Sujith**'s operations cockpit with revenue/order analytics, product & pricing CRUD, transactional stock adjustments & CSV export, AI-assisted order assignment approvals, Core Team score & feedback management, audit sign-offs, Z-Intelligence demand forecasting, live `/api/health` monitoring, and immutable activity logs.

---

## Quick Start (Local Development)

```bash
npm install
cp .env.example .env.local
npm run dev
```

Open `http://localhost:3000`.

### Demo Access Credentials
- **Admin Command Centre (`/admin/login`):** `sujith@z-electronics.in` / `Sujith@ZE2026`
- **Core Team Portal (`/team/login`):** `arjun.menon@z-electronics.in` (or `kavya.nair@z-electronics.in`) / `CoreTeam@2026`

---

## Database & Migrations (Supabase PostgreSQL)

Run the SQL migrations in order inside your Supabase SQL Editor or via Supabase CLI:
1. `supabase/migrations/001_initial_schema.sql` — Normalized schema (`users`, `profiles`, `roles`, `permissions`, `products`, `categories`, `inventory`, `stock_movements`, `orders`, `order_items`, `payments`, `shipments`, `team_members`, `assignments`, `audits`, `audit_evidence`, `performance_scores`, `feedback`, `conversations`, `messages`, `notifications`, `activity_logs`, `ai_recommendations`, etc.).
2. `supabase/migrations/002_rls_and_functions.sql` — Row Level Security policies, immutable `activity_logs` trigger, and transactional `deduct_inventory_for_order` / `adjust_inventory_transactional` RPCs.
3. `supabase/migrations/003_seed_data.sql` — Roles, permissions, and all 14 component categories.

---

## Missing Configuration Checklist (Production Readiness)

| Variable | Purpose | Behaviour When Unset |
| --- | --- | --- |
| `NEXT_PUBLIC_SUPABASE_URL`, `NEXT_PUBLIC_SUPABASE_ANON_KEY`, `SUPABASE_SERVICE_ROLE_KEY` | Shared PostgreSQL, Auth, Storage, Realtime | Falls back to synchronized local operational store in `/tmp` |
| `NEXT_PUBLIC_RAZORPAY_KEY_ID`, `RAZORPAY_KEY_SECRET`, `RAZORPAY_WEBHOOK_SECRET` | Razorpay checkout & HMAC-SHA256 verification | Orders remain `pending_payment` (never simulated as paid) |
| `GEMINI_API_KEY` | Z-Intelligence LLM synthesis | Uses deterministic grounded retrieval over live catalogue & orders |
| `NEXT_PUBLIC_SENTRY_DSN` | Error tracking | `/api/health` reports `not_configured` |

See `docs/INFRASTRUCTURE_BUDGET.md` for the ₹1,000–₹3,000/month hosting and service plan.
