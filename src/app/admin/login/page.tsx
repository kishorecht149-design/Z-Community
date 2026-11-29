'use client';

import React, { useState } from 'react';
import { useRouter } from 'next/navigation';
import Link from 'next/link';
import { ZLogo } from '@/components/brand/ZLogo';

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
    <div className="min-h-screen bg-[#101D2B] text-[#F3EDE0] flex flex-col items-center justify-center p-6">
      <div className="w-full max-w-md rounded-[14px] bg-[#192A3D] border border-[#A86C3B]/50 p-8 space-y-6">
        <div className="flex items-center justify-between">
          <ZLogo variant="light" size="sm" />
          <span className="z-badge bg-[#101D2B] text-[#A86C3B] border border-[#A86C3B]/50">
            Super Admin
          </span>
        </div>

        <div>
          <h1 className="font-[family-name:var(--font-kalnia)] text-3xl font-light">
            Admin Command Centre
          </h1>
          <p className="text-xs text-[#9FB0C2] mt-1">
            Authorized access for Sujith & delegated operations administrators.
          </p>
        </div>

        {error && (
          <div className="rounded bg-red-950/50 border border-red-500/40 p-3 text-xs text-red-200">
            {error}
          </div>
        )}

        <form onSubmit={handleLogin} className="space-y-4">
          <div>
            <label className="block text-xs text-[#9FB0C2] mb-1">Admin Email</label>
            <input
              required
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className="w-full bg-[#101D2B] border border-[#F3EDE0]/15 rounded px-3.5 py-2.5 text-sm"
            />
          </div>
          <div>
            <label className="block text-xs text-[#9FB0C2] mb-1">Password</label>
            <input
              required
              type="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              className="w-full bg-[#101D2B] border border-[#F3EDE0]/15 rounded px-3.5 py-2.5 text-sm"
            />
          </div>
          <button type="submit" disabled={loading} className="w-full z-btn-primary">
            <span>{loading ? 'Authenticating…' : 'Open Command Centre'}</span>
            <span className="z-btn-dot" />
          </button>
        </form>

        <div className="rounded bg-[#101D2B]/70 p-3 text-[11px] text-[#9FB0C2] space-y-1">
          <p className="font-semibold text-[#F3EDE0]">Super Admin Credentials:</p>
          <p>Email: <code>sujith@z-electronics.in</code></p>
          <p>Password: <code>Sujith@ZE2026</code></p>
        </div>

        <div className="text-center">
          <Link href="/" className="text-xs text-[#00A6C7] hover:underline">
            ← Return to Storefront
          </Link>
        </div>
      </div>
    </div>
  );
}
