'use client';

import React, { useState } from 'react';
import { useRouter } from 'next/navigation';
import Link from 'next/link';

export default function AdminLoginPage() {
  const router = useRouter();
  const [email, setEmail] = useState('sujith@z-electronics.in');
  const [password, setPassword] = useState('Sujith@ZE2026');
  const [error, setError] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setError(null);
    try {
      const res = await fetch('/api/auth/login', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email, password, portal: 'admin' }),
      });
      const data = await res.json();
      if (!res.ok) {
        setError(data.error || 'Admin authentication failed');
        return;
      }
      router.push('/admin');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-[#080909] text-[#f0f0f0] flex items-center justify-center p-6">
      <div className="w-full max-w-[380px] space-y-6">
        <div className="flex items-center gap-2.5 mb-8">
          <div className="w-7 h-7 rounded-[7px] bg-[#e8c547] text-black font-black text-xs grid place-items-center">
            Z
          </div>
          <span className="font-extrabold text-base tracking-tight">
            Z-Electronics
          </span>
          <span className="text-[10px] font-semibold uppercase tracking-widest text-[#888] bg-[#1a1b1d] border border-white/10 px-2.5 py-0.5 rounded-full">
            Admin Panel
          </span>
        </div>

        <div>
          <h1 className="text-[26px] font-extrabold tracking-tight leading-tight">
            Sign in to Admin
          </h1>
          <p className="text-[13px] text-[#888] mt-1">
            Authorized access for Sujith &amp; delegated operations admins.
          </p>
        </div>

        {error && (
          <div className="rounded-[8px] bg-[#f87171]/10 border border-[#f87171]/30 p-3 text-xs text-[#f87171]">
            {error}
          </div>
        )}

        <form onSubmit={handleLogin} className="space-y-3.5">
          <div>
            <label className="block text-[11px] font-semibold uppercase tracking-wider text-[#888] mb-1.5">
              Admin Email
            </label>
            <input
              type="email"
              required
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className="w-full bg-[#141516] border border-white/10 rounded-[8px] text-[#f0f0f0] text-sm px-3.5 py-2.5 outline-none focus:border-white/25"
            />
          </div>

          <div>
            <label className="block text-[11px] font-semibold uppercase tracking-wider text-[#888] mb-1.5">
              Password
            </label>
            <input
              type="password"
              required
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              className="w-full bg-[#141516] border border-white/10 rounded-[8px] text-[#f0f0f0] text-sm px-3.5 py-2.5 outline-none focus:border-white/25"
            />
          </div>

          <button
            type="submit"
            disabled={loading}
            className="w-full bg-[#f0f0f0] text-black font-bold text-sm py-3 rounded-[8px] hover:opacity-90 disabled:opacity-50 transition-opacity cursor-pointer mt-2"
          >
            {loading ? 'Signing in…' : 'Sign in'}
          </button>
        </form>

        <div className="flex items-center justify-between text-xs text-[#6c6f75] pt-2">
          <Link href="/" className="hover:text-[#f0f0f0]">
            ← Back to Storefront
          </Link>
          <Link href="/team/login" className="hover:text-[#e8c547]">
            Core Team Login →
          </Link>
        </div>
      </div>
    </div>
  );
}
