import { NextResponse, connection } from "next/server";
import { publicEnv } from "@/lib/env";

// GET /api/health — reports whether the app can reach Supabase.
// Public on purpose (used by monitoring); it reveals no data.
export async function GET() {
  await connection();

  let database: "ok" | "unreachable" = "unreachable";
  try {
    const res = await fetch(
      `${publicEnv.NEXT_PUBLIC_SUPABASE_URL}/auth/v1/health`,
      {
        headers: { apikey: publicEnv.NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY },
        cache: "no-store",
      },
    );
    if (res.ok) database = "ok";
  } catch {
    database = "unreachable";
  }

  const status = database === "ok" ? 200 : 503;
  return NextResponse.json(
    { status: database === "ok" ? "ok" : "degraded", supabase: database },
    { status },
  );
}
