'use client';

import React, { useEffect, useState } from 'react';
import { Paperclip, Send, CheckCheck } from 'lucide-react';
import { TeamShell } from '@/components/team/TeamShell';
import type { TeamConversation, TeamMessage } from '@/types/ecosystem';

export default function TeamMessagesPage() {
  const [conversations, setConversations] = useState<TeamConversation[]>([]);
  const [activeId, setActiveId] = useState<string>('');
  const [messages, setMessages] = useState<TeamMessage[]>([]);
  const [body, setBody] = useState('');
  const [attachmentName, setAttachmentName] = useState('');
  const [memberName, setMemberName] = useState('Core Member');

  const loadMessages = async (convId?: string) => {
    const url = convId ? `/api/messages?conversation_id=${convId}` : '/api/messages';
    const res = await fetch(url);
    if (res.status === 403) {
      window.location.href = '/team/login';
      return;
    }
    const data = await res.json();
    setConversations(data.conversations || []);
    setMessages(data.messages || []);
    if (!convId && data.active_conversation_id) {
      setActiveId(data.active_conversation_id);
    }
  };

  useEffect(() => {
    fetch('/api/team')
      .then((r) => r.json())
      .then((d) => {
        if (d.self) setMemberName(d.self.full_name);
      });
    loadMessages();
    const timer = setInterval(() => {
      if (activeId) loadMessages(activeId);
    }, 6000);
    return () => clearInterval(timer);
  }, [activeId]);

  const handleSend = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!body.trim() || !activeId) return;
    const res = await fetch('/api/messages', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        conversation_id: activeId,
        body,
        attachment_name: attachmentName || undefined,
      }),
    });
    if (res.ok) {
      setBody('');
      setAttachmentName('');
      loadMessages(activeId);
    }
  };

  return (
    <TeamShell memberName={memberName} roleTitle="Core Community Messaging">
      <div className="space-y-4">
        <div>
          <p className="text-xs uppercase tracking-[0.16em] text-[#A86C3B]">
            Private Core Team Channels
          </p>
          <h1 className="font-[family-name:var(--font-kalnia)] text-3xl font-light mt-1">
            Real-Time Engineering Comms
          </h1>
        </div>

        <div className="grid lg:grid-cols-12 gap-4 h-[620px]">
          <div className="lg:col-span-4 rounded-[12px] bg-[#192A3D] border border-[#F3EDE0]/15 p-4 space-y-2 overflow-y-auto">
            <p className="text-[11px] uppercase tracking-[0.12em] text-[#9FB0C2] mb-2">
              Channels & Order Threads
            </p>
            {conversations.map((c) => (
              <button
                key={c.id}
                type="button"
                onClick={() => {
                  setActiveId(c.id);
                  loadMessages(c.id);
                }}
                className={`w-full text-left rounded-[8px] p-3 border transition-colors cursor-pointer ${
                  activeId === c.id
                    ? 'bg-[#101D2B] border-[#00A6C7]'
                    : 'bg-[#101D2B]/40 border-transparent hover:border-[#F3EDE0]/20'
                }`}
              >
                <p className="text-[10px] uppercase tracking-[0.1em] text-[#A86C3B]">
                  {c.channel_type.replace('_', ' ')}
                </p>
                <p className="text-sm font-medium mt-0.5">{c.title}</p>
              </button>
            ))}
          </div>

          <div className="lg:col-span-8 rounded-[12px] bg-[#192A3D] border border-[#F3EDE0]/15 flex flex-col overflow-hidden">
            <div className="flex-1 p-5 space-y-3 overflow-y-auto">
              {messages.map((m) => (
                <div key={m.id} className="rounded-[8px] bg-[#101D2B] p-4 border border-[#F3EDE0]/10">
                  <div className="flex items-center justify-between text-xs mb-1.5">
                    <span className="font-semibold text-[#00A6C7]">
                      {m.sender_name}{' '}
                      <span className="text-[#9FB0C2] font-normal">· {m.sender_role}</span>
                    </span>
                    <span className="text-[#9FB0C2] flex items-center gap-1">
                      <CheckCheck className="w-3.5 h-3.5 text-[#00A6C7]" />
                      {new Date(m.created_at).toLocaleTimeString('en-IN', {
                        hour: '2-digit',
                        minute: '2-digit',
                      })}
                    </span>
                  </div>
                  <p className="text-sm text-[#F3EDE0]/95">{m.body}</p>
                  {m.attachment_name && (
                    <div className="mt-2 inline-flex items-center gap-1.5 rounded bg-[#192A3D] px-2.5 py-1 text-xs text-[#A86C3B]">
                      <Paperclip className="w-3 h-3" />
                      <span>{m.attachment_name}</span>
                    </div>
                  )}
                </div>
              ))}
            </div>

            <form
              onSubmit={handleSend}
              className="p-4 bg-[#101D2B] border-t border-[#F3EDE0]/10 flex flex-wrap gap-2 items-center"
            >
              <input
                type="text"
                value={body}
                onChange={(e) => setBody(e.target.value)}
                placeholder="Message your Core Team channel..."
                className="flex-1 min-w-[200px] bg-[#192A3D] border border-[#F3EDE0]/15 rounded px-3.5 py-2.5 text-sm"
              />
              <label className="px-3 py-2.5 rounded border border-[#F3EDE0]/20 text-xs text-[#9FB0C2] cursor-pointer hover:text-[#F3EDE0]">
                <Paperclip className="w-4 h-4 inline mr-1" />
                <span>{attachmentName || 'Attach'}</span>
                <input
                  type="file"
                  className="hidden"
                  onChange={(e) => setAttachmentName(e.target.files?.[0]?.name || '')}
                />
              </label>
              <button
                type="submit"
                className="px-4 py-2.5 rounded bg-[#00A6C7] text-[#101D2B] text-xs font-semibold uppercase tracking-[0.08em] cursor-pointer"
              >
                <Send className="w-4 h-4 inline mr-1" />
                Send
              </button>
            </form>
          </div>
        </div>
      </div>
    </TeamShell>
  );
}
