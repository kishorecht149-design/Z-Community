'use client';

import React, { useState } from 'react';
import type { EngineerApplication } from '@/types/ecosystem';

export function EngineerApplicationsClient({
  initialApplications,
}: {
  initialApplications: EngineerApplication[];
}) {
  const [apps, setApps] = useState(initialApplications);
  const [busy, setBusy] = useState(false);

  const reviewApp = async (id: string, decision: 'approved' | 'rejected') => {
    setBusy(true);
    try {
      const res = await fetch('/api/admin/operations', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          action: 'review_application',
          payload: { id, decision },
        }),
      });
      const data = await res.json();
      if (data.ok && data.db) {
        setApps(data.db.engineer_applications);
      }
    } finally {
      setBusy(false);
    }
  };

  return (
    <div className="space-y-4">
      <div className="ym-view-hdr">
        <div>
          <div className="ym-view-hdr-title">Engineer Community Applications</div>
          <div className="ym-view-hdr-count">
            Approve applicants to automatically provision their Core Team / Community account
          </div>
        </div>
      </div>

      <div className="ym-tbl-wrap">
        <div
          className="ym-tbl-head"
          style={{ gridTemplateColumns: '1.2fr 1.3fr 1.4fr 90px 110px 190px' }}
        >
          <div className="ym-th">Applicant</div>
          <div className="ym-th">Specialisation</div>
          <div className="ym-th">Skills</div>
          <div className="ym-th">Exp</div>
          <div className="ym-th">Status</div>
          <div className="ym-th">Decision</div>
        </div>
        {apps.map((a) => (
          <div
            key={a.id}
            className="ym-trow"
            style={{ gridTemplateColumns: '1.2fr 1.3fr 1.4fr 90px 110px 190px' }}
          >
            <div>
              <div className="ym-td font-semibold">{a.full_name}</div>
              <div className="ym-td muted">{a.email}</div>
            </div>
            <div className="ym-td">{a.specialisation}</div>
            <div className="ym-td muted">{a.skills.join(', ')}</div>
            <div className="ym-td">{a.experience_years} yrs</div>
            <div>
              <span
                className={`ym-badge ${
                  a.status === 'approved'
                    ? 'accepted'
                    : a.status === 'rejected'
                    ? 'rejected'
                    : 'new'
                }`}
              >
                {a.status}
              </span>
            </div>
            <div className="flex gap-1.5">
              {a.status === 'pending' && (
                <>
                  <button
                    type="button"
                    disabled={busy}
                    onClick={() => reviewApp(a.id, 'approved')}
                    className="ym-btn-sm primary !py-1 !px-2.5"
                  >
                    Approve &amp; Provision
                  </button>
                  <button
                    type="button"
                    disabled={busy}
                    onClick={() => reviewApp(a.id, 'rejected')}
                    className="ym-btn-sm !text-[var(--red)] !py-1 !px-2.5"
                  >
                    Reject
                  </button>
                </>
              )}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
