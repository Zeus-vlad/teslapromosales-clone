/**
 * Neon (Lakebase Postgres) data layer.
 *
 * Server mode: DATABASE_URL set -> @neondatabase/serverless over HTTP.
 * Demo mode:   no DATABASE_URL  -> routes answer from seed data so the
 *              static GitHub Pages build works end-to-end.
 */
import { neon } from "@neondatabase/serverless";
import { INVENTORY, VEHICLES, type Unit } from "./data";

export const hasDb = () => Boolean(process.env.DATABASE_URL);

type SqlFn = <T = Record<string, unknown>>(strings: TemplateStringsArray, ...vals: unknown[]) => Promise<T[]>;

let cached: SqlFn | null = null;
export function sql(): SqlFn | null {
  if (!hasDb()) return null;
  if (!cached) cached = neon(process.env.DATABASE_URL!) as unknown as SqlFn;
  return cached;
}

export const SCHEMA_SQL = `
create table if not exists reservations (
  id text primary key,
  tracking text not null,
  vehicle_slug text not null,
  vehicle_name text not null,
  config jsonb not null default '{}',
  total numeric not null default 0,
  deposit numeric not null default 250,
  name text,
  email text,
  stage int not null default 0,
  created_at timestamptz not null default now()
);
create table if not exists tsla_orders (
  id text primary key,
  side text not null check (side in ('buy','sell')),
  amount numeric not null,
  shares numeric not null,
  price numeric not null,
  created_by text,
  created_at timestamptz not null default now()
);
create table if not exists inventory_units (
  sku text primary key,
  vehicle text not null,
  color text not null,
  availability text not null,
  price numeric not null
);
create table if not exists user_roles (
  email text primary key,
  role text not null default 'staff'
);
create index if not exists reservations_tracking_idx on reservations (tracking);
create index if not exists tsla_orders_created_idx on tsla_orders (created_at desc);
`;

export async function ensureSchema() {
  const s = sql();
  if (!s) return;
  for (const stmt of SCHEMA_SQL.split(";").map((x) => x.trim()).filter(Boolean)) {
    await s`${stmt}`;
  }
}

export type ReservationRow = {
  id: string; tracking: string; vehicle_slug: string; vehicle_name: string;
  config: Record<string, unknown>; total: number; deposit: number;
  name: string | null; email: string | null; stage: number; created_at: string;
};
export type OrderRow = {
  id: string; side: "buy" | "sell"; amount: number; shares: number;
  price: number; created_by: string | null; created_at: string;
};

export async function insertReservation(r: Record<string, unknown>) {
  const s = sql();
  if (!s) return { ok: true, demo: true } as const;
  await s`insert into reservations (id, tracking, vehicle_slug, vehicle_name, config, total, deposit, name, email)
    values (${r.id}, ${r.tracking}, ${r.vehicle_slug}, ${r.vehicle_name}, ${JSON.stringify(r.config ?? {})},
            ${r.total}, ${r.deposit}, ${r.name}, ${r.email})`;
  return { ok: true, demo: false } as const;
}

export async function listReservations(): Promise<ReservationRow[]> {
  const s = sql();
  if (!s) return [];
  const rows = await s`select * from reservations order by created_at desc limit 200`;
  return rows as unknown as ReservationRow[];
}

export async function lookupReservation(tracking: string): Promise<ReservationRow | null> {
  const s = sql();
  if (!s) return null;
  const rows = await s`select * from reservations where lower(tracking) = lower(${tracking}) limit 1`;
  return (rows[0] as unknown as ReservationRow) ?? null;
}

export async function insertOrder(o: Record<string, unknown>) {
  const s = sql();
  if (!s) return { ok: true, demo: true } as const;
  await s`insert into tsla_orders (id, side, amount, shares, price, created_by)
    values (${o.id}, ${o.side}, ${o.amount}, ${o.shares}, ${o.price}, ${o.created_by ?? null})`;
  return { ok: true, demo: false } as const;
}

export async function listOrders(): Promise<OrderRow[]> {
  const s = sql();
  if (!s) return [];
  const rows = await s`select * from tsla_orders order by created_at desc limit 200`;
  return rows as unknown as OrderRow[];
}

export async function listInventory(): Promise<Unit[]> {
  const s = sql();
  if (!s) return INVENTORY;
  const rows = await s`select sku, vehicle, color, availability, price from inventory_units order by sku`;
  const db = rows as unknown as Unit[];
  return db.length ? db : INVENTORY;
}

export async function seedInventory() {
  const s = sql();
  if (!s) return;
  for (const u of INVENTORY) {
    await s`insert into inventory_units (sku, vehicle, color, availability, price)
      values (${u.sku}, ${u.vehicle}, ${u.color}, ${u.availability}, ${u.price})
      on conflict (sku) do nothing`;
  }
}

export const VEHICLE_COUNT = VEHICLES.length;
