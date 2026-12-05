import "server-only";
import { z } from "zod";

// Secret configuration. The `server-only` import makes the build fail if a
// client component ever imports this file.
const serverEnvSchema = z.object({
  SUPABASE_SECRET_KEY: z.string().min(1),
});

export function getServerEnv() {
  return serverEnvSchema.parse({
    SUPABASE_SECRET_KEY: process.env.SUPABASE_SECRET_KEY,
  });
}
