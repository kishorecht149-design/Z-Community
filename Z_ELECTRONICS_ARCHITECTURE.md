# Z Electronics Dual-Vertical Architecture (`Z_ELECTRONICS_ARCHITECTURE.md`)

## 1. Overview
Z Electronics operates as a unified Next.js 15 App Router + TypeScript + Three.js + Supabase/JSON-backed ecosystem serving two connected business verticals through a single YoungMinds-reengineered Admin Command Portal:
- **Vertical 1 — Electronics Commerce**: 40 interactive 3D `.glb` electronic components, categories & brands, transactional inventory, customer orders, Razorpay payment verification, suppliers & purchase orders.
- **Vertical 2 — Engineering Services & Project Development**: Customer project requests, engineering projects, community engineer directory, skill-matched assignments, tasks & milestones, workspace deliverables, itemized quotations & billing, and project component allocation.

## 2. Visual & Shell Architecture
- **Shell**: `src/components/admin/AdminShell.tsx` + `src/app/admin/admin-ym.css`
  - `216px` fixed sidebar (`--bg2`) with 6 domain sections (`GENERAL`, `E-COMMERCE`, `ENGINEERING & PROJECTS`, `PROCUREMENT`, `CUSTOMER EXPERIENCE`, `ADMINISTRATION`) and live badge counts.
  - `50px` sticky topbar with API health indicator, sync timestamp, storefront/engineering portal links, admin user chip, YoungMinds Light/Dark theme toggle (`data-ym-theme="dark" | "light"`), and Refresh control.
  - Floating `✦ Z-AI Assist` FAB + contextual drawer wired to `/api/intelligence`.
- **Auth & Security**: Every `/admin/*` server page validates `getServerSession()` + `isAdminRole(session.role)` and `/api/admin/operations` enforces server-side admin session verification on every GET and POST action.
