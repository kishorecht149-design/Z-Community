'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import type { AdminRoleDef, Product, SiteSettings } from '@/types/ecosystem';

export type AdminModuleMode = 'permissions' | 'website' | 'settings';

export function AdministrationModulesClient({
  mode,
  roles,
  initialSettings,
  products,
}: {
  mode: AdminModuleMode;
  roles: AdminRoleDef[];
  initialSettings: SiteSettings;
  products: Product[];
}) {
  const [settings, setSettings] = useState(initialSettings);
  const [savedMsg, setSavedMsg] = useState('');
  const [busy, setBusy] = useState(false);

  const saveSettings = async (e: React.FormEvent) => {
    e.preventDefault();
    setBusy(true);
    setSavedMsg('');
    try {
      const res = await fetch('/api/admin/operations', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ action: 'update_site_settings', payload: settings }),
      });
      if (res.ok) setSavedMsg('Configuration saved and synced.');
    } finally {
      setBusy(false);
    }
  };

  if (mode === 'permissions') {
    return (
      <div className="space-y-4">
        <div className="ym-view-hdr">
          <div>
            <div className="ym-view-hdr-title">Role-Based Access Control (RBAC)</div>
            <div className="ym-view-hdr-count">{roles.length} configured system roles</div>
          </div>
        </div>
        <div className="grid md:grid-cols-2 gap-3">
          {roles.map((r) => (
            <div key={r.id} className="ym-ov-card p-5 space-y-2.5">
              <div className="flex justify-between items-center">
                <div className="font-bold text-sm">{r.name}</div>
                <span className="ym-badge accepted">Active</span>
              </div>
              <p className="text-xs text-[var(--muted3)]">{r.description}</p>
              <div className="flex flex-wrap gap-1.5 pt-1">
                {r.permissions.map((perm) => (
                  <span key={perm} className="text-[10px] font-mono px-2 py-0.5 rounded bg-[var(--bg3)] border border-[var(--border2)] text-[var(--accent)]">
                    {perm === '*' ? 'ALL_MODULES' : perm}
                  </span>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    );
  }

  if (mode === 'website') {
    const featured = products.filter((p) => !p.is_archived && p.is_bestseller);
    return (
      <div className="space-y-4">
        <div className="ym-ov-card p-5 space-y-4">
          <div className="ym-ov-card-title">Storefront Announcement &amp; Content</div>
          <form onSubmit={saveSettings} className="space-y-3">
            <div className="ym-form-field">
              <label>Storefront Announcement Banner</label>
              <input
                value={settings.announcement_banner}
                onChange={(e) => setSettings({ ...settings, announcement_banner: e.target.value })}
              />
            </div>
            <div className="grid sm:grid-cols-2 gap-3">
              <div className="ym-form-field">
                <label>Support Email</label>
                <input
                  value={settings.support_email}
                  onChange={(e) => setSettings({ ...settings, support_email: e.target.value })}
                />
              </div>
              <div className="ym-form-field">
                <label>Lab Address</label>
                <input
                  value={settings.lab_address}
                  onChange={(e) => setSettings({ ...settings, lab_address: e.target.value })}
                />
              </div>
            </div>
            <div className="flex items-center gap-3">
              <button type="submit" disabled={busy} className="ym-btn-sm primary">
                Save Storefront Content
              </button>
              <Link href="/" className="ym-btn-sm">Preview Public Homepage ↗</Link>
              {savedMsg && <span className="text-xs text-[var(--green)]">{savedMsg}</span>}
            </div>
          </form>
        </div>

        <div className="ym-ov-card">
          <div className="ym-ov-card-header">
            <span className="ym-ov-card-title">Featured Bestseller 3D Components ({featured.length})</span>
            <Link href="/admin/products" className="ym-ov-card-see">Manage Products →</Link>
          </div>
          <div>
            {featured.slice(0, 6).map((p) => (
              <div key={p.id} className="ym-ov-row">
                <div>
                  <div className="ym-ov-row-name">{p.name}</div>
                  <div className="ym-ov-row-sub">{p.sku} · ₹{p.price_inr.toLocaleString('en-IN')}</div>
                </div>
                <span className="ym-badge accepted">Featured</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    );
  }

  // Settings
  return (
    <div className="ym-ov-card p-6 max-w-3xl">
      <div className="ym-ov-card-title mb-4">Z-Electronics Business &amp; Tax Settings</div>
      <form onSubmit={saveSettings} className="space-y-4">
        <div className="grid sm:grid-cols-2 gap-3">
          <div className="ym-form-field">
            <label>Business Name</label>
            <input value={settings.business_name} onChange={(e) => setSettings({ ...settings, business_name: e.target.value })} />
          </div>
          <div className="ym-form-field">
            <label>GSTIN</label>
            <input value={settings.gstin} onChange={(e) => setSettings({ ...settings, gstin: e.target.value })} />
          </div>
          <div className="ym-form-field">
            <label>Currency</label>
            <input value={settings.currency} onChange={(e) => setSettings({ ...settings, currency: e.target.value })} />
          </div>
          <div className="ym-form-field">
            <label>Default GST %</label>
            <input type="number" value={settings.default_gst_percent} onChange={(e) => setSettings({ ...settings, default_gst_percent: Number(e.target.value) })} />
          </div>
          <div className="ym-form-field">
            <label>Standard Shipping Fee (₹)</label>
            <input type="number" value={settings.shipping_fee_inr} onChange={(e) => setSettings({ ...settings, shipping_fee_inr: Number(e.target.value) })} />
          </div>
          <div className="ym-form-field">
            <label>Free Shipping Threshold (₹)</label>
            <input type="number" value={settings.free_shipping_above_inr} onChange={(e) => setSettings({ ...settings, free_shipping_above_inr: Number(e.target.value) })} />
          </div>
        </div>

        <div className="flex items-center gap-3 pt-2">
          <button type="submit" disabled={busy} className="ym-btn-sm primary">
            Save Business Settings
          </button>
          {savedMsg && <span className="text-xs text-[var(--green)]">{savedMsg}</span>}
        </div>
      </form>
    </div>
  );
}
