# Z Electronics — System Architecture (`Z_SYSTEM_ARCHITECTURE.md`)

## 1. Application Layers
1. **Presentation Layer (Next.js 15 App Router)**:
   - **Public Storefront & Services**: Kinetic Lab theme (`kinetic-home.css`), Three.js `GlbModelViewer.tsx` (`public/models/*.glb`).
   - **Engineering Community Portal**: Public `/community` + `/community/apply` + authenticated `/team/*`.
   - **Admin Command Centre**: YoungMinds-reengineered obsidian/light shell (`AdminShell.tsx`, `admin-ym.css`) with 6 sidebar sections and `/api/admin/operations`.
2. **Business Logic & Workflow Layer (`src/lib/`)**:
   - `auth/session.ts`: HMAC-signed cookie sessions + RBAC (`super_admin`, `admin`, `inventory_manager`, `order_manager`, `engineering_lead`, `finance_manager`, `core_member`).
   - `payments/razorpay.ts`: Order creation, signature verification, webhook verification.
   - `automations/engine.ts` *(to be built)*: Central event bus (`ORDER_CONFIRMED`, `ORDER_SHIPPED`, `LOW_STOCK_ALERT`, `PROJECT_REQUEST_SUBMITTED`, `ENGINEER_ASSIGNED`, `TASK_ASSIGNED`, `APPLICATION_REVIEWED`, `QUOTATION_SENT`) dispatching to Email, WhatsApp, and In-App notification logs.
3. **Persistence Layer (`src/lib/data/`)**:
   - Primary target: Supabase PostgreSQL (`supabase/migrations/001..004`) when `NEXT_PUBLIC_SUPABASE_URL` & `SUPABASE_SERVICE_ROLE_KEY` are configured.
   - Local fallback: `/tmp/z-electronics-ecosystem-db.json` (`ecosystem-store.ts`) for offline/sandbox continuity.
