import type { Metadata } from "next";
import { AuthHeading } from "@/components/auth/auth-heading";
import { ResetPasswordForm } from "./reset-password-form";

export const metadata: Metadata = { title: "Choose a new password" };

export default function ResetPasswordPage() {
  return (
    <div className="flex flex-col gap-8">
      <AuthHeading
        title="Choose a new password"
        description="After saving, you will be signed out on every device and can sign in with the new password."
      />
      <ResetPasswordForm />
    </div>
  );
}
