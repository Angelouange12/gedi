"use client";

import { useActionState, useEffect } from "react";
import { toast } from "sonner";
import { Button } from "@/components/ui/button";
import { Field, FieldDescription, FieldError, FieldGroup, FieldLabel } from "@/components/ui/field";
import { Input } from "@/components/ui/input";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Spinner } from "@/components/ui/spinner";
import { updateMyProfile, type ActionResult } from "@/lib/profiles/actions";
import type { Profile } from "@/lib/profiles/queries";

export function ProfileForm({ profile }: { profile: Profile }) {
  const [state, formAction, isPending] = useActionState<ActionResult | null, FormData>(
    updateMyProfile,
    null,
  );

  useEffect(() => {
    if (!state) return;
    if (state.ok) toast.success("Profile saved.");
    else toast.error(state.error);
  }, [state]);

  const fieldErrors = state && !state.ok ? state.fieldErrors : undefined;
  // React resets the form after an action; keep what the user typed on errors.
  const values = state && !state.ok ? state.values : undefined;
  const errorFor = (name: string) =>
    fieldErrors?.[name]?.map((message) => ({ message }));

  return (
    <form action={formAction} noValidate>
      <FieldGroup>
        <Field>
          <FieldLabel htmlFor="email">Email</FieldLabel>
          <Input id="email" value={profile.email} disabled readOnly />
          <FieldDescription>Your sign-in email cannot be changed here.</FieldDescription>
        </Field>

        <Field data-invalid={Boolean(errorFor("fullName"))}>
          <FieldLabel htmlFor="fullName">Full name</FieldLabel>
          <Input
            id="fullName"
            name="fullName"
            defaultValue={values?.fullName ?? profile.full_name}
            maxLength={200}
            required
            aria-invalid={Boolean(errorFor("fullName"))}
          />
          <FieldError errors={errorFor("fullName")} />
        </Field>

        <Field data-invalid={Boolean(errorFor("phone"))}>
          <FieldLabel htmlFor="phone">Phone (optional)</FieldLabel>
          <Input
            id="phone"
            name="phone"
            type="tel"
            defaultValue={values?.phone ?? profile.phone ?? ""}
            maxLength={30}
            aria-invalid={Boolean(errorFor("phone"))}
          />
          <FieldError errors={errorFor("phone")} />
        </Field>

        <Field>
          <FieldLabel htmlFor="preferredLanguage">Preferred language</FieldLabel>
          <Select
            key={values?.preferredLanguage ?? profile.preferred_language}
            name="preferredLanguage"
            defaultValue={values?.preferredLanguage ?? profile.preferred_language}
          >
            <SelectTrigger id="preferredLanguage" className="w-full sm:w-60">
              <SelectValue />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="fr">Français</SelectItem>
              <SelectItem value="en">English</SelectItem>
            </SelectContent>
          </Select>
        </Field>

        <div>
          <Button type="submit" disabled={isPending}>
            {isPending && <Spinner />}
            {isPending ? "Saving…" : "Save changes"}
          </Button>
        </div>
      </FieldGroup>
    </form>
  );
}
