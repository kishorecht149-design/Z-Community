'use client';

import React, { useEffect, useState } from 'react';
import { Activity, Bot } from 'lucide-react';
import { AdminShell } from '@/components/admin/AdminShell';
import type { InventoryForecastItem } from '@/lib/ai/z-intelligence';

interface HealthSnapshot {
  status: string;
  uptime_seconds: number;
  api_latency_ms: number;
  integrations: Record<string, string>;
}

export default function AdminIntelligencePage() {
  const [forecast, setForecast] = useState<InventoryForecastItem[]>([]);
  const [health, setHealth] = useState<HealthSnapshot | null>(null);

  useEffect(() => {
    fetch('/api/intelligence')
      .then((r) => {
        if (r.status === 403) window.location.href = '/admin/login';
        return r.json();
      })
      .then((d) => setForecast(d.inventory_forecast || []));

    fetch('/api/health')
      .then((r) => r.json())
      .then((d) => setHealth(d));
  }, []);

  return (
    <AdminShell>
      <div className="space-y-8">
        <div>
          <p className="text-xs uppercase tracking-[0.16em] text-[#00A6C7]">
            Z-Intelligence Layer
          </p>
          <h1 className="font-[family-name:var(--font-kalnia)] text-3xl sm:text-4xl font-light mt-1">
            Inventory Forecasting & Platform Telemetry
          </h1>
        </div>

        {/* Real Platform Health Telemetry */}
        {health && (
          <div className="rounded-[12px] bg-[#192A3D] border border-[#00A6C7]/40 p-6 space-y-4">
            <div className="flex items-center gap-2 text-[#00A6C7]">
              <Activity className="w-5 h-5" />
              <h2 className="font-[family-name:var(--font-kalnia)] text-2xl text-[#F3EDE0]">
                Live Platform Monitoring
              </h2>
            </div>
            <div className="grid sm:grid-cols-3 gap-4 text-sm">
              <div className="rounded bg-[#101D2B] p-4">
                <p className="text-xs text-[#9FB0C2]">API Status & Latency</p>
                <p className="text-lg font-semibold text-[#00A6C7] mt-1">
                  {health.status.toUpperCase()} · {health.api_latency_ms} ms
                </p>
              </div>
              <div className="rounded bg-[#101D2B] p-4">
                <p className="text-xs text-[#9FB0C2]">Server Uptime</p>
                <p className="text-lg font-semibold mt-1">{health.uptime_seconds}s</p>
              </div>
              <div className="rounded bg-[#101D2B] p-4 space-y-1 text-xs">
                {Object.entries(health.integrations).map(([k, v]) => (
                  <div key={k} className="flex justify-between">
                    <span className="text-[#9FB0C2]">{k}</span>
                    <span className="text-[#F3EDE0] font-mono">{v}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        )}

        {/* Inventory Demand Forecasting */}
        <div className="rounded-[12px] bg-[#192A3D] border border-[#F3EDE0]/15 p-6 space-y-4">
          <div className="flex items-center gap-2 text-[#A86C3B]">
            <Bot className="w-5 h-5" />
            <h2 className="font-[family-name:var(--font-kalnia)] text-2xl text-[#F3EDE0]">
              Inventory Demand & Reorder Intelligence
            </h2>
          </div>

          <div className="overflow-x-auto">
            <table className="w-full text-sm">
              <thead>
                <tr className="border-b border-[#F3EDE0]/15 text-left text-xs uppercase tracking-[0.08em] text-[#9FB0C2]">
                  <th className="py-3">SKU</th>
                  <th className="py-3">Component</th>
                  <th className="py-3 text-right">Stock</th>
                  <th className="py-3 text-right">Est. Days Left</th>
                  <th className="py-3 text-right">Recommended Reorder</th>
                  <th className="py-3 text-right">Urgency</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[#F3EDE0]/10">
                {forecast.map((f) => (
                  <tr key={f.product_id}>
                    <td className="py-3 font-mono text-xs text-[#00A6C7]">{f.sku}</td>
                    <td className="py-3">{f.name}</td>
                    <td className="py-3 text-right">{f.stock_available}</td>
                    <td className="py-3 text-right">{f.estimated_days_remaining}d</td>
                    <td className="py-3 text-right font-semibold">
                      {f.recommended_reorder_qty > 0 ? `+${f.recommended_reorder_qty}` : '—'}
                    </td>
                    <td className="py-3 text-right uppercase text-xs">{f.urgency}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </AdminShell>
  );
}
