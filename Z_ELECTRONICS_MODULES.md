# Z Electronics Admin Modules (`Z_ELECTRONICS_MODULES.md`)

## General
- **Overview** (`/admin`): Dual-vertical BI dashboard with date range filters (`Today`, `7d`, `30d`, `90d`, `Year`, `All`), revenue/order/engineering KPIs, SVG activity chart, order status donut, 4 sparkline cards, skills & stock bars, active engineering projects, and recent orders/requests.
- **Reports & Analytics** (`/admin/reports`): Cross-vertical profitability, inventory valuation, procurement spend, and CSV export.

## E-Commerce
- **Products** (`/admin/products`): 40 3D `.glb` components with pricing, SKU, stock, specs, and status.
- **Categories & Brands** (`/admin/categories`): Create/remove categories and manage hardware brands.
- **Inventory** (`/admin/inventory`): Transactional stock adjustments (`adjustStockTransactional`), reorder alerts, and audit movements.
- **Orders** (`/admin/orders`): Fulfillment pipeline, Razorpay verification, tracking, and AI Core Team assignment.
- **Customers** (`/admin/customers`): Aggregated buyer directory with lifetime spend and slide-over order history.
- **Payments & Revenue** (`/admin/payments`): Captured vs pending vs refunded vs GST tax vs engineering milestone revenue.

## Engineering & Projects
- **Project Requests** (`/admin/project-requests`): Intake review drawer and 1-click conversion into active engineering projects.
- **Projects** (`/admin/projects`): Execution tracking (`approved → assigned → in_progress → testing → delivered → completed`) and progress %.
- **Engineering Community** (`/admin/team`): Core Team & community engineer profiles, skills, and performance scores.
- **Project Assignment** (`/admin/assignments`): Assign engineers and project roles (`Embedded`, `Hardware`, `Software`, `Lead`).
- **Tasks & Milestones** (`/admin/tasks`): Create and update milestone task statuses.
- **Engineering Workspace** (`/admin/workspace`): Circuit schematics, PCB Gerbers, firmware refs, and bench test reports.
- **Quotations & Billing** (`/admin/quotations`): Itemized quotes (dev, labour, hardware, PCB, software, testing, 18% GST) and status/payment tracking.
- **Component Allocation** (`/admin/allocations`): Request, approve/reserve from inventory, and return unused project components.

## Procurement, Customer Experience & Administration
- **Suppliers** (`/admin/suppliers`) & **Purchase Orders** (`/admin/purchase-orders`): Vendor management and goods-received inventory restock.
- **Support & Enquiries** (`/admin/support`), **Promotions** (`/admin/promotions`), **Communications** (`/admin/communications`).
- **Team & Permissions** (`/admin/permissions`), **Website Management** (`/admin/website`), **Settings** (`/admin/settings`).
