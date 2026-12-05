# GEDI — Gestion Électronique des Documents Intelligente

GEDI is a multi-organisation Electronic Document Management System (EDMS) built with
Next.js, TypeScript, Tailwind CSS and Supabase (PostgreSQL, Auth, Storage).

## Requirements

- Node.js 22 or newer and npm
- Docker (runs the local Supabase stack)

## First-time setup

```bash
npm install
npm run db:start          # starts local Supabase in Docker (first run downloads images)
cp .env.example .env.local
npx supabase status       # copy "Project URL", "Publishable" and "Secret" keys into .env.local
npm run db:reset          # applies all migrations in supabase/migrations
npm run dev               # http://localhost:3000
```

Check the backend: open http://localhost:3000/api/health. It should return
`{"status":"ok","supabase":"ok"}`.

Local tools started by `npm run db:start`:

| Tool | URL | Use |
| --- | --- | --- |
| Supabase Studio | http://127.0.0.1:54323 | Browse tables, users, run SQL |
| Mailpit | http://127.0.0.1:54324 | Read emails sent by local Auth |
| API | http://127.0.0.1:54321 | Supabase REST/Auth/Storage API |

## Scripts

| Command | Description |
| --- | --- |
| `npm run dev` | Start the development server |
| `npm run build` / `npm start` | Production build / run it |
| `npm run lint` | ESLint |
| `npm run typecheck` | TypeScript check |
| `npm test` | Unit tests + database security tests (needs local Supabase running) |
| `npm run db:start` / `db:stop` | Start / stop local Supabase |
| `npm run db:reset` | Rebuild the LOCAL database from migrations (deletes local data) |
| `npm run db:types` | Regenerate `src/types/database.ts` from the database schema |

## Project structure

```
supabase/
  config.jsonc            Local Supabase configuration (auth settings, ports)
  migrations/             SQL schema changes, applied in filename order
src/
  proxy.ts                Runs before every request: refreshes session, protects routes
  app/                    Pages and API routes (Next.js App Router)
    api/health/route.ts   Public health check
  lib/
    env.ts                Validated public environment variables
    env.server.ts         Validated secret environment variables (server only)
    supabase/             Supabase clients: browser, server, admin, proxy
    auth/session.ts       Who is the current user? (Data Access Layer)
    profiles/             Profile validation, queries and server actions
  types/database.ts       TypeScript types generated from the database
tests/                    Vitest tests (tests/db = database security tests)
```

## Database changes

Never edit the database by hand in production. Create a migration:

```bash
npx supabase migration new <short_name>   # creates supabase/migrations/<timestamp>_<short_name>.sql
npm run db:reset                         # apply locally
npm run db:types                         # refresh TypeScript types
npm test
```

## Security rules

- `SUPABASE_SECRET_KEY` bypasses Row Level Security. It is only read in
  `src/lib/env.server.ts` (guarded by `server-only`) and must never be exposed to the browser.
- Every table has Row Level Security enabled. Access is denied unless a policy allows it.
- Server code identifies the user with `getSessionUser()` / `requireUser()`, never with IDs sent by the browser.
