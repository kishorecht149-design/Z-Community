# Z Electronics — Dependency-First Implementation Roadmap (`Z_IMPLEMENTATION_ROADMAP.md`)

## Phase 1: Foundation, RBAC & Supabase Migration Schema
- Add `004_dual_vertical_and_automation.sql` for engineering, procurement, community applications, and notification logs.
- Enforce role-based permissions (`AdminRoleDef`) server-side in `/api/admin/operations`.

## Phase 2: Automation & Notification Engine
- Implement `src/lib/automations/engine.ts` with Email (Resend) + WhatsApp Cloud API provider abstractions, idempotency keys, and `notification_logs` persistence.
- Wire triggers into order status, low-stock threshold, project requests, quotations, engineer assignments, tasks, and community applications.

## Phase 3: Vertical 3 — Public Engineering Community (`/community` & `/community/apply`)
- Build public `/community` landing page & engineer showcase (respecting public opt-in) in the Kinetic Lab design system.
- Build `/community/apply` submitting to `POST /api/community/apply`.
- Build `/admin/applications` in YoungMinds Admin style to review, approve (auto-provisioning `CoreTeamMember` + triggering `APPLICATION_APPROVED`), or reject applicants.
- Enhance `/team` authenticated portal so approved engineers see their assigned `ActiveEngineeringProject`s, `ProjectTask`s, and `WorkspaceDeliverable`s.

## Phase 4: Returns, Refunds & Engineering Payouts
- Add return-to-stock inspection workflow in `/admin/support` & `/admin/orders`.
- Add engineer milestone payout ledger in `/admin/quotations` & `/admin/payments`.

## Phase 5: End-to-End Verification & Acceptance Testing
- Execute `tsc --noEmit`, `npm run build`, and automated API integration tests covering both E-Commerce and Engineering/Community workflows.
