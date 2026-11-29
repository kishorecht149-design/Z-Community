'use client';

import React, { useEffect, useState } from 'react';
import Link from 'next/link';
import { Cpu, CheckCircle2 } from 'lucide-react';
import { Navbar } from '@/components/storefront/Navbar';
import { Footer } from '@/components/storefront/Footer';
import type { Product } from '@/types/ecosystem';

export default function CompatibilityPage() {
  const [products, setProducts] = useState<Product[]>([]);
  const [logicLevel, setLogicLevel] = useState('3.3V');
  const [bus, setBus] = useState('SPI');

  useEffect(() => {
    fetch('/api/products')
      .then((r) => r.json())
      .then((d) => setProducts(d.products || []));
  }, []);

  const matches = products.filter((p) => {
    const hay = `${p.operating_voltage} ${p.interface_type} ${p.compatibility_tags.join(' ')}`.toLowerCase();
    return hay.includes(logicLevel.toLowerCase()) && hay.includes(bus.toLowerCase());
  });

  return (
    <div className="min-h-screen flex flex-col bg-[#101D2B] text-[#F3EDE0]">
      <Navbar />
      <main className="flex-1 z-gutter py-12">
        <p className="text-xs uppercase tracking-[0.18em] text-[#A86C3B] mb-2">
          Electrical & Protocol Verification
        </p>
        <h1 className="font-[family-name:var(--font-kalnia)] text-4xl sm:text-5xl font-light mb-8">
          Component Compatibility Finder
        </h1>

        <div className="rounded-[12px] bg-[#192A3D] border border-[#F3EDE0]/15 p-6 mb-8 flex flex-wrap gap-6 items-end">
          <div>
            <label className="block text-xs uppercase tracking-[0.1em] text-[#9FB0C2] mb-2">
              Logic Voltage Rail
            </label>
            <select
              value={logicLevel}
              onChange={(e) => setLogicLevel(e.target.value)}
              className="bg-[#101D2B] border border-[#F3EDE0]/20 rounded px-4 py-2.5 text-sm"
            >
              <option value="3.3V">3.3V CMOS Logic</option>
              <option value="5V">5V TTL Logic</option>
              <option value="24V">12V–24V Industrial Rail</option>
            </select>
          </div>
          <div>
            <label className="block text-xs uppercase tracking-[0.1em] text-[#9FB0C2] mb-2">
              Communication Bus
            </label>
            <select
              value={bus}
              onChange={(e) => setBus(e.target.value)}
              className="bg-[#101D2B] border border-[#F3EDE0]/20 rounded px-4 py-2.5 text-sm"
            >
              <option value="SPI">SPI</option>
              <option value="I2C">I2C / Qwiic</option>
              <option value="CAN">CAN / CAN-FD</option>
              <option value="Wi-Fi">Wi-Fi / BLE</option>
            </select>
          </div>
          <div className="text-sm text-[#00A6C7] flex items-center gap-2">
            <CheckCircle2 className="w-4 h-4" />
            <span>{matches.length} verified compatible components</span>
          </div>
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {matches.map((p) => (
            <Link
              key={p.id}
              href={`/components/${p.slug}`}
              className="rounded-[10px] bg-[#F3EDE0] text-[#101D2B] p-5 hover:border-[#00A6C7] border border-transparent transition-colors"
            >
              <div className="flex items-center justify-between text-xs text-[#5C5349] mb-2">
                <span>{p.sku}</span>
                <Cpu className="w-4 h-4 text-[#A86C3B]" />
              </div>
              <h2 className="font-[family-name:var(--font-kalnia)] text-xl">{p.name}</h2>
              <p className="text-xs text-[#5C5349] mt-2">
                {p.operating_voltage} · {p.interface_type}
              </p>
            </Link>
          ))}
        </div>
      </main>
      <Footer />
    </div>
  );
}
