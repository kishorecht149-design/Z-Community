'use client';

import React, { useEffect, useState } from 'react';
import { Bot, Check } from 'lucide-react';
import { AdminShell } from '@/components/admin/AdminShell';
import type { CoreTeamMember, Order } from '@/types/ecosystem';

interface AssignmentSuggestion {
  order_id: string;
  order_number: string;
  candidates: {
    member: CoreTeamMember;
    score: number;
    reasons: string[];
  }[];
}

export default function AdminOrdersPage() {
  const [orders, setOrders] = useState<Order[]>([]);
  const [members, setMembers] = useState<CoreTeamMember[]>([]);
  const [suggestions, setSuggestions] = useState<AssignmentSuggestion[]>([]);
  const [manualMember, setManualMember] = useState<Record<string, string>>({});
  const [msg, setMsg] = useState<string | null>(null);

  const loadAll = async () => {
    const [ordRes, teamRes, aiRes] = await Promise.all([
      fetch('/api/orders'),
      fetch('/api/team'),
      fetch('/api/intelligence'),
    ]);
    if (ordRes.status === 401 || teamRes.status === 403) {
      window.location.href = '/admin/login';
      return;
    }
    const ordData = await ordRes.json();
    const teamData = await teamRes.json();
    const aiData = await aiRes.json();
    setOrders(ordData.orders || []);
    setMembers(teamData.members || []);
    setSuggestions(aiData.assignment_suggestions || []);
  };

  useEffect(() => {
    loadAll();
  }, []);

  const assignOrder = async (orderId: string, memberId: string, notes?: string) => {
    const res = await fetch('/api/assignments', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        order_id: orderId,
        team_member_id: memberId,
        technical_notes: notes || 'Approved by Sujith. Complete bench verification & ESD kitting.',
      }),
    });
    if (res.ok) {
      setMsg('Order assigned and Core Member notified immediately.');
      loadAll();
    }
  };

  return (
    <AdminShell>
      <div className="space-y-8">
        <div>
          <p className="text-xs uppercase tracking-[0.16em] text-[#A86C3B]">
            Order Fulfillment & Z-Intelligence
          </p>
          <h1 className="font-[family-name:var(--font-kalnia)] text-3xl sm:text-4xl font-light mt-1">
            Orders & Assignment Control
          </h1>
        </div>

        {msg && (
          <div className="rounded bg-[#192A3D] border border-[#00A6C7] p-3 text-xs text-[#00A6C7]">
            {msg}
          </div>
        )}

        {/* AI Assignment Recommendations */}
        {suggestions.length > 0 && (
          <div className="rounded-[12px] bg-[#192A3D] border border-[#00A6C7]/45 p-6 space-y-4">
            <div className="flex items-center gap-2 text-[#00A6C7]">
              <Bot className="w-5 h-5" />
              <h2 className="font-[family-name:var(--font-kalnia)] text-2xl text-[#F3EDE0]">
                Z-Intelligence Assignment Recommendations (Requires Sujith Approval)
              </h2>
            </div>

            {suggestions.map((sug) => {
              const top = sug.candidates[0];
              if (!top) return null;
              return (
                <div
                  key={sug.order_id}
                  className="rounded-[8px] bg-[#101D2B] p-4 border border-[#F3EDE0]/10 flex flex-wrap items-center justify-between gap-4"
                >
                  <div>
                    <p className="text-xs font-mono text-[#00A6C7]">
                      Order {sug.order_number} → Recommended: {top.member.full_name} ({top.score}% fit)
                    </p>
                    <ul className="mt-1 text-xs text-[#9FB0C2] list-disc list-inside">
                      {top.reasons.map((r, i) => (
                        <li key={i}>{r}</li>
                      ))}
                    </ul>
                  </div>
                  <button
                    type="button"
                    onClick={() =>
                      assignOrder(
                        sug.order_id,
                        top.member.id,
                        `Z-Intelligence matched (${top.reasons[0]}). Approved by Sujith.`
                      )
                    }
                    className="inline-flex items-center gap-1.5 px-4 py-2 rounded bg-[#00A6C7] text-[#101D2B] text-xs font-semibold uppercase tracking-[0.06em] cursor-pointer"
                  >
                    <Check className="w-4 h-4" />
                    <span>Approve & Assign</span>
                  </button>
                </div>
              );
            })}
          </div>
        )}

        {/* All Orders Table */}
        <div className="space-y-4">
          {orders.map((o) => (
            <div
              key={o.id}
              className="rounded-[12px] bg-[#192A3D] border border-[#F3EDE0]/15 p-6 flex flex-wrap items-center justify-between gap-6"
            >
              <div className="space-y-1">
                <p className="text-xs font-mono text-[#00A6C7]">
                  {o.order_number} · {o.invoice_number}
                </p>
                <h3 className="font-[family-name:var(--font-kalnia)] text-xl">{o.customer_name}</h3>
                <p className="text-xs text-[#9FB0C2]">
                  {o.items.length} line items · Total ₹{o.total_inr.toLocaleString('en-IN')} · Payment:{' '}
                  <strong className="text-[#F3EDE0]">{o.payment_status}</strong>
                </p>
                {o.assigned_member_name && (
                  <p className="text-xs text-[#A86C3B]">Assigned to: {o.assigned_member_name}</p>
                )}
              </div>

              <div className="flex flex-wrap items-center gap-3">
                <span className="z-badge bg-[#101D2B] text-[#F3EDE0] border border-[#F3EDE0]/20">
                  {o.status.replace(/_/g, ' ')}
                </span>

                {!o.assigned_member_id && o.payment_status === 'captured' && (
                  <div className="flex items-center gap-2">
                    <select
                      value={manualMember[o.id] || members[0]?.id || ''}
                      onChange={(e) =>
                        setManualMember((prev) => ({ ...prev, [o.id]: e.target.value }))
                      }
                      className="bg-[#101D2B] border border-[#F3EDE0]/20 rounded px-3 py-1.5 text-xs"
                    >
                      {members
                        .filter((m) => m.is_active)
                        .map((m) => (
                          <option key={m.id} value={m.id}>
                            {m.full_name} ({m.performance.weighted_total}%)
                          </option>
                        ))}
                    </select>
                    <button
                      type="button"
                      onClick={() => assignOrder(o.id, manualMember[o.id] || members[0]?.id)}
                      className="px-3 py-1.5 rounded bg-[#A86C3B] text-white text-xs font-semibold cursor-pointer"
                    >
                      Assign
                    </button>
                  </div>
                )}
              </div>
            </div>
          ))}
        </div>
      </div>
    </AdminShell>
  );
}
