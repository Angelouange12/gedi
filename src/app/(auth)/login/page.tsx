import { Suspense } from "react";
import type { Metadata } from "next";
import Link from "next/link";
import { AuthHeading } from "@/components/auth/auth-heading";
import { LoadingState } from "@/components/common/loading-state";
import { LoginForm } from "./login-form";

export const metadata: Metadata = { title: "Sign in" };

export default function LoginPage() {
  return (
    <div className="flex flex-col gap-8">
      <AuthHeading
        title="Sign in to GEDI"
        description="Enter your email and password to access your documents."
      />
      <Suspense fallback={<LoadingState />}>
        <LoginForm />
      </Suspense>
      <p className="text-center text-sm text-muted-foreground">
        New to GEDI?{" "}
        <Link href="/signup" className="font-medium text-primary underline-offset-4 hover:underline">
          Create an account
        </Link>
      </p>
    </div>
  );
}
