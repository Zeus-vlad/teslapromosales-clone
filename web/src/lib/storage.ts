/**
 * Neon Object Storage (S3-compatible, branch-aware).
 *
 * Server mode: NEON_STORAGE_ENDPOINT + NEON_STORAGE_KEY + NEON_STORAGE_SECRET
 *              set (mint with: neon credentials create --scope storage:read --scope storage:write)
 * Demo mode:   vehicle images are served from /public/images (the captured set).
 */
import { S3Client, PutObjectCommand, ListObjectsV2Command } from "@aws-sdk/client-s3";

export const BUCKET = process.env.NEON_STORAGE_BUCKET ?? "vehicle-images";

const endpoint = () => process.env.AWS_ENDPOINT_URL_S3 ?? process.env.NEON_STORAGE_ENDPOINT;
const accessKey = () => process.env.AWS_ACCESS_KEY_ID ?? process.env.NEON_STORAGE_KEY;
const secretKey = () => process.env.AWS_SECRET_ACCESS_KEY ?? process.env.NEON_STORAGE_SECRET;

export const storageEnabled = () =>
  Boolean(endpoint() && accessKey() && secretKey());

let client: S3Client | null = null;
export function s3(): S3Client | null {
  if (!storageEnabled()) return null;
  if (!client) {
    client = new S3Client({
      region: process.env.AWS_REGION ?? process.env.NEON_STORAGE_REGION ?? "us-east-2",
      endpoint: endpoint()!,
      credentials: {
        accessKeyId: accessKey()!,
        secretAccessKey: secretKey()!,
      },
      forcePathStyle: true,
    });
  }
  return client;
}

export async function putObject(key: string, body: Buffer | Uint8Array, contentType: string) {
  const c = s3();
  if (!c) return { ok: true, demo: true, url: `/images/${key}` } as const;
  await c.send(new PutObjectCommand({ Bucket: BUCKET, Key: key, Body: body, ContentType: contentType }));
  return { ok: true, demo: false, url: `${endpoint()}/${BUCKET}/${key}` } as const;
}

export async function listObjects(prefix: string) {
  const c = s3();
  if (!c) return [] as string[];
  const out = await c.send(new ListObjectsV2Command({ Bucket: BUCKET, Prefix: prefix }));
  return (out.Contents ?? []).map((o) => o.Key!).filter(Boolean);
}

export function imageUrl(key: string) {
  return storageEnabled() ? `${endpoint()}/${BUCKET}/${key}` : `/images/${key}`;
}
