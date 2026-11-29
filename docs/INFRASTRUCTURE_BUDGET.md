# Z-Electronics Infrastructure & Budget Plan (₹1,000 – ₹3,000 / month)

## Cost-Conscious Managed Architecture

| Layer | Service | Plan / Tier | Est. Monthly Cost (INR) | Notes |
| --- | --- | --- | --- | --- |
| **Frontend & API Hosting** | Vercel / Cloudflare Pages | Hobby / Pro Starter | ₹0 – ₹1,650 | Next.js App Router, SSR, edge caching |
| **Database, Auth, Storage, Realtime** | Supabase | Free Tier → Pro (when scaling) | ₹0 – ₹2,100 | 500 MB PostgreSQL, 1 GB Storage, 2M Realtime msgs |
| **Bandwidth & CDN** | Cloudflare Free CDN | Free | ₹0 | DNS, SSL, static asset caching, rate limiting |
| **AI API (Z-Intelligence)** | Google Gemini 2.0 Flash | Pay-as-you-go | ₹150 – ₹450 | Grounded technical Q&A only (~10k–30k queries/mo) |
| **Payment Gateway** | Razorpay | Standard | 2% per transaction | ₹0 fixed monthly fee; pay-per-captured-order |
| **Error & Uptime Monitoring** | Sentry Dev + UptimeRobot | Free | ₹0 | 5,000 error events/mo + 5-min `/api/health` checks |
| **Domain & Transactional Email** | `.in` Domain + Resend Free | Annualized | ₹120 / mo | ~₹1,400/yr domain; Resend 3,000 emails/mo free |

**Total Estimated Initial Monthly Spend:**
- **Launch / Early Production:** **₹270 – ₹1,200 / month** (Supabase Free + Vercel Hobby + Gemini Flash pay-as-you-go + `.in` domain).
- **Scaling Production (Pro DB):** **₹2,250 – ₹2,850 / month** (within the ₹1,000–₹3,000 budget).
