---
inclusion: always
---

# Technology Stack

## Frontend — React (Vite)
- **Framework**: React 18 with TypeScript
- **Build Tool**: Vite 6
- **UI Library**: @aws-amplify/ui-react (Authenticator, form components)
- **Styling**: CSS with custom properties (no Tailwind/CSS framework)
- **State**: React hooks + Amplify Data client (no Redux/Zustand needed)

## Backend — AWS Amplify Gen2
- **Infrastructure**: TypeScript code-first (`amplify/` directory)
- **Auth**: Amazon Cognito (email/password + TOTP MFA required)
- **Data**: AWS AppSync (GraphQL) + Amazon DynamoDB
- **Authorization**: Owner-based (single user, `userPool` default auth mode)
- **Hosting**: AWS Amplify Hosting (CI/CD from GitHub)

## Data Architecture
- All data in DynamoDB tables (auto-provisioned by Amplify Data)
- Models: Client, BillableHour, BudgetPipeline, CommunicationLog, Task, MonthlyMetric
- Relationships via foreign keys (clientId on child models)
- Secondary indexes for efficient queries (by status, by client, by date)

## Development Environment
- **Package Manager**: npm
- **Language**: TypeScript (frontend + backend config)
- **Local Dev**: `npx ampx sandbox` (deploys personal cloud sandbox)
- **Build**: `npm run build` (Vite production build)

## Deployment
- **Source Control**: GitHub
- **CI/CD**: Amplify Hosting auto-deploys on push to main
- **Build Spec**: `amplify.yml` in project root
- **Backend Deploy**: `npx ampx pipeline-deploy` (runs in Amplify build)
