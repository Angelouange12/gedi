import { NextResponse, type NextRequest } from "next/server";
import { createServerClient } from "@supabase/ssr";
import { publicEnv } from "@/lib/env";
import { decideRouteAccess } from "@/lib/auth/routes";
import type { Database } from "@/types/database";

// Runs before every matched request: refreshes the Supabase session cookie
// and sends signed-out users to the login page.
export async function updateSession(request: NextRequest) {
  let response = NextResponse.next({ request });

  const supabase = createServerClient<Database>(
    publicEnv.NEXT_PUBLIC_SUPABASE_URL,
    publicEnv.NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY,
    {
      cookies: {
        getAll() {
          return request.cookies.getAll();
        },
        setAll(cookiesToSet) {
          for (const { name, value } of cookiesToSet) {
            request.cookies.set(name, value);
          }
          response = NextResponse.next({ request });
          for (const { name, value, options } of cookiesToSet) {
            response.cookies.set(name, value, options);
          }
        },
      },
    },
  );

  // getUser() asks Supabase Auth whether the session is still active, so a
  // session ended elsewhere (sign-out on all devices, password reset) is
  // rejected immediately instead of when its access token expires. Never
  // trust getSession() on the server: its data comes straight from the cookie.
  const { data } = await supabase.auth.getUser();
  const isSignedIn = Boolean(data?.user);
  const { pathname } = request.nextUrl;

  const decision = decideRouteAccess(pathname, isSignedIn);

  if (decision.action === "unauthorized") {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }
  if (decision.action === "redirect") {
    const url = request.nextUrl.clone();
    url.pathname = decision.pathname;
    url.search = "";
    if (decision.next) url.searchParams.set("next", decision.next);
    for (const [key, value] of Object.entries(decision.query ?? {})) {
      url.searchParams.set(key, value);
    }
    const redirect = NextResponse.redirect(url);
    // Keep any refreshed session cookies on the redirect response.
    for (const cookie of response.cookies.getAll()) redirect.cookies.set(cookie);
    return redirect;
  }

  return response;
}
