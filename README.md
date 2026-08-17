<div align="center">

<br />

# ⚡ Operon

### **AI-Powered Collaborative Browser Automation Platform**

**Design visual automations in real time. Execute in cloud browsers. Replay every run.**

<br />

[![License: MIT](https://img.shields.io/badge/License-MIT-blue.svg?style=for-the-badge)](./LICENSE)
[![Next.js](https://img.shields.io/badge/Next.js_16-000000?style=for-the-badge&logo=next.js&logoColor=white)](https://nextjs.org/)
[![React Flow](https://img.shields.io/badge/React_Flow-FF0072?style=for-the-badge&logo=react&logoColor=white)](https://reactflow.dev/)
[![Stagehand](https://img.shields.io/badge/Stagehand_V3-00B4D8?style=for-the-badge)](https://github.com/browserbase/stagehand)
[![Browserbase](https://img.shields.io/badge/Browserbase-0A0A0A?style=for-the-badge)](https://browserbase.com/)
[![Trigger.dev](https://img.shields.io/badge/Trigger.dev_v4-635BFF?style=for-the-badge)](https://trigger.dev/)
[![Liveblocks](https://img.shields.io/badge/Liveblocks-111111?style=for-the-badge)](https://liveblocks.io/)
[![Neon Postgres](https://img.shields.io/badge/Neon-00E599?style=for-the-badge&logo=neon&logoColor=black)](https://neon.tech/)
[![Clerk Auth](https://img.shields.io/badge/Clerk-6C47FF?style=for-the-badge&logo=clerk&logoColor=white)](https://clerk.com/)

<p align="center">
  <a href="#features">Features</a>&nbsp;&nbsp;&bull;&nbsp;&nbsp;
  <a href="#workflow-nodes">Workflow Nodes</a>&nbsp;&nbsp;&bull;&nbsp;&nbsp;
  <a href="#architecture">Architecture</a>&nbsp;&nbsp;&bull;&nbsp;&nbsp;
  <a href="#quick-start">Quick Start</a>&nbsp;&nbsp;&bull;&nbsp;&nbsp;
  <a href="#deployment">Deployment</a>&nbsp;&nbsp;&bull;&nbsp;&nbsp;
  <a href="#contributing">Contributing</a>
</p>

</div>

<br />

![Operon Collaborative Workflow Canvas](./design/canvas-2.png)

<p align="center"><sub>Build automations together on a live canvas, observe every step execute live, and inspect full session video recordings.</sub></p>

---

## 🚀 Overview

**Operon** is an enterprise-grade, visual browser automation platform built for modern engineering and operations teams. With Operon, you can assemble complex browser automation pipelines by dragging and connecting nodes on a collaborative canvas. Workflows execute durably in headless cloud browsers powered by AI, streaming live execution metadata and full session replays back to your workspace.

---

## ✨ Features

<table>
  <tr>
    <td width="50%" valign="top">
      <h4>🎨 Visual Flow Builder</h4>
      Compose sophisticated web automations with interactive, drag-and-drop React Flow nodes.
    </td>
    <td width="50%" valign="top">
      <h4>👥 Real-time Multiplayer</h4>
      Collaborate concurrently with team members powered by Liveblocks shared state, live cursors, and presence.
    </td>
  </tr>
  <tr>
    <td width="50%" valign="top">
      <h4>🤖 Stagehand AI Actions</h4>
      Perform autonomous web navigation, intelligent element clicking, robust data extraction, and agent tasks using natural language.
    </td>
    <td width="50%" valign="top">
      <h4>🔗 Dynamic Data Passthrough</h4>
      Seamlessly pass execution outputs between nodes using templated expressions like <code>{{ nodeId.path }}</code>.
    </td>
  </tr>
  <tr>
    <td width="50%" valign="top">
      <h4>⚡ Durable Task Execution</h4>
      Execute resilient, distributed background tasks via Trigger.dev with topological dependency sorting, automatic retries, and cancellation.
    </td>
    <td width="50%" valign="top">
      <h4>📹 Observability & Session Replay</h4>
      Watch pixel-perfect HLS video replays of cloud browser sessions directly inside your workflow console.
    </td>
  </tr>
  <tr>
    <td width="50%" valign="top">
      <h4>🏢 Multi-Tenant Workspaces</h4>
      Isolate workflows, logs, and rooms securely per Clerk organization.
    </td>
    <td width="50%" valign="top">
      <h4>💎 Monetization & Billing</h4>
      Gated Pro tiers and quotas managed out-of-the-box with Clerk Billing.
    </td>
  </tr>
</table>

---

## 🧩 Workflow Nodes

| Node | Type | Description | Available Outputs |
|------|------|-------------|-------------------|
| **Start** | Trigger | Entry point that initiates a connected workflow run | `None` |
| **Open URL** | Action | Navigates the shared cloud browser session to a target web page | `url`, `title` |
| **Act** | Action | Executes an atomic natural language action (e.g. click button, fill form) | `success`, `message`, `url` |
| **Extract** | Action | Extracts structured or raw page content via AI prompts and Zod schemas | `extraction` |
| **Observe** | Action | Discovers candidate interactive DOM elements matching an instruction | `matches`, `selector`, `description` |
| **Agent** | Action | Runs a multi-step autonomous computer-use agent to solve complex tasks | `success`, `message`, `completed` |
| **Send Email** | Integration | Dispatches transactional HTML emails through Resend | `emailId` |

---

## 🏛 Architecture

```mermaid
flowchart TD
    subgraph Client ["Client Layer"]
        A[React Flow Canvas] <-->|Live Sync & Cursors| B[Liveblocks Room]
        A -->|Execute Workflow| API[Next.js Server Action]
    end

    subgraph Storage ["Persistence Layer"]
        API -->|Validate & Persist Graph| DB[(Neon Serverless Postgres)]
    end

    subgraph Engine ["Orchestration & Automation"]
        API -->|Trigger Run| TR[Trigger.dev Task Worker]
        TR -->|Topological DAG Execution| SH[Stagehand V3 Engine]
        SH -->|CDP Browser Session| BB[Browserbase Cloud Browser]
    end

    subgraph Observability ["Telemetry & Observability"]
        TR -.->|Real-time Step Updates| Console[Run Console Panel]
        BB -.->|HLS Stream Recording| Replay[Session Replay Proxy]
        TR & API -.->|Telemetry| Sentry[Sentry Monitoring]
    end
```

### Execution Lifecycle

1. **Design & Collaborate**: Liveblocks synchronizes node graphs, edge attachments, and user presence in real-time.
2. **Validation & Snapshots**: Initiating a run creates a validated snapshot of the graph persisted in PostgreSQL via Drizzle ORM.
3. **DAG Scheduling**: Trigger.dev computes topological ordering and executes action steps asynchronously with timeout handling.
4. **Cloud Browser Execution**: Browser nodes interface with a persistent Browserbase Chromium instance managed through Stagehand.
5. **Data Flow**: Extracted text, element selectors, and variables interpolate dynamically into downstream nodes.
6. **Live Observability**: Live logs, timings, step statuses, and HLS session replays stream directly to the UI.

---

## 🛠️ Quick Start

### Prerequisites

- **Node.js**: `v20.x` or later
- **Clerk Account**: Multi-tenant Auth & Organizations ([clerk.com](https://clerk.com))
- **PostgreSQL Database**: Serverless Postgres, e.g. [Neon](https://neon.tech)
- **Trigger.dev**: Cloud or self-hosted background worker project ([trigger.dev](https://trigger.dev))
- **Liveblocks**: Real-time room infrastructure ([liveblocks.io](https://liveblocks.io))
- **Browserbase**: Cloud browser execution & session replays ([browserbase.com](https://browserbase.com))
- **Resend**: Transactional email API ([resend.com](https://resend.com))

---

### 1. Clone & Install

```bash
git clone https://github.com/waqarahmedcc/operon.git
cd operon
npm install
```

### 2. Configure Environment

Create your `.env.local` file from the provided template:

```bash
cp .env.example .env.local
```

Populate the required environment variables:

```ini
# Clerk Authentication
NEXT_PUBLIC_CLERK_SIGN_IN_URL=/sign-in
NEXT_PUBLIC_CLERK_SIGN_UP_URL=/sign-up
NEXT_PUBLIC_CLERK_SIGN_IN_FALLBACK_REDIRECT_URL=/
NEXT_PUBLIC_CLERK_SIGN_UP_FALLBACK_REDIRECT_URL=/
NEXT_PUBLIC_CLERK_PUBLISHABLE_KEY=pk_test_...
CLERK_SECRET_KEY=sk_test_...

# Neon Database (Postgres)
DATABASE_URL=postgresql://user:password@ep-xyz.us-east-2.aws.neon.tech/neondb?sslmode=require
DATABASE_URL_UNPOOLED=postgresql://user:password@ep-xyz.us-east-2.aws.neon.tech/neondb?sslmode=require
NEON_BRANCH=main

# Trigger.dev Background Worker
TRIGGER_SECRET_KEY=tr_dev_...

# Liveblocks Realtime Collaboration
NEXT_PUBLIC_LIVEBLOCKS_PUBLIC_KEY=pk_dev_...
LIVEBLOCKS_SECRET_KEY=sk_dev_...

# Browserbase & AI Model Gateway
BROWSERBASE_API_KEY=bb_...

# Resend Email Integration
RESEND_API_KEY=re_...

# Sentry (Optional Error Monitoring)
NEXT_PUBLIC_SENTRY_DSN=
SENTRY_DSN=
SENTRY_AUTH_TOKEN=
```

### 3. Initialize Database

Push the schema directly or run migrations using Drizzle:

```bash
npm run db:push
```

### 4. Start Development Servers

Run the Trigger.dev background worker in one terminal:

```bash
npx trigger.dev dev
```

Run the Next.js application in another terminal:

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser. Sign in, create or select an organization, and build your first workflow.

---

## 🚢 Deployment

### Deploy on Railway

Railway can build and deploy the Next.js application directly:

1. Push your repository to GitHub.
2. In [Railway](https://railway.app/), create a project and select **Deploy from GitHub repo**.
3. Configure environment variables in Railway settings.
4. Run Drizzle database migrations:
   ```bash
   npm run db:migrate
   ```
5. Deploy your Trigger.dev worker task:
   ```bash
   npx trigger.dev deploy
   ```

### Deploy with Docker

A production-ready multi-stage [Dockerfile](./Dockerfile) and [docker-compose.yml](./docker-compose.yml) are provided:

```bash
# Build and start container
docker-compose up -d --build
```

---

## 📁 Project Structure

```text
├── app/
│   ├── (auth)/                 # Clerk authentication & organization onboarding
│   ├── (dashboard)/            # Dashboard layout, workflow canvas, and billing
│   │   └── workflows/[id]/     # Interactive workflow builder workspace
│   └── api/
│       ├── liveblocks/         # Real-time room authentication & user presence
│       └── replays/            # Proxied Browserbase HLS replay stream
├── components/
│   ├── app-sidebar.tsx         # Organization switcher and workflow navigation
│   └── ui/                     # Accessible UI components (Radix + Tailwind CSS)
├── features/
│   └── workflows/
│       ├── actions.ts          # Server actions for workflow execution & mutations
│       ├── data.ts             # Drizzle queries scoped to current organization
│       ├── components/         # Canvas, toolbar, step inspector, replay player
│       ├── nodes/              # Node registry, executors, and visual definitions
│       └── tasks/              # Trigger.dev durable workflow runner
├── lib/
│   ├── db/                     # Drizzle schema, Neon connection pool & migrations
│   ├── browserbase.ts          # Browserbase SDK client
│   ├── liveblocks.ts           # Liveblocks server client
│   └── resend.ts               # Resend mail client
├── .github/
│   └── workflows/              # GitHub Actions CI pipelines
├── Dockerfile                  # Production multi-stage Docker build
└── trigger.config.ts           # Trigger.dev worker configuration
```

---

## 🛠 Available Scripts

| Command | Action |
|---------|--------|
| `npm run dev` | Starts Next.js development server at `localhost:3000` |
| `npm run build` | Builds optimized production Next.js bundle |
| `npm start` | Runs production server |
| `npm run lint` | Checks code against ESLint rules |
| `npm run format` | Formats all code with Prettier |
| `npm run typecheck` | Type-checks code with TypeScript compiler (`tsc`) |
| `npm run db:generate` | Generates Drizzle SQL migrations from schema |
| `npm run db:migrate` | Runs pending Drizzle migrations |
| `npm run db:push` | Syncs schema changes directly to Neon Postgres |
| `npm run db:studio` | Launches visual Drizzle Studio database browser |

---

## 🤝 Contributing

Contributions are welcome! Please check out [CONTRIBUTING.md](./CONTRIBUTING.md) for details on our workflow, conventions, and node development guidelines.

---

## 🔒 Security

For security vulnerabilities and disclosures, please refer to [SECURITY.md](./SECURITY.md).

---

## 📄 License

This project is licensed under the [MIT License](./LICENSE) - see the LICENSE file for details.

---

## 👤 Author

**Waqar Ahmed**
- GitHub: [@waqarahmedcc](https://github.com/waqarahmedcc)
- Website: [waqarahmed.cc](https://waqarahmed.cc)
