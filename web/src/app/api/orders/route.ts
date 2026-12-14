import { NextResponse } from "next/server";
import { hasDb, insertOrder, listOrders } from "@/lib/db";

export async function GET() {
  if (!hasDb()) return NextResponse.json({ demo: true, orders: [] });
  return NextResponse.json({ demo: false, orders: await listOrders() });
}

export async function POST(req: Request) {
  const b = await req.json();
  if (!hasDb()) {
    return NextResponse.json({ demo: true, order: { ...b, ts: Date.now() } });
  }
  await insertOrder({ id: b.id, side: b.side, amount: b.amount, shares: b.shares, price: b.price, created_by: b.createdBy });
  return NextResponse.json({ demo: false, ok: true });
}
