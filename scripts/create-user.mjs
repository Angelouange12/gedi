// Creates a confirmed user in the LOCAL Supabase database for development.
// Usage: npm run user:create -- <email> <password> "<Full name>"
// Public sign-up and organisation onboarding arrive in Phases 2 and 3.
import { createClient } from "@supabase/supabase-js";

const [email, password, fullName = ""] = process.argv.slice(2);
if (!email || !password) {
  console.error('Usage: npm run user:create -- <email> <password> "<Full name>"');
  process.exit(1);
}

const url = process.env.NEXT_PUBLIC_SUPABASE_URL;
const secretKey = process.env.SUPABASE_SECRET_KEY;
if (!url || !secretKey) {
  console.error("Missing NEXT_PUBLIC_SUPABASE_URL or SUPABASE_SECRET_KEY in .env.local");
  process.exit(1);
}
if (!/^https?:\/\/(127\.0\.0\.1|localhost)(:\d+)?$/.test(url)) {
  console.error(`Refusing to run against a non-local Supabase URL: ${url}`);
  process.exit(1);
}

const admin = createClient(url, secretKey, {
  auth: { autoRefreshToken: false, persistSession: false },
});

const { data, error } = await admin.auth.admin.createUser({
  email,
  password,
  email_confirm: true,
  user_metadata: { full_name: fullName },
});

if (error) {
  console.error(`Could not create user: ${error.message}`);
  process.exit(1);
}
console.log(`Created user ${data.user.email} (${data.user.id})`);
