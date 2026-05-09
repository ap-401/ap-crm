import { useEffect, useState } from 'react';
import { generateClient } from 'aws-amplify/data';
import type { Schema } from '../../amplify/data/resource';

const client = generateClient<Schema>();
type TaskRecord = Schema['Task']['type'];

const FILTERS = [
  { key: 'all', label: 'All' },
  { key: 'overdue', label: 'Overdue' },
  { key: 'today', label: 'Today' },
  { key: 'upcoming', label: 'Upcoming' },
];

function getToday() {
  return new Date().toISOString().split('T')[0];
}

function formatDate(d: string | null | undefined) {
  if (!d) return '—';
  const parts = d.split('-');
  const months = ['Jan','Feb','Mar','Apr','May','Jun','Jul','Aug','Sep','Oct','Nov','Dec'];
  return months[parseInt(parts[1]) - 1] + ' ' + parseInt(parts[2]);
}

function TasksTab() {
  const [tasks, setTasks] = useState<TaskRecord[]>([]);
  const [loading, setLoading] = useState(true);
  const [filter, setFilter] = useState('all');

  useEffect(() => {
    client.models.Task.list().then(({ data }) => {
      setTasks(data);
      setLoading(false);
    }).catch(() => setLoading(false));
  }, []);

  async function toggleTask(task: TaskRecord) {
    const newStatus = task.status === 'Completed' ? 'NotStarted' : 'Completed';
    await client.models.Task.update({ id: task.id, status: newStatus });
    setTasks((prev) => prev.map((t) => t.id === task.id ? { ...t, status: newStatus } : t));
  }

  if (loading) return <p>Loading...</p>;

  const today = getToday();
  const filtered = tasks.filter((t) => {
    if (filter === 'overdue') return t.status !== 'Completed' && t.dueDate && t.dueDate < today;
    if (filter === 'today') return t.dueDate === today;
    if (filter === 'upcoming') return t.dueDate && t.dueDate > today;
    return true;
  });

  const sorted = [...filtered].sort((a, b) => {
    const aDone = a.status === 'Completed' ? 1 : 0;
    const bDone = b.status === 'Completed' ? 1 : 0;
    if (aDone !== bDone) return aDone - bDone;
    return (a.dueDate || '').localeCompare(b.dueDate || '');
  });

  return (
    <>
      <div className="section-title">Tasks & Follow-ups</div>
      <div className="filter-row">
        {FILTERS.map((f) => (
          <div
            key={f.key}
            className={`filter-chip ${filter === f.key ? 'active' : ''}`}
            onClick={() => setFilter(f.key)}
          >
            {f.label}
          </div>
        ))}
      </div>

      <ul className="task-list">
        {sorted.length === 0 ? (
          <li className="task-item" style={{ justifyContent: 'center', color: 'var(--color-text-muted)' }}>No tasks found</li>
        ) : (
          sorted.map((t) => {
            const isDone = t.status === 'Completed';
            const isOverdue = !isDone && t.dueDate && t.dueDate < today;
            return (
              <li className="task-item" key={t.id}>
                <div
                  className={`task-checkbox ${isDone ? 'done' : ''}`}
                  onClick={() => toggleTask(t)}
                >
                  {isDone ? '✓' : ''}
                </div>
                <div className={`priority-dot priority-${(t.priority || 'medium').toLowerCase()}`} />
                <div className="task-text" style={isDone ? { textDecoration: 'line-through', opacity: 0.5 } : {}}>
                  {t.task}
                </div>
                <div className={`task-due ${isOverdue ? 'overdue' : ''}`}>
                  {isOverdue ? '⚠️ ' : ''}{formatDate(t.dueDate)}
                </div>
              </li>
            );
          })
        )}
      </ul>
    </>
  );
}

export default TasksTab;
