"use client";

import { useActionState } from "react";
import Link from "next/link";
import { useSearchParams } from "next/navigation";
import { FormMessage } from "@/components/auth/form-message";
import { SubmitButton } from "@/components/auth/submit-button";
import { Field, FieldError, FieldGroup, FieldLabel } from "@/components/ui/field";
import { Input } from "@/components/ui/input";
import { signIn } from "@/lib/auth/actions";
import { toFieldErrors, type AuthFormState } from "@/lib/auth/form-state";

const notices: Record<string, string> = {
  "password-updated": "Your password has been changed. Sign in with your new password.",
  "signed-out": "You have been signed out.",
};

export function LoginForm() {
  const searchParams = useSearchParams();
  const next = searchParams.get("next") ?? "/dashboard";
  const notice = notices[searchParams.get("notice") ?? ""];
  const [state, formAction, isPending] = useActionState<AuthFormState, FormData>(signIn, {});

  const emailErrors = toFieldErrors(state.fieldErrors?.email);
  const passwordErrors = toFieldErrors(state.fieldErrors?.password);

  return (
    <form action={formAction} noValidate>
      <input type="hidden" name="next" value={next} />
      <FieldGroup>
        {state.error ? (
          <FormMessage tone="error">{state.error}</FormMessage>
        ) : (
          notice && <FormMessage tone="success">{notice}</FormMessage>
        )}

        <Field data-invalid={Boolean(emailErrors)}>
          <FieldLabel htmlFor="email">Email</FieldLabel>
          <Input
            id="email"
            name="email"
            type="email"
            autoComplete="email"
            defaultValue={state.values?.email}
            required
            aria-invalid={Boolean(emailErrors)}
          />
          <FieldError errors={emailErrors} />
        </Field>

        <Field data-invalid={Boolean(passwordErrors)}>
          <div className="flex items-center justify-between">
            <FieldLabel htmlFor="password">Password</FieldLabel>
            <Link
              href="/forgot-password"
              className="text-sm text-primary underline-offset-4 hover:underline"
            >
              Forgot password?
            </Link>
          </div>
          <Input
            id="password"
            name="password"
            type="password"
            autoComplete="current-password"
            required
            aria-invalid={Boolean(passwordErrors)}
          />
          <FieldError errors={passwordErrors} />
        </Field>

        <SubmitButton pending={isPending} label="Sign in" pendingLabel="Signing in…" />
      </FieldGroup>
    </form>
  );
}
