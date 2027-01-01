# Z Electronics — Module Dependency Map (`Z_MODULE_DEPENDENCY_MAP.md`)

```
[Auth & RBAC (session.ts)]
   ├── protects ──▶ [/admin/* & /api/admin/operations]
   └── protects ──▶ [/team/* & /api/team, /api/audits, /api/messages]

[Products & Categories & Brands]
   ├── feeds ──▶ [/components & /components/[slug] (3D GlbModelViewer)]
   ├── feeds ──▶ [Inventory (adjustStockTransactional)]
   │                ├── deducted by ──▶ [Orders (/checkout → /api/orders)]
   │                ├── allocated to ──▶ [Component Allocation (/admin/allocations)]
   │                ├── restocked by ──▶ [Purchase Orders (/admin/purchase-orders)]
   │                └── triggers ─────▶ [Automation: LOW_STOCK_ALERT]

[Customer Project Requests (/projects/custom)]
   ├── reviewed in ──▶ [/admin/project-requests]
   ├── quoted in ────▶ [Quotations & Billing (/admin/quotations)]
   └── converted to ─▶ [Engineering Projects (/admin/projects)]
                          ├── staffed via ──▶ [Project Assignment (/admin/assignments)]
                          ├── tracked via ──▶ [Tasks & Milestones (/admin/tasks)]
                          ├── files in ─────▶ [Engineering Workspace (/admin/workspace)]
                          └── parts via ────▶ [Component Allocation (/admin/allocations)]

[Public Community (/community & /community/apply)]
   └── reviewed in ──▶ [/admin/applications] ── provisions ──▶ [Engineering Community (/admin/team) & /team]

[Central Event Bus (src/lib/automations/engine.ts)]
   └── logs every dispatch ──▶ [notification_logs] (Email / WhatsApp / In-App)
```
