import { NextResponse } from "next/server";
import { hasDb, insertReservation, listReservations } from "@/lib/db";

export async function GET() {
  if (!hasDb()) return NextResponse.json({ demo: true, reservations: [] });
  return NextResponse.json({ demo: false, reservations: await listReservations() });
}

export async function POST(req: Request) {
  const b = await req.json();
  if (!hasDb()) {
    return NextResponse.json({
      demo: true,
      reservation: {
        id: b.id, tracking: b.tracking, vehicleSlug: b.vehicle_slug ?? b.vehicleSlug,
        vehicleName: b.vehicleName, color: b.color, wheels: b.wheels, interior: b.interior,
        accessories: b.accessories ?? [], total: b.total, deposit: b.deposit ?? 250,
        name: b.name ?? null, email: b.email ?? null, stage: 0, ts: Date.now(),
      },
    });
  }
  await insertReservation({
    id: b.id, tracking: b.tracking,
    vehicle_slug: b.vehicleSlug, vehicle_name: b.vehicleName,
    config: { color: b.color, wheels: b.wheels, interior: b.interior, accessories: b.accessories },
    total: b.total, deposit: b.deposit ?? 250, name: b.name, email: b.email,
  });
  return NextResponse.json({ demo: false, ok: true, tracking: b.tracking });
}
