// Route access rules, applied by the proxy on every request.

// Anyone can open these.
const PUBLIC_PATHS = ["/", "/login", "/signup", "/forgot-password", "/auth", "/api/health"];
// Signed-in users are sent to the dashboard instead of seeing these pages.
const GUEST_ONLY_PATHS = ["/login", "/signup", "/forgot-password"];

function matches(pathname: string, paths: string[]) {
  return paths.some((path) => pathname === path || pathname.startsWith(`${path}/`));
}

export type RouteDecision =
  | { action: "allow" }
  | { action: "unauthorized" }
  | { action: "redirect"; pathname: string; next?: string; query?: Record<string, string> };

export function decideRouteAccess(pathname: string, isSignedIn: boolean): RouteDecision {
  if (isSignedIn) {
    return matches(pathname, GUEST_ONLY_PATHS)
      ? { action: "redirect", pathname: "/dashboard" }
      : { action: "allow" };
  }

  if (matches(pathname, PUBLIC_PATHS)) return { action: "allow" };
  if (pathname.startsWith("/api/")) return { action: "unauthorized" };
  // The reset page needs the session created by the email link.
  if (pathname === "/reset-password") {
    return { action: "redirect", pathname: "/forgot-password", query: { expired: "1" } };
  }
  return { action: "redirect", pathname: "/login", next: pathname };
}
