"use client";

import { useActionState } from "react";
import { useSearchParams } from "next/navigation";
import { FormMessage } from "@/components/auth/form-message";
import { SubmitButton } from "@/components/auth/submit-button";
import { Field, FieldError, FieldGroup, FieldLabel } from "@/components/ui/field";
import { Input } from "@/components/ui/input";
import { requestPasswordReset } from "@/lib/auth/actions";
import { toFieldErrors, type AuthFormState } from "@/lib/auth/form-state";

export function ForgotPasswordForm() {
  const expired = useSearchParams().get("expired") === "1";
  const [state, formAction, isPending] = useActionState<AuthFormState, FormData>(
    requestPasswordReset,
    {},
  );

  if (state.success) {
    return <FormMessage tone="success">{state.success}</FormMessage>;
  }

  const emailErrors = toFieldErrors(state.fieldErrors?.email);

  return (
    <form action={formAction} noValidate>
      <FieldGroup>
        {state.error ? (
          <FormMessage tone="error">{state.error}</FormMessage>
        ) : (
          expired && (
            <FormMessage tone="info">
              Your reset link has expired or was already used. Request a new one below.
            </FormMessage>
          )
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

        <SubmitButton pending={isPending} label="Send reset link" pendingLabel="Sending…" />
      </FieldGroup>
    </form>
  );
}
