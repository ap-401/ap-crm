import { useEffect, useState } from 'react';
import { generateClient } from 'aws-amplify/data';
import type { Schema } from '../../amplify/data/resource';

const client = generateClient<Schema>();

type Client = Schema['Client']['type'];

function Dashboard() {
  const [clients, setClients] = useState<Client[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchClients();
  }, []);

  async function fetchClients() {
    try {
      const { data } = await client.models.Client.list();
      setClients(data);
    } catch (err) {
      console.error('Error fetching clients:', err);
    } finally {
      setLoading(false);
    }
  }

  const activeCases = clients.filter((c) => c.status === 'Active').length;
  const intakeCases = clients.filter((c) => c.status === 'Intake').length;
  const enrollmentCases = clients.filter((c) => c.status === 'Enrollment').length;
  const reviewCases = clients.filter((c) => c.status === 'Review').length;

  if (loading) {
    return <p>Loading...</p>;
  }

  return (
    <>
      <div className="dashboard-grid">
        <div className="kpi-card">
          <h3>Active Cases</h3>
          <div className="value">{activeCases}</div>
        </div>
        <div className="kpi-card">
          <h3>Intake</h3>
          <div className="value">{intakeCases}</div>
        </div>
        <div className="kpi-card">
          <h3>Enrollment</h3>
          <div className="value">{enrollmentCases}</div>
        </div>
        <div className="kpi-card">
          <h3>In Review</h3>
          <div className="value">{reviewCases}</div>
        </div>
        <div className="kpi-card">
          <h3>Total Caseload</h3>
          <div className="value">{clients.length}</div>
        </div>
      </div>

      <h2 className="section-title">Caseload</h2>
      {clients.length === 0 ? (
        <p style={{ color: 'var(--color-text-muted)' }}>
          No clients yet. Add your first client to get started.
        </p>
      ) : (
        <table className="client-table">
          <thead>
            <tr>
              <th>Participant</th>
              <th>Status</th>
              <th>Priority</th>
              <th>FI</th>
              <th>Care Manager</th>
              <th>Next Follow-Up</th>
              <th>Next Action</th>
            </tr>
          </thead>
          <tbody>
            {clients.map((c) => (
              <tr key={c.id}>
                <td>{c.participantName}</td>
                <td>
                  <span
                    className={`status-badge ${(c.status || '').toLowerCase().replace(' ', '')}`}
                  >
                    {c.status}
                  </span>
                </td>
                <td>
                  <span className={`priority-dot ${(c.priority || '').toLowerCase()}`} />
                  {c.priority}
                </td>
                <td>{c.fiscalIntermediary || '—'}</td>
                <td>{c.careManager || '—'}</td>
                <td>{c.nextFollowUp || '—'}</td>
                <td>{c.nextAction || '—'}</td>
              </tr>
            ))}
          </tbody>
        </table>
      )}
    </>
  );
}

export default Dashboard;
