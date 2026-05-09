import { useEffect, useState } from 'react';
import { generateClient } from 'aws-amplify/data';
import type { Schema } from '../../amplify/data/resource';

const client = generateClient<Schema>();
type ClientRecord = Schema['Client']['type'];

const STATUSES = ['all', 'Intake', 'Enrollment', 'Active', 'Review'];

function ClientsTab() {
  const [clients, setClients] = useState<ClientRecord[]>([]);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState('');
  const [filter, setFilter] = useState('all');

  useEffect(() => {
    client.models.Client.list().then(({ data }) => {
      setClients(data);
      setLoading(false);
    }).catch(() => setLoading(false));
  }, []);

  if (loading) return <p>Loading...</p>;

  const filtered = clients.filter((c) => {
    if (filter !== 'all' && c.status !== filter) return false;
    if (search) {
      const q = search.toLowerCase();
      const name = (c.participantName || '').toLowerCase();
      const fi = (c.fiscalIntermediary || '').toLowerCase();
      const cm = (c.careManager || '').toLowerCase();
      if (!name.includes(q) && !fi.includes(q) && !cm.includes(q)) return false;
    }
    return true;
  });

  return (
    <>
      <div className="search-bar">
        <input
          type="text"
          placeholder="Search clients by name, FI, or Care Manager..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
        />
      </div>

      <div className="filter-row">
        {STATUSES.map((s) => (
          <div
            key={s}
            className={`filter-chip ${filter === s ? 'active' : ''}`}
            onClick={() => setFilter(s)}
          >
            {s === 'all' ? 'All' : s}
          </div>
        ))}
      </div>

      <table className="client-table">
        <thead>
          <tr>
            <th>Client Name</th>
            <th>Status</th>
            <th>Fiscal Intermediary</th>
            <th>Care Manager</th>
            <th>Budget</th>
            <th>Next Follow-up</th>
          </tr>
        </thead>
        <tbody>
          {filtered.length === 0 ? (
            <tr><td colSpan={6} style={{ textAlign: 'center', color: 'var(--color-text-muted)', padding: '2rem' }}>No clients found</td></tr>
          ) : (
            filtered.map((c) => (
              <tr key={c.id}>
                <td>
                  <strong>{c.participantName}</strong>
                  <br />
                  <span style={{ fontSize: '11px', color: 'var(--color-text-muted)' }}>{c.phone || ''}</span>
                </td>
                <td>
                  <span className={`status-badge status-${(c.status || '').toLowerCase()}`}>
                    {c.status}
                  </span>
                </td>
                <td>{c.fiscalIntermediary || '—'}</td>
                <td>{c.careManager || '—'}</td>
                <td style={{ fontFamily: 'monospace' }}>{c.annualBudget ? `$${c.annualBudget.toLocaleString()}` : '—'}</td>
                <td>{c.nextFollowUp || '—'}</td>
              </tr>
            ))
          )}
        </tbody>
      </table>
    </>
  );
}

export default ClientsTab;
