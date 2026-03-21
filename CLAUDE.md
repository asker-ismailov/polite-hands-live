# CLAUDE.md

This file provides guidance for AI assistants working in this repository.

## Project Overview

**polite-hands-live** is a React admin dashboard application built with the [Refine framework](https://refine.dev/). It is currently at template/scaffolding stage (single initial commit from `create-refine-app`) with auth pages and a welcome screen. No CRUD resources have been implemented yet.

- **Framework:** Refine 4.46.1
- **UI Library:** Ant Design 5.x
- **Data Provider:** `@refinedev/nestjs-query` (GraphQL over HTTP + WebSocket)
- **Backend API:** `https://api.nestjs-query.refine.dev/graphql`
- **Auth:** Simple localStorage-based (demo only, not production-ready)

## Repository Structure

```
polite-hands-live/
├── src/
│   ├── components/
│   │   ├── header/index.tsx     # Header with theme toggle and user avatar
│   │   └── index.ts             # Barrel export
│   ├── contexts/
│   │   └── color-mode/index.tsx # Light/dark theme context + localStorage persistence
│   ├── pages/
│   │   ├── login/index.tsx      # Refine AuthPage login (demo: demo@refine.dev / demodemo)
│   │   ├── register/index.tsx   # Refine AuthPage registration
│   │   └── forgotPassword/index.tsx
│   ├── App.tsx                  # Root: Refine config, providers, router, GraphQL clients
│   ├── authProvider.ts          # Auth provider (TOKEN_KEY = "refine-auth", localStorage)
│   ├── index.tsx                # React DOM entry (createRoot)
│   └── vite-env.d.ts
├── public/favicon.ico
├── index.html
├── Dockerfile                   # Multi-stage build, serves dist/ with `serve`
├── vite.config.ts
├── tsconfig.json                # strict mode, ESNext, jsx: react-jsx
├── tsconfig.node.json
├── .eslintrc.cjs
├── .npmrc                       # legacy-peer-deps=true
└── package.json
```

## Development Workflow

### Setup

```bash
npm install     # Install dependencies (uses legacy-peer-deps)
npm run dev     # Start dev server with HMR (via `refine dev`)
```

### Available Scripts

| Script | Command | Description |
|--------|---------|-------------|
| `npm run dev` | `refine dev` | Local development server with hot reload |
| `npm run build` | `tsc && refine build` | TypeScript check + Vite production build |
| `npm run preview` | `refine start` | Preview production build locally |
| `npm run refine` | `refine` | Access Refine CLI directly |

### Build Output

Production build outputs to `dist/`. The Dockerfile serves this with the `serve` package.

### Docker

```bash
docker build -t polite-hands-live .
docker run -p 3000:3000 polite-hands-live
```

The Dockerfile auto-detects the lock file type (npm/yarn/pnpm) and runs as non-root user `refine`.

## Key Conventions

### TypeScript

- Strict mode is enabled (`"strict": true` in tsconfig.json)
- Target: ESNext, module resolution: bundler
- All new files should be `.tsx` (components) or `.ts` (non-JSX modules)

### Code Style

- ESLint enforces: `eslint:recommended`, `@typescript-eslint/recommended`, `react-hooks/recommended`
- Prefer functional components with React hooks
- Pages live in `src/pages/<pageName>/index.tsx`
- Components live in `src/components/<componentName>/index.tsx`
- Export new components from `src/components/index.ts`

### Refine Conventions

- Add new resources in `App.tsx` inside the `<Refine>` component's `resources` prop
- Each resource typically needs: `list`, `create`, `edit`, `show` page components
- Use `@refinedev/inferencer` to auto-generate CRUD pages during prototyping
- Data is fetched via the NestJS Query GraphQL provider — define GraphQL queries/mutations matching the backend schema
- Auth state is managed through `authProvider.ts`; update it to integrate a real backend

### Theming

- Light/dark mode is managed by `ColorModeContext` in `src/contexts/color-mode/`
- Theme preference persists to `localStorage` key `colorMode`
- Falls back to system `prefers-color-scheme` on first visit
- Base theme: `RefineThemes.Blue` from `@refinedev/antd`

### Authentication

- Current auth is demo-only: stores a username string to `localStorage` under key `refine-auth`
- Identity is hardcoded as "John Doe" with a Pravatar avatar
- For production, replace `authProvider.ts` with real JWT/session handling

## Testing

No test suite is currently configured. When adding tests:
- Recommended: Vitest (compatible with Vite build setup)
- Add `vitest` and `@testing-library/react` as dev dependencies
- Configure in `vite.config.ts` under the `test` key

## No CI/CD Yet

There are no GitHub Actions workflows or other CI/CD pipelines. If adding:
- Suggested workflow: lint → type-check (`tsc --noEmit`) → build → (future: test)
- Dockerfile is ready for containerized deployment

## GraphQL API

The app connects to:
- **HTTP:** `https://api.nestjs-query.refine.dev/graphql`
- **WebSocket:** `wss://api.nestjs-query.refine.dev/graphql`

Both clients are initialized in `App.tsx`. The WebSocket client (`graphqlWS`) is used for live/subscription queries via `@refinedev/nestjs-query`.

## Branch Strategy

- Main branch: `main`
- Feature/AI branches follow the pattern: `claude/<description>-<id>`
