import "server-only";
import { getSessionUser, requireUser } from "@/lib/auth/session";
import { createClient } from "@/lib/supabase/server";
import type { Tables } from "@/types/database";

export type Profile = Pick<
  Tables<"profiles">,
  "id" | "email" | "full_name" | "phone" | "preferred_language"
>;

// Returns the signed-in user's own profile. RLS would block other profiles
// anyway; filtering by the verified user id makes the intent explicit.
export async function getMyProfile(): Promise<Profile> {
  const user = await requireUser();
  const supabase = await createClient();

  const { data, error } = await supabase
    .from("profiles")
    .select("id, email, full_name, phone, preferred_language")
    .eq("id", user.id)
    .single();

  if (error) throw new Error("Could not load your profile.");
  return data;
}

// Minimal data for the top bar. Returns null instead of redirecting so it can
// be used safely inside shared layout components.
export async function getCurrentProfileSummary(): Promise<{
  name: string;
  email: string;
} | null> {
  const user = await getSessionUser();
  if (!user) return null;

  const supabase = await createClient();
  const { data } = await supabase
    .from("profiles")
    .select("full_name, email")
    .eq("id", user.id)
    .maybeSingle();

  return { name: data?.full_name ?? "", email: data?.email ?? user.email };
}
