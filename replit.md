# Workspace

## Overview

AI Customer Support Agent Architect — a SaaS application where businesses enter their website URL and an AI automatically analyzes the company, designs a support agent blueprint, and lets users configure and simulate conversations.

## Stack

- **Monorepo tool**: pnpm workspaces
- **Node.js version**: 24
- **Package manager**: pnpm
- **TypeScript version**: 5.9
- **API framework**: Express 5
- **Database**: PostgreSQL + Drizzle ORM
- **Validation**: Zod (`zod/v4`), `drizzle-zod`
- **API codegen**: Orval (from OpenAPI spec)
- **Build**: esbuild (CJS bundle)
- **AI**: OpenAI via Replit AI Integrations (gpt-5.2)

## Structure

```text
artifacts-monorepo/
├── artifacts/
│   ├── api-server/         # Express API server
│   └── agent-architect/    # React + Vite frontend (glassmorphism UI)
├── lib/
│   ├── api-spec/           # OpenAPI spec + Orval codegen config
│   ├── api-client-react/   # Generated React Query hooks
│   ├── api-zod/            # Generated Zod schemas from OpenAPI
│   ├── db/                 # Drizzle ORM schema + DB connection
│   └── integrations-openai-ai-server/  # OpenAI server integration
├── scripts/                # Utility scripts
├── pnpm-workspace.yaml
├── tsconfig.base.json
├── tsconfig.json
└── package.json
```

## Features

### User Flow (6-Phase Wizard)
1. **Landing** — URL input with glowing glassmorphism design
2. **Company Discovery** — Animated thinking state while AI analyzes the website
3. **AI Understanding** — Glass cards showing company insights (type, industry, offerings, support topics)
4. **Agent Blueprint** — AI-generated agent role, capabilities, escalation rules (editable)
5. **Personality & Behavior** — Tone (Friendly/Professional/Technical), response length, escalation threshold sliders
6. **Simulation** — Chat interface with customer personas to test the agent before deployment
7. **Deployment** — Widget embed, API, Slack, WhatsApp deployment options

### Dashboard
- List of all configured agents with status and metrics
- Navigation: Agents, Conversations, Analytics, Knowledge, Integrations, Deploy

## API Routes

- `GET /api/healthz` — Health check
- `POST /api/analyze` — Analyze a company website URL with OpenAI
- `GET /api/agents` — List all agents
- `POST /api/agents` — Create new agent
- `GET /api/agents/:id` — Get agent by ID
- `PUT /api/agents/:id` — Update agent
- `DELETE /api/agents/:id` — Delete agent
- `POST /api/agents/:id/simulate` — Simulate a customer conversation

## Database Schema

### agents table
- id, name, websiteUrl, companyName, industry
- status (draft/active/paused)
- tone, responseLength, escalationThreshold
- capabilities[], escalationRules[], supportTopics[]
- conversationsCount, createdAt, updatedAt

## TypeScript & Composite Projects

Every package extends `tsconfig.base.json` which sets `composite: true`. The root `tsconfig.json` lists lib packages as project references.

## Root Scripts

- `pnpm run build` — runs `typecheck` first, then recursively runs `build` in all packages
- `pnpm run typecheck` — runs `tsc --build --emitDeclarationOnly` using project references
