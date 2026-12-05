const BASE = "http://gedi.internal";

// Only allow redirects to paths inside this app, to prevent "open redirect"
// attacks such as /login?next=https://evil.example. The value is parsed the
// way a browser would (which strips tabs/newlines and treats "\" as "/"),
// and rejected unless it stays on this origin.
export function safeRedirectPath(value: unknown, fallback = "/dashboard"): string {
  if (typeof value !== "string" || !value.startsWith("/")) return fallback;
  try {
    const url = new URL(value, BASE);
    const path = `${url.pathname}${url.search}${url.hash}`;
    // "/.//evil.example" normalises to "//evil.example", which is off-site.
    if (url.origin !== BASE || path.startsWith("//")) return fallback;
    return path;
  } catch {
    return fallback;
  }
}
