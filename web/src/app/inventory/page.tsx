"use client";
import Image from "next/image";
import { SiteHeader } from "@/components/site-header";
import { SiteFooter } from "@/components/site-footer";
import { INVENTORY, VEHICLES, asset } from "@/lib/data";

const STATUS_STYLES: Record<string, string> = {
  "In stock": "bg-emerald-50 text-emerald-700 border-emerald-200",
  "3 days": "bg-amber-50 text-amber-700 border-amber-200",
  "7 days": "bg-blue-50 text-blue-700 border-blue-200",
};

export default function InventoryPage() {
  return (
    <div className="min-h-screen bg-background text-foreground">
      <SiteHeader />

      <div className="pt-32 pb-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6">
          {/* Header */}
          <div className="mb-14 max-w-3xl animate-fade-up">
            <div className="text-xs font-semibold uppercase tracking-[0.3em] text-[#666]">Ready to Drive</div>
            <h1 className="mt-3 text-4xl font-semibold tracking-tight sm:text-5xl md:text-6xl">Live Inventory</h1>
            <p className="mt-4 text-lg text-muted-foreground">
              {INVENTORY.length} vehicles available. White-glove delivery in as little as 3 days.
            </p>
          </div>

          {/* Mobile list */}
          <div className="grid grid-cols-[minmax(0,1fr)] gap-3 md:hidden">
            {INVENTORY.map((unit) => {
              const vehicle = VEHICLES.find((v) => v.slug === unit.vehicle);
              return (
                <div key={unit.sku} className="flex items-center gap-3 rounded-2xl border border-black/10 bg-white p-3 shadow-[0_2px_10px_-4px_rgba(0,0,0,0.08)]">
                  {vehicle && (
                    <div className="relative h-16 w-20 shrink-0 overflow-hidden rounded-lg">
                      <Image src={asset(vehicle.image)} alt={vehicle.name} fill className="object-cover" />
                    </div>
                  )}
                  <div className="min-w-0 flex-1">
                    <div className="truncate font-semibold">{vehicle?.name ?? unit.vehicle}</div>
                    <div className="truncate text-xs text-muted-foreground tabular-nums">
                      ${unit.price.toLocaleString()} · {unit.color}
                    </div>
                    <div className="mt-1.5 flex flex-wrap items-center gap-2">
                      <span className={`inline-flex items-center gap-1.5 rounded-full px-2.5 py-1 text-[10px] font-semibold uppercase tracking-widest border ${STATUS_STYLES[unit.availability] ?? "bg-gray-50 text-gray-700 border-gray-200"}`}>
                        <span className="h-1.5 w-1.5 rounded-full bg-current" />
                        {unit.availability}
                      </span>
                      <span className="font-mono text-[10px] text-muted-foreground">{unit.sku}</span>
                    </div>
                  </div>
                  <a href={`/configure/${unit.vehicle}`} className="shrink-0 rounded-full bg-black px-3 py-2 text-[10px] font-semibold uppercase tracking-wider text-white transition hover:bg-black/85">
                    Reserve
                  </a>
                </div>
              );
            })}
          </div>

          {/* Desktop table */}
          <div className="hidden md:block overflow-hidden rounded-3xl border border-black/10 bg-white shadow-[0_2px_10px_-4px_rgba(0,0,0,0.08)]">
            <table className="w-full text-sm">
              <thead>
                <tr className="border-b border-black/8 bg-[#fafafa]">
                  <th className="px-6 py-4 text-left text-[10px] font-semibold uppercase tracking-widest text-[#666]">Vehicle</th>
                  <th className="px-6 py-4 text-left text-[10px] font-semibold uppercase tracking-widest text-[#666]">Color</th>
                  <th className="px-6 py-4 text-left text-[10px] font-semibold uppercase tracking-widest text-[#666]">SKU</th>
                  <th className="px-6 py-4 text-left text-[10px] font-semibold uppercase tracking-widest text-[#666]">Price</th>
                  <th className="px-6 py-4 text-left text-[10px] font-semibold uppercase tracking-widest text-[#666]">Availability</th>
                  <th className="px-6 py-4 text-right text-[10px] font-semibold uppercase tracking-widest text-[#666]">Action</th>
                </tr>
              </thead>
              <tbody>
                {INVENTORY.map((unit) => {
                  const vehicle = VEHICLES.find((v) => v.slug === unit.vehicle);
                  return (
                    <tr key={unit.sku} className="border-b border-black/5 transition hover:bg-[#fafafa] last:border-0">
                      <td className="px-6 py-4">
                        <div className="flex items-center gap-3">
                          {vehicle && (
                            <div className="relative h-12 w-16 shrink-0 overflow-hidden rounded-lg">
                              <Image src={asset(vehicle.image)} alt={vehicle.name} fill className="object-cover" />
                            </div>
                          )}
                          <span className="font-semibold text-[#111]">{vehicle?.name ?? unit.vehicle}</span>
                        </div>
                      </td>
                      <td className="px-6 py-4 text-[#555]">{unit.color}</td>
                      <td className="px-6 py-4 font-mono text-xs text-[#666]">{unit.sku}</td>
                      <td className="px-6 py-4 font-semibold text-[#111] tabular-nums">${unit.price.toLocaleString()}</td>
                      <td className="px-6 py-4">
                        <span className={`inline-flex items-center gap-1.5 rounded-full px-2.5 py-1 text-[10px] font-semibold uppercase tracking-widest border ${STATUS_STYLES[unit.availability] ?? "bg-gray-50 text-gray-700 border-gray-200"}`}>
                          <span className="h-1.5 w-1.5 rounded-full bg-current" />
                          {unit.availability}
                        </span>
                      </td>
                      <td className="px-6 py-4 text-right">
                        <a href={`/configure/${unit.vehicle}`} className="inline-flex rounded-full bg-black px-4 py-2 text-[10px] font-semibold uppercase tracking-wider text-white transition hover:bg-black/85">
                          Reserve
                        </a>
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        </div>
      </div>

      <SiteFooter />
    </div>
  );
}
