import { useState } from 'react';
import { generateClient } from 'aws-amplify/data';
import type { Schema } from '../../amplify/data/resource';

const client = generateClient<Schema>();

interface Props {
  onClose: () => void;
  onSaved: () => void;
}

function AddClientModal({ onClose, onSaved }: Props) {
  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  const [email, setEmail] = useState('');
  const [family, setFamily] = useState('');
  const [fi, setFi] = useState('');
  const [cm, setCm] = useState('');
  const [budget, setBudget] = useState('');
  const [status, setStatus] = useState('Intake');
  const [notes, setNotes] = useState('');
  const [saving, setSaving] = useState(false);

  async function handleSubmit() {
    if (!name.trim()) { alert('Please enter a client name'); return; }
    setSaving(true);
    try {
      await client.models.Client.create({
        participantName: name.trim(),
        phone: phone || undefined,
        email: email || undefined,
        familyContact: family || undefined,
        fiscalIntermediary: fi || undefined,
        careManager: cm || undefined,
        annualBudget: budget ? parseFloat(budget.replace(/[^0-9.]/g, '')) : undefined,
        status,
        priority: 'Medium',
        missingDocs: false,
        internalNotes: notes || undefined,
      });
      onSaved();
    } catch (err) {
      console.error('Error creating client:', err);
      alert('Failed to create client. Please try again.');
    } finally {
      setSaving(false);
    }
  }

  return (
    <div className="modal-overlay show" onClick={onClose}>
      <div className="modal" onClick={(e) => e.stopPropagation()}>
        <h2>Add New Client</h2>
        <div className="form-group">
          <label>Full Name</label>
          <input type="text" placeholder="Individual's full name" value={name} onChange={(e) => setName(e.target.value)} />
        </div>
        <div className="form-group">
          <label>Phone</label>
          <input type="tel" placeholder="(555) 123-4567" value={phone} onChange={(e) => setPhone(e.target.value)} />
        </div>
        <div className="form-group">
          <label>Email</label>
          <input type="email" placeholder="email@example.com" value={email} onChange={(e) => setEmail(e.target.value)} />
        </div>
        <div className="form-group">
          <label>Family Contact</label>
          <input type="text" placeholder="Parent/Guardian name & phone" value={family} onChange={(e) => setFamily(e.target.value)} />
        </div>
        <div className="form-group">
          <label>Fiscal Intermediary</label>
          <input type="text" placeholder="e.g., Concepts of Independence" value={fi} onChange={(e) => setFi(e.target.value)} />
        </div>
        <div className="form-group">
          <label>Care Manager</label>
          <input type="text" placeholder="Care Manager name" value={cm} onChange={(e) => setCm(e.target.value)} />
        </div>
        <div className="form-group">
          <label>Annual Budget</label>
          <input type="text" placeholder="$45,000" value={budget} onChange={(e) => setBudget(e.target.value)} />
        </div>
        <div className="form-group">
          <label>Status</label>
          <select value={status} onChange={(e) => setStatus(e.target.value)}>
            <option value="Intake">Intake</option>
            <option value="Enrollment">Enrollment</option>
            <option value="Active">Active</option>
            <option value="Review">Review</option>
          </select>
        </div>
        <div className="form-group">
          <label>Notes</label>
          <textarea placeholder="Initial notes..." value={notes} onChange={(e) => setNotes(e.target.value)} />
        </div>
        <div className="form-actions">
          <button className="btn btn-secondary" onClick={onClose}>Cancel</button>
          <button className="btn btn-primary" onClick={handleSubmit} disabled={saving}>
            {saving ? 'Saving...' : 'Add Client'}
          </button>
        </div>
      </div>
    </div>
  );
}

export default AddClientModal;
