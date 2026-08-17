# Contributing to Operon

Thank you for your interest in contributing to Operon! We welcome contributions from the community.

## Code of Conduct

Please be respectful, constructive, and collaborative in all interactions across issues, discussions, and pull requests.

## Getting Started

1. **Fork and Clone**:
   ```bash
   git clone https://github.com/waqarahmedcc/operon.git
   cd operon
   ```

2. **Install Dependencies**:
   ```bash
   npm install
   ```

3. **Configure Environment**:
   ```bash
   cp .env.example .env.local
   ```
   Fill in your development API keys for Clerk, Neon Postgres, Trigger.dev, Liveblocks, Browserbase, and Resend.

4. **Initialize Database**:
   ```bash
   npm run db:push
   ```

5. **Start Development Services**:
   - Terminal 1: Run Next.js
     ```bash
     npm run dev
     ```
   - Terminal 2: Run Trigger.dev development worker
     ```bash
     npx trigger.dev dev
     ```

## Project Architecture & Conventions

### 1. Adding a Workflow Node
When creating a new node type, follow the 3-step convention strictly within `features/workflows/nodes/`:
1. **Implementation file** (e.g. `my-action.ts`) — Define the node's execution logic.
2. **Registry entry** (`node-registry.ts`) — Declare kind, label, icon, accent color, input `fields`, and output references.
3. **Executor mapping** (`node-executors.ts`) — Register the executor.

> **Note**: Do not modify canvas step nodes or the main execution runner directly; they are completely registry-driven.

### 2. React Flow Canvas
This project uses `@xyflow/react`. Ensure node and edge updates preserve Liveblocks synchronization and do not introduce unhandled state mutations.

### 3. Database Schema & Types
- All table definitions belong in `lib/db/schema.ts`.
- Derive database types using `typeof table.$inferSelect` and `$inferInsert`.
- Do not manually construct custom row interfaces.

### 4. Code Quality & Verification
Before opening a pull request, run all checks:
```bash
npm run typecheck    # TypeScript type validation
npm run lint         # ESLint check
npm run format       # Prettier code formatting
```

## Pull Request Guidelines

1. Create a feature branch from `main`:
   ```bash
   git checkout -b feature/your-feature-name
   ```
2. Write clean, self-documenting code with atomic commits.
3. Verify that all tests, linting, and type checks pass.
4. Submit a descriptive Pull Request against the `main` branch.

## License

By contributing to Operon, you agree that your contributions will be licensed under the project's [MIT License](./LICENSE).
