# Connecting GEDI to a hosted Supabase project

Local development uses the Supabase stack in Docker (`npm run db:start`), so you do not need
an account to work on GEDI. Follow this guide when you want a real online database, for
example to deploy GEDI.

> Never paste keys into chat, issues or commits. They go only in `.env.local` (ignored by
> git) or in your hosting provider's environment-variable settings.

## 1. Create the project

1. Sign in at https://supabase.com/dashboard and click **New project**.
2. Choose a name (for example `gedi`) and a region close to your users.
3. Generate a strong **database password** and save it in a password manager. You need it for
   `supabase link` below.

## 2. Get the credentials

In the project dashboard, open **Project Settings → API Keys** (or click **Connect**):

| Value in the dashboard | Variable in `.env.local` | Who may see it |
| --- | --- | --- |
| Project URL (`https://<ref>.supabase.co`) | `NEXT_PUBLIC_SUPABASE_URL` | Public |
| Publishable key (`sb_publishable_…`) | `NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY` | Public (protected by RLS) |
| Secret key (`sb_secret_…`) | `SUPABASE_SECRET_KEY` | **Server only** |

Also set `NEXT_PUBLIC_SITE_URL` to the public URL of your app.

## 3. Create the database tables

From the project folder:

```bash
npx supabase login                          # opens the browser
npx supabase link --project-ref <ref>       # <ref> is the id in your project URL
npx supabase db push                        # applies supabase/migrations/*
```

Never run `supabase db reset --linked`: it deletes all online data.

## 4. Configure authentication

Under **Authentication** in the dashboard:

- **URL Configuration**: set **Site URL** to your app URL (for example
  `https://gedi.example.com`) and add `http://localhost:3000/**` to **Redirect URLs** if you
  also test locally against this project.
- **Sign In / Providers → Email**: keep **Confirm email** on. Set the minimum password length
  to 8 and require letters and digits (the app checks the same rules in
  `src/lib/auth/schema.ts`).
- **Email Templates**: replace **Confirm signup** with `supabase/templates/confirmation.html`
  and **Reset password** with `supabase/templates/recovery.html`. These send links to
  `/auth/confirm`, where the server verifies the one-time token.
- **SMTP Settings**: Supabase's built-in email sender is limited and meant for testing.
  Configure your own SMTP provider before real users sign up.

## 5. Check

Run `npm run dev`, open `/api/health` (should show `"supabase":"ok"`), create an account at
`/signup`, open the confirmation email and sign in.
