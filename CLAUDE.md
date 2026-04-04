# CLAUDE.md

This file provides guidance for AI assistants working with this codebase.

## Project Overview

**polite-hands-live** is a React admin dashboard application scaffolded with `create-refine-app`. It uses the [Refine](https://refine.dev) framework with Ant Design UI and a GraphQL backend (NestJS Query).

## Tech Stack

| Layer | Technology |
|---|---|
| UI Framework | React 18 |
| Admin Framework | Refine v4 (`@refinedev/core`) |
| UI Components | Ant Design 5 (`antd`, `@ant-design/icons`) |
| Routing | React Router v6 (`react-router-dom`) |
| Data / API | GraphQL via `@refinedev/nestjs-query` |
| Real-time | GraphQL WebSocket subscriptions (`graphql-ws`) |
| Build Tool | Vite 4 |
| Language | TypeScript 4 (strict mode) |
| Linting | ESLint 8 + `@typescript-eslint` + `eslint-plugin-react-hooks` |

## Repository Structure

```
src/
  App.tsx              # Root component — all providers wired here
  index.tsx            # React entry point
  authProvider.ts      # Refine AuthBindings implementation
  vite-env.d.ts        # Vite type declarations
  components/
    header/index.tsx   # App header (theme toggle, user identity)
    index.ts           # Barrel exports for components
  contexts/
    color-mode/        # Light/dark theme context (localStorage-persisted)
  pages/
    login/             # Login page (AuthPage wrapper)
    register/          # Register page (AuthPage wrapper)
    forgotPassword/    # Password reset page (AuthPage wrapper)
public/
  favicon.ico
Dockerfile             # Multi-stage build → served via `serve`
vite.config.ts
tsconfig.json
.eslintrc.cjs
.npmrc
```

## Development Commands

```bash
npm run dev       # Start Vite dev server with HMR
npm run build     # Type-check (tsc) then Refine build
npm run preview   # Serve production build locally
npm run refine    # Access Refine CLI
```

> **Note:** `legacy-peer-deps=true` is set in `.npmrc`. Always use `npm install` (not `yarn` or `pnpm`) unless the Dockerfile's multi-stage logic is updated.

## No Tests

There is currently **no test framework configured**. Do not assume `jest`, `vitest`, or any test runner is available. If adding tests, set up `vitest` (natural fit with Vite).

## API Configuration

API endpoints are hardcoded in `src/App.tsx`:

```ts
const API_URL = "https://api.nestjs-query.refine.dev/graphql";
const WS_URL  = "wss://api.nestjs-query.refine.dev/graphql";
```

There is no `.env` file or environment variable usage. If you need environment-specific configuration, use Vite's `import.meta.env` pattern and add a `.env.example`.

## Authentication

`src/authProvider.ts` implements Refine's `AuthBindings` interface:

- Token stored under key `"refine-auth"` in `localStorage`.
- **Current stub behavior:** any non-empty username + password pair succeeds. This is a placeholder — replace with real API calls before production use.
- `getIdentity` returns a hardcoded user (`John Doe`). Wire this to a real `/me` query when the backend is ready.

## Code Conventions

### File/Component Pattern
- Directory-based components: each component lives in its own folder with an `index.tsx` entry.
- Barrel exports: `src/components/index.ts` re-exports all components.
- Type local interfaces inline unless reused across files.

### Typing
- TypeScript strict mode is on (`"strict": true` in `tsconfig.json`).
- Use `React.FC<Props>` for functional components.
- Use `React.CSSProperties` for inline style objects.

### Refine Hooks
- Prefer Refine's built-in hooks (`useGetIdentity`, `useNotificationProvider`, etc.) over rolling custom equivalents.
- Data fetching goes through the configured `dataProvider` — do not call the GraphQL API directly.

### Styling
- CSS-in-JS via inline styles using Ant Design's `theme.useToken()` for design tokens (colors, spacing).
- No CSS modules or Tailwind — stick to Ant Design components and inline styles.
- Theme toggling uses `ColorModeContext` + Ant Design `ConfigProvider`.

### Refine Provider Nesting Order (App.tsx)
```
BrowserRouter
  GitHubBanner
  RefineKbarProvider
    ColorModeContextProvider
      AntdApp
        DevtoolsProvider
          Refine (dataProvider, liveProvider, authProvider, routerProvider)
            Routes
            RefineKbar
            UnsavedChangesNotifier
            DocumentTitleHandler
          DevtoolsPanel
```
Maintain this order when adding new providers.

## Refine-Specific Notes

- **`syncWithLocation: true`** — filter/pagination state is synced to the URL.
- **`warnWhenUnsavedChanges: true`** — prompts the user before navigating away with unsaved form data.
- **`liveMode: "auto"`** — real-time updates are applied automatically via WebSocket subscriptions.
- **`useNewQueryKeys: true`** — use Refine v4's new React Query key format.
- Refine Inferencer (`@refinedev/inferencer`) is available to auto-generate CRUD pages from the GraphQL schema during development.

## Docker

Multi-stage `Dockerfile`:
1. **deps** — install npm dependencies.
2. **builder** — run `npm run build`.
3. **runner** — copy dist, serve via `serve` package as non-root `refine` user.

Build and run:
```bash
docker build -t polite-hands-live .
docker run -p 3000:3000 polite-hands-live
```

## Git Branches

- `main` — primary branch.
- Feature branches follow the pattern `claude/<description>`.

## What Does Not Exist (yet)

- No CI/CD (no `.github/workflows/`).
- No test suite.
- No environment variable management (`.env` files).
- No real authentication backend integration.
- No custom resource pages beyond the welcome screen — the app is in its initial scaffolded state.
