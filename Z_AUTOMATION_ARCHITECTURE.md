# Z Electronics — Automation & Communication Architecture (`Z_AUTOMATION_ARCHITECTURE.md`)

## 1. Central Event Bus (`src/lib/automations/engine.ts`)
- **Events**: `ORDER_CONFIRMED`, `ORDER_SHIPPED`, `LOW_STOCK_ALERT`, `PROJECT_REQUEST_SUBMITTED`, `QUOTATION_SENT`, `ENGINEER_ASSIGNED`, `TASK_ASSIGNED`, `APPLICATION_SUBMITTED`, `APPLICATION_APPROVED`, `APPLICATION_REJECTED`.
- **Channels**:
  1. **In-App Notifications** (`db.notifications` — always active).
  2. **Email Provider** (Resend REST API via `RESEND_API_KEY` + `EMAIL_FROM`, or SMTP via `SMTP_HOST`).
  3. **WhatsApp Business Cloud API** (`WHATSAPP_ACCESS_TOKEN` + `WHATSAPP_PHONE_NUMBER_ID` — only sent when user has opted in and credentials are set).

## 2. Honesty & Delivery Logging Guarantee
- Every dispatch writes a `NotificationLog` record (`id`, `event_type`, `channel`, `recipient`, `subject`, `status`: `'sent' | 'failed' | 'unconfigured'`, `provider_message_id?`, `error?`, `created_at`).
- If `RESEND_API_KEY` or `WHATSAPP_ACCESS_TOKEN` is absent, status is recorded truthfully as `'unconfigured'` — **never** reported as sent.
- Admin can inspect all delivery logs and retry failed dispatches in `/admin/communications` / `/admin/logs`.
