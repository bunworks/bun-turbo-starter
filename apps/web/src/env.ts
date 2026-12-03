import { createEnv } from "@t3-oss/env-nextjs";
import { vercel } from "@t3-oss/env-nextjs/presets-zod";
import { z } from "zod";

const commaSeparatedOrigins = z
  .string()
  .optional()
  .transform(
    (value) =>
      value
        ?.split(",")
        .map((origin) => origin.trim())
        .filter((origin) => origin.length > 0) ?? [],
  )
  .pipe(
    z.array(
      z
        .string()
        .url()
        .transform((value) => new URL(value).origin),
    ),
  );

export const env = createEnv({
  extends: [vercel()],
  shared: {
    NODE_ENV: z
      .enum(["development", "production", "test"])
      .default("development"),
  },
  server: {
    PORT: z.coerce.number().default(3001),
    /** Exact browser origins allowed to call the web API cross-origin. */
    WEB_API_ALLOWED_ORIGINS: commaSeparatedOrigins,
  },
  client: {
    /**
     * Optional override for the web API origin. Leave unset to use the
     * built-in Next.js route handler at `/api/orpc`.
     */
    NEXT_PUBLIC_WEB_API_URL: z.string().url().optional(),
  },
  experimental__runtimeEnv: {
    NODE_ENV: process.env.NODE_ENV,
    NEXT_PUBLIC_WEB_API_URL: process.env.NEXT_PUBLIC_WEB_API_URL,
  },
  skipValidation:
    !!process.env.CI || process.env.npm_lifecycle_event === "lint",
});
