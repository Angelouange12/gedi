import { z } from "zod";

// Validation rules for profile edits. They mirror the database CHECK
// constraints so users get clear errors before the database rejects data.
export const updateProfileSchema = z.object({
  fullName: z.string().trim().min(1, "Name is required").max(200),
  phone: z
    .string()
    .trim()
    .max(30)
    .regex(/^[+0-9 ()-]*$/, "Phone number contains invalid characters")
    .transform((value) => (value === "" ? null : value)),
  preferredLanguage: z.enum(["fr", "en"]),
});

export type UpdateProfileInput = z.input<typeof updateProfileSchema>;
