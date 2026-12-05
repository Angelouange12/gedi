"use client";

import { useActionState } from "react";
import { useSearchParams } from "next/navigation";
import { AlertCircle } from "lucide-react";
import { Alert, AlertDescription } from "@/components/ui/alert";
import { Button } from "@/components/ui/button";
import { Field, FieldError, FieldGroup, FieldLabel } from "@/components/ui/field";
import { Input } from "@/components/ui/input";
import { Spinner } from "@/components/ui/spinner";
import { signIn, type SignInState } from "@/lib/auth/actions";

export function LoginForm() {
  const next = useSearchParams().get("next") ?? "/dashboard";
  const [state, formAction, isPending] = useActionState<SignInState, FormData>(
    signIn,
    {},
  );

  const emailErrors = state.fieldErrors?.email?.map((message) => ({ message }));
  const passwordErrors = state.fieldErrors?.password?.map((message) => ({ message }));

  return (
    <form action={formAction} noValidate>
      <input type="hidden" name="next" value={next} />
      <FieldGroup>
        {state.error && (
          <Alert variant="destructive" role="alert">
            <AlertCircle aria-hidden />
            <AlertDescription>{state.error}</AlertDescription>
          </Alert>
        )}

        <Field data-invalid={Boolean(emailErrors)}>
          <FieldLabel htmlFor="email">Email</FieldLabel>
          <Input
            id="email"
            name="email"
            type="email"
            autoComplete="email"
            defaultValue={state.email}
            required
            aria-invalid={Boolean(emailErrors)}
          />
          <FieldError errors={emailErrors} />
        </Field>

        <Field data-invalid={Boolean(passwordErrors)}>
          <FieldLabel htmlFor="password">Password</FieldLabel>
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

        <Button type="submit" className="w-full" disabled={isPending}>
          {isPending && <Spinner />}
          {isPending ? "Signing in…" : "Sign in"}
        </Button>
      </FieldGroup>
    </form>
  );
}
