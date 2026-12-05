import { NextResponse, connection } from "next/server";
import { checkSupabaseHealth } from "@/lib/health";

// GET /api/health — reports whether the app can reach Supabase.
// Public on purpose (used by monitoring); it reveals no data.
export async function GET() {
  await connection();
  const supabase = await checkSupabaseHealth();
  return NextResponse.json(
    { status: supabase === "ok" ? "ok" : "degraded", supabase },
    { status: supabase === "ok" ? 200 : 503 },
  );
}
