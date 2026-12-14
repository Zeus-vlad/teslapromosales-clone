"use client";
import * as React from "react";
import { VEHICLES } from "@/lib/data";
import { VehicleCard } from "@/components/vehicle-card";
import { Select } from "@/components/ui/select";

export function VehiclesBrowser() {
  const [cat, setCat] = React.useState("all");
  const [price, setPrice] = React.useState("any");
  const [featured, setFeatured] = React.useState(false);

  const list = VEHICLES.filter((v) => {
    if (cat !== "all" && v.category !== cat) return false;
    if (price === "u50" && v.price >= 50000) return false;
    if (price === "5085" && (v.price < 50000 || v.price > 85000)) return false;
    if (price === "o85" && v.price < 85000) return false;
    if (featured && !["model-3", "model-y", "model-yl", "cybertruck"].includes(v.slug)) return false;
    return true;
  });

  return (
    <div className="mx-auto max-w-7xl px-4 py-14 sm:px-6">
      <p className="text-sm font-medium tracking-wide text-muted-foreground uppercase">The Full Lineup</p>
      <h1 className="font-display mt-2 text-4xl font-bold md:text-5xl">Our Vehicles</h1>
      <p className="mt-4 max-w-xl text-muted-foreground">
        Every model in one place, priced live from our inventory. Configure and reserve in minutes.
      </p>

      <div className="mt-8 flex flex-wrap items-center gap-3">
        <Select value={cat} onChange={(e) => setCat(e.target.value)} className="w-44">
          <option value="all">All categories</option>
          <option value="Sedan">Sedan</option>
          <option value="Suv">SUV</option>
          <option value="Truck">Truck</option>
        </Select>
        <Select value={price} onChange={(e) => setPrice(e.target.value)} className="w-44">
          <option value="any">Any price</option>
          <option value="u50">Under $50k</option>
          <option value="5085">$50k – $85k</option>
          <option value="o85">$85k+</option>
        </Select>
        <button type="button" onClick={() => setFeatured(!featured)}
          className={`rounded-full border px-4 py-2 text-sm font-medium transition-colors ${featured ? "border-foreground bg-foreground text-background" : "hover:border-foreground/40"}`}>
          Featured
        </button>
        <span className="ml-auto text-sm text-muted-foreground">{list.length} vehicle{list.length !== 1 ? "s" : ""}</span>
      </div>

      <div className="mt-10 grid gap-6 md:grid-cols-2 xl:grid-cols-4">
        {list.map((v) => <VehicleCard key={v.slug} vehicle={v} />)}
      </div>
    </div>
  );
}
