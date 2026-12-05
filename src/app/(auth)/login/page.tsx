import { Suspense } from "react";
import type { Metadata } from "next";
import { LoadingState } from "@/components/common/loading-state";
import { AppLogo } from "@/components/layout/app-logo";
import { LoginForm } from "./login-form";

export const metadata: Metadata = { title: "Sign in" };

export default function LoginPage() {
  return (
    <div className="flex flex-col gap-8">
      <AppLogo className="text-primary lg:hidden" />
      <div>
        <h1 className="text-2xl font-semibold tracking-tight">Sign in to GEDI</h1>
        <p className="mt-1 text-sm text-muted-foreground">
          Use the email and password provided by your organisation.
        </p>
      </div>
      <Suspense fallback={<LoadingState />}>
        <LoginForm />
      </Suspense>
    </div>
  );
}
