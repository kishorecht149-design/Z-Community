'use client';

import React, { useEffect, useState } from 'react';
import { Search, Printer, CheckCircle2, Clock } from 'lucide-react';
import { Navbar } from '@/components/storefront/Navbar';
import { Footer } from '@/components/storefront/Footer';
import type { Order } from '@/types/ecosystem';

export default function OrdersPage() {
  const [query, setQuery] = useState('ZE-2026-1001');
  const [order, setOrder] = useState<Order | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);

  const fetchOrder = async (orderNum: string) => {
    setLoading(true);
    setError(null);
    try {
      const res = await fetch(`/api/orders?order_number=${encodeURIComponent(orderNum)}`);
      const data = await res.json();
      if (!res.ok) {
        setOrder(null);
        setError(data.error || 'Order not found');
      } else {
        setOrder(data.order);
      }
    } catch {
      setError('Failed to query order status');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    const params = new URLSearchParams(window.location.search);
    const q = params.get('q') || 'ZE-2026-1001';
    setQuery(q);
    fetchOrder(q);
  }, []);

  const stages = [
    'paid',
    'assigned',
    'in_assembly',
    'audit_submitted',
    'approved',
    'shipped',
    'delivered',
  ];

  return (
    <div className="min-h-screen flex flex-col bg-[#101D2B] text-[#F3EDE0]">
      <Navbar />
      <main className="flex-1 z-gutter py-12">
        <p className="text-xs uppercase tracking-[0.18em] text-[#A86C3B] mb-2">
          Real-Time Order Telemetry & GST Invoice
        </p>
        <h1 className="font-[family-name:var(--font-kalnia)] text-4xl sm:text-5xl font-light mb-8">
          Track Your Order
        </h1>

        <form
          onSubmit={(e) => {
            e.preventDefault();
            fetchOrder(query);
          }}
          className="flex flex-wrap gap-3 max-w-xl mb-10"
        >
          <div className="relative flex-1 min-w-[220px]">
            <Search className="w-4 h-4 text-[#9FB0C2] absolute left-3 top-1/2 -translate-y-1/2" />
            <input
              type="text"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Enter Order Number (e.g. ZE-2026-1001 or ZE-2026-1002)"
              className="w-full bg-[#192A3D] border border-[#F3EDE0]/20 rounded-[4px] pl-9 pr-3 py-2.5 text-sm text-[#F3EDE0]"
            />
          </div>
          <button
            type="submit"
            disabled={loading}
            className="px-5 py-2.5 rounded-[4px] bg-[#00A6C7] text-[#101D2B] text-xs font-semibold uppercase tracking-[0.08em] cursor-pointer"
          >
            {loading ? 'Checking…' : 'Track Order'}
          </button>
        </form>

        {error && (
          <div className="rounded-[10px] border border-red-500/40 bg-red-950/30 p-5 text-sm text-red-200">
            {error}
          </div>
        )}

        {order && (
          <div className="space-y-8">
            {/* Pipeline Progress */}
            <div className="rounded-[12px] bg-[#192A3D] border border-[#F3EDE0]/15 p-6">
              <div className="flex flex-wrap items-center justify-between gap-4 mb-6">
                <div>
                  <p className="text-xs uppercase tracking-[0.12em] text-[#00A6C7]">
                    {order.order_number}
                  </p>
                  <h2 className="font-[family-name:var(--font-kalnia)] text-2xl">
                    {order.customer_name}
                  </h2>
                </div>
                <span className="z-badge bg-[#101D2B] text-[#00A6C7] border border-[#00A6C7]/40">
                  Status: {order.status.replace(/_/g, ' ')}
                </span>
              </div>

              <div className="grid grid-cols-2 sm:grid-cols-4 lg:grid-cols-7 gap-3">
                {stages.map((st, idx) => {
                  const currentIdx = stages.indexOf(order.status);
                  const reached = currentIdx >= idx;
                  return (
                    <div
                      key={st}
                      className={`rounded-[6px] p-3 border text-xs ${
                        reached
                          ? 'bg-[#101D2B] border-[#00A6C7] text-[#F3EDE0]'
                          : 'bg-[#101D2B]/40 border-[#F3EDE0]/10 text-[#9FB0C2]'
                      }`}
                    >
                      <div className="flex items-center gap-1.5 mb-1">
                        {reached ? (
                          <CheckCircle2 className="w-3.5 h-3.5 text-[#00A6C7]" />
                        ) : (
                          <Clock className="w-3.5 h-3.5" />
                        )}
                        <span className="uppercase tracking-[0.06em] text-[10px]">
                          Step {idx + 1}
                        </span>
                      </div>
                      <p className="font-medium capitalize">{st.replace(/_/g, ' ')}</p>
                    </div>
                  );
                })}
              </div>
            </div>

            {/* GST-Ready Tax Invoice */}
            <div className="rounded-[12px] bg-[#FFFFFF] text-[#101D2B] p-8 print:p-0">
              <div className="flex flex-wrap items-start justify-between gap-4 border-b border-[#101D2B]/15 pb-6">
                <div>
                  <p className="text-xs uppercase tracking-[0.14em] text-[#A86C3B] font-semibold">
                    Tax Invoice (GST Ready)
                  </p>
                  <h3 className="font-[family-name:var(--font-kalnia)] text-3xl mt-1">
                    {order.invoice_number}
                  </h3>
                  <p className="text-xs text-[#5C5349] mt-1">
                    Z-Electronics Engineering Labs Pvt. Ltd. · GSTIN: 29AAACZ1234F1Z5
                  </p>
                </div>
                <button
                  type="button"
                  onClick={() => window.print()}
                  className="inline-flex items-center gap-2 rounded-[4px] bg-[#101D2B] text-[#F3EDE0] px-4 py-2 text-xs font-medium uppercase tracking-[0.08em] cursor-pointer print:hidden"
                >
                  <Printer className="w-4 h-4" />
                  <span>Print GST Invoice</span>
                </button>
              </div>

              <div className="grid sm:grid-cols-2 gap-6 py-6 text-sm border-b border-[#101D2B]/15">
                <div>
                  <p className="text-xs uppercase tracking-[0.1em] text-[#5C5349] mb-1">Billed To</p>
                  <p className="font-semibold">{order.customer_name}</p>
                  <p>{order.shipping_address.line1}</p>
                  <p>
                    {order.shipping_address.city}, {order.shipping_address.state} —{' '}
                    {order.shipping_address.pincode}
                  </p>
                  {order.billing_gstin && (
                    <p className="mt-1 font-medium">Customer GSTIN: {order.billing_gstin}</p>
                  )}
                </div>
                <div className="sm:text-right">
                  <p className="text-xs uppercase tracking-[0.1em] text-[#5C5349] mb-1">Payment</p>
                  <p className="capitalize font-medium">Status: {order.payment_status}</p>
                  {order.razorpay_payment_id && (
                    <p className="text-xs text-[#5C5349]">Razorpay ID: {order.razorpay_payment_id}</p>
                  )}
                  <p className="text-xs text-[#5C5349] mt-1">
                    Date: {new Date(order.created_at).toLocaleDateString('en-IN')}
                  </p>
                </div>
              </div>

              <table className="w-full text-sm my-6">
                <thead>
                  <tr className="border-b border-[#101D2B]/20 text-left text-xs uppercase tracking-[0.08em] text-[#5C5349]">
                    <th className="py-2">SKU</th>
                    <th className="py-2">Component</th>
                    <th className="py-2 text-right">Qty</th>
                    <th className="py-2 text-right">Unit (₹)</th>
                    <th className="py-2 text-right">Total (₹)</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-[#101D2B]/10">
                  {order.items.map((item) => (
                    <tr key={item.id}>
                      <td className="py-3 font-mono text-xs">{item.sku}</td>
                      <td className="py-3">{item.product_name}</td>
                      <td className="py-3 text-right">{item.quantity}</td>
                      <td className="py-3 text-right">{item.unit_price_inr.toLocaleString('en-IN')}</td>
                      <td className="py-3 text-right font-medium">
                        {item.line_total_inr.toLocaleString('en-IN')}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>

              <div className="flex justify-end">
                <div className="w-full max-w-xs space-y-1.5 text-sm">
                  <div className="flex justify-between">
                    <span className="text-[#5C5349]">Taxable Subtotal</span>
                    <span>₹{order.subtotal_inr.toLocaleString('en-IN')}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-[#5C5349]">IGST / CGST+SGST (18%)</span>
                    <span>₹{order.gst_amount_inr.toLocaleString('en-IN')}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-[#5C5349]">Shipping</span>
                    <span>₹{order.shipping_inr.toLocaleString('en-IN')}</span>
                  </div>
                  <div className="flex justify-between font-bold text-base pt-2 border-t border-[#101D2B]/20">
                    <span>Invoice Total</span>
                    <span>₹{order.total_inr.toLocaleString('en-IN')}</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        )}
      </main>
      <Footer />
    </div>
  );
}
