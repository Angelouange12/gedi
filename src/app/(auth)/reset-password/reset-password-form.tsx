"use client";

import { useActionState } from "react";
import { FormMessage } from "@/components/auth/form-message";
import { SubmitButton } from "@/components/auth/submit-button";
import {
  Field,
  FieldDescription,
  FieldError,
  FieldGroup,
  FieldLabel,
} from "@/components/ui/field";
import { Input } from "@/components/ui/input";
import { resetPassword } from "@/lib/auth/actions";
import { toFieldErrors, type AuthFormState } from "@/lib/auth/form-state";
import { PASSWORD_MIN_LENGTH } from "@/lib/auth/schema";

export function ResetPasswordForm() {
  const [state, formAction, isPending] = useActionState<AuthFormState, FormData>(
    resetPassword,
    {},
  );

  const passwordErrors = toFieldErrors(state.fieldErrors?.password);
  const confirmErrors = toFieldErrors(state.fieldErrors?.confirmPassword);

  return (
    <form action={formAction} noValidate>
      <FieldGroup>
        {state.error && <FormMessage tone="error">{state.error}</FormMessage>}

        <Field data-invalid={Boolean(passwordErrors)}>
          <FieldLabel htmlFor="password">New password</FieldLabel>
          <Input
            id="password"
            name="password"
            type="password"
            autoComplete="new-password"
            required
            aria-invalid={Boolean(passwordErrors)}
          />
          <FieldDescription>
            At least {PASSWORD_MIN_LENGTH} characters, with letters and numbers.
          </FieldDescription>
          <FieldError errors={passwordErrors} />
        </Field>

        <Field data-invalid={Boolean(confirmErrors)}>
          <FieldLabel htmlFor="confirmPassword">Confirm new password</FieldLabel>
          <Input
            id="confirmPassword"
            name="confirmPassword"
            type="password"
            autoComplete="new-password"
            required
            aria-invalid={Boolean(confirmErrors)}
          />
          <FieldError errors={confirmErrors} />
        </Field>

        <SubmitButton pending={isPending} label="Save new password" pendingLabel="Saving…" />
      </FieldGroup>
    </form>
  );
}
