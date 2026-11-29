import React from 'react';
import Link from 'next/link';
import { BookOpen, FileText } from 'lucide-react';
import { readDb } from '@/lib/data/ecosystem-store';
import { Navbar } from '@/components/storefront/Navbar';
import { Footer } from '@/components/storefront/Footer';

export default function TutorialsPage() {
  const db = readDb();
  const tutorials = [
    {
      title: 'Designing Low-Noise 4-Layer Mixed-Signal PCBs for STM32H743',
      level: 'Laboratory',
      readTime: '12 min',
      summary: 'Star-grounding analog ADC references, decoupling MLCC placement, and SWD impedance.',
    },
    {
      title: 'Tuning 866.5 MHz LoRa SX1262 Pi-Matching Networks in India',
      level: 'Intermediate',
      readTime: '9 min',
      summary: 'Using a NanoVNA to achieve < -16 dB S11 return loss on 50 Ω SMA launchers.',
    },
    {
      title: 'Safe Logic-Level Shifting Between 5V Arduino & 3.3V MEMS IMUs',
      level: 'Foundation',
      readTime: '6 min',
      summary: 'Preventing I2C bus contention and ESD latch-up on ICM-42688-P breakouts.',
    },
  ];

  return (
    <div className="min-h-screen flex flex-col bg-[#101D2B] text-[#F3EDE0]">
      <Navbar />
      <main className="flex-1 z-gutter py-12 space-y-14">
        <div>
          <p className="text-xs uppercase tracking-[0.18em] text-[#A86C3B] mb-2">
            Z-Electronics Knowledge Base
          </p>
          <h1 className="font-[family-name:var(--font-kalnia)] text-4xl sm:text-5xl font-light mb-8">
            Engineering Tutorials & Datasheets
          </h1>

          <div className="grid md:grid-cols-3 gap-6">
            {tutorials.map((t) => (
              <article
                key={t.title}
                className="rounded-[10px] bg-[#192A3D] border border-[#F3EDE0]/15 p-6 flex flex-col justify-between"
              >
                <div>
                  <div className="flex items-center justify-between text-xs text-[#00A6C7] mb-3">
                    <span>{t.level}</span>
                    <span>{t.readTime}</span>
                  </div>
                  <h2 className="font-[family-name:var(--font-kalnia)] text-2xl">{t.title}</h2>
                  <p className="text-sm text-[#9FB0C2] mt-3">{t.summary}</p>
                </div>
                <div className="mt-5 pt-3 border-t border-[#F3EDE0]/10 flex items-center gap-2 text-xs text-[#A86C3B]">
                  <BookOpen className="w-4 h-4" />
                  <span>Bench Application Note</span>
                </div>
              </article>
            ))}
          </div>
        </div>

        <div>
          <h2 className="font-[family-name:var(--font-kalnia)] text-3xl font-light mb-6">
            Manufacturer Datasheet Directory
          </h2>
          <div className="rounded-[10px] bg-[#FFFFFF] text-[#101D2B] divide-y divide-[#101D2B]/10">
            {db.products.slice(0, 10).map((p) => (
              <div key={p.id} className="p-4 flex flex-wrap items-center justify-between gap-4">
                <div>
                  <p className="text-xs font-mono text-[#5C5349]">{p.sku}</p>
                  <Link href={`/components/${p.slug}`} className="font-medium hover:text-[#007B94]">
                    {p.name}
                  </Link>
                </div>
                <a
                  href={p.datasheet_url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 text-xs font-semibold uppercase tracking-[0.08em] text-[#007B94] hover:underline"
                >
                  <FileText className="w-4 h-4" />
                  <span>PDF Datasheet</span>
                </a>
              </div>
            ))}
          </div>
        </div>
      </main>
      <Footer />
    </div>
  );
}
