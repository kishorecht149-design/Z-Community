'use client';

import React, { useState } from 'react';
import type {
  ActiveEngineeringProject,
  ComponentAllocation,
  CoreTeamMember,
  EngineeringQuotation,
  Product,
  ProjectRequest,
  ProjectTask,
  WorkspaceDeliverable,
} from '@/types/ecosystem';

export type EngModuleMode =
  | 'project-requests'
  | 'projects'
  | 'assignments'
  | 'tasks'
  | 'workspace'
  | 'quotations'
  | 'allocations';

export function EngineeringModulesClient({
  mode,
  initialRequests,
  initialProjects,
  initialTasks,
  initialQuotations,
  initialAllocations,
  initialDeliverables,
  teamMembers,
  products,
}: {
  mode: EngModuleMode;
  initialRequests: ProjectRequest[];
  initialProjects: ActiveEngineeringProject[];
  initialTasks: ProjectTask[];
  initialQuotations: EngineeringQuotation[];
  initialAllocations: ComponentAllocation[];
  initialDeliverables: WorkspaceDeliverable[];
  teamMembers: CoreTeamMember[];
  products: Product[];
}) {
  const [requests, setRequests] = useState(initialRequests);
  const [projects, setProjects] = useState(initialProjects);
  const [tasks, setTasks] = useState(initialTasks);
  const [quotations, setQuotations] = useState(initialQuotations);
  const [allocations, setAllocations] = useState(initialAllocations);
  const [deliverables, setDeliverables] = useState(initialDeliverables);

  const [search, setSearch] = useState('');
  const [selectedReq, setSelectedReq] = useState<ProjectRequest | null>(null);
  const [selectedProj, setSelectedProj] = useState<ActiveEngineeringProject | null>(null);
  const [busy, setBusy] = useState(false);

  // Quick form states
  const [assignProjId, setAssignProjId] = useState(initialProjects[0]?.id || '');
  const [assignMemberId, setAssignMemberId] = useState(teamMembers[0]?.id || '');
  const [assignRole, setAssignRole] = useState('Embedded Firmware Engineer');

  const [taskProjId, setTaskProjId] = useState(initialProjects[0]?.id || '');
  const [taskTitle, setTaskTitle] = useState('');
  const [taskEngId, setTaskEngId] = useState(teamMembers[0]?.id || '');

  const [allocProjId, setAllocProjId] = useState(initialProjects[0]?.id || '');
  const [allocProdId, setAllocProdId] = useState(products[0]?.id || '');
  const [allocQty, setAllocQty] = useState(2);

  const [delProjId, setDelProjId] = useState(initialProjects[0]?.id || '');
  const [delTitle, setDelTitle] = useState('');
  const [delRef, setDelRef] = useState('');
  const [delType, setDelType] = useState<'circuit' | 'firmware' | 'pcb' | 'test_report'>('circuit');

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
        setRequests(data.db.project_requests);
        setProjects(data.db.active_projects);
        setTasks(data.db.project_tasks);
        setQuotations(data.db.quotations);
        setAllocations(data.db.component_allocations);
        setDeliverables(data.db.workspace_deliverables);
      } else if (data.error) {
        alert(data.error);
      }
    } finally {
      setBusy(false);
    }
  };

  if (mode === 'project-requests') {
    const filtered = requests.filter((r) =>
      `${r.request_code} ${r.title} ${r.contact_name} ${r.category}`.toLowerCase().includes(search.toLowerCase())
    );
    return (
      <div>
        <div className="ym-view-hdr">
          <div>
            <div className="ym-view-hdr-title">Customer Engineering Project Requests</div>
            <div className="ym-view-hdr-count">{filtered.length} requests</div>
          </div>
          <div className="ym-vhdr-right">
            <input
              type="search"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Search request code, title..."
              className="ym-f-search"
            />
          </div>
        </div>

        <div className="ym-tbl-wrap">
          <div className="ym-tbl-head" style={{ gridTemplateColumns: '110px 1.6fr 1fr 1fr 110px 110px' }}>
            <div className="ym-th">Code</div>
            <div className="ym-th">Project Title</div>
            <div className="ym-th">Customer</div>
            <div className="ym-th">Category</div>
            <div className="ym-th">Budget</div>
            <div className="ym-th">Status</div>
          </div>
          {filtered.map((r) => (
            <div
              key={r.id}
              onClick={() => setSelectedReq(r)}
              className="ym-trow"
              style={{ gridTemplateColumns: '110px 1.6fr 1fr 1fr 110px 110px' }}
            >
              <div className="ym-td mono font-bold text-[var(--accent)]">{r.request_code}</div>
              <div className="ym-td font-semibold">{r.title}</div>
              <div className="ym-td muted">{r.contact_name}</div>
              <div className="ym-td muted">{r.category}</div>
              <div className="ym-td">₹{r.budget_inr.toLocaleString('en-IN')}</div>
              <div><span className="ym-badge new">{r.status}</span></div>
            </div>
          ))}
        </div>

        {selectedReq && (
          <>
            <div className="ym-panel-overlay" onClick={() => setSelectedReq(null)} />
            <div className="ym-detail-panel">
              <div className="ym-dp-header">
                <div>
                  <div className="text-[10px] font-bold uppercase tracking-wider text-[var(--accent)]">
                    {selectedReq.request_code}
                  </div>
                  <div className="text-lg font-extrabold">{selectedReq.title}</div>
                  <div className="text-xs text-[var(--muted3)]">
                    {selectedReq.contact_name} · {selectedReq.contact_email}
                  </div>
                </div>
                <button type="button" onClick={() => setSelectedReq(null)} className="ym-btn-sm">✕</button>
              </div>
              <div className="ym-dp-body space-y-4 text-xs">
                <div className="ym-ov-card p-3.5 space-y-1.5">
                  <div className="font-bold uppercase text-[var(--muted3)]">Technical Requirements</div>
                  <p className="text-sm leading-relaxed">{selectedReq.requirements}</p>
                </div>
                <div className="flex gap-2">
                  <button
                    type="button"
                    disabled={busy}
                    onClick={async () => {
                      await postOp('update_project_request', { id: selectedReq.id, status: 'under_review' });
                      setSelectedReq(null);
                    }}
                    className="ym-btn-sm flex-1"
                  >
                    Mark Reviewing
                  </button>
                  <button
                    type="button"
                    disabled={busy}
                    onClick={async () => {
                      await postOp('convert_request_to_project', { request_id: selectedReq.id });
                      setSelectedReq(null);
                    }}
                    className="ym-btn-sm primary flex-1"
                  >
                    Approve &amp; Convert to Project
                  </button>
                </div>
              </div>
            </div>
          </>
        )}
      </div>
    );
  }

  if (mode === 'projects') {
    return (
      <div>
        <div className="ym-view-hdr">
          <div>
            <div className="ym-view-hdr-title">Active Engineering Projects</div>
            <div className="ym-view-hdr-count">{projects.length} projects in execution</div>
          </div>
          <div className="ym-vhdr-right">
            <input
              type="search"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Search projects..."
              className="ym-f-search"
            />
          </div>
        </div>

        <div className="ym-tbl-wrap">
          <div className="ym-tbl-head" style={{ gridTemplateColumns: '110px 1.6fr 1fr 120px 90px 120px' }}>
            <div className="ym-th">Code</div>
            <div className="ym-th">Title</div>
            <div className="ym-th">Customer</div>
            <div className="ym-th">Team</div>
            <div className="ym-th">Progress</div>
            <div className="ym-th">Status</div>
          </div>
          {projects
            .filter((p) => `${p.project_code} ${p.title} ${p.customer_name}`.toLowerCase().includes(search.toLowerCase()))
            .map((p) => (
              <div
                key={p.id}
                onClick={() => setSelectedProj(p)}
                className="ym-trow"
                style={{ gridTemplateColumns: '110px 1.6fr 1fr 120px 90px 120px' }}
              >
                <div className="ym-td mono font-bold text-[var(--accent)]">{p.project_code}</div>
                <div className="ym-td font-semibold">{p.title}</div>
                <div className="ym-td muted">{p.customer_name}</div>
                <div className="ym-td">{p.assigned_engineers.length} eng</div>
                <div className="ym-td font-mono">{p.progress_percent}%</div>
                <div><span className="ym-badge inprogress">{p.status}</span></div>
              </div>
            ))}
        </div>

        {selectedProj && (
          <>
            <div className="ym-panel-overlay" onClick={() => setSelectedProj(null)} />
            <div className="ym-detail-panel">
              <div className="ym-dp-header">
                <div>
                  <div className="text-[10px] font-bold uppercase text-[var(--accent)]">{selectedProj.project_code}</div>
                  <div className="text-lg font-extrabold">{selectedProj.title}</div>
                </div>
                <button type="button" onClick={() => setSelectedProj(null)} className="ym-btn-sm">✕</button>
              </div>
              <div className="ym-dp-body space-y-4 text-xs">
                <p className="text-sm">{selectedProj.description}</p>
                <div className="ym-form-field">
                  <label>Update Status</label>
                  <select
                    defaultValue={selectedProj.status}
                    onChange={(e) => postOp('update_active_project', { id: selectedProj.id, status: e.target.value })}
                  >
                    <option value="approved">Approved</option>
                    <option value="assigned">Assigned</option>
                    <option value="in_progress">In Progress</option>
                    <option value="testing">Testing</option>
                    <option value="quality_verification">Quality Verification</option>
                    <option value="delivered">Delivered</option>
                    <option value="completed">Completed</option>
                  </select>
                </div>
                <div className="ym-form-field">
                  <label>Progress %</label>
                  <input
                    type="number"
                    min={0}
                    max={100}
                    defaultValue={selectedProj.progress_percent}
                    onBlur={(e) =>
                      postOp('update_active_project', {
                        id: selectedProj.id,
                        progress_percent: Number(e.target.value),
                      })
                    }
                  />
                </div>
              </div>
            </div>
          </>
        )}
      </div>
    );
  }

  if (mode === 'assignments') {
    return (
      <div className="space-y-4">
        <div className="ym-ov-card p-5 space-y-4">
          <div className="ym-ov-card-title">Assign Engineer to Project</div>
          <form
            onSubmit={(e) => {
              e.preventDefault();
              postOp('assign_project_engineer', {
                project_id: assignProjId,
                member_id: assignMemberId,
                role: assignRole,
              });
            }}
            className="grid sm:grid-cols-4 gap-3 items-end"
          >
            <div className="ym-form-field">
              <label>Project</label>
              <select value={assignProjId} onChange={(e) => setAssignProjId(e.target.value)}>
                {projects.map((p) => (
                  <option key={p.id} value={p.id}>{p.project_code} · {p.title}</option>
                ))}
              </select>
            </div>
            <div className="ym-form-field">
              <label>Engineer</label>
              <select value={assignMemberId} onChange={(e) => setAssignMemberId(e.target.value)}>
                {teamMembers.map((m) => (
                  <option key={m.id} value={m.id}>{m.full_name} ({m.role_title})</option>
                ))}
              </select>
            </div>
            <div className="ym-form-field">
              <label>Project Role</label>
              <input type="text" value={assignRole} onChange={(e) => setAssignRole(e.target.value)} />
            </div>
            <button type="submit" disabled={busy} className="ym-btn-sm primary h-[38px]">
              Assign Engineer
            </button>
          </form>
        </div>

        <div className="grid md:grid-cols-2 gap-3">
          {projects.map((p) => (
            <div key={p.id} className="ym-ov-card p-4 space-y-2">
              <div className="flex justify-between items-center">
                <span className="font-mono text-xs font-bold text-[var(--accent)]">{p.project_code}</span>
                <span className="ym-badge reviewing">{p.status}</span>
              </div>
              <div className="font-bold text-sm">{p.title}</div>
              <div className="space-y-1.5 pt-2">
                {p.assigned_engineers.length === 0 ? (
                  <div className="text-xs text-[var(--muted3)]">No engineers assigned yet.</div>
                ) : (
                  p.assigned_engineers.map((ae) => (
                    <div key={ae.member_id} className="text-xs bg-[var(--bg3)] px-3 py-2 rounded-[6px] flex justify-between">
                      <span className="font-semibold">{ae.name}</span>
                      <span className="text-[var(--muted3)]">{ae.role}</span>
                    </div>
                  ))
                )}
              </div>
            </div>
          ))}
        </div>
      </div>
    );
  }

  if (mode === 'tasks') {
    return (
      <div className="space-y-4">
        <div className="ym-ov-card p-5 space-y-4">
          <div className="ym-ov-card-title">Create Engineering Task / Milestone</div>
          <form
            onSubmit={(e) => {
              e.preventDefault();
              if (!taskTitle.trim()) return;
              postOp('create_task', {
                project_id: taskProjId,
                title: taskTitle,
                assigned_engineer_id: taskEngId,
              });
              setTaskTitle('');
            }}
            className="grid sm:grid-cols-4 gap-3 items-end"
          >
            <div className="ym-form-field">
              <label>Project</label>
              <select value={taskProjId} onChange={(e) => setTaskProjId(e.target.value)}>
                {projects.map((p) => <option key={p.id} value={p.id}>{p.project_code}</option>)}
              </select>
            </div>
            <div className="ym-form-field">
              <label>Task Title</label>
              <input type="text" value={taskTitle} onChange={(e) => setTaskTitle(e.target.value)} placeholder="e.g., Firmware OTA Testing" />
            </div>
            <div className="ym-form-field">
              <label>Assign To</label>
              <select value={taskEngId} onChange={(e) => setTaskEngId(e.target.value)}>
                {teamMembers.map((m) => <option key={m.id} value={m.id}>{m.full_name}</option>)}
              </select>
            </div>
            <button type="submit" disabled={busy} className="ym-btn-sm primary h-[38px]">+ Add Task</button>
          </form>
        </div>

        <div className="ym-tbl-wrap">
          <div className="ym-tbl-head" style={{ gridTemplateColumns: '100px 1.6fr 1fr 110px 130px' }}>
            <div className="ym-th">Project</div>
            <div className="ym-th">Milestone / Task</div>
            <div className="ym-th">Engineer</div>
            <div className="ym-th">Due</div>
            <div className="ym-th">Status</div>
          </div>
          {tasks.map((t) => (
            <div key={t.id} className="ym-trow" style={{ gridTemplateColumns: '100px 1.6fr 1fr 110px 130px' }}>
              <div className="ym-td mono font-bold text-[var(--accent)]">{t.project_code}</div>
              <div className="ym-td font-semibold">{t.title}</div>
              <div className="ym-td muted">{t.assigned_engineer_name || 'Unassigned'}</div>
              <div className="ym-td mono">{t.due_date}</div>
              <div>
                <select
                  value={t.status}
                  onChange={(e) => postOp('update_task_status', { id: t.id, status: e.target.value })}
                  className="bg-[var(--bg3)] border border-[var(--border2)] rounded px-2 py-1 text-xs"
                >
                  <option value="todo">To Do</option>
                  <option value="in_progress">In Progress</option>
                  <option value="under_review">Under Review</option>
                  <option value="completed">Completed</option>
                </select>
              </div>
            </div>
          ))}
        </div>
      </div>
    );
  }

  if (mode === 'workspace') {
    return (
      <div className="space-y-4">
        <div className="ym-ov-card p-5 space-y-4">
          <div className="ym-ov-card-title">Upload Engineering Deliverable / Lab Note</div>
          <form
            onSubmit={(e) => {
              e.preventDefault();
              if (!delTitle.trim()) return;
              postOp('add_deliverable', {
                project_id: delProjId,
                title: delTitle,
                file_type: delType,
                url_or_ref: delRef,
                visibility: 'internal',
              });
              setDelTitle('');
              setDelRef('');
            }}
            className="grid sm:grid-cols-5 gap-3 items-end"
          >
            <div className="ym-form-field">
              <label>Project</label>
              <select value={delProjId} onChange={(e) => setDelProjId(e.target.value)}>
                {projects.map((p) => <option key={p.id} value={p.id}>{p.project_code}</option>)}
              </select>
            </div>
            <div className="ym-form-field">
              <label>Type</label>
              <select value={delType} onChange={(e) => setDelType(e.target.value as typeof delType)}>
                <option value="circuit">Circuit Schematic</option>
                <option value="pcb">PCB Gerber</option>
                <option value="firmware">Firmware Source</option>
                <option value="test_report">Test Report</option>
              </select>
            </div>
            <div className="ym-form-field">
              <label>File / Title</label>
              <input type="text" value={delTitle} onChange={(e) => setDelTitle(e.target.value)} placeholder="Schematic_v2.pdf" />
            </div>
            <div className="ym-form-field">
              <label>Link / Reference</label>
              <input type="text" value={delRef} onChange={(e) => setDelRef(e.target.value)} placeholder="Repo or note" />
            </div>
            <button type="submit" disabled={busy} className="ym-btn-sm primary h-[38px]">Add Artifact</button>
          </form>
        </div>

        <div className="ym-tbl-wrap">
          <div className="ym-tbl-head" style={{ gridTemplateColumns: '100px 110px 1.4fr 1.4fr 100px' }}>
            <div className="ym-th">Project</div>
            <div className="ym-th">Type</div>
            <div className="ym-th">Deliverable</div>
            <div className="ym-th">Reference</div>
            <div className="ym-th">Visibility</div>
          </div>
          {deliverables.map((d) => (
            <div key={d.id} className="ym-trow" style={{ gridTemplateColumns: '100px 110px 1.4fr 1.4fr 100px' }}>
              <div className="ym-td mono font-bold text-[var(--accent)]">{d.project_code}</div>
              <div className="ym-td uppercase text-[11px]">{d.file_type}</div>
              <div className="ym-td font-semibold">{d.title}</div>
              <div className="ym-td muted">{d.url_or_ref}</div>
              <div><span className="ym-badge reviewing">{d.visibility}</span></div>
            </div>
          ))}
        </div>
      </div>
    );
  }

  if (mode === 'quotations') {
    return (
      <div className="space-y-4">
        <div className="ym-view-hdr">
          <div>
            <div className="ym-view-hdr-title">Engineering Quotations &amp; Billing</div>
            <div className="ym-view-hdr-count">{quotations.length} quotations</div>
          </div>
        </div>
        <div className="ym-tbl-wrap">
          <div className="ym-tbl-head" style={{ gridTemplateColumns: '120px 1.5fr 1fr 110px 110px 120px' }}>
            <div className="ym-th">Quote #</div>
            <div className="ym-th">Project</div>
            <div className="ym-th">Customer</div>
            <div className="ym-th">Total</div>
            <div className="ym-th">Paid</div>
            <div className="ym-th">Status</div>
          </div>
          {quotations.map((q) => (
            <div key={q.id} className="ym-trow" style={{ gridTemplateColumns: '120px 1.5fr 1fr 110px 110px 120px' }}>
              <div className="ym-td mono font-bold text-[var(--accent)]">{q.quote_number}</div>
              <div className="ym-td font-semibold">{q.project_title}</div>
              <div className="ym-td muted">{q.customer_name}</div>
              <div className="ym-td font-bold">₹{q.total_inr.toLocaleString('en-IN')}</div>
              <div className="ym-td text-[var(--green)]">₹{q.paid_inr.toLocaleString('en-IN')}</div>
              <div>
                <select
                  value={q.status}
                  onChange={(e) => postOp('update_quotation', { id: q.id, status: e.target.value })}
                  className="bg-[var(--bg3)] border border-[var(--border2)] rounded px-2 py-1 text-xs"
                >
                  <option value="draft">Draft</option>
                  <option value="sent">Sent</option>
                  <option value="approved">Approved</option>
                  <option value="rejected">Rejected</option>
                </select>
              </div>
            </div>
          ))}
        </div>
      </div>
    );
  }

  // Component Allocation for Engineering Projects
  return (
    <div className="space-y-4">
      <div className="ym-ov-card p-5 space-y-4">
        <div className="ym-ov-card-title">Request Inventory Components for Engineering Project</div>
        <form
          onSubmit={(e) => {
            e.preventDefault();
            postOp('request_allocation', {
              project_id: allocProjId,
              product_id: allocProdId,
              qty: allocQty,
            });
          }}
          className="grid sm:grid-cols-4 gap-3 items-end"
        >
          <div className="ym-form-field">
            <label>Project</label>
            <select value={allocProjId} onChange={(e) => setAllocProjId(e.target.value)}>
              {projects.map((p) => <option key={p.id} value={p.id}>{p.project_code} · {p.title}</option>)}
            </select>
          </div>
          <div className="ym-form-field">
            <label>Component SKU</label>
            <select value={allocProdId} onChange={(e) => setAllocProdId(e.target.value)}>
              {products.filter((p) => !p.is_archived).map((p) => (
                <option key={p.id} value={p.id}>{p.sku} · {p.name} ({p.stock_available} avail)</option>
              ))}
            </select>
          </div>
          <div className="ym-form-field">
            <label>Quantity</label>
            <input type="number" min={1} value={allocQty} onChange={(e) => setAllocQty(Number(e.target.value))} />
          </div>
          <button type="submit" disabled={busy} className="ym-btn-sm primary h-[38px]">
            + Request Allocation
          </button>
        </form>
      </div>

      <div className="ym-tbl-wrap">
        <div className="ym-tbl-head" style={{ gridTemplateColumns: '110px 100px 1.4fr 80px 100px 170px' }}>
          <div className="ym-th">Alloc #</div>
          <div className="ym-th">Project</div>
          <div className="ym-th">Component</div>
          <div className="ym-th">Qty</div>
          <div className="ym-th">Status</div>
          <div className="ym-th">Action</div>
        </div>
        {allocations.map((a) => (
          <div key={a.id} className="ym-trow" style={{ gridTemplateColumns: '110px 100px 1.4fr 80px 100px 170px' }}>
            <div className="ym-td mono font-bold">{a.allocation_code}</div>
            <div className="ym-td mono text-[var(--accent)]">{a.project_code}</div>
            <div className="ym-td font-semibold">{a.product_name}</div>
            <div className="ym-td">{a.requested_qty}</div>
            <div>
              <span className={`ym-badge ${a.status === 'allocated' ? 'accepted' : a.status === 'requested' ? 'new' : 'completed'}`}>
                {a.status}
              </span>
            </div>
            <div className="flex gap-1.5">
              {a.status === 'requested' && (
                <button
                  type="button"
                  disabled={busy}
                  onClick={() => postOp('approve_allocation', { id: a.id })}
                  className="ym-btn-sm primary !py-1 !px-2.5"
                >
                  Approve &amp; Reserve
                </button>
              )}
              {a.status === 'allocated' && (
                <button
                  type="button"
                  disabled={busy}
                  onClick={() => postOp('return_allocation', { id: a.id, qty: 1 })}
                  className="ym-btn-sm !py-1 !px-2.5"
                >
                  Return 1 Unit
                </button>
              )}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
