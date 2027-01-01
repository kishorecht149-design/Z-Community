# YoungMinds Agency — Source Forensic Analysis (`YOUNGMINDS_SOURCE_ANALYSIS.md`)

## 1. Repository Structure & Tech Stack
- **Source Repo**: `https://github.com/kishorecht149-design/youngminds.git`
- **Admin Frontend**: `youngminds/n.html` (5,505-line single-file SPA shell with inline CSS & vanilla JS + Chart.js, paired with `assets/theme.css` and `assets/theme.js`).
- **Backend**: `youngminds/backend/server.js` (5,295-line Express + MongoDB + JWT/cookie auth + AI assistant + SSE `/api/events`).
- **Launcher**: `admin/index.html` (health-check preloader redirecting to `/admin`).

## 2. Design System & Exact Measurements
- **Fonts**: `DM Sans` (`300, 400, 500, 600, 700, 800`) and `DM Mono` (`400, 500`).
- **Dark Theme Tokens (`:root`)**:
  - `--bg: #080909` (root canvas), `--bg2: #0e0f10` (sidebar/cards/tables/modals), `--bg3: #141516` (inputs/table headers/inner cards), `--bg4: #1a1b1d` (elevated pills/chips), `--bg5: #202224` (badge tracks).
  - `--border: rgba(255,255,255,0.06)`, `--border2: rgba(255,255,255,0.11)`, `--border3: rgba(255,255,255,0.18)`.
  - `--text: #f0f0f0`, `--muted: #5a5c60`, `--muted2: #2e3033`, `--muted3: #888`.
  - `--accent: #e8c547` (signature gold), `--green: #3ecf8e`, `--red: #f87171`, `--blue: #60a5fa`, `--orange: #fb923c`, `--purple: #a78bfa`, `--teal: #2dd4bf`.
- **Light Theme Tokens (`assets/theme.css` `html[data-theme="light"]`)**:
  - `--bg: #fff9df`, `--bg2: #fffdf2`, `--bg3: #fff4bd`, `--bg4: #f6e6a3`, `--bg5: #ecd98d`, `--text: #15130c`, `--accent: #9f6b00`.
  - Default `localStorage.getItem("ym-theme") || "dark"` (with instant sun/moon toggle button `.ym-theme-toggle` mounted in `.tb-r`).
- **Shell Geometry**:
  - `.app`: `display: flex; height: 100vh; overflow: hidden;`
  - `.sidebar`: `width: 216px; flex-shrink: 0; background: var(--bg2); border-right: 1px solid var(--border);`
  - `.topbar`: `height: 50px; padding: 0 20px; border-bottom: 1px solid var(--border);`
  - `.content`: `flex: 1; overflow-y: auto; padding: 20px;`
  - `.scard`: `background: var(--bg2); border: 1px solid var(--border); border-radius: 10px; padding: 16px 18px;`
  - `.detail-panel`: `width: 480px; right: 0; slide-over drawer with .dp-header, .dp-body, .dp-footer`.
  - `.modal`: `width: 560px; max-height: 90vh; border-radius: 12px;`.
  - `.ai-fab`: fixed bottom-right `#e8c547` pill opening `.ai-panel` (`width: 340px`).

## 3. Source Module & API Inventory (`youngminds/n.html` → `server.js`)
| YoungMinds Module | Source View / API | Key Interactions | Z Electronics Target Equivalent |
|---|---|---|---|
| Overview (`view-overview`) | `ov-stats`, `ov-line-chart`, `ov-donut-chart`, 4 sparkline `.scard`s, 3 breakdown `.ov-card`s, 2 `.ov-sections` | Drill-down click on KPIs, date/status filters, live refresh | Dual-Vertical Overview (E-commerce + Engineering BI, date filters) |
| Revenue & Payments (`view-revenue`) | `/api/orders`, payment ledger | Revenue KPIs, payment/refund breakdown, reconciliation | Payments & Revenue (`/admin/payments`) + Quotations & Billing |
| Notices & Resets (`view-comm`) | Announcements & credentials reset | Broadcast notices, system alerts | Communications (`/admin/communications`) |
| Chats (`view-chat`) | Room list + message thread | Internal channels, message delete | Engineering Workspace & Comms (`/admin/workspace`) |
| Board of Members (`view-board`) | `/api/board-members/admin` | Add/edit/remove members, skill chips, live status toggle | Engineering Community (`/admin/team`) |
| Services & Packages (`view-services`, `view-packages`) | `/api/services` | Storefront service/package CMS | Website Management (`/admin/website`) + Promotions (`/admin/promotions`) |
| Hiring & Projects (`app-*`, `prj-*`) | `/api/applications`, `/api/projects` | Status pipeline, slide-over `.detail-panel`, member assignment | Project Requests, Projects, Project Assignment, Tasks & Milestones, Component Allocation |
| AI Assistant (`.ai-fab` / `.ai-panel`) | `/api/ai/assist` | Floating contextual admin assistant | Z-Intelligence Admin (`✦ Z-AI Assist`) |
