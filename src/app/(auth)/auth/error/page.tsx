import type { Metadata } from "next";
import Link from "next/link";
import { AuthHeading } from "@/components/auth/auth-heading";
import { FormMessage } from "@/components/auth/form-message";
import { Button } from "@/components/ui/button";

export const metadata: Metadata = { title: "Link not valid" };

export default function AuthErrorPage() {
  return (
    <div className="flex flex-col gap-8">
      <AuthHeading
        title="This link cannot be used"
        description="Email links work only once and expire after one hour."
      />
      <FormMessage tone="error">
        The link is invalid, has expired or was already used. Request a new one below.
      </FormMessage>
      <div className="flex flex-col gap-2">
        <Button asChild>
          <Link href="/forgot-password">Request a new password reset link</Link>
        </Button>
        <Button asChild variant="outline">
          <Link href="/login">Back to sign in</Link>
        </Button>
      </div>
    </div>
  );
}
