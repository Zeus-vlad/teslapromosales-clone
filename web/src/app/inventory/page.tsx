import type { Metadata } from "next";
import Link from "next/link";
import { INVENTORY } from "@/lib/data";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { usd } from "@/lib/utils";

export const metadata: Metadata = { title: "Inventory" };

const badge = (avail: string) =>
  avail === "In stock" ? <Badge variant="success">{avail}</Badge>
  : avail === "3 days" ? <Badge variant="warn">{avail}</Badge>
  : <Badge variant="secondary">{avail}</Badge>;

export default function InventoryPage() {
  return (
    <div className="mx-auto max-w-7xl px-4 py-14 sm:px-6">
      <p className="text-sm font-medium tracking-wide text-muted-foreground uppercase">Ready to Drive</p>
      <h1 className="font-display mt-2 text-4xl font-bold md:text-5xl">Live Inventory</h1>
      <p className="mt-4 max-w-xl text-muted-foreground">
        {INVENTORY.length} vehicles available. White-glove delivery in as little as 3 days.
      </p>

      {/* card grid (mobile-first feel of the original) */}
      <div className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {INVENTORY.map((u) => (
          <div key={u.sku} className="flex items-center justify-between gap-4 rounded-xl border p-5">
            <div>
              <p className="font-display font-semibold">{u.vehicle}</p>
              <p className="mt-1 text-sm text-muted-foreground">{usd(u.price)} · {u.color}</p>
              <p className="mt-2 font-mono text-xs text-muted-foreground">{u.sku}</p>
            </div>
            <div className="flex flex-col items-end gap-3">
              {badge(u.availability)}
              <Link href="/reserve"><Button size="sm" variant="outline">Reserve</Button></Link>
            </div>
          </div>
        ))}
      </div>

      {/* table (desktop) */}
      <div className="mt-12 hidden overflow-hidden rounded-xl border lg:block">
        <table className="w-full text-sm">
          <thead className="bg-surface text-left text-xs tracking-wide text-muted-foreground uppercase">
            <tr>
              <th className="px-5 py-3.5 font-medium">Model</th>
              <th className="px-5 py-3.5 font-medium">SKU</th>
              <th className="px-5 py-3.5 font-medium">Color</th>
              <th className="px-5 py-3.5 font-medium">Availability</th>
              <th className="px-5 py-3.5 font-medium">Price</th>
              <th className="px-5 py-3.5 font-medium"></th>
            </tr>
          </thead>
          <tbody className="divide-y">
            {INVENTORY.map((u) => (
              <tr key={u.sku}>
                <td className="px-5 py-3.5 font-medium">{u.vehicle}</td>
                <td className="px-5 py-3.5 font-mono text-xs text-muted-foreground">{u.sku}</td>
                <td className="px-5 py-3.5 text-muted-foreground">{u.color}</td>
                <td className="px-5 py-3.5">{badge(u.availability)}</td>
                <td className="px-5 py-3.5 font-medium">{usd(u.price)}</td>
                <td className="px-5 py-3.5 text-right">
                  <Link href="/reserve"><Button size="sm" variant="ghost">Reserve</Button></Link>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
