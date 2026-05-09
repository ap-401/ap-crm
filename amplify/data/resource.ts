import { type ClientSchema, a, defineData } from '@aws-amplify/backend';

const schema = a.schema({
  // === Enum Types ===
  ClientStatus: a.enum(['Intake', 'Enrollment', 'Active', 'Review', 'OnHold']),
  Priority: a.enum(['High', 'Medium', 'Low']),
  StaffingStatus: a.enum([
    'FullyStaffed',
    'PartiallyStaffed',
    'Recruiting',
    'NoStaffNeeded',
  ]),
  BudgetStage: a.enum([
    'Drafting',
    'FIReview',
    'Submitted',
    'RevisionRequested',
    'Approved',
    'Active',
  ]),
  CommMethod: a.enum([
    'Phone',
    'Email',
    'Text',
    'Zoom',
    'InPerson',
    'FIContact',
    'CareManager',
  ]),
  CommDirection: a.enum(['Outbound', 'Inbound']),
  TaskStatus: a.enum([
    'NotStarted',
    'Pending',
    'InProgress',
    'Waiting',
    'Completed',
    'Cancelled',
  ]),
  TaskCategory: a.enum([
    'Meeting',
    'Documentation',
    'FIFollowUp',
    'Budget',
    'Staffing',
    'Renewal',
    'FamilyOutreach',
    'Other',
  ]),
  ActivityType: a.enum([
    'IntakeMeeting',
    'BudgetDevelopment',
    'BudgetReview',
    'BudgetRevision',
    'CircleOfSupport',
    'MonthlySummaryNotes',
    'ServicePlanning',
    'StaffCoordination',
    'StaffRecruitment',
    'DocumentCoordination',
    'FICommunication',
    'CMCommunication',
    'FamilyCommunication',
    'AnnualReview',
    'CrisisSupport',
    'Travel',
    'TrainingAdmin',
    'Other',
  ]),

  // === Models ===
  Client: a
    .model({
      participantName: a.string().required(),
      phone: a.phone(),
      email: a.email(),
      familyContact: a.string(),
      fiscalIntermediary: a.string(),
      careManager: a.string(),
      budgetEndDate: a.date(),
      status: a.ref('ClientStatus'),
      lastContact: a.date(),
      nextFollowUp: a.date(),
      annualBudget: a.float(),
      priority: a.ref('Priority'),
      missingDocs: a.boolean(),
      staffingStatus: a.ref('StaffingStatus'),
      nextAction: a.string(),
      internalNotes: a.string(),
      // Relationships
      billableHours: a.hasMany('BillableHour', 'clientId'),
      budgets: a.hasMany('BudgetPipeline', 'clientId'),
      communications: a.hasMany('CommunicationLog', 'clientId'),
      tasks: a.hasMany('Task', 'clientId'),
    })
    .authorization((allow) => [allow.owner()])
    .secondaryIndexes((index) => [
      index('status').queryField('listClientsByStatus'),
    ]),

  BillableHour: a
    .model({
      clientId: a.id().required(),
      client: a.belongsTo('Client', 'clientId'),
      date: a.date().required(),
      activityType: a.ref('ActivityType'),
      description: a.string(),
      hours: a.float().required(),
      hourlyRate: a.float(),
      revenue: a.float(),
      billable: a.boolean(),
    })
    .authorization((allow) => [allow.owner()])
    .secondaryIndexes((index) => [
      index('clientId').sortKeys(['date']).queryField('listHoursByClient'),
    ]),

  BudgetPipeline: a
    .model({
      clientId: a.id().required(),
      client: a.belongsTo('Client', 'clientId'),
      budgetYear: a.string(),
      submissionDate: a.date(),
      revisionRequestedDate: a.date(),
      approvalDate: a.date(),
      currentStage: a.ref('BudgetStage'),
      fiscalIntermediary: a.string(),
      notes: a.string(),
    })
    .authorization((allow) => [allow.owner()])
    .secondaryIndexes((index) => [
      index('clientId').queryField('listBudgetsByClient'),
    ]),

  CommunicationLog: a
    .model({
      clientId: a.id().required(),
      client: a.belongsTo('Client', 'clientId'),
      date: a.date().required(),
      method: a.ref('CommMethod'),
      direction: a.ref('CommDirection'),
      reason: a.string(),
      summary: a.string(),
      followUpNeeded: a.boolean(),
      followUpDate: a.date(),
      hoursSpent: a.float(),
    })
    .authorization((allow) => [allow.owner()])
    .secondaryIndexes((index) => [
      index('clientId').sortKeys(['date']).queryField('listCommsByClient'),
    ]),

  Task: a
    .model({
      clientId: a.id().required(),
      client: a.belongsTo('Client', 'clientId'),
      task: a.string().required(),
      dueDate: a.date(),
      priority: a.ref('Priority'),
      status: a.ref('TaskStatus'),
      category: a.ref('TaskCategory'),
      notes: a.string(),
    })
    .authorization((allow) => [allow.owner()])
    .secondaryIndexes((index) => [
      index('clientId').queryField('listTasksByClient'),
    ]),

  MonthlyMetric: a
    .model({
      month: a.string().required(),
      activeCases: a.integer(),
      newCases: a.integer(),
      casesClosed: a.integer(),
      hoursBilled: a.float(),
      revenue: a.float(),
      avgHoursPerCase: a.float(),
      budgetsSubmitted: a.integer(),
      budgetsApproved: a.integer(),
      notes: a.string(),
    })
    .authorization((allow) => [allow.owner()])
    .secondaryIndexes((index) => [
      index('month').queryField('listMetricsByMonth'),
    ]),
});

export type Schema = ClientSchema<typeof schema>;

export const data = defineData({
  schema,
  authorizationModes: {
    defaultAuthorizationMode: 'userPool',
  },
});
