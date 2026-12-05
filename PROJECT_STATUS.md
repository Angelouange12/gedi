# GEDI — Project status

## Completed

- Step 1 (backend foundation):
  - Next.js 16 (App Router) + TypeScript + Tailwind CSS project.
  - Local Supabase stack (PostgreSQL 17, Auth, Storage) via Supabase CLI and Docker.
  - Validated environment variables; secret key isolated to server-only code.
  - Supabase clients: browser, server (cookie session), admin (server-only), proxy.
  - `src/proxy.ts`: session refresh on every request; signed-out users are redirected to
    `/login` (pages) or get `401` (API).
  - Data Access Layer: `getSessionUser()`, `requireUser()`.
  - `profiles` table with automatic creation on sign-up, RLS and column-level privileges.
  - Profile validation (zod), `getMyProfile()` query and `updateMyProfile()` server action.
  - `GET /api/health` endpoint.

## In progress

- Nothing. Waiting for approval of the next step.

## Not started

- Phase 1 UI (layout, sidebar, design system, shadcn/ui), Phase 2 login/logout/reset pages,
  Phases 3–14.

## Known bugs / limitations

- `/login` does not exist yet, so the redirect for protected routes lands on a 404.
- No hosted Supabase project yet; everything runs locally.

## Database changes

- `20261205000100_profiles.sql`: `set_updated_at()`, `profiles` table, `handle_new_user()`
  and `handle_user_email_change()` triggers, RLS policies (read/update own profile only).

## Tests performed

- `npm test`: 12 passing (2 schema validation, 10 database security tests: auto profile
  creation, own-profile read, cross-user read/update blocked, anonymous read blocked,
  protected columns, direct insert/delete blocked, check constraints, cascade delete).
- `npm run typecheck`, `npm run lint`, `npm run build`: pass.
- Manual: `/api/health` → 200; `/documents` signed out → 307 to `/login`; `/api/documents`
  signed out → 401.

## Next recommended step

- Phase 1 UI foundation (layout, navigation, design system), then Phase 2 auth pages.
