# Z Electronics — UI/UX Preservation Plan (`Z_UI_UX_PRESERVATION_PLAN.md`)

## 1. Public Storefront & Hero Lock
- **`/` (`KineticHomepage.tsx`, `KineticHero.tsx`, `kinetic-home.css`)**: Locked Kinetic Lab template with looping `hero-bg.webp`, `Mozilla Headline` + `Pliant` + `Onest` fonts, scroll-driven `view-timeline` animations, and `#f3f3f2` / `#111014` neo-brutalist system. **Zero redesign.**
- **`/components` & `/components/[slug]`**: Locked Kinetic Lab shopping pages with 40 real `.glb` 3D models via `GlbModelViewer.tsx` (`IntersectionObserver` context management, black spotlight stage).
- **New Public Community Pages (`/community`, `/community/apply`)**: Built strictly using the exact Kinetic Lab CSS tokens (`kinetic-home.css`, `.k-card`, `.k-panel`, `.m-btn`, `KineticShell.tsx`).

## 2. Admin Portal Visual Lock (YoungMinds Reference)
- **`/admin/*` (`AdminShell.tsx`, `admin-ym.css`)**: Preserves YoungMinds `n.html` (`216px` sidebar, `50px` topbar, `DM Sans` + `DM Mono`, `#080909` / `#0e0f10` / `#e8c547` dark mode) and `assets/theme.css` (`#fff9df` / `#fffdf2` / `#9f6b00` light mode toggle), `.ym-scard`, `.ym-ov-card`, `.ym-tbl-wrap`, `.ym-detail-panel`, and `.ym-ai-fab`.
