-- Tesla Drive Elevate clone — Neon (Lakebase Postgres) schema
-- Apply with: psql "$DATABASE_URL" -f schema.sql   (or via Neon SQL console)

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
