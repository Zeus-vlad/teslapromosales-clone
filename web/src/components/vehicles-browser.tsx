"use client";
import Link from "next/link";
import * as React from "react";
import Image from "next/image";
import { VEHICLES, asset, type Vehicle } from "@/lib/data";

const CATEGORIES = [
  { value: "all", label: "All categories" },
  { value: "Sedan", label: "Sedan" },
  { value: "Suv", label: "SUV" },
  { value: "Truck", label: "Truck" },
] as const;

const PRICES = [
  { value: "all", label: "Any price" },
  { value: "under50", label: "Under $50k" },
  { value: "50to85", label: "$50k – $85k" },
  { value: "over85", label: "$85k+" },
] as const;

export function VehiclesBrowser() {
  const [search, setSearch] = React.useState("");
  const [category, setCategory] = React.useState("all");
  const [price, setPrice] = React.useState("all");
  const [availableOnly, setAvailableOnly] = React.useState(false);
  const [featured, setFeatured] = React.useState(false);

  const list = React.useMemo(() => {
    let out = VEHICLES;
    if (search) out = out.filter((v) => v.name.toLowerCase().includes(search.toLowerCase()));
    if (category !== "all") out = out.filter((v) => v.category === category);
    if (price === "under50") out = out.filter((v) => v.price < 50000);
    else if (price === "50to85") out = out.filter((v) => v.price >= 50000 && v.price <= 85000);
    else if (price === "over85") out = out.filter((v) => v.price > 85000);
    if (availableOnly) out = out.filter((v) => v.features?.length);
    if (featured) out = out.filter((v) => ["model-3", "model-yl"].includes(v.slug));
    return out;
  }, [search, category, price, availableOnly, featured]);

  return (
    <div className="pt-32 pb-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6">
        {/* Header */}
        <div className="mb-12 max-w-3xl animate-fade-up">
          <div className="text-xs font-semibold uppercase tracking-[0.3em] text-[#666]">The Full Lineup</div>
          <h1 className="mt-3 text-4xl font-semibold tracking-tight text-[#111] sm:text-5xl md:text-6xl">Our Vehicles</h1>
          <p className="mt-4 text-lg text-[#555]">Every model in one place, priced live from our inventory.</p>
        </div>

        {/* Filters */}
        <div className="mb-10 flex flex-col gap-4 rounded-3xl border border-black/10 bg-white p-5 shadow-[0_2px_10px_-4px_rgba(0,0,0,0.08)] md:flex-row md:items-center md:flex-wrap">
          {/* Search */}
          <div className="relative w-full md:max-w-xs">
            <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="lucide lucide-search absolute left-4 top-1/2 h-4 w-4 -translate-y-1/2 text-[#666]">
              <circle cx="11" cy="11" r="8" /><path d="m21 21-4.3-4.3" />
            </svg>
            <input
              type="text"
              placeholder="Search models…"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              className="w-full rounded-full border border-black/10 bg-white py-2.5 pl-11 pr-4 text-sm text-[#111] outline-none focus:border-black/30"
            />
          </div>

          {/* Category */}
          <select value={category} onChange={(e) => setCategory(e.target.value)} className="w-full rounded-full border border-black/10 bg-white px-4 py-2.5 text-sm text-[#111] outline-none focus:border-black/30 md:w-auto">
            {CATEGORIES.map((c) => <option key={c.value} value={c.value}>{c.label}</option>)}
          </select>

          {/* Price */}
          <select value={price} onChange={(e) => setPrice(e.target.value)} className="w-full rounded-full border border-black/10 bg-white px-4 py-2.5 text-sm text-[#111] outline-none focus:border-black/30 md:w-auto">
            {PRICES.map((p) => <option key={p.value} value={p.value}>{p.label}</option>)}
          </select>

          {/* Toggles */}
          <button
            onClick={() => setAvailableOnly(!availableOnly)}
            className={`rounded-full border px-4 py-2.5 text-xs font-semibold uppercase tracking-widest transition ${availableOnly ? "border-black bg-black text-white" : "border-black/15 bg-white text-[#111] hover:border-black/30"}`}
          >
            Available only
          </button>
          <button
            onClick={() => setFeatured(!featured)}
            className={`rounded-full border px-4 py-2.5 text-xs font-semibold uppercase tracking-widest transition ${featured ? "border-black bg-black text-white" : "border-black/15 bg-white text-[#111] hover:border-black/30"}`}
          >
            Featured
          </button>

          <div className="text-xs uppercase tracking-widest text-[#666] md:ml-auto">
            {list.length} vehicles
          </div>
        </div>

        {/* Grid */}
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {list.map((v, i) => (
            <VehicleCardFull key={v.slug} vehicle={v} index={i} />
          ))}
        </div>
      </div>
    </div>
  );
}

function VehicleCardFull({ vehicle: v, index }: { vehicle: Vehicle; index: number }) {
  return (
    <article
      className="group relative flex flex-col overflow-hidden rounded-3xl bg-white border border-black/5 shadow-[0_2px_10px_-4px_rgba(0,0,0,0.08)] transition-all duration-500 hover:shadow-[0_20px_50px_-20px_rgba(0,0,0,0.25)] hover:border-black/10"
      style={{ animation: `fade-up 0.7s ${index * 120}ms both` }}
    >
      <div className="relative aspect-[16/10] overflow-hidden bg-[#f4f4f4]">
        <Image
          src={asset(v.image)}
          alt={`Tesla ${v.name}`}
          fill
          sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
          className="h-full w-full object-cover transition-transform duration-[1200ms] ease-out group-hover:scale-105"
        />
        <div className="absolute left-5 top-5 rounded-full bg-white/85 px-3 py-1 text-[10px] font-semibold uppercase tracking-widest text-black backdrop-blur">
          {v.tagline}
        </div>
      </div>

      <div className="flex flex-1 flex-col p-6">
        <div className="flex items-baseline justify-between gap-4">
          <h3 className="text-2xl font-semibold text-[#111]">{v.name}</h3>
          <div className="text-right">
            <div className="text-[10px] uppercase tracking-widest text-[#666]">From</div>
            <div className="text-lg font-semibold text-[#111] tabular-nums">${v.price.toLocaleString()}</div>
          </div>
        </div>

        <p className="mt-3 line-clamp-2 text-sm leading-relaxed text-[#555]">{v.tagline}</p>

        {/* Color dots */}
        <div className="mt-5 flex items-center gap-2">
          {v.colors.slice(0, 4).map((c, j) => (
            <span key={j} title={c.name} className="h-5 w-5 rounded-full border border-black/15" style={{ backgroundColor: c.swatch }} />
          ))}
          <span className="ml-1 text-[10px] uppercase tracking-widest text-[#666]">{v.colors.length} colors</span>
        </div>

        {/* Actions */}
        <div className="mt-6 flex flex-wrap gap-2">
          <Link href={`/vehicles/${v.slug}`} className="flex-1 min-w-[120px] rounded-full border border-black/15 bg-white px-4 py-2.5 text-center text-xs font-semibold uppercase tracking-widest text-[#111] transition hover:border-black/30">
            View Details
          </Link>
          <Link href={`/configure/${v.slug}`} className="flex-1 min-w-[120px] rounded-full bg-black px-4 py-2.5 text-center text-xs font-bold uppercase tracking-widest text-white transition hover:bg-black/85">
            Reserve
          </Link>
        </div>
      </div>
    </article>
  );
}
