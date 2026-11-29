'use client';

import React, { useState } from 'react';
import Script from 'next/script';
import Link from 'next/link';
import { ShieldCheck, AlertTriangle } from 'lucide-react';
import { Navbar } from '@/components/storefront/Navbar';
import { Footer } from '@/components/storefront/Footer';
import { useCart } from '@/components/storefront/CartProvider';

declare global {
  interface Window {
    Razorpay?: new (options: Record<string, unknown>) => { open: () => void };
  }
}

export default function CheckoutPage() {
  const { items, subtotalInr, clearCart } = useCart();
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [line1, setLine1] = useState('');
  const [city, setCity] = useState('');
  const [stateName, setStateName] = useState('');
  const [pincode, setPincode] = useState('');
  const [gstin, setGstin] = useState('');
  const [submitting, setSubmitting] = useState(false);
  const [statusMessage, setStatusMessage] = useState<string | null>(null);
  const [createdOrderNumber, setCreatedOrderNumber] = useState<string | null>(null);
  const [razorpayPendingNotice, setRazorpayPendingNotice] = useState(false);

  const gst = Number((subtotalInr * 0.18).toFixed(2));
  const shipping = subtotalInr >= 3000 || subtotalInr === 0 ? 0 : 120;
  const total = Number((subtotalInr + gst + shipping).toFixed(2));

  const handlePlaceOrder = async (e: React.FormEvent) => {
    e.preventDefault();
    if (items.length === 0) return;
    setSubmitting(true);
    setStatusMessage(null);
    setRazorpayPendingNotice(false);

    try {
      const res = await fetch('/api/orders', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          customer_name: name,
          customer_email: email,
          billing_gstin: gstin || undefined,
          shipping_address: { line1, city, state: stateName, pincode, phone },
          items: items.map((i) => ({ product_id: i.product.id, quantity: i.quantity })),
        }),
      });
      const data = await res.json();
      if (!res.ok) {
        setStatusMessage(data.error || 'Could not create order');
        setSubmitting(false);
        return;
      }

      setCreatedOrderNumber(data.order.order_number);

      if (!data.razorpay?.configured || !window.Razorpay) {
        setRazorpayPendingNotice(true);
        setSubmitting(false);
        return;
      }

      const rzp = new window.Razorpay({
        key: data.razorpay.key_id,
        amount: data.razorpay.amount_paise,
        currency: 'INR',
        name: 'Z-Electronics',
        description: `Order ${data.order.order_number}`,
        order_id: data.razorpay.razorpay_order_id,
        prefill: { name, email, contact: phone },
        handler: async (response: {
          razorpay_order_id: string;
          razorpay_payment_id: string;
          razorpay_signature: string;
        }) => {
          const verifyRes = await fetch('/api/orders/verify', {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({
              order_id: data.order.id,
              ...response,
            }),
          });
          const verifyData = await verifyRes.json();
          if (verifyRes.ok && verifyData.verified) {
            clearCart();
            setStatusMessage(`Payment verified! Order ${data.order.order_number} is now paid and queued for Sujith’s Core Team assignment.`);
          } else {
            setStatusMessage(verifyData.error || 'Payment verification failed.');
          }
        },
      });
      rzp.open();
    } catch {
      setStatusMessage('Network error creating checkout order.');
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="min-h-screen flex flex-col bg-[#101D2B] text-[#F3EDE0]">
      <Script src="https://checkout.razorpay.com/v1/checkout.js" strategy="lazyOnload" />
      <Navbar />
      <main className="flex-1 z-gutter py-12">
        <p className="text-xs uppercase tracking-[0.18em] text-[#A86C3B] mb-2">
          Verified Checkout & GST Billing
        </p>
        <h1 className="font-[family-name:var(--font-kalnia)] text-4xl sm:text-5xl font-light mb-8">
          Complete Your Order
        </h1>

        {razorpayPendingNotice && createdOrderNumber && (
          <div className="mb-8 rounded-[10px] border border-[#A86C3B] bg-[#192A3D] p-6">
            <div className="flex items-start gap-3">
              <AlertTriangle className="w-5 h-5 text-[#A86C3B] shrink-0 mt-0.5" />
              <div className="space-y-2 text-sm">
                <p className="font-semibold text-[#F3EDE0]">
                  Order {createdOrderNumber} created (Status: Pending Payment)
                </p>
                <p className="text-[#9FB0C2]">
                  Razorpay live/test credentials (<code>NEXT_PUBLIC_RAZORPAY_KEY_ID</code> &{' '}
                  <code>RAZORPAY_KEY_SECRET</code>) are not configured in <code>.env.local</code>.
                  Per Z-Electronics security policy, payments are never simulated—inventory deduction
                  and fulfillment trigger only after cryptographic Razorpay signature/webhook verification.
                </p>
                <Link
                  href={`/orders?q=${createdOrderNumber}`}
                  className="inline-block text-[#00A6C7] underline"
                >
                  View Order {createdOrderNumber} & GST Invoice →
                </Link>
              </div>
            </div>
          </div>
        )}

        {statusMessage && (
          <div className="mb-8 rounded-[10px] border border-[#00A6C7] bg-[#192A3D] p-5 text-sm">
            {statusMessage}
          </div>
        )}

        <form onSubmit={handlePlaceOrder} className="grid lg:grid-cols-12 gap-8 items-start">
          <div className="lg:col-span-7 rounded-[12px] bg-[#192A3D] border border-[#F3EDE0]/15 p-6 space-y-4">
            <h2 className="font-[family-name:var(--font-kalnia)] text-2xl mb-2">
              Shipping & GST Details
            </h2>
            <div className="grid sm:grid-cols-2 gap-4">
              <input
                required
                placeholder="Full Name / Lab Name"
                value={name}
                onChange={(e) => setName(e.target.value)}
                className="bg-[#101D2B] border border-[#F3EDE0]/15 rounded px-3.5 py-2.5 text-sm"
              />
              <input
                required
                type="email"
                placeholder="Email Address"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="bg-[#101D2B] border border-[#F3EDE0]/15 rounded px-3.5 py-2.5 text-sm"
              />
            </div>
            <div className="grid sm:grid-cols-2 gap-4">
              <input
                required
                placeholder="Phone (+91...)"
                value={phone}
                onChange={(e) => setPhone(e.target.value)}
                className="bg-[#101D2B] border border-[#F3EDE0]/15 rounded px-3.5 py-2.5 text-sm"
              />
              <input
                placeholder="GSTIN (Optional for B2B Tax Invoice)"
                value={gstin}
                onChange={(e) => setGstin(e.target.value.toUpperCase())}
                className="bg-[#101D2B] border border-[#F3EDE0]/15 rounded px-3.5 py-2.5 text-sm"
              />
            </div>
            <input
              required
              placeholder="Street Address / Laboratory / Institution"
              value={line1}
              onChange={(e) => setLine1(e.target.value)}
              className="w-full bg-[#101D2B] border border-[#F3EDE0]/15 rounded px-3.5 py-2.5 text-sm"
            />
            <div className="grid sm:grid-cols-3 gap-4">
              <input
                required
                placeholder="City"
                value={city}
                onChange={(e) => setCity(e.target.value)}
                className="bg-[#101D2B] border border-[#F3EDE0]/15 rounded px-3.5 py-2.5 text-sm"
              />
              <input
                required
                placeholder="State"
                value={stateName}
                onChange={(e) => setStateName(e.target.value)}
                className="bg-[#101D2B] border border-[#F3EDE0]/15 rounded px-3.5 py-2.5 text-sm"
              />
              <input
                required
                placeholder="PIN Code"
                value={pincode}
                onChange={(e) => setPincode(e.target.value)}
                className="bg-[#101D2B] border border-[#F3EDE0]/15 rounded px-3.5 py-2.5 text-sm"
              />
            </div>
          </div>

          <div className="lg:col-span-5 rounded-[12px] bg-[#F3EDE0] text-[#101D2B] p-6 space-y-4">
            <h2 className="font-[family-name:var(--font-kalnia)] text-2xl">Payment Summary</h2>
            <div className="space-y-2 text-sm border-t border-b border-[#101D2B]/15 py-4">
              <div className="flex justify-between">
                <span>Items ({items.length})</span>
                <span>₹{subtotalInr.toLocaleString('en-IN')}</span>
              </div>
              <div className="flex justify-between">
                <span>GST (18%)</span>
                <span>₹{gst.toLocaleString('en-IN')}</span>
              </div>
              <div className="flex justify-between">
                <span>Shipping</span>
                <span>{shipping === 0 ? 'Free' : `₹${shipping}`}</span>
              </div>
              <div className="flex justify-between font-semibold text-base pt-2 border-t border-[#101D2B]/10">
                <span>Total Payable</span>
                <span>₹{total.toLocaleString('en-IN')}</span>
              </div>
            </div>

            <button
              type="submit"
              disabled={submitting || items.length === 0}
              className="w-full rounded-[4px] bg-[#101D2B] text-[#F3EDE0] py-3.5 text-xs font-semibold uppercase tracking-[0.08em] hover:bg-[#00A6C7] hover:text-[#101D2B] disabled:opacity-50 transition-colors cursor-pointer"
            >
              {submitting ? 'Creating Verified Order…' : 'Pay Securely via Razorpay'}
            </button>

            <p className="flex items-center gap-2 text-[11px] text-[#5C5349]">
              <ShieldCheck className="w-4 h-4 text-[#007B94] shrink-0" />
              <span>HMAC-SHA256 backend signature & webhook verification enabled.</span>
            </p>
          </div>
        </form>
      </main>
      <Footer />
    </div>
  );
}
