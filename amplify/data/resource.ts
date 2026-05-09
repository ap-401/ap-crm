import { type ClientSchema, a, defineData } from '@aws-amplify/backend';

const schema = a.schema({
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
      status: a.string(),
      lastContact: a.date(),
      nextFollowUp: a.date(),
      annualBudget: a.float(),
      priority: a.string(),
      missingDocs: a.boolean(),
      staffingStatus: a.string(),
      nextAction: a.string(),
      internalNotes: a.string(),
    })
    .authorization((allow) => [allow.owner()]),

  BillableHour: a
    .model({
      clientId: a.id().required(),
      date: a.date().required(),
      activityType: a.string(),
      description: a.string(),
      hours: a.float().required(),
      hourlyRate: a.float(),
      revenue: a.float(),
      billable: a.boolean(),
    })
    .authorization((allow) => [allow.owner()]),

  BudgetPipeline: a
    .model({
      clientId: a.id().required(),
      budgetYear: a.string(),
      submissionDate: a.date(),
      revisionRequestedDate: a.date(),
      approvalDate: a.date(),
      currentStage: a.string(),
      fiscalIntermediary: a.string(),
      notes: a.string(),
    })
    .authorization((allow) => [allow.owner()]),

  CommunicationLog: a
    .model({
      clientId: a.id().required(),
      date: a.date().required(),
      method: a.string(),
      direction: a.string(),
      reason: a.string(),
      summary: a.string(),
      followUpNeeded: a.boolean(),
      followUpDate: a.date(),
      hoursSpent: a.float(),
    })
    .authorization((allow) => [allow.owner()]),

  Task: a
    .model({
      clientId: a.id().required(),
      task: a.string().required(),
      dueDate: a.date(),
      priority: a.string(),
      status: a.string(),
      category: a.string(),
      notes: a.string(),
    })
    .authorization((allow) => [allow.owner()]),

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
    .authorization((allow) => [allow.owner()]),
});

export type Schema = ClientSchema<typeof schema>;

export const data = defineData({
  schema,
  authorizationModes: {
    defaultAuthorizationMode: 'userPool',
  },
});
