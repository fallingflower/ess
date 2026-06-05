# Unified HMI Platform

Starter monorepo for a unified HMI product based on `React + Node.js + Electron`.

## Structure

```text
apps/
  agent/      Reserved local device communication agent
  desktop/    Electron + React desktop client
  server/     Node.js backend service
packages/
  contracts/  Shared API, IPC and domain contracts
  sdk/        Shared frontend service adapters for desktop and web
  ui/         Shared UI primitives
```

## Architecture

- `apps/desktop`
  - Electron main process for windows, IPC and shell integration
  - Preload bridge for controlled renderer access
  - React renderer for dashboard, configuration and monitoring pages
- `apps/server`
  - Fastify service with starter endpoints
- `apps/agent`
  - Reserved for protocol adapters, telemetry collection and diagnostics
- `packages/contracts`
  - Shared TypeScript contracts across desktop and server
- `packages/sdk`
  - Shared service layer that hides platform-specific data access

## Run

Use `pnpm`:

```bash
pnpm install
pnpm dev:server
pnpm dev:desktop
pnpm dev:web
```

## Desktop Packaging

Build a Windows installer with:

```bash
pnpm dist:desktop
```

The package output is written to `apps/desktop/release`.

## Included Desktop Modules

- Login screen and workspace shell
- Device management module skeleton
- Monitoring and alarm center skeleton
- Parameter configuration module skeleton

## Web App

- `apps/web` runs the same HMI shell in the browser
- Browser app fetches platform summary from `http://127.0.0.1:3000/api/platform/summary`
- Default local URL is `http://localhost:4173`
- Backend CORS is enabled for local web development on port `4173`

## Next Steps

1. Expand the server with auth, device registry and policy modules
2. Implement the local agent as a separate process
3. Connect desktop and web modules to real backend APIs
4. Add charts, role permissions and audit workflows
