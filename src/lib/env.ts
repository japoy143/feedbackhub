//src/lib/env.ts
import "server-only";

import { z } from "zod";

/**
 * Validate server environment variables ONCE, when the server starts.
 *
 * If something is missing, the app fails fast with a clear message
 * instead of crashing later in a random place.
 */

const envSchema = z.object({
  DATABASE_URL: z.url(),

  NEXT_PUBLIC_APP_URL: z.url(),
});

const parsed = envSchema.safeParse(process.env);

if (!parsed.success) {
  console.error("❌ Invalid environment variables:", z.flattenError(parsed.error).fieldErrors);

  throw new Error("Invalid environment variables. Check your .env.local file.");
}

export const env = parsed.data;
