'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { Bot, Send, X } from 'lucide-react';

interface ChatMsg {
  role: 'user' | 'assistant';
  text: string;
  sources?: { label: string; href: string }[];
}

export function ZAssistantWidget() {
  const [open, setOpen] = useState(false);
  const [input, setInput] = useState('');
  const [loading, setLoading] = useState(false);
  const [messages, setMessages] = useState<ChatMsg[]>([
    {
      role: 'assistant',
      text: 'Hello — I am Z-Intelligence. Ask me about component specifications, voltage compatibility, datasheets, or an order status (e.g. ZE-2026-1001).',
    },
  ]);

  const sendQuestion = async (e: React.FormEvent) => {
    e.preventDefault();
    const q = input.trim();
    if (!q || loading) return;

    setMessages((prev) => [...prev, { role: 'user', text: q }]);
    setInput('');
    setLoading(true);

    try {
      const res = await fetch('/api/intelligence', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ question: q }),
      });
      const data = await res.json();
      setMessages((prev) => [
        ...prev,
        {
          role: 'assistant',
          text: data.answer || 'Unable to retrieve catalogue data.',
          sources: data.sources || [],
        },
      ]);
    } catch {
      setMessages((prev) => [
        ...prev,
        { role: 'assistant', text: 'Connection error reaching Z-Intelligence.' },
      ]);
    } finally {
      setLoading(false);
    }
  };

  return (
    <>
      <button
        type="button"
        onClick={() => setOpen((o) => !o)}
        className="fixed bottom-5 right-5 z-40 flex items-center gap-2 rounded-full bg-[#00A6C7] text-[#101D2B] px-4 py-3 text-xs font-semibold uppercase tracking-[0.08em] shadow-xl hover:bg-[#F3EDE0] transition-colors cursor-pointer"
        aria-label="Open Z-Intelligence Technical Assistant"
      >
        <Bot className="w-4 h-4" />
        <span>Z-Intelligence</span>
      </button>

      {open && (
        <div className="fixed bottom-20 right-5 z-50 w-[min(92vw,400px)] rounded-xl bg-[#101D2B] text-[#F3EDE0] border border-[#A86C3B]/45 shadow-2xl overflow-hidden flex flex-col max-h-[520px]">
          <div className="flex items-center justify-between px-4 py-3 bg-[#192A3D] border-b border-[#F3EDE0]/10">
            <div>
              <p className="text-xs font-semibold uppercase tracking-[0.12em] text-[#00A6C7]">
                Z-Intelligence Assistant
              </p>
              <p className="text-[11px] text-[#9FB0C2]">
                Grounded in live catalogue & order records
              </p>
            </div>
            <button
              type="button"
              onClick={() => setOpen(false)}
              className="p-1 text-[#9FB0C2] hover:text-[#F3EDE0] cursor-pointer"
              aria-label="Close assistant"
            >
              <X className="w-4 h-4" />
            </button>
          </div>

          <div className="flex-1 overflow-y-auto p-4 space-y-3 text-sm">
            {messages.map((m, idx) => (
              <div
                key={idx}
                className={`rounded-lg p-3 ${
                  m.role === 'user'
                    ? 'bg-[#243B53] ml-8 text-[#F3EDE0]'
                    : 'bg-[#192A3D] mr-4 border border-[#F3EDE0]/10 text-[#F3EDE0]'
                }`}
              >
                <p className="whitespace-pre-line leading-relaxed text-[13px]">{m.text}</p>
                {m.sources && m.sources.length > 0 && (
                  <div className="mt-2 pt-2 border-t border-[#F3EDE0]/10 flex flex-wrap gap-2">
                    {m.sources.map((s) => (
                      <Link
                        key={s.href}
                        href={s.href}
                        className="text-[11px] text-[#00A6C7] underline hover:text-[#F3EDE0]"
                      >
                        {s.label}
                      </Link>
                    ))}
                  </div>
                )}
              </div>
            ))}
            {loading && (
              <div className="text-xs text-[#9FB0C2] italic">Querying verified datasheets…</div>
            )}
          </div>

          <form onSubmit={sendQuestion} className="p-3 bg-[#192A3D] border-t border-[#F3EDE0]/10 flex gap-2">
            <input
              type="text"
              value={input}
              onChange={(e) => setInput(e.target.value)}
              placeholder="Ask about STM32H7, LoRa, or ZE-2026-1001..."
              className="flex-1 bg-[#101D2B] border border-[#F3EDE0]/15 rounded px-3 py-2 text-xs text-[#F3EDE0] placeholder:text-[#9FB0C2]/60 focus:outline-none focus:border-[#00A6C7]"
            />
            <button
              type="submit"
              disabled={loading}
              className="px-3 py-2 rounded bg-[#00A6C7] text-[#101D2B] hover:bg-[#F3EDE0] transition-colors cursor-pointer"
              aria-label="Send"
            >
              <Send className="w-4 h-4" />
            </button>
          </form>
        </div>
      )}
    </>
  );
}
