import { NextResponse } from "next/server";
import { hasDb, listReservations, VEHICLE_COUNT } from "@/lib/db";

/**
 * /api/broadcast — lightweight state broadcast (the original TanStack Start
 * app exposed the same path). Returns aggregate state for dashboards;
 * POST is a no-op publish hook for future SSE/webhook consumers.
 */
export async function GET() {
  if (!hasDb()) return NextResponse.json({ demo: true, reservations: 0, models: VEHICLE_COUNT, stage: 0 });
  const rows = await listReservations();
  return NextResponse.json({
    demo: false,
    reservations: rows.length,
    models: VEHICLE_COUNT,
    stage: rows.length ? Math.max(...rows.map((r) => r.stage)) : 0,
  });
}

export async function POST() {
  return NextResponse.json({ ok: true });
}
