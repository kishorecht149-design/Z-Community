import { NextResponse } from 'next/server';
import { readDb } from '@/lib/data/ecosystem-store';
import { isSupabaseConfigured } from '@/lib/supabase/server';
import { getRazorpayConfig } from '@/lib/payments/razorpay';

export async function GET() {
  const started = performance.now();
  const db = readDb();
  const razorpay = getRazorpayConfig();
  const supabaseReady = isSupabaseConfigured();
  const geminiReady = Boolean(
    process.env.GEMINI_API_KEY && !process.env.GEMINI_API_KEY.includes('your-gemini')
  );
  const sentryReady = Boolean(process.env.NEXT_PUBLIC_SENTRY_DSN);

  const latencyMs = Math.round((performance.now() - started) * 100) / 100;

  return NextResponse.json({
    status: 'operational',
    timestamp: new Date().toISOString(),
    uptime_seconds: Math.round(process.uptime()),
    api_latency_ms: latencyMs,
    integrations: {
      supabase_postgresql: supabaseReady ? 'connected' : 'local_fallback_active',
      razorpay_gateway: razorpay.configured ? 'configured' : 'credentials_required',
      gemini_ai: geminiReady ? 'configured' : 'grounded_retrieval_active',
      sentry_monitoring: sentryReady ? 'configured' : 'not_configured',
    },
    telemetry: {
      active_products: db.products.filter((p) => !p.is_archived).length,
      low_stock_alerts: db.products.filter(
        (p) => !p.is_archived && p.stock_available <= p.reorder_level
      ).length,
      total_orders: db.orders.length,
      pending_audits: db.audits.filter((a) => a.status === 'pending_review').length,
    },
  });
}
