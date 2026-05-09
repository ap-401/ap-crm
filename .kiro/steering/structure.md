---
inclusion: always
---

# Project Structure

## File Organization

```
ap-crm/
├── .kiro/
│   └── steering/
│       ├── product.md          # Product overview & domain context
│       ├── tech.md             # Technology stack
│       ├── structure.md        # This file — project structure
│       ├── data-model.md       # Data schema & relationships
│       └── workflows.md        # Business workflows & billing
├── amplify/
│   ├── backend.ts              # defineBackend — combines all resources
│   ├── auth/
│   │   └── resource.ts         # Cognito auth config (email + MFA)
│   └── data/
│       └── resource.ts         # AppSync/DynamoDB schema & models
├── src/
│   ├── main.tsx                # Entry point — Amplify.configure()
│   ├── App.tsx                 # Root component with Authenticator
│   ├── index.css               # Global styles
│   ├── vite-env.d.ts           # Vite type declarations
│   └── components/
│       └── Dashboard.tsx       # KPI cards + client table
├── index.html                  # Vite HTML entry
├── package.json                # Dependencies & scripts
├── tsconfig.json               # Frontend TypeScript config
├── tsconfig.node.json          # Backend/Vite TypeScript config
├── vite.config.ts              # Vite build configuration
├── amplify.yml                 # Amplify Hosting build spec
├── .gitignore                  # Ignores node_modules, dist, amplify_outputs
└── README.md                   # Setup instructions
```

## Key Conventions
- `amplify/` contains all backend infrastructure (TypeScript, code-first)
- `src/` contains all frontend React code
- `amplify_outputs.json` is generated (never committed)
- Owner-based auth: all data is scoped to the signed-in user
- Secondary indexes enable efficient filtered queries
