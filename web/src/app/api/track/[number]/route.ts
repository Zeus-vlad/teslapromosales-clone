import { NextResponse } from "next/server";
import { hasDb, lookupReservation } from "@/lib/db";

export async function GET(_req: Request, { params }: { params: Promise<{ number: string }> }) {
  const { number } = await params;
  if (!hasDb()) return NextResponse.json({ demo: true, reservation: null });
  const row = await lookupReservation(number);
  return NextResponse.json({
    demo: false,
    reservation: row ? {
      id: row.id, tracking: row.tracking, vehicleSlug: row.vehicle_slug, vehicleName: row.vehicle_name,
      color: (row.config as any)?.color, wheels: (row.config as any)?.wheels, interior: (row.config as any)?.interior,
      accessories: (row.config as any)?.accessories ?? [], total: Number(row.total), deposit: Number(row.deposit),
      name: row.name, email: row.email, stage: row.stage, ts: new Date(row.created_at).getTime(),
    } : null,
  });
}
