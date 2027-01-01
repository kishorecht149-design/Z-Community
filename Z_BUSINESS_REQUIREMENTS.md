# Z Electronics — Business Requirements (`Z_BUSINESS_REQUIREMENTS.md`)

## 1. Three Connected Business Verticals
1. **Vertical 1 — Electronics E-Commerce**:
   - Sell physical electronics (Arduino, ESP32/ESP8266, Raspberry Pi, sensors, modules, actuators, power, tools) backed by 40 verified 3D `.glb` models.
   - Real-time stock validation, cart, Razorpay checkout, GST-compliant invoices, shipment tracking, returns & refunds, and supplier procurement.
2. **Vertical 2 — Engineering Services & Project Development**:
   - Public project enquiry (`/projects/custom`) → Admin review (`/admin/project-requests`) → Itemized quotation (`/admin/quotations`) → Active project (`/admin/projects`) → Skill-matched engineer assignment (`/admin/assignments`) → Tasks/Milestones (`/admin/tasks`) → Workspace deliverables (`/admin/workspace`) → Component allocation (`/admin/allocations`) → Completion & payouts.
3. **Vertical 3 — Z Electronics Engineering Community**:
   - Public `/community` hub explaining domains, opportunities, and member benefits.
   - Public `/community/apply` application form entering `/admin/applications`.
   - Admin approval provisions an authenticated engineer account with access to `/team` workspace, tasks, deliverables, and notifications.

## 2. Non-Negotiable Operational Rules
- Preserve public storefront design (`/`, `/components`, `/projects`) and 3D `.glb` assets.
- Preserve YoungMinds `n.html` / `theme.css` visual fidelity in `/admin/*`.
- Zero fake success messages: unconfigured Email/WhatsApp providers must log `unconfigured` status rather than claiming delivery.
- Transactional stock safety: never allow negative stock or duplicate order/allocation deductions.
