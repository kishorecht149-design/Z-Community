# Z Electronics Connected Workflows (`Z_ELECTRONICS_WORKFLOWS.md`)

1. **Customer Order & Stock Workflow**: Order placed → Admin confirms/updates status in `/admin/orders` → cancellation/refund automatically restores stock via `adjustStockTransactional(..., 'order_restore', ...)`.
2. **Low Stock & Procurement Workflow**: Low stock alert triggers in Overview/Inventory → Admin creates PO in `/admin/purchase-orders` → `Receive & Stock In` atomically increments `stock_available` and writes a `StockMovement` record.
3. **Engineering Request → Active Project Workflow**: Customer request in `/admin/project-requests` → `Approve & Convert to Project` creates an `ActiveEngineeringProject` in `/admin/projects` → Engineers assigned in `/admin/assignments` → Tasks tracked in `/admin/tasks` → Deliverables uploaded in `/admin/workspace`.
4. **Project Component Allocation Workflow**: Engineer requests SKU in `/admin/allocations` → Admin clicks `Approve & Reserve` → `adjustStockTransactional` deducts from warehouse stock with project attribution (`ALC-...`) → Unused units can be returned via `Return 1 Unit`, restoring stock cleanly.
5. **Dual-Vertical Financial Reporting**: E-commerce captured Razorpay revenue and engineering quotation milestone payments roll up separately and together on `/admin` Overview, `/admin/payments`, and `/admin/reports`.
