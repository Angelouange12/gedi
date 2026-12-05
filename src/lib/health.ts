import "server-only";
import { publicEnv } from "@/lib/env";

export type SupabaseHealth = "ok" | "unreachable";

export async function checkSupabaseHealth(): Promise<SupabaseHealth> {
  try {
    const res = await fetch(`${publicEnv.NEXT_PUBLIC_SUPABASE_URL}/auth/v1/health`, {
      headers: { apikey: publicEnv.NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY },
      cache: "no-store",
      signal: AbortSignal.timeout(3000),
    });
    return res.ok ? "ok" : "unreachable";
  } catch {
    return "unreachable";
  }
}
