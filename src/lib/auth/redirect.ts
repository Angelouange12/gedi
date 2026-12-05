const BASE = "http://gedi.internal";

// Only allow redirects to paths inside this app, to prevent "open redirect"
// attacks such as /login?next=https://evil.example. The value is parsed the
// way a browser would (which strips tabs/newlines and treats "\" as "/"),
// and rejected unless it stays on this origin.
export function safeRedirectPath(value: unknown, fallback = "/dashboard"): string {
  if (typeof value !== "string" || !value.startsWith("/")) return fallback;
  try {
    const url = new URL(value, BASE);
    if (url.origin !== BASE) return fallback;
    return `${url.pathname}${url.search}${url.hash}`;
  } catch {
    return fallback;
  }
}
