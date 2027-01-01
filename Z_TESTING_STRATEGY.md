# Z Electronics — Testing Strategy (`Z_TESTING_STRATEGY.md`)

## 1. Static & Build Gates
- `npm run typecheck` (`tsc --noEmit`) — zero TypeScript errors.
- `npm run build` (`next build`) — all public, team, admin, and API routes compile cleanly.

## 2. End-to-End Workflow Acceptance Tests
1. **E-Commerce Flow**: Product stock check → `POST /api/orders` → Payment capture → `adjustStockTransactional` deduction → Admin order status update → Cancellation restores stock without duplicate credits.
2. **Procurement Flow**: Low stock detection → `create_purchase_order` → `receive_purchase_order` increments stock & writes `StockMovement`.
3. **Engineering Project Flow**: `POST /api/projects/requests` → Admin converts to `ActiveEngineeringProject` → Assigns engineer → Creates task → Allocates component (`approve_allocation`) → Returns unused unit (`return_allocation`).
4. **Community Onboarding Flow**: `POST /api/community/apply` → Admin approves in `/admin/applications` → `CoreTeamMember` created → Engineer logs into `/team` and sees assigned project.
5. **Automation Logging**: Every triggered event records a `NotificationLog` with accurate `'sent' | 'unconfigured' | 'failed'` status.
