/**
 * Managed Better Auth (Neon Auth) server proxy.
 * Enable: neon.ts `auth: true` + `neon deploy` (writes NEON_AUTH_BASE_URL),
 * then add NEON_AUTH_COOKIE_SECRET (32+ chars) to the env.
 */
import { createNeonAuth } from "@neon/auth/next/server";

export const auth = createNeonAuth({
  baseUrl: process.env.NEON_AUTH_BASE_URL ?? "http://localhost:4000/neondb/auth",
  cookies: {
    secret: process.env.NEON_AUTH_COOKIE_SECRET ?? "tde-dev-cookie-secret-0123456789abcdef",
  },
});
