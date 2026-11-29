'use client';

import React, { useState } from 'react';
import { useRouter } from 'next/navigation';
import Link from 'next/link';
import { ZLogo } from '@/components/brand/ZLogo';

export default function TeamLoginPage() {
  const router = useRouter();
  const [email, setEmail] = useState('arjun.menon@z-electronics.in');
  const [password, setPassword] = useState('CoreTeam@2026');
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
        body: JSON.stringify({ email, password, portal: 'team' }),
      });
      const data = await res.json();
      if (!res.ok) {
        setError(data.error || 'Authentication failed');
        return;
      }
      router.push('/team');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-[#101D2B] text-[#F3EDE0] flex flex-col items-center justify-center p-6">
      <div className="w-full max-w-md rounded-[14px] bg-[#192A3D] border border-[#A86C3B]/40 p-8 space-y-6">
        <div className="flex items-center justify-between">
          <ZLogo variant="light" size="sm" />
          <span className="z-badge bg-[#101D2B] text-[#00A6C7] border border-[#00A6C7]/40">
            Invite-Only
          </span>
        </div>

        <div>
          <h1 className="font-[family-name:var(--font-kalnia)] text-3xl font-light">
            Core Team Portal
          </h1>
          <p className="text-xs text-[#9FB0C2] mt-1">
            Internal engineering workspace for Z-Electronics Core Members.
          </p>
        </div>

        {error && (
          <div className="rounded bg-red-950/50 border border-red-500/40 p-3 text-xs text-red-200">
            {error}
          </div>
        )}

        <form onSubmit={handleLogin} className="space-y-4">
          <div>
            <label className="block text-xs text-[#9FB0C2] mb-1">Core Member Email</label>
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
            <span>{loading ? 'Verifying…' : 'Enter Core Team Portal'}</span>
            <span className="z-btn-dot" />
          </button>
        </form>

        <div className="rounded bg-[#101D2B]/70 p-3 text-[11px] text-[#9FB0C2] space-y-1">
          <p className="font-semibold text-[#F3EDE0]">Demo Core Member Accounts:</p>
          <p>arjun.menon@z-electronics.in / kavya.nair@z-electronics.in</p>
          <p>Password: <code>CoreTeam@2026</code></p>
        </div>

        <div className="text-center">
          <Link href="/" className="text-xs text-[#00A6C7] hover:underline">
            ← Return to Customer Storefront
          </Link>
        </div>
      </div>
    </div>
  );
}
