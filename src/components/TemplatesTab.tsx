import { useState } from 'react';

const TEMPLATES = [
  { id: 1, type: 'email', category: 'Initial Outreach', title: 'Introduction to Self-Direction Services', body: `Subject: Introduction – Your Self-Direction Support Broker

Dear [Family Name],

My name is [Your Name], and I've been assigned as the Support Broker for [Individual's Name] through the OPWDD Self-Direction program.

As a Support Broker, my role is to help [Individual's Name] and your family:
• Develop and manage a personalized support plan
• Identify and hire quality staff
• Navigate budget allocation and service options
• Connect with community resources

I'd love to schedule an introductory meeting at your convenience. Please let me know a few times that work for you.

Warm regards,
[Your Name]
Self-Direction Support Broker` },
  { id: 2, type: 'email', category: 'Enrollment', title: 'Enrollment Checklist & Next Steps', body: `Subject: Self-Direction Enrollment – Next Steps for [Individual's Name]

Dear [Family Name],

Great news! [Individual's Name] has been approved to begin Self-Direction enrollment. Here's what we need:

☐ Signed Self-Direction Agreement
☐ Completed DDP-2
☐ Life Plan from Care Manager ([CM Name])
☐ Notice of Decision (NOD)
☐ Level of Care (LCED) documentation
☐ Budget worksheet (I'll help prepare this)

I've coordinated with [FI Name] and [CM Name] to ensure a smooth process.

Can we schedule a meeting this week to review the budget?

Best,
[Your Name]
Self-Direction Support Broker` },
  { id: 3, type: 'email', category: 'Budget', title: 'Budget Allocation Update', body: `Subject: Budget Update – [Individual's Name]

Dear [Family Name],

Here's an update on [Individual's Name]'s Self-Direction budget:

• Annual Budget: $[Amount]
• Spent to Date: $[Amount]
• Remaining: $[Amount]
• Utilization Rate: [X]%

Current allocations:
- Community Habilitation: $[Amount]
- Respite: $[Amount]
- Goods & Services: $[Amount]

We have room to adjust services. Would you like to discuss options?

Best,
[Your Name]
Self-Direction Support Broker` },
  { id: 4, type: 'email', category: 'Meeting', title: 'Circle of Support Meeting Request', body: `Subject: Circle of Support Meeting – [Individual's Name]

Dear Team,

It's time to schedule a Circle of Support meeting for [Individual's Name]. This meeting will include:

• Review of current services and satisfaction
• Budget utilization discussion
• Goals update and Life Plan changes
• Staffing needs and schedule adjustments

Please reply with your availability for:
• [Date Option 1]
• [Date Option 2]
• [Date Option 3]

Thank you,
[Your Name]
Self-Direction Support Broker` },
  { id: 5, type: 'email', category: 'FI Coordination', title: 'Monthly Invoice & Documentation', body: `Subject: Monthly Documentation – [Individual's Name] – [Month/Year]

Hi [FI Contact],

Please find attached for [Individual's Name] for [Month]:

✓ Monthly Summary Notes
✓ Staff timesheets
✓ Service delivery documentation

Budget summary:
- Billed this month: $[Amount]
- Running total YTD: $[Amount]

Let me know if anything else is needed.

Thank you,
[Your Name]
Self-Direction Support Broker` },
  { id: 6, type: 'email', category: 'Annual Review', title: 'Annual Review Preparation', body: `Subject: Annual Plan Review – [Individual's Name]

Dear [Family Name],

It's time for [Individual's Name]'s annual Self-Direction plan review:

• Evaluate what's working well
• Adjust services and staffing
• Update goals and preferences
• Review budget for next year

Please think about:
1. What services have been most beneficial?
2. Any changes in needs?
3. New goals or interests?
4. Staffing changes needed?

Our review is scheduled for [Date] at [Time].

Best,
[Your Name]
Self-Direction Support Broker` },
  { id: 7, type: 'text', category: 'Check-in', title: 'Weekly Check-in', body: `Hi [Name]! It's [Your Name], [Individual's Name]'s Support Broker. Just checking in — how is everything going with services this week? Any concerns? I'm here to help!` },
  { id: 8, type: 'text', category: 'Reminder', title: 'Meeting Reminder', body: `Hi [Name]! Reminder about our meeting tomorrow [Date] at [Time]. We'll review [Individual's Name]'s [service plan/budget/staffing]. Let me know if you need to reschedule!` },
  { id: 9, type: 'text', category: 'Documents', title: 'Document Follow-up', body: `Hi [Name]! Following up on docs needed for [Individual's Name]'s enrollment. Still need: [list items]. Can you send those over? Let me know if you need help!` },
  { id: 10, type: 'text', category: 'Staffing', title: 'Staff Schedule Change', body: `Hi [Name]! Quick update — [Staff Name] won't be available on [Date]. I'm finding coverage. Would [Alternative Staff] work? Let me know your preference.` },
  { id: 11, type: 'text', category: 'Approval', title: 'Service Approval Notice', body: `Great news, [Name]! [Individual's Name]'s [service type] has been approved! Budget is $[amount]/month. I'll reach out to schedule a planning meeting. Talk soon!` },
  { id: 12, type: 'text', category: 'Timesheet', title: 'Timesheet Reminder', body: `Hi [Staff Name]! Reminder that timesheets for [Month] are due by [Date]. Please submit through [FI Name]'s portal. Let me know if you have questions!` },
];

function TemplatesTab() {
  const [filter, setFilter] = useState('all');
  const [copiedId, setCopiedId] = useState<number | null>(null);

  const filtered = TEMPLATES.filter((t) => {
    if (filter === 'all') return true;
    return t.type === filter;
  });

  function copyTemplate(id: number) {
    const t = TEMPLATES.find((tpl) => tpl.id === id);
    if (!t) return;
    const textarea = document.createElement('textarea');
    textarea.value = t.body;
    textarea.style.position = 'fixed';
    textarea.style.opacity = '0';
    document.body.appendChild(textarea);
    textarea.select();
    try { document.execCommand('copy'); } catch (e) { /* fallback */ }
    document.body.removeChild(textarea);
    setCopiedId(id);
    setTimeout(() => setCopiedId(null), 2000);
  }

  return (
    <>
      <div className="filter-row">
        {[['all', 'All Templates'], ['email', 'Email'], ['text', 'Text/SMS']].map(([key, label]) => (
          <div
            key={key}
            className={`filter-chip ${filter === key ? 'active' : ''}`}
            onClick={() => setFilter(key)}
          >
            {label}
          </div>
        ))}
      </div>

      <div className="template-grid">
        {filtered.map((t) => (
          <div className="template-card" key={t.id}>
            <div className="template-category">
              {t.type === 'email' ? '✉️ Email' : '💬 Text/SMS'} — {t.category}
            </div>
            <h3>{t.title}</h3>
            <div className="template-body">{t.body}</div>
            <div className="template-actions">
              <button className="btn-sm" onClick={() => copyTemplate(t.id)}>
                {copiedId === t.id ? '✅ Copied!' : '📋 Copy'}
              </button>
            </div>
          </div>
        ))}
      </div>
    </>
  );
}

export default TemplatesTab;
