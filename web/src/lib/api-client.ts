/**
 * Client-side API layer with graceful degradation:
 * tries the /api route handlers (server/Neon mode) and falls back to the
 * localStorage store (static export / demo mode).
 */
import { store, trackingNumber, uid, type Order, type Reservation } from "./store";
import type { Unit } from "./data";

async function tryJson<T>(url: string, init?: RequestInit): Promise<T | null> {
  try {
    const r = await fetch(url, { ...init, headers: { "Content-Type": "application/json", ...(init?.headers ?? {}) } });
    if (!r.ok) return null;
    return (await r.json()) as T;
  } catch {
    return null;
  }
}

export type ReservationInput = {
  vehicleSlug: string; vehicleName: string; color: string; wheels: string;
  interior: string; accessories: string[]; total: number; name: string; email: string;
};

export async function apiReserve(input: ReservationInput): Promise<Reservation> {
  const body: ReservationInput & { id: string; tracking: string; deposit: number } = {
    ...input, id: uid(), tracking: trackingNumber(), deposit: 250,
  };
  const remote = await tryJson<{ reservation: Reservation }>("/api/reservations", {
    method: "POST", body: JSON.stringify(body),
  });
  if (remote?.reservation) {
    store.addReservation(remote.reservation); // keep local record for the UI
    return remote.reservation;
  }
  return store.addReservation(body);
}

export async function apiOrder(o: Omit<Order, "id" | "ts">): Promise<Order> {
  const body = { ...o, id: uid() };
  const remote = await tryJson<{ order: Order }>("/api/orders", {
    method: "POST", body: JSON.stringify(body),
  });
  if (remote?.order) {
    store.addOrder(remote.order);
    return remote.order;
  }
  return store.addOrder(o);
}

export async function apiTrack(tracking: string): Promise<Reservation | null> {
  const local = store.findReservation(tracking);
  if (local) return local;
  const remote = await tryJson<{ reservation: Reservation | null }>(`/api/track/${encodeURIComponent(tracking)}`);
  return remote?.reservation ?? null;
}

export async function apiInventory(): Promise<Unit[] | null> {
  const remote = await tryJson<{ units: Unit[] }>("/api/track/lookup");
  return remote?.units ?? null;
}

export async function apiBroadcast(): Promise<{ reservations: number; stage: number } | null> {
  return tryJson("/api/broadcast");
}
