"use client";
import * as React from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { INVENTORY, VEHICLES } from "@/lib/data";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Tabs, TabsList, TabsTrigger, TabsContent } from "@/components/ui/tabs";
import { store, type Order, type Reservation } from "@/lib/store";
import { useSession } from "@/lib/auth-client";
import { fmt, usd } from "@/lib/utils";

export function AdminView() {
  const session = useSession();
  const router = useRouter();
  const [reservations, setReservations] = React.useState<Reservation[]>([]);
  const [orders, setOrders] = React.useState<Order[]>([]);
  const [roles, setRoles] = React.useState<Record<string, string>>({});
  const [loaded, setLoaded] = React.useState(false);

  React.useEffect(() => {
    if (!session) { router.push("/auth"); return; }
    setReservations(store.reservations());
    setOrders(store.orders());
    setRoles(store.roles());
    setLoaded(true);
  }, [session, router]);

  if (!session || !loaded) {
    return (
      <div className="mx-auto max-w-7xl px-4 py-24 text-center sm:px-6">
        <p className="text-sm text-muted-foreground">Checking session…</p>
      </div>
    );
  }

  const role = roles[session.email] ?? (reservations.length + orders.length === 0 && !roles[Object.keys(roles)[0] ?? ""] ? "admin" : "staff");
  const promote = (email: string, r: string) => { store.setRole(email, r); setRoles(store.roles()); };

  const revenue = reservations.reduce((s, r) => s + r.total, 0);
  const deposits = reservations.reduce((s, r) => s + r.deposit, 0);
  const bought = orders.filter((o) => o.side === "buy").reduce((s, o) => s + o.amount, 0);

  return (
    <div className="mx-auto max-w-7xl px-4 py-14 sm:px-6">
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div>
          <p className="text-sm font-medium tracking-wide text-muted-foreground uppercase">Console</p>
          <h1 className="font-display mt-1 text-3xl font-bold md:text-4xl">Admin</h1>
          <p className="mt-2 text-sm text-muted-foreground">
            Signed in as <span className="font-medium text-foreground">{session.name || session.email}</span> · {session.email}
          </p>
        </div>
        <div className="flex items-center gap-2">
          <Badge variant={role === "admin" ? "default" : "secondary"}>{role}</Badge>
          <Button variant="outline" size="sm" onClick={() => { store.signOut(); router.push("/auth"); }}>Sign out</Button>
        </div>
      </div>

      <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {[
          ["Reservations", String(reservations.length)],
          ["Reservation revenue", usd(revenue)],
          ["Deposits held", usd(deposits)],
          ["Simulated buys", usd(bought)],
        ].map(([k, v]) => (
          <Card key={k} className="gap-1 py-5">
            <CardContent>
              <p className="text-xs tracking-wide text-muted-foreground uppercase">{k}</p>
              <p className="font-display mt-1 text-2xl font-bold">{v}</p>
            </CardContent>
          </Card>
        ))}
      </div>

      <Tabs defaultValue="reservations" className="mt-10">
        <TabsList>
          <TabsTrigger value="reservations">Reservations</TabsTrigger>
          <TabsTrigger value="orders">TSLA Orders</TabsTrigger>
          <TabsTrigger value="inventory">Inventory</TabsTrigger>
          <TabsTrigger value="roles">Roles</TabsTrigger>
        </TabsList>

        <TabsContent value="reservations" className="mt-6">
          <Card>
            <CardContent className="p-0">
              {reservations.length === 0 ? (
                <p className="p-10 text-center text-sm text-muted-foreground">No reservations yet. They appear here the moment a customer places one.</p>
              ) : (
                <div className="overflow-x-auto">
                  <table className="w-full text-sm">
                    <thead className="bg-surface text-left text-xs tracking-wide text-muted-foreground uppercase">
                      <tr>{["Tracking", "Vehicle", "Config", "Total", "Deposit", "Placed"].map((h) => <th key={h} className="px-5 py-3 font-medium">{h}</th>)}</tr>
                    </thead>
                    <tbody className="divide-y">
                      {reservations.map((r) => (
                        <tr key={r.id}>
                          <td className="px-5 py-3.5 font-mono text-xs">
                            <Link href={`/track/${r.tracking}`} className="hover:underline">{r.tracking}</Link>
                          </td>
                          <td className="px-5 py-3.5 font-medium">{r.vehicleName}</td>
                          <td className="px-5 py-3.5 text-muted-foreground">{r.color} · {r.wheels} · {r.interior}{r.accessories.length ? ` +${r.accessories.length} acc.` : ""}</td>
                          <td className="px-5 py-3.5 font-medium">{usd(r.total)}</td>
                          <td className="px-5 py-3.5">{usd(r.deposit)}</td>
                          <td className="px-5 py-3.5 text-xs text-muted-foreground">{new Date(r.ts).toLocaleDateString()}</td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              )}
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="orders" className="mt-6">
          <Card>
            <CardContent className="p-0">
              {orders.length === 0 ? (
                <p className="p-10 text-center text-sm text-muted-foreground">No simulated TSLA orders yet.</p>
              ) : (
                <div className="overflow-x-auto">
                  <table className="w-full text-sm">
                    <thead className="bg-surface text-left text-xs tracking-wide text-muted-foreground uppercase">
                      <tr>{["Side", "Shares", "Price", "Amount", "When"].map((h) => <th key={h} className="px-5 py-3 font-medium">{h}</th>)}</tr>
                    </thead>
                    <tbody className="divide-y">
                      {orders.map((o) => (
                        <tr key={o.id}>
                          <td className="px-5 py-3.5"><Badge variant={o.side === "buy" ? "success" : "secondary"}>{o.side.toUpperCase()}</Badge></td>
                          <td className="px-5 py-3.5">{fmt(o.shares, 4)}</td>
                          <td className="px-5 py-3.5">{usd(o.price)}</td>
                          <td className="px-5 py-3.5 font-medium">{usd(o.amount)}</td>
                          <td className="px-5 py-3.5 text-xs text-muted-foreground">{new Date(o.ts).toLocaleString()}</td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              )}
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="inventory" className="mt-6">
          <Card>
            <CardContent className="p-0">
              <div className="overflow-x-auto">
                <table className="w-full text-sm">
                  <thead className="bg-surface text-left text-xs tracking-wide text-muted-foreground uppercase">
                    <tr>{["SKU", "Model", "Color", "Availability", "Price"].map((h) => <th key={h} className="px-5 py-3 font-medium">{h}</th>)}</tr>
                  </thead>
                  <tbody className="divide-y">
                    {INVENTORY.map((u) => (
                      <tr key={u.sku}>
                        <td className="px-5 py-3.5 font-mono text-xs">{u.sku}</td>
                        <td className="px-5 py-3.5 font-medium">{u.vehicle}</td>
                        <td className="px-5 py-3.5 text-muted-foreground">{u.color}</td>
                        <td className="px-5 py-3.5"><Badge variant={u.availability === "In stock" ? "success" : "secondary"}>{u.availability}</Badge></td>
                        <td className="px-5 py-3.5">{usd(u.price)}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="roles" className="mt-6">
          <Card>
            <CardHeader><CardTitle>Staff roles</CardTitle></CardHeader>
            <CardContent className="space-y-3 text-sm">
              <p className="text-muted-foreground">
                First signed-in user can promote themselves to admin via the SQL console. After that, admins manage roles.
              </p>
              {Object.keys(roles).length === 0 && (
                <p className="rounded-lg bg-surface p-4 text-muted-foreground">
                  No role overrides yet — current user is <span className="font-medium text-foreground">{role}</span>.
                </p>
              )}
              {Object.entries(roles).map(([email, r]) => (
                <div key={email} className="flex items-center justify-between rounded-lg border px-4 py-2.5">
                  <span className="font-medium">{email}</span>
                  <div className="flex items-center gap-2">
                    <Badge variant={r === "admin" ? "default" : "secondary"}>{r}</Badge>
                    <Button size="sm" variant="outline" onClick={() => promote(email, r === "admin" ? "staff" : "admin")}>
                      Toggle
                    </Button>
                  </div>
                </div>
              ))}
              <div className="flex items-center justify-between rounded-lg border px-4 py-2.5">
                <span className="font-medium">{session.email} (current)</span>
                <Button size="sm" variant="outline" onClick={() => promote(session.email, role === "admin" ? "staff" : "admin")}>
                  {role === "admin" ? "Demote to staff" : "Promote to admin"}
                </Button>
              </div>
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>

      <p className="mt-10 text-xs text-muted-foreground">
        Models configured: {VEHICLES.map((v) => v.name).join(" · ")}
      </p>
    </div>
  );
}
