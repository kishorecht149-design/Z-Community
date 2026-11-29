'use client';

import React, { useState } from 'react';
import { useRouter } from 'next/navigation';
import { Navbar } from '@/components/storefront/Navbar';
import { Footer } from '@/components/storefront/Footer';

export default function CustomerLoginPage() {
  const router = useRouter();
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState<string | null>(null);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);
    const res = await fetch('/api/auth/login', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ email, password, portal: 'customer' }),
    });
    const data = await res.json();
    if (!res.ok) {
      setError(data.error || 'Sign-in failed');
      return;
    }
    router.push('/orders');
  };

  return (
    <div className="min-h-screen flex flex-col bg-[#101D2B] text-[#F3EDE0]">
      <Navbar />
      <main className="flex-1 z-gutter py-16 flex items-center justify-center">
        <form
          onSubmit={handleSubmit}
          className="w-full max-w-md rounded-[12px] bg-[#192A3D] border border-[#F3EDE0]/15 p-8 space-y-5"
        >
          <div>
            <p className="text-xs uppercase tracking-[0.16em] text-[#00A6C7]">Customer Account</p>
            <h1 className="font-[family-name:var(--font-kalnia)] text-3xl mt-1">Sign In</h1>
          </div>

          {error && <p className="text-xs text-red-400">{error}</p>}

          <input
            required
            type="email"
            placeholder="Email Address"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            className="w-full bg-[#101D2B] border border-[#F3EDE0]/15 rounded px-3.5 py-2.5 text-sm"
          />
          <input
            required
            type="password"
            placeholder="Password (min 4 chars)"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            className="w-full bg-[#101D2B] border border-[#F3EDE0]/15 rounded px-3.5 py-2.5 text-sm"
          />
          <button type="submit" className="w-full z-btn-primary">
            <span>Sign In to Storefront</span>
            <span className="z-btn-dot" />
          </button>
        </form>
      </main>
      <Footer />
    </div>
  );
}
