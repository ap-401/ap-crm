import { useEffect, useState } from 'react';
import { generateClient } from 'aws-amplify/data';
import type { Schema } from '../../amplify/data/resource';

const client = generateClient<Schema>();
type ClientRecord = Schema['Client']['type'];

const STATUSES = ['Intake', 'Enrollment', 'Active', 'Review'];

function DashboardTab() {
  const [clients, setClients] = useState<ClientRecord[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    client.models.Client.list().then(({ data }) => {
      setClients(data);
      setLoading(false);
    }).catch(() => setLoading(false));
  }, []);

  if (loading) return <p>Loading...</p>;

  const counts: Record<string, number> = {};
  STATUSES.forEach((s) => { counts[s] = clients.filter((c) => c.status === s).length; });

  return (
    <>
      <div className="kpi-grid">
        <div className="kpi-card">
          <div className="kpi-label">Total Clients</div>
          <div className="kpi-value">{clients.length}</div>
          <div className="kpi-sub">All stages</div>
        </div>
        <div className="kpi-card">
          <div className="kpi-label">Active Clients</div>
          <div className="kpi-value">{counts['Active'] || 0}</div>
          <div className="kpi-sub">Receiving services</div>
        </div>
        <div className="kpi-card">
          <div className="kpi-label">Pending Enrollment</div>
          <div className="kpi-value">{counts['Enrollment'] || 0}</div>
          <div className="kpi-sub">In progress</div>
        </div>
        <div className="kpi-card">
          <div className="kpi-label">Due for Review</div>
          <div className="kpi-value">{counts['Review'] || 0}</div>
          <div className="kpi-sub">Annual / lifecycle</div>
        </div>
      </div>

      <div className="section-title">Client Pipeline</div>
      <div className="pipeline">
        {STATUSES.map((status) => {
          const statusClients = clients.filter((c) => c.status === status);
          return (
            <div className="pipeline-col" key={status}>
              <div className="pipeline-header">
                {status}
                <span className="pipeline-count">{statusClients.length}</span>
              </div>
              {statusClients.map((c) => (
                <div className="client-card" key={c.id}>
                  <div className="client-name">{c.participantName}</div>
                  <div className="client-meta">
                    FI: {c.fiscalIntermediary || '—'} | Next: {c.nextFollowUp || '—'}
                  </div>
                </div>
              ))}
            </div>
          );
        })}
      </div>
    </>
  );
}

export default DashboardTab;
