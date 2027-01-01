import crypto from 'node:crypto';
import type { EcosystemDatabase } from '@/lib/data/ecosystem-store';
import type { NotificationLog } from '@/types/ecosystem';

export type AutomationEventType =
  | 'ORDER_CONFIRMED'
  | 'ORDER_SHIPPED'
  | 'LOW_STOCK_ALERT'
  | 'PROJECT_REQUEST_SUBMITTED'
  | 'QUOTATION_SENT'
  | 'ENGINEER_ASSIGNED'
  | 'TASK_ASSIGNED'
  | 'APPLICATION_SUBMITTED'
  | 'APPLICATION_APPROVED'
  | 'APPLICATION_REJECTED';

export interface AutomationPayload {
  eventType: AutomationEventType;
  inAppRecipientId?: string;
  emailTo?: string;
  whatsappTo?: string;
  whatsappOptIn?: boolean;
  subject: string;
  body: string;
  linkUrl?: string;
  category?: string;
}

async function sendEmailViaResend(
  to: string,
  subject: string,
  text: string
): Promise<{ status: 'sent' | 'failed' | 'unconfigured'; id?: string; error?: string }> {
  const apiKey = process.env.RESEND_API_KEY;
  const from = process.env.EMAIL_FROM || 'Z-Electronics Lab <noreply@z-electronics.in>';
  if (!apiKey) {
    return { status: 'unconfigured', error: 'RESEND_API_KEY is not configured' };
  }
  try {
    const res = await fetch('https://api.resend.com/emails', {
      method: 'POST',
      headers: {
        Authorization: `Bearer ${apiKey}`,
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({ from, to: [to], subject, text }),
    });
    const data = await res.json();
    if (!res.ok) {
      return { status: 'failed', error: data?.message || `HTTP ${res.status}` };
    }
    return { status: 'sent', id: data?.id };
  } catch (err) {
    return {
      status: 'failed',
      error: err instanceof Error ? err.message : 'Email request failed',
    };
  }
}

async function sendWhatsAppCloud(
  toPhone: string,
  text: string
): Promise<{ status: 'sent' | 'failed' | 'unconfigured'; id?: string; error?: string }> {
  const token = process.env.WHATSAPP_ACCESS_TOKEN;
  const phoneNumberId = process.env.WHATSAPP_PHONE_NUMBER_ID;
  if (!token || !phoneNumberId) {
    return {
      status: 'unconfigured',
      error: 'WHATSAPP_ACCESS_TOKEN / WHATSAPP_PHONE_NUMBER_ID not configured',
    };
  }
  try {
    const res = await fetch(
      `https://graph.facebook.com/v20.0/${phoneNumberId}/messages`,
      {
        method: 'POST',
        headers: {
          Authorization: `Bearer ${token}`,
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          messaging_product: 'whatsapp',
          to: toPhone.replace(/[^0-9]/g, ''),
          type: 'text',
          text: { body: text },
        }),
      }
    );
    const data = await res.json();
    if (!res.ok) {
      return {
        status: 'failed',
        error: data?.error?.message || `HTTP ${res.status}`,
      };
    }
    return { status: 'sent', id: data?.messages?.[0]?.id };
  } catch (err) {
    return {
      status: 'failed',
      error: err instanceof Error ? err.message : 'WhatsApp request failed',
    };
  }
}

export async function dispatchAutomationEvent(
  db: EcosystemDatabase,
  input: AutomationPayload
): Promise<NotificationLog[]> {
  const logs: NotificationLog[] = [];
  const now = new Date().toISOString();

  // 1. In-App Notification (always persisted)
  const recipientId = input.inAppRecipientId || 'sujith';
  db.notifications.unshift({
    id: `notif-${crypto.randomUUID().slice(0, 8)}`,
    recipient_id: recipientId,
    title: input.subject,
    body: input.body,
    category: input.category || input.eventType.toLowerCase(),
    link_url: input.linkUrl,
    is_read: false,
    created_at: now,
  });

  const inAppLog: NotificationLog = {
    id: `nlog-${crypto.randomUUID().slice(0, 8)}`,
    event_type: input.eventType,
    channel: 'in_app',
    recipient: recipientId,
    subject: input.subject,
    body: input.body,
    status: 'sent',
    created_at: now,
  };
  db.notification_logs.unshift(inAppLog);
  logs.push(inAppLog);

  // 2. Email Channel (truthful delivery logging)
  if (input.emailTo) {
    const emailRes = await sendEmailViaResend(
      input.emailTo,
      input.subject,
      input.body
    );
    const emailLog: NotificationLog = {
      id: `nlog-${crypto.randomUUID().slice(0, 8)}`,
      event_type: input.eventType,
      channel: 'email',
      recipient: input.emailTo,
      subject: input.subject,
      body: input.body,
      status: emailRes.status,
      provider_message_id: emailRes.id,
      error: emailRes.error,
      created_at: now,
    };
    db.notification_logs.unshift(emailLog);
    logs.push(emailLog);
  }

  // 3. WhatsApp Channel (opt-in + configured provider)
  if (input.whatsappTo && input.whatsappOptIn !== false) {
    const waRes = await sendWhatsAppCloud(
      input.whatsappTo,
      `${input.subject}\n\n${input.body}`
    );
    const waLog: NotificationLog = {
      id: `nlog-${crypto.randomUUID().slice(0, 8)}`,
      event_type: input.eventType,
      channel: 'whatsapp',
      recipient: input.whatsappTo,
      subject: input.subject,
      body: input.body,
      status: waRes.status,
      provider_message_id: waRes.id,
      error: waRes.error,
      created_at: now,
    };
    db.notification_logs.unshift(waLog);
    logs.push(waLog);
  }

  return logs;
}
