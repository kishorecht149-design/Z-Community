'use client';

import React, { useState } from 'react';
import type {
  NotificationLog,
  Product,
  Promotion,
  PurchaseOrder,
  Supplier,
  SupportTicket,
} from '@/types/ecosystem';
import type { EcosystemNotification } from '@/lib/data/ecosystem-store';

export type ProcCxMode =
  | 'suppliers'
  | 'purchase-orders'
  | 'support'
  | 'promotions'
  | 'communications';

export function ProcurementAndCxClient({
  mode,
  initialSuppliers,
  initialPOs,
  initialTickets,
  initialPromotions,
  initialNotifications,
  initialNotificationLogs = [],
  products,
}: {
  mode: ProcCxMode;
  initialSuppliers: Supplier[];
  initialPOs: PurchaseOrder[];
  initialTickets: SupportTicket[];
  initialPromotions: Promotion[];
  initialNotifications: EcosystemNotification[];
  initialNotificationLogs?: NotificationLog[];
  products: Product[];
}) {
  const [suppliers, setSuppliers] = useState(initialSuppliers);
  const [pos, setPOs] = useState(initialPOs);
  const [tickets, setTickets] = useState(initialTickets);
  const [promotions, setPromotions] = useState(initialPromotions);
  const [notifications, setNotifications] = useState(initialNotifications);
  const [selectedTicket, setSelectedTicket] = useState<SupportTicket | null>(null);
  const [ticketReply, setTicketReply] = useState('');
  const [busy, setBusy] = useState(false);

  // Forms
  const [supName, setSupName] = useState('');
  const [supContact, setSupContact] = useState('');
  const [supEmail, setSupEmail] = useState('');
  const [supPhone, setSupPhone] = useState('');

  const [poSupId, setPoSupId] = useState(initialSuppliers[0]?.id || '');
  const [poProdId, setPoProdId] = useState(products[0]?.id || '');
  const [poQty, setPoQty] = useState(25);

  const [promoCode, setPromoCode] = useState('');
  const [promoTitle, setPromoTitle] = useState('');
  const [promoVal, setPromoVal] = useState(10);

  const [notifTitle, setNotifTitle] = useState('');
  const [notifBody, setNotifBody] = useState('');

  const postOp = async (action: string, payload: Record<string, unknown>) => {
    setBusy(true);
    try {
      const res = await fetch('/api/admin/operations', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ action, payload }),
      });
      const data = await res.json();
      if (data.ok && data.db) {
        setSuppliers(data.db.suppliers);
        setPOs(data.db.purchase_orders);
        setTickets(data.db.support_tickets);
        setPromotions(data.db.promotions);
        setNotifications(data.db.notifications);
      } else if (data.error) {
        alert(data.error);
      }
    } finally {
      setBusy(false);
    }
  };

  if (mode === 'suppliers') {
    return (
      <div className="space-y-4">
        <div className="ym-ov-card p-5 space-y-4">
          <div className="ym-ov-card-title">Add Component Supplier / Distributor</div>
          <form
            onSubmit={(e) => {
              e.preventDefault();
              if (!supName.trim()) return;
              postOp('create_supplier', {
                name: supName,
                contact_person: supContact,
                email: supEmail,
                phone: supPhone,
              });
              setSupName('');
              setSupContact('');
              setSupEmail('');
              setSupPhone('');
            }}
            className="grid sm:grid-cols-5 gap-3 items-end"
          >
            <div className="ym-form-field"><label>Company</label><input value={supName} onChange={(e) => setSupName(e.target.value)} placeholder="Distributor Name" /></div>
            <div className="ym-form-field"><label>Contact</label><input value={supContact} onChange={(e) => setSupContact(e.target.value)} placeholder="Contact Person" /></div>
            <div className="ym-form-field"><label>Email</label><input value={supEmail} onChange={(e) => setSupEmail(e.target.value)} placeholder="orders@supplier.in" /></div>
            <div className="ym-form-field"><label>Phone</label><input value={supPhone} onChange={(e) => setSupPhone(e.target.value)} placeholder="+91 ..." /></div>
            <button type="submit" disabled={busy} className="ym-btn-sm primary h-[38px]">+ Add Supplier</button>
          </form>
        </div>

        <div className="ym-tbl-wrap">
          <div className="ym-tbl-head" style={{ gridTemplateColumns: '1.4fr 1fr 1.2fr 1fr 100px' }}>
            <div className="ym-th">Supplier</div>
            <div className="ym-th">Contact</div>
            <div className="ym-th">Email</div>
            <div className="ym-th">Terms</div>
            <div className="ym-th">Status</div>
          </div>
          {suppliers.map((s) => (
            <div key={s.id} className="ym-trow" style={{ gridTemplateColumns: '1.4fr 1fr 1.2fr 1fr 100px' }}>
              <div className="ym-td font-semibold">{s.name}</div>
              <div className="ym-td muted">{s.contact_person}</div>
              <div className="ym-td mono">{s.email}</div>
              <div className="ym-td muted">{s.payment_terms}</div>
              <div><span className="ym-badge accepted">{s.status}</span></div>
            </div>
          ))}
        </div>
      </div>
    );
  }

  if (mode === 'purchase-orders') {
    return (
      <div className="space-y-4">
        <div className="ym-ov-card p-5 space-y-4">
          <div className="ym-ov-card-title">Create Purchase Order</div>
          <form
            onSubmit={(e) => {
              e.preventDefault();
              postOp('create_purchase_order', {
                supplier_id: poSupId,
                product_id: poProdId,
                qty: poQty,
              });
            }}
            className="grid sm:grid-cols-4 gap-3 items-end"
          >
            <div className="ym-form-field">
              <label>Supplier</label>
              <select value={poSupId} onChange={(e) => setPoSupId(e.target.value)}>
                {suppliers.map((s) => <option key={s.id} value={s.id}>{s.name}</option>)}
              </select>
            </div>
            <div className="ym-form-field">
              <label>Component SKU</label>
              <select value={poProdId} onChange={(e) => setPoProdId(e.target.value)}>
                {products.filter((p) => !p.is_archived).map((p) => (
                  <option key={p.id} value={p.id}>{p.sku} · {p.name}</option>
                ))}
              </select>
            </div>
            <div className="ym-form-field">
              <label>Order Qty</label>
              <input type="number" min={1} value={poQty} onChange={(e) => setPoQty(Number(e.target.value))} />
            </div>
            <button type="submit" disabled={busy} className="ym-btn-sm primary h-[38px]">+ Issue PO</button>
          </form>
        </div>

        <div className="ym-tbl-wrap">
          <div className="ym-tbl-head" style={{ gridTemplateColumns: '120px 1.3fr 1.4fr 110px 110px 150px' }}>
            <div className="ym-th">PO #</div>
            <div className="ym-th">Supplier</div>
            <div className="ym-th">Items</div>
            <div className="ym-th">Cost</div>
            <div className="ym-th">Status</div>
            <div className="ym-th">Goods Receipt</div>
          </div>
          {pos.map((po) => (
            <div key={po.id} className="ym-trow" style={{ gridTemplateColumns: '120px 1.3fr 1.4fr 110px 110px 150px' }}>
              <div className="ym-td mono font-bold text-[var(--accent)]">{po.po_number}</div>
              <div className="ym-td">{po.supplier_name}</div>
              <div className="ym-td muted">{po.items.map((i) => `${i.ordered_qty}× ${i.sku}`).join(', ')}</div>
              <div className="ym-td font-bold">₹{po.total_cost_inr.toLocaleString('en-IN')}</div>
              <div><span className={`ym-badge ${po.status === 'received' ? 'accepted' : 'inprogress'}`}>{po.status}</span></div>
              <div>
                {po.status !== 'received' && (
                  <button
                    type="button"
                    disabled={busy}
                    onClick={() => postOp('receive_purchase_order', { po_id: po.id })}
                    className="ym-btn-sm primary !py-1 !px-2.5"
                  >
                    Receive &amp; Stock In
                  </button>
                )}
              </div>
            </div>
          ))}
        </div>
      </div>
    );
  }

  if (mode === 'support') {
    return (
      <div>
        <div className="ym-view-hdr">
          <div>
            <div className="ym-view-hdr-title">Support, Returns &amp; Enquiries</div>
            <div className="ym-view-hdr-count">{tickets.length} customer tickets</div>
          </div>
        </div>
        <div className="ym-tbl-wrap">
          <div className="ym-tbl-head" style={{ gridTemplateColumns: '115px 1.6fr 1fr 100px 100px 110px' }}>
            <div className="ym-th">Ticket #</div>
            <div className="ym-th">Subject</div>
            <div className="ym-th">Customer</div>
            <div className="ym-th">Type</div>
            <div className="ym-th">Priority</div>
            <div className="ym-th">Status</div>
          </div>
          {tickets.map((t) => (
            <div
              key={t.id}
              onClick={() => { setSelectedTicket(t); setTicketReply(t.reply || ''); }}
              className="ym-trow"
              style={{ gridTemplateColumns: '115px 1.6fr 1fr 100px 100px 110px' }}
            >
              <div className="ym-td mono font-bold text-[var(--accent)]">{t.ticket_number}</div>
              <div className="ym-td font-semibold">{t.subject}</div>
              <div className="ym-td muted">{t.customer_name}</div>
              <div className="ym-td uppercase text-[11px]">{t.ticket_type}</div>
              <div className="ym-td uppercase text-[11px]">{t.priority}</div>
              <div><span className="ym-badge reviewing">{t.status}</span></div>
            </div>
          ))}
        </div>

        {selectedTicket && (
          <>
            <div className="ym-panel-overlay" onClick={() => setSelectedTicket(null)} />
            <div className="ym-detail-panel">
              <div className="ym-dp-header">
                <div>
                  <div className="text-[10px] font-bold uppercase text-[var(--accent)]">{selectedTicket.ticket_number}</div>
                  <div className="text-lg font-extrabold">{selectedTicket.subject}</div>
                </div>
                <button type="button" onClick={() => setSelectedTicket(null)} className="ym-btn-sm">✕</button>
              </div>
              <div className="ym-dp-body space-y-4 text-xs">
                <p className="text-sm leading-relaxed">{selectedTicket.description}</p>
                <div className="ym-form-field">
                  <label>Reply to Customer</label>
                  <textarea value={ticketReply} onChange={(e) => setTicketReply(e.target.value)} rows={4} />
                </div>
                <div className="flex gap-2">
                  <button
                    type="button"
                    disabled={busy}
                    onClick={async () => {
                      await postOp('update_ticket', { id: selectedTicket.id, status: 'resolved', reply: ticketReply });
                      setSelectedTicket(null);
                    }}
                    className="ym-btn-sm primary flex-1"
                  >
                    Send Reply &amp; Resolve
                  </button>
                </div>
              </div>
            </div>
          </>
        )}
      </div>
    );
  }

  if (mode === 'promotions') {
    return (
      <div className="space-y-4">
        <div className="ym-ov-card p-5 space-y-4">
          <div className="ym-ov-card-title">Create Discount Code / Promotion</div>
          <form
            onSubmit={(e) => {
              e.preventDefault();
              if (!promoCode.trim()) return;
              postOp('create_promotion', { code: promoCode, title: promoTitle || promoCode, discount_value: promoVal });
              setPromoCode('');
              setPromoTitle('');
            }}
            className="grid sm:grid-cols-4 gap-3 items-end"
          >
            <div className="ym-form-field"><label>Code</label><input value={promoCode} onChange={(e) => setPromoCode(e.target.value)} placeholder="ROBOTICS20" /></div>
            <div className="ym-form-field"><label>Title</label><input value={promoTitle} onChange={(e) => setPromoTitle(e.target.value)} placeholder="Robotics Lab Offer" /></div>
            <div className="ym-form-field"><label>% Off</label><input type="number" min={1} max={90} value={promoVal} onChange={(e) => setPromoVal(Number(e.target.value))} /></div>
            <button type="submit" disabled={busy} className="ym-btn-sm primary h-[38px]">+ Add Promo</button>
          </form>
        </div>

        <div className="ym-tbl-wrap">
          <div className="ym-tbl-head" style={{ gridTemplateColumns: '120px 1.6fr 100px 100px 100px 100px' }}>
            <div className="ym-th">Code</div>
            <div className="ym-th">Campaign</div>
            <div className="ym-th">Discount</div>
            <div className="ym-th">Used</div>
            <div className="ym-th">Status</div>
            <div className="ym-th">Action</div>
          </div>
          {promotions.map((p) => (
            <div key={p.id} className="ym-trow" style={{ gridTemplateColumns: '120px 1.6fr 100px 100px 100px 100px' }}>
              <div className="ym-td mono font-bold text-[var(--accent)]">{p.code}</div>
              <div className="ym-td font-semibold">{p.title}</div>
              <div className="ym-td">{p.discount_type === 'percent' ? `${p.discount_value}%` : `₹${p.discount_value}`}</div>
              <div className="ym-td">{p.used_count}/{p.usage_limit}</div>
              <div><span className={`ym-badge ${p.is_active ? 'accepted' : 'rejected'}`}>{p.is_active ? 'active' : 'paused'}</span></div>
              <div>
                <button type="button" onClick={() => postOp('toggle_promotion', { id: p.id })} className="ym-btn-sm !py-1 !px-2.5">
                  Toggle
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>
    );
  }

  // Communications
  return (
    <div className="space-y-4">
      <div className="ym-ov-card p-5 space-y-4">
        <div className="ym-ov-card-title">Broadcast System Announcement / Alert</div>
        <form
          onSubmit={(e) => {
            e.preventDefault();
            if (!notifTitle.trim()) return;
            postOp('broadcast_notification', { title: notifTitle, body: notifBody, category: 'announcement' });
            setNotifTitle('');
            setNotifBody('');
          }}
          className="grid sm:grid-cols-3 gap-3 items-end"
        >
          <div className="ym-form-field"><label>Title</label><input value={notifTitle} onChange={(e) => setNotifTitle(e.target.value)} placeholder="Notice title" /></div>
          <div className="ym-form-field"><label>Message</label><input value={notifBody} onChange={(e) => setNotifBody(e.target.value)} placeholder="Details for staff & customers" /></div>
          <button type="submit" disabled={busy} className="ym-btn-sm primary h-[38px]">📣 Broadcast</button>
        </form>
      </div>

      <div className="ym-ov-card">
        <div className="ym-ov-card-header"><span className="ym-ov-card-title">Recent Notifications &amp; Alerts</span></div>
        <div>
          {notifications.map((n) => (
            <div key={n.id} className="ym-ov-row">
              <div>
                <div className="ym-ov-row-name">{n.title}</div>
                <div className="ym-ov-row-sub">{n.body}</div>
              </div>
              <span className="ym-badge new">{n.category}</span>
            </div>
          ))}
        </div>
      </div>

      <div className="ym-ov-card">
        <div className="ym-ov-card-header">
          <span className="ym-ov-card-title">Automation Delivery Logs (Email / WhatsApp / In-App)</span>
          <span className="text-[11px] text-[var(--muted3)]">{initialNotificationLogs.length} events logged</span>
        </div>
        <div className="ym-tbl-wrap">
          <div className="ym-tbl-head" style={{ gridTemplateColumns: '140px 90px 1.2fr 1.4fr 110px' }}>
            <div className="ym-th">Event</div>
            <div className="ym-th">Channel</div>
            <div className="ym-th">Recipient</div>
            <div className="ym-th">Subject</div>
            <div className="ym-th">Status</div>
          </div>
          {initialNotificationLogs.slice(0, 20).map((log) => (
            <div key={log.id} className="ym-trow" style={{ gridTemplateColumns: '140px 90px 1.2fr 1.4fr 110px' }}>
              <div className="ym-td mono text-[11px]">{log.event_type}</div>
              <div className="ym-td uppercase text-[11px]">{log.channel}</div>
              <div className="ym-td muted">{log.recipient}</div>
              <div className="ym-td">{log.subject}</div>
              <div>
                <span className={`ym-badge ${log.status === 'sent' ? 'accepted' : log.status === 'failed' ? 'rejected' : 'inprogress'}`}>
                  {log.status}
                </span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
