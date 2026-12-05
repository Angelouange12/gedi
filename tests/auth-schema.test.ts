import { describe, expect, it } from "vitest";
import { resetPasswordSchema, signUpSchema } from "@/lib/auth/schema";
import { authErrorMessage } from "@/lib/auth/errors";

const valid = {
  fullName: "Ange Nzalou",
  email: " Ange@Example.COM ",
  password: "Secret-2026",
  confirmPassword: "Secret-2026",
};

describe("signUpSchema", () => {
  it("accepts valid input and normalises the email", () => {
    const result = signUpSchema.parse(valid);
    expect(result.email).toBe("ange@example.com");
  });

  it.each([
    ["short", "Ab1"],
    ["no digit", "abcdefghij"],
    ["no letter", "1234567890"],
  ])("rejects a weak password (%s)", (_label, password) => {
    const result = signUpSchema.safeParse({ ...valid, password, confirmPassword: password });
    expect(result.success).toBe(false);
  });

  it("measures length like Supabase (code points, max 72 UTF-8 bytes)", () => {
    const emoji = "😀😀😀1a"; // 5 code points but 8 UTF-16 units
    expect(signUpSchema.safeParse({ ...valid, password: emoji, confirmPassword: emoji }).success).toBe(false);
    const long = "é".repeat(36) + "a1"; // 38 characters, 74 bytes
    expect(signUpSchema.safeParse({ ...valid, password: long, confirmPassword: long }).success).toBe(false);
  });

  it("rejects mismatched passwords on confirmPassword", () => {
    const result = signUpSchema.safeParse({ ...valid, confirmPassword: "Other-2026" });
    expect(result.success).toBe(false);
    expect(result.error?.issues[0].path).toEqual(["confirmPassword"]);
  });

  it("requires a name", () => {
    expect(signUpSchema.safeParse({ ...valid, fullName: "  " }).success).toBe(false);
  });
});

describe("resetPasswordSchema", () => {
  it("requires matching strong passwords", () => {
    expect(resetPasswordSchema.safeParse({ password: "Secret-2026", confirmPassword: "Secret-2026" }).success).toBe(true);
    expect(resetPasswordSchema.safeParse({ password: "Secret-2026", confirmPassword: "x" }).success).toBe(false);
  });
});

describe("authErrorMessage", () => {
  it("maps rate limits and known codes", () => {
    expect(authErrorMessage({ status: 429 }, "x")).toMatch(/Too many attempts/);
    expect(authErrorMessage({ code: "same_password" }, "x")).toMatch(/different/);
  });

  it("falls back for unknown errors, e.g. invalid credentials", () => {
    expect(authErrorMessage({ code: "invalid_credentials", status: 400 }, "Incorrect email or password.")).toBe(
      "Incorrect email or password.",
    );
  });
});
