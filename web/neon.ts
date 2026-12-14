import { defineConfig } from "@neon/config/v1";

/**
 * Neon infrastructure-as-code config.
 *   npm i -g neon  (or: npx neon@latest)
 *   neon link            # choose project + branch
 *   neon deploy          # provisions auth + buckets, writes env vars
 *
 * Injected env: DATABASE_URL, NEON_AUTH_BASE_URL,
 * AWS_ACCESS_KEY_ID, AWS_SECRET_ACCESS_KEY, AWS_ENDPOINT_URL_S3, AWS_REGION
 */
export default defineConfig({
  auth: true,
  buckets: {
    "vehicle-images": { access: "public_read" },
  },
});
