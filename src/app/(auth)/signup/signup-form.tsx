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
import { signUp } from "@/lib/auth/actions";
import { toFieldErrors, type AuthFormState } from "@/lib/auth/form-state";
import { PASSWORD_MIN_LENGTH } from "@/lib/auth/schema";

export function SignUpForm() {
  const [state, formAction, isPending] = useActionState<AuthFormState, FormData>(signUp, {});

  if (state.success) {
    return <FormMessage tone="success">{state.success}</FormMessage>;
  }

  const errors = {
    fullName: toFieldErrors(state.fieldErrors?.fullName),
    email: toFieldErrors(state.fieldErrors?.email),
    password: toFieldErrors(state.fieldErrors?.password),
    confirmPassword: toFieldErrors(state.fieldErrors?.confirmPassword),
  };

  return (
    <form action={formAction} noValidate>
      <FieldGroup>
        {state.error && <FormMessage tone="error">{state.error}</FormMessage>}

        <Field data-invalid={Boolean(errors.fullName)}>
          <FieldLabel htmlFor="fullName">Full name</FieldLabel>
          <Input
            id="fullName"
            name="fullName"
            autoComplete="name"
            defaultValue={state.values?.fullName}
            required
            aria-invalid={Boolean(errors.fullName)}
          />
          <FieldError errors={errors.fullName} />
        </Field>

        <Field data-invalid={Boolean(errors.email)}>
          <FieldLabel htmlFor="email">Email</FieldLabel>
          <Input
            id="email"
            name="email"
            type="email"
            autoComplete="email"
            defaultValue={state.values?.email}
            required
            aria-invalid={Boolean(errors.email)}
          />
          <FieldError errors={errors.email} />
        </Field>

        <Field data-invalid={Boolean(errors.password)}>
          <FieldLabel htmlFor="password">Password</FieldLabel>
          <Input
            id="password"
            name="password"
            type="password"
            autoComplete="new-password"
            required
            aria-invalid={Boolean(errors.password)}
          />
          <FieldDescription>
            At least {PASSWORD_MIN_LENGTH} characters, with letters and numbers.
          </FieldDescription>
          <FieldError errors={errors.password} />
        </Field>

        <Field data-invalid={Boolean(errors.confirmPassword)}>
          <FieldLabel htmlFor="confirmPassword">Confirm password</FieldLabel>
          <Input
            id="confirmPassword"
            name="confirmPassword"
            type="password"
            autoComplete="new-password"
            required
            aria-invalid={Boolean(errors.confirmPassword)}
          />
          <FieldError errors={errors.confirmPassword} />
        </Field>

        <SubmitButton pending={isPending} label="Create account" pendingLabel="Creating account…" />
      </FieldGroup>
    </form>
  );
}
