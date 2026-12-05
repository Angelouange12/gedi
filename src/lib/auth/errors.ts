// Turns Supabase Auth errors into messages that are safe to show. Messages
// never reveal whether an email address has an account.
type AuthErrorLike = { code?: string; status?: number };

export function authErrorMessage(error: AuthErrorLike, fallback: string): string {
  if (error.status === 429 || error.code === "over_request_rate_limit" || error.code === "over_email_send_rate_limit") {
    return "Too many attempts. Please wait a few minutes and try again.";
  }
  switch (error.code) {
    case "email_not_confirmed":
      return "Please confirm your email address before signing in. Check your inbox for the confirmation link.";
    case "weak_password":
      return "This password is too weak. Use at least 8 characters with letters and numbers.";
    case "same_password":
      return "Your new password must be different from your current password.";
    case "signup_disabled":
      return "New registrations are currently disabled.";
    case "session_not_found":
    case "session_expired":
    case "otp_expired":
      return "Your link has expired. Please request a new one.";
    default:
      return fallback;
  }
}
