# OPWDD Self-Direction Broker CRM

A lightweight CRM for OPWDD Self-Direction Support Brokers. Built with React, AWS Amplify Gen2, and DynamoDB.

## Features

- **Authentication**: Email/password with required TOTP MFA (Cognito)
- **Caseload Management**: Track clients through Intake → Enrollment → Active → Review
- **Billable Hours**: Log activities with auto-revenue calculation
- **Budget Pipeline**: Track budget approvals from draft to active
- **Communication Log**: Audit-ready documentation of all interactions
- **Task Management**: Prioritized tasks with categories and due dates
- **Monthly Metrics**: Revenue and growth tracking

## Prerequisites

- Node.js 18.19+ or 20.6+ or 22+
- AWS account with credentials configured (`aws sts get-caller-identity`)
- AWS CDK bootstrapped in your deployment region:
  ```bash
  npm install -g aws-cdk
  cdk bootstrap aws://ACCOUNT_ID/REGION
  ```
  Replace `ACCOUNT_ID` with your AWS account ID and `REGION` with your target region (e.g., `us-east-1`).
- Git + GitHub account

## Local Development

```bash
# Install dependencies
npm install

# Start Amplify sandbox (deploys backend to your AWS account)
npx ampx sandbox

# In another terminal, start the dev server
npm run dev
```

The sandbox generates `amplify_outputs.json` which the frontend needs to connect to your backend resources.

## Deploy to AWS Amplify Hosting

### 1. Push to GitHub

```bash
git add .
git commit -m "Initial CRM setup"
git remote add origin https://github.com/YOUR_USERNAME/ap-crm.git
git push -u origin main
```

### 2. Connect in Amplify Console

1. Go to [AWS Amplify Console](https://console.aws.amazon.com/amplify/)
2. Click **Create new app**
3. Select **GitHub** → Authorize → Select your `ap-crm` repository
4. Select the `main` branch
5. Amplify auto-detects the `amplify.yml` build spec
6. Click **Save and deploy**

Amplify will:
- Build the backend (Cognito + AppSync + DynamoDB)
- Build the frontend (Vite production build)
- Deploy to a hosted URL (e.g., `https://main.d1234abcde.amplifyapp.com`)

### 3. Create Your Account

After deployment, visit the hosted URL. You'll see the sign-up form:
1. Enter your email and password
2. Verify your email with the confirmation code
3. Set up TOTP MFA (scan QR code with an authenticator app)
4. You're in!

## Project Structure

```
ap-crm/
├── amplify/              # Backend (Cognito + AppSync + DynamoDB)
│   ├── backend.ts
│   ├── auth/resource.ts
│   └── data/resource.ts
├── src/                  # Frontend (React + TypeScript)
│   ├── main.tsx
│   ├── App.tsx
│   └── components/
├── amplify.yml           # Amplify Hosting build spec
└── package.json
```

## Data Models

| Model | Purpose |
|-------|---------|
| Client | Participant records with status pipeline |
| BillableHour | Time tracking with activity types |
| BudgetPipeline | Budget approval workflow |
| CommunicationLog | All client interactions |
| Task | Follow-ups and action items |
| MonthlyMetric | Revenue and caseload metrics |

All data is owner-scoped — only the authenticated user can access their records.
