import { createClient, type SupabaseClient } from "@supabase/supabase-js";
import { randomUUID } from "node:crypto";
import type { Database } from "@/types/database";

const url = process.env.NEXT_PUBLIC_SUPABASE_URL!;
const publishableKey = process.env.NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY!;
const secretKey = process.env.SUPABASE_SECRET_KEY!;

const noSession = { auth: { autoRefreshToken: false, persistSession: false } };

export const admin = createClient<Database>(url, secretKey, noSession);

export function anonClient(): SupabaseClient<Database> {
  return createClient<Database>(url, publishableKey, noSession);
}

export type TestUser = {
  id: string;
  email: string;
  client: SupabaseClient<Database>;
};

// Creates a confirmed user and returns a client signed in as that user.
export async function createTestUser(fullName: string): Promise<TestUser> {
  const email = `test-${randomUUID()}@gedi.test`;
  const password = `Pw-${randomUUID()}`;

  const { data, error } = await admin.auth.admin.createUser({
    email,
    password,
    email_confirm: true,
    user_metadata: { full_name: fullName },
  });
  if (error || !data.user) throw error ?? new Error("createUser failed");

  const client = anonClient();
  const { error: signInError } = await client.auth.signInWithPassword({
    email,
    password,
  });
  if (signInError) throw signInError;

  return { id: data.user.id, email, client };
}

export async function deleteTestUser(user: TestUser | undefined) {
  if (user) await admin.auth.admin.deleteUser(user.id);
}
