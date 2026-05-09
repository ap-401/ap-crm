---
inclusion: always
---

# Data Model & Schema

## Client / Participant Record (Caseload sheet)

| Field | Type | Validation | Notes |
|-------|------|-----------|-------|
| ID | Integer | Auto-increment | Unique identifier |
| Participant Name | Text | Required | Individual receiving services |
| Phone | Text | Phone format | Primary contact number |
| Email | Text | Email format | |
| Family Contact | Text | | Name + phone of primary family member |
| Fiscal Intermediary | Text | | Organization managing payroll (e.g., Concepts of Independence, NY Alliance) |
| Care Manager | Text | | State-assigned CM |
| Budget End Date | Date | mm/dd/yyyy | Annual budget expiration — triggers renewal |
| Status | Dropdown | Intake, Enrollment, Active, Review, On Hold | Pipeline stage |
| Last Contact | Date | mm/dd/yyyy | Auto-update when logging communication |
| Next Follow-Up | Date | mm/dd/yyyy | Drives "Today" and overdue alerts |
| Annual Budget | Currency | $#,##0 | Total approved annual budget |
| Priority | Dropdown | High, Medium, Low | Color-coded (red/yellow/blue) |
| Missing Docs | Dropdown | Yes, No | Flags incomplete enrollments |
| Staffing Status | Dropdown | Fully Staffed, Partially Staffed, Recruiting, No Staff Needed | |
| Next Action | Text | | Brief description of next step |
| Internal Notes | Text | | Ongoing broker notes |

## Billable Hours Record

| Field | Type | Validation | Notes |
|-------|------|-----------|-------|
| Client | Text | Must match Caseload name | |
| Date | Date | mm/dd/yyyy | |
| Activity Type | Dropdown | 18 options (see below) | Categorizes the work |
| Description | Text | | What you actually did |
| Hours | Decimal | 0.25 increments typical | Time spent |
| Revenue | Formula | =Hours × $H$1 | Auto-calculated from hourly rate |
| Billable? | Dropdown | Yes, No | Flag non-billable admin time |

### Activity Types (Billable)
- Intake Meeting
- Budget Development
- Budget Review
- Budget Revision
- Circle of Support
- Monthly Summary Notes
- Service Planning
- Staff Coordination
- Staff Recruitment
- Document Coordination
- FI Communication
- CM Communication
- Family Communication
- Annual Review
- Crisis Support
- Travel
- Training/Admin
- Other

## Budget Pipeline Record

| Field | Type | Notes |
|-------|------|-------|
| Participant | Text | |
| Budget Year | Text | e.g., "2025-2026" |
| Submission Date | Date | When sent to FI/OPWDD |
| Revision Requested | Date | If kicked back |
| Approval Date | Date | When approved |
| Days Pending | Formula | =TODAY()-Submission Date (if not yet approved) |
| Current Stage | Dropdown | Drafting, FI Review, Submitted, Revision Requested, Approved, Active |
| FI | Text | |
| Notes | Text | |

## Communication Log Record

| Field | Type | Validation |
|-------|------|-----------|
| Date | Date | |
| Client | Text | |
| Method | Dropdown | Phone, Email, Text, Zoom, In Person, FI Contact, Care Manager |
| Direction | Dropdown | Outbound, Inbound |
| Reason | Text | Brief purpose |
| Summary/Outcome | Text | What happened, decisions made |
| Follow-up Needed | Dropdown | Yes, No |
| Follow-up Date | Date | When to follow up |
| Hours Spent | Decimal | For cross-referencing with Billable Hours |

## Task Record

| Field | Type | Validation |
|-------|------|-----------|
| Task | Text | Action description |
| Client | Text | Related participant |
| Due Date | Date | |
| Priority | Dropdown | High, Medium, Low |
| Status | Dropdown | Not Started, Pending, In Progress, Waiting, Completed, Cancelled |
| Category | Dropdown | Meeting, Documentation, FI Follow-up, Budget, Staffing, Renewal, Family Outreach, Other |
| Notes | Text | |

## Monthly Metrics Record

| Field | Type | Notes |
|-------|------|-------|
| Month | Text | e.g., "May 2026" |
| Active Cases | Integer | Count at month end |
| New Cases | Integer | Added this month |
| Cases Closed | Integer | Discharged/transferred |
| Hours Billed | Decimal | Total from Billable Hours sheet |
| Revenue | Currency | Hours × Rate |
| Avg Hours/Case | Formula | =Hours/Active Cases |
| Budgets Submitted | Integer | |
| Budgets Approved | Integer | |
| Notes | Text | |

## Key Relationships
- **Client** is the central entity — referenced by Billable Hours, Budget Tracker, Comm Log, Tasks
- **Hourly Rate** (cell H1 in Billable Hours) drives all revenue calculations
- **Dashboard** formulas pull aggregates from Caseload and Billable Hours
- **Status pipeline**: Intake → Enrollment → Active → Review (cyclical for renewals)
