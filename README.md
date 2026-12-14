# teslapromosales-clone

**Tesla Drive Elevate** — a full reverse-engineered clone of
[teslapromosales.com](https://teslapromosales.com/compare), rebuilt from a raw
capture of the original site.

## What was cloned

The original is a **TanStack Start** (Vite + React 19) app backed by
**Supabase Storage** (signed `vehicle-images` URLs) with server functions for
reservations and simulated TSLA orders. The clone rebuilds every page and
feature on the target stack:

| Layer | Original | Clone |
|---|---|---|
| Framework | TanStack Start (Vite, React 19) | **Next.js 16.5 (App Router) + TypeScript** |
| Styling | Tailwind v4 oklch tokens | **Tailwind v4 + shadcn/ui components** (button, card, badge, input, label, textarea, select, tabs, separator) |
| Auth | auth middleware | **Neon Auth** (managed Better Auth, `@neon/auth`) + localStorage demo fallback |
| Database | server functions | **Neon DB** (Lakebase Postgres via `@neondatabase/serverless`) |
| Storage | Supabase Storage | **Neon Storage** (S3-compatible bucket `vehicle-images`) + `/public/images` fallback |
| Hosting | — | **GitHub Pages** (static export) / Vercel or any Node host (server mode) |

### Pages (20)
Home · Vehicles (filters) · Vehicle detail ×4 (Model 3, Model Y, Model Y L
Premium, Cybertruck) · Inventory (10 units, TDE-1000→1009) · Invest (TSLA
simulation) · Portfolio (dashboard) · Reserve · Compare (side-by-side) ·
Configure ×4 (3-step Build/Details/Review, live pricing) · Track lookup ·
Track order (TES-…) · About · Contact · Support (FAQ) · Auth (staff sign in) ·
Admin console (reservations, orders, inventory, roles) · 404 (client-side
track fallback for the Pages 404.html).

### Capture
Branch **`mirror`** holds the raw capture of the original (21 pages, 64
same-origin assets, 52 external, 80 MB) produced by `mirror.py` via GitHub
Actions — the design source for the rebuild.

## Repo layout

```
mirror.py                  capture script (Actions)
schema.sql                 Neon Postgres schema (in web/)
.github/workflows/
  mirror.yml               re-capture the original
  pages.yml                static export -> GitHub Pages
web/                       the Next.js app
  neon.ts                  Neon IaC config (auth + vehicle-images bucket)
  .env.example             every env var, documented
  src/app/                 routes
  src/components/          ui/ (shadcn) + feature components
  src/lib/                 data.ts (extracted specs), db.ts, auth-*.ts, storage.ts, store.ts, api-client.ts
  public/images/           captured vehicle imagery
```

## Neon setup (one command)

```bash
cd web
npm i -g neon        # or: npx neon@latest
neon link            # choose project + branch
neon deploy          # provisions auth + bucket, writes env vars
```

`neon.ts` declares `auth: true` and the `vehicle-images` bucket
(`public_read`). `neon deploy` injects `DATABASE_URL`,
`NEON_AUTH_BASE_URL`, `AWS_ACCESS_KEY_ID`, `AWS_SECRET_ACCESS_KEY`,
`AWS_ENDPOINT_URL_S3`, `AWS_REGION`. Add `NEON_AUTH_COOKIE_SECRET` (32+
chars) and mirror the auth URL into `NEXT_PUBLIC_NEON_AUTH_URL`.

Apply the schema: `psql "$DATABASE_URL" -f web/schema.sql` (or Neon SQL console).

## Auth model

- **Server mode**: `NEXT_PUBLIC_NEON_AUTH_URL` set → `@neon/auth` client →
  `/api/auth/[...path]` proxies to Managed Better Auth (users/sessions live in
  the `neon_auth` schema, branching with the DB).
- **Demo mode** (static export): localStorage session.
- First signed-in user promotes themselves to admin via the SQL console;
  after that, admins manage roles (same rule as the original).

## Deploy

- **Live (Pages)**: push to `main` → `pages.yml` moves `src/app/api` aside,
  builds `NEXT_PUBLIC_EXPORT=true`, deploys `web/out` →
  https://zeus-vlad.github.io/teslapromosales-clone/
  (unknown `/track/TES-…` paths resolve through the 404.html client fallback)
- **Full server**: any Node host (Vercel/Neon/Railway) with the env vars →
  `npm run build && npm start` (API routes + Neon active).

## Demo mode

Without env vars everything still works: reservations, TSLA orders, tracking
and the admin console persist to localStorage; images are served from the
captured set.

---
Reverse-engineered by Sonny (Corleone Family) · capture + rebuild.
