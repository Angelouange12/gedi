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
- Phase 1 (application foundation):
  - shadcn/ui (Radix, Nova preset) + Lucide icons; navy/white/light-grey theme tokens.
  - App shell: collapsible sidebar (mobile drawer), top bar with breadcrumb and user menu.
  - Navigation config for all 15 modules with phase and availability status.
  - Reusable components: PageHeader, DataTable, ConfirmDialog, StatusBadge,
    loading skeletons, Coming-soon screen, error and 404 pages.
  - Public landing page and sign-in page.
  - Minimal real sign-in / sign-out (Supabase Auth) — pulled forward from Phase 2 because
    the route guard requires it to view the app.
  - Dashboard with real data only (account card, live Supabase status, modules table).
  - Settings → My profile form (validated server action, toasts, field errors).
  - `npm run user:create` script for local users.
- Phase 2 (authentication):
  - Sign up (`/signup`) with name, email and password; email confirmation required.
  - Sign in errors: wrong credentials, unconfirmed email, rate limits — without revealing
    whether an email has an account.
  - Forgot password (`/forgot-password`) and reset (`/reset-password`); a reset signs the user
    out on every device.
  - `/auth/confirm` verifies email links (token hash) on the server; `/auth/error` for
    invalid/expired links.
  - Route rules in `src/lib/auth/routes.ts`: guest-only pages redirect signed-in users to the
    dashboard; `/reset-password` without a session goes to "request a new link".
  - Password policy: at least 8 characters with letters and digits (app + Supabase config).
  - Branded email templates in `supabase/templates/`.
  - Guide for a hosted Supabase project: `docs/SUPABASE_SETUP.md`.

## In progress

- Nothing. Waiting for approval of the next step.

## Not started

- Phases 3–14.

## Known bugs / limitations

- New accounts do not belong to an organisation yet (Phase 3 adds organisation creation and
  invitations).
- No "change password" form in Settings yet; use "Forgot password".
- Interface text is English only; French translation is not implemented yet.
- No hosted Supabase project yet; everything runs locally.

## Database changes

- Phase 2: no new migration. Auth settings changed in `supabase/config.jsonc` (email
  confirmation on, password policy, site URL, email templates).

- `20261205000100_profiles.sql`: `set_updated_at()`, `profiles` table, `handle_new_user()`
  and `handle_user_email_change()` triggers, RLS policies (read/update own profile only).

## Tests performed

- `npm test`: 49 passing (auth schemas and error messages, route rules, safe-redirect,
  profile validation, and 10 database security tests:
  auto profile creation, own-profile read, cross-user read/update blocked, anonymous read
  blocked, protected columns, direct insert/delete blocked, check constraints, cascade delete).
- Browser check (Playwright, production build): signed-out redirect to `/login?next=…`, wrong
  password error, sign-in redirects back to `next`, dashboard data, profile save + toast,
  signed-in `/login` → `/dashboard`, mobile sidebar drawer, sign-out confirmation and
  re-protection after sign-out.
- Phase 2 browser check (Playwright + Mailpit): sign-up validation and success, sign-in
  blocked before confirmation, confirmation link signs in, signed-in `/signup` → dashboard,
  same "if an account exists" answer for known and unknown emails, reset link → new password,
  all sessions revoked after reset, used link → `/auth/error`, old password rejected, new
  password works, `/reset-password` signed out → `/forgot-password?expired=1`.
- `npm run typecheck`, `npm run lint`, `npm run build`: pass.
- Manual: `/api/health` → 200; `/documents` signed out → 307 to `/login`; `/api/documents`
  signed out → 401.

## Next recommended step

- Phase 3: multi-organisation structure (organisations, membership, roles, permissions, RLS).
- Create a hosted Supabase project when you are ready (see `docs/SUPABASE_SETUP.md`).
