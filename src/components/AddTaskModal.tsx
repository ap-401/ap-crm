import { useState } from 'react';
import { generateClient } from 'aws-amplify/data';
import type { Schema } from '../../amplify/data/resource';

const client = generateClient<Schema>();

interface Props {
  onClose: () => void;
  onSaved: () => void;
}

function AddTaskModal({ onClose, onSaved }: Props) {
  const [task, setTask] = useState('');
  const [clientName, setClientName] = useState('');
  const [dueDate, setDueDate] = useState('');
  const [priority, setPriority] = useState('Medium');
  const [category, setCategory] = useState('Other');
  const [saving, setSaving] = useState(false);

  async function handleSubmit() {
    if (!task.trim()) { alert('Please enter a task description'); return; }
    setSaving(true);
    try {
      await client.models.Task.create({
        task: task.trim(),
        clientId: '', // No FK enforcement, used as a label
        dueDate: dueDate || undefined,
        priority,
        status: 'NotStarted',
        category,
        notes: clientName ? `Client: ${clientName}` : undefined,
      });
      onSaved();
    } catch (err) {
      console.error('Error creating task:', err);
      alert('Failed to create task. Please try again.');
    } finally {
      setSaving(false);
    }
  }

  return (
    <div className="modal-overlay show" onClick={onClose}>
      <div className="modal" onClick={(e) => e.stopPropagation()}>
        <h2>Add Task</h2>
        <div className="form-group">
          <label>Task Description</label>
          <input type="text" placeholder="What needs to be done?" value={task} onChange={(e) => setTask(e.target.value)} />
        </div>
        <div className="form-group">
          <label>Related Client (optional)</label>
          <input type="text" placeholder="Client name" value={clientName} onChange={(e) => setClientName(e.target.value)} />
        </div>
        <div className="form-group">
          <label>Due Date</label>
          <input type="date" value={dueDate} onChange={(e) => setDueDate(e.target.value)} />
        </div>
        <div className="form-group">
          <label>Priority</label>
          <select value={priority} onChange={(e) => setPriority(e.target.value)}>
            <option value="High">High</option>
            <option value="Medium">Medium</option>
            <option value="Low">Low</option>
          </select>
        </div>
        <div className="form-group">
          <label>Category</label>
          <select value={category} onChange={(e) => setCategory(e.target.value)}>
            <option value="Meeting">Meeting</option>
            <option value="Documentation">Documentation</option>
            <option value="FIFollowUp">FI Follow-up</option>
            <option value="Budget">Budget</option>
            <option value="Staffing">Staffing</option>
            <option value="Renewal">Renewal</option>
            <option value="FamilyOutreach">Family Outreach</option>
            <option value="Other">Other</option>
          </select>
        </div>
        <div className="form-actions">
          <button className="btn btn-secondary" onClick={onClose}>Cancel</button>
          <button className="btn btn-primary" onClick={handleSubmit} disabled={saving}>
            {saving ? 'Saving...' : 'Add Task'}
          </button>
        </div>
      </div>
    </div>
  );
}

export default AddTaskModal;
