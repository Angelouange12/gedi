"use server";

import { revalidatePath } from "next/cache";
import { z } from "zod";
import { requireUser } from "@/lib/auth/session";
import { createClient } from "@/lib/supabase/server";
import { updateProfileSchema } from "./schema";

export type ActionResult =
  | { ok: true }
  | {
      ok: false;
      error: string;
      fieldErrors?: Record<string, string[]>;
      values?: { fullName: string; phone: string; preferredLanguage: string };
    };

// Server Action: callable from forms, but it always runs on the server.
// It re-checks the session and validates input; it never trusts the browser.
export async function updateMyProfile(
  _previous: ActionResult | null,
  formData: FormData,
): Promise<ActionResult> {
  const user = await requireUser();

  const values = {
    fullName: String(formData.get("fullName") ?? ""),
    phone: String(formData.get("phone") ?? ""),
    preferredLanguage: String(formData.get("preferredLanguage") ?? "fr"),
  };
  const parsed = updateProfileSchema.safeParse(values);
  if (!parsed.success) {
    return {
      ok: false,
      error: "Please correct the highlighted fields.",
      fieldErrors: z.flattenError(parsed.error).fieldErrors,
      values,
    };
  }

  const supabase = await createClient();
  const { error } = await supabase
    .from("profiles")
    .update({
      full_name: parsed.data.fullName,
      phone: parsed.data.phone,
      preferred_language: parsed.data.preferredLanguage,
    })
    .eq("id", user.id);

  if (error) return { ok: false, error: "Could not save your profile.", values };
  revalidatePath("/", "layout");
  return { ok: true };
}
