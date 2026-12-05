import { describe, expect, it } from "vitest";
import { decideRouteAccess } from "@/lib/auth/routes";

describe("decideRouteAccess", () => {
  it.each(["/", "/login", "/signup", "/forgot-password", "/auth/confirm", "/auth/error", "/api/health"])(
    "lets signed-out users open %s",
    (path) => expect(decideRouteAccess(path, false)).toEqual({ action: "allow" }),
  );

  it("sends signed-out users from app pages to login with next", () => {
    expect(decideRouteAccess("/documents", false)).toEqual({
      action: "redirect",
      pathname: "/login",
      next: "/documents",
    });
  });

  it("does not treat look-alike paths as public", () => {
    expect(decideRouteAccess("/login-admin", false)).toMatchObject({ action: "redirect", pathname: "/login" });
  });

  it("returns 401 for signed-out API calls", () => {
    expect(decideRouteAccess("/api/documents", false)).toEqual({ action: "unauthorized" });
  });

  it("sends signed-out users from reset-password to request a new link", () => {
    expect(decideRouteAccess("/reset-password", false)).toEqual({
      action: "redirect",
      pathname: "/forgot-password",
      query: { expired: "1" },
    });
  });

  it.each(["/login", "/signup", "/forgot-password"])("sends signed-in users from %s to the dashboard", (path) => {
    expect(decideRouteAccess(path, true)).toEqual({ action: "redirect", pathname: "/dashboard" });
  });

  it.each(["/dashboard", "/reset-password", "/auth/confirm", "/"])("lets signed-in users open %s", (path) => {
    expect(decideRouteAccess(path, true)).toEqual({ action: "allow" });
  });
});
