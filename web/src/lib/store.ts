export type Order = {
  id: string; side: "buy" | "sell"; amount: number; shares: number; price: number; ts: number;
};
export type Reservation = {
  id: string; tracking: string; vehicleSlug: string; vehicleName: string;
  color: string; wheels: string; interior: string; accessories: string[];
  total: number; deposit: number; name: string; email: string; stage: number; ts: number;
};
export type Session = { email: string; name: string; role: "admin" | "staff" };

const KEY = "tde-store";

type StoreShape = { orders: Order[]; reservations: Reservation[]; session: Session | null; roles: Record<string, string> };

function read(): StoreShape {
  if (typeof window === "undefined") return { orders: [], reservations: [], session: null, roles: {} };
  try {
    return { orders: [], reservations: [], session: null, roles: {}, ...JSON.parse(localStorage.getItem(KEY) || "{}") };
  } catch {
    return { orders: [], reservations: [], session: null, roles: {} };
  }
}
function write(s: StoreShape) {
  try { localStorage.setItem(KEY, JSON.stringify(s)); } catch {}
}

export const uid = () => Math.random().toString(36).slice(2, 10);
export const trackingNumber = () => "TES-" + Math.random().toString(36).slice(2, 8).toUpperCase();

export const store = {
  all: read,
  orders: () => read().orders,
  addOrder(o: Omit<Order, "id" | "ts">) {
    const s = read();
    const order: Order = { ...o, id: uid(), ts: Date.now() };
    s.orders.unshift(order); write(s);
    return order;
  },
  reservations: () => read().reservations,
  addReservation(r: Omit<Reservation, "id" | "ts" | "stage">) {
    const s = read();
    const res: Reservation = { ...r, id: uid(), ts: Date.now(), stage: 0 };
    s.reservations.unshift(res); write(s);
    return res;
  },
  findReservation(tracking: string) {
    return read().reservations.find((r) => r.tracking.toLowerCase() === tracking.toLowerCase()) ?? null;
  },
  session: () => read().session,
  signIn(sess: Session) { const s = read(); s.session = sess; write(s); return sess; },
  signOut() { const s = read(); s.session = null; write(s); },
  roles: () => read().roles,
  setRole(email: string, role: string) { const s = read(); s.roles[email] = role; write(s); },
};

export function holdings(orders: Order[], price: number) {
  let shares = 0, cost = 0;
  for (const o of [...orders].reverse()) {
    if (o.side === "buy") { shares += o.shares; cost += o.amount; }
    else {
      const frac = o.shares;
      shares = Math.max(0, shares - frac);
      cost = Math.max(0, cost - (cost > 0 ? (o.amount / Math.max(o.shares, 1e-9)) * frac : 0));
    }
  }
  const value = shares * price;
  return { shares, cost, value, pnl: value - cost, pnlPct: cost > 0 ? (value / cost - 1) * 100 : 0 };
}

// deterministic demo price history (seeded, no network)
export function demoHistory(days: number, current = 418.27): { t: number; p: number }[] {
  const pts: { t: number; p: number }[] = [];
  const n = days === 1 ? 24 : days === 7 ? 28 : days === 30 ? 30 : days === 90 ? 45 : days === 365 ? 52 : 104;
  let seed = days * 7919 + 13;
  const rnd = () => { seed = (seed * 16807) % 2147483647; return seed / 2147483647; };
  let p = current * (0.82 + rnd() * 0.1);
  for (let i = 0; i < n; i++) {
    p += (rnd() - 0.48) * current * 0.012;
    p = Math.max(current * 0.5, Math.min(current * 1.35, p));
    pts.push({ t: i, p });
  }
  pts[pts.length - 1] = { t: n - 1, p: current };
  return pts;
}
