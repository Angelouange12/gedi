import { describe, expect, it } from "vitest";
import { updateProfileSchema } from "@/lib/profiles/schema";

describe("updateProfileSchema", () => {
  it("accepts valid input and normalises an empty phone to null", () => {
    const result = updateProfileSchema.parse({
      fullName: "  Ange  ",
      phone: "",
      preferredLanguage: "fr",
    });
    expect(result).toEqual({ fullName: "Ange", phone: null, preferredLanguage: "fr" });
  });

  it("rejects an empty name, bad phone and unsupported language", () => {
    const result = updateProfileSchema.safeParse({
      fullName: " ",
      phone: "abc",
      preferredLanguage: "de",
    });
    expect(result.success).toBe(false);
    expect(result.error?.issues.map((i) => i.path[0]).sort()).toEqual([
      "fullName",
      "phone",
      "preferredLanguage",
    ]);
  });
});
