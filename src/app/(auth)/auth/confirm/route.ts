import type { EmailOtpType } from "@supabase/supabase-js";
import { redirect } from "next/navigation";
import type { NextRequest } from "next/server";
import { safeRedirectPath } from "@/lib/auth/redirect";
import { createClient } from "@/lib/supabase/server";

const OTP_TYPES: EmailOtpType[] = ["email", "signup", "recovery", "invite", "magiclink", "email_change"];

// Target of the links in GEDI emails (account confirmation, password reset).
// The one-time token is verified on the server, which then sets the session
// cookie and sends the user on to `next`.
export async function GET(request: NextRequest) {
  const params = request.nextUrl.searchParams;
  const tokenHash = params.get("token_hash");
  const type = params.get("type") as EmailOtpType | null;
  const next = safeRedirectPath(params.get("next"));

  if (!tokenHash || !type || !OTP_TYPES.includes(type)) {
    redirect("/auth/error?reason=invalid");
  }

  const supabase = await createClient();
  const { error } = await supabase.auth.verifyOtp({ type, token_hash: tokenHash });
  if (error) {
    redirect(`/auth/error?reason=${error.code === "otp_expired" ? "expired" : "invalid"}`);
  }

  redirect(next);
}
