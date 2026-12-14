"use client";
import Link from "next/link";
import * as React from "react";
import Image from "next/image";
import { VEHICLES, asset, type Vehicle } from "@/lib/data";

const ROWS: { label: string; get: (v: Vehicle) => string }[] = [
  { label: "Starting Price", get: (v) => `$${v.price.toLocaleString()}` },
  { label: "Drive", get: (v) => v.drive },
  { label: "Range", get: (v) => `${v.range} mi` },
  { label: "Seating", get: (v) => v.seating },
  { label: "Charging", get: (v) => v.charging },
  { label: "Top Speed", get: (v) => v.topSpeed },
  { label: "Acceleration", get: (v) => v.zeroToSixty },
  { label: "Horsepower", get: (v) => v.hp ?? "—" },
  { label: "Availability", get: () => "Available" },
];

export function CompareView() {
  const [a, setA] = React.useState("model-3");
  const [b, setB] = React.useState("model-yl");

  const va = VEHICLES.find((v) => v.slug === a) ?? VEHICLES[0];
  const vb = VEHICLES.find((v) => v.slug === b) ?? VEHICLES[1];

  const Selector = ({ value, onChange, label }: { value: string; onChange: (v: string) => void; label: string }) => (
    <div className="p-5 sm:p-8">
      <select
        aria-label={label}
        value={value}
        onChange={(e) => onChange(e.target.value)}
        className="mb-4 w-full rounded-xl border border-black/10 bg-white px-4 py-2 text-sm text-[#111] outline-none focus:border-black/30"
      >
        {VEHICLES.map((v) => (
          <option key={v.slug} value={v.slug}>{v.name}</option>
        ))}
      </select>
      <div className="relative aspect-[16/10] w-full overflow-hidden rounded-xl">
        <Image src={asset(va.image)} alt={va.name} fill className="object-cover" />
      </div>
      <h3 className="mt-4 text-2xl font-semibold">{va.name}</h3>
      <p className="text-sm text-muted-foreground">{va.tagline}</p>
    </div>
  );

  return (
    <div className="pt-32 pb-24">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <div className="mb-14 max-w-3xl animate-fade-up">
          <div className="text-xs font-semibold uppercase tracking-[0.3em] text-[#666]">Side by Side</div>
          <h1 className="mt-3 text-4xl font-semibold tracking-tight sm:text-5xl md:text-6xl">Compare.</h1>
          <p className="mt-4 text-lg text-muted-foreground">Pick two models. See the differences instantly.</p>
        </div>

        {/* Comparison table */}
        <div className="overflow-hidden rounded-3xl border border-black/10 bg-white shadow-[0_2px_10px_-4px_rgba(0,0,0,0.08)]">
          {/* Model selectors + images */}
          <div className="grid grid-cols-2">
            <div className="p-5 sm:p-8 border-r border-black/10">
              <select aria-label="Select model A" value={a} onChange={(e) => setA(e.target.value)}
                className="mb-4 w-full rounded-xl border border-black/10 bg-white px-4 py-2 text-sm text-[#111] outline-none focus:border-black/30">
                {VEHICLES.map((v) => <option key={v.slug} value={v.slug}>{v.name}</option>)}
              </select>
              <div className="relative aspect-[16/10] w-full overflow-hidden rounded-xl">
                <Image src={asset(va.image)} alt={va.name} fill className="object-cover" />
              </div>
              <h3 className="mt-4 text-2xl font-semibold">{va.name}</h3>
              <p className="text-sm text-muted-foreground">{va.tagline}</p>
            </div>
            <div className="p-5 sm:p-8">
              <select aria-label="Select model B" value={b} onChange={(e) => setB(e.target.value)}
                className="mb-4 w-full rounded-xl border border-black/10 bg-white px-4 py-2 text-sm text-[#111] outline-none focus:border-black/30">
                {VEHICLES.map((v) => <option key={v.slug} value={v.slug}>{v.name}</option>)}
              </select>
              <div className="relative aspect-[16/10] w-full overflow-hidden rounded-xl">
                <Image src={asset(vb.image)} alt={vb.name} fill className="object-cover" />
              </div>
              <h3 className="mt-4 text-2xl font-semibold">{vb.name}</h3>
              <p className="text-sm text-muted-foreground">{vb.tagline}</p>
            </div>
          </div>

          {/* Spec rows */}
          {ROWS.map((row, i) => (
            <div key={row.label} className={`grid grid-cols-[1fr_1fr_1fr] items-center px-5 py-4 text-sm sm:px-8 ${i % 2 === 1 ? "bg-black/[0.02]" : ""}`}>
              <div className="text-xs uppercase tracking-widest text-muted-foreground">{row.label}</div>
              <div className="font-semibold text-center">{row.get(va)}</div>
              <div className="font-semibold text-center">{row.get(vb)}</div>
            </div>
          ))}
        </div>

        {/* CTA */}
        <div className="mt-10 flex flex-wrap gap-3">
          <Link href={`/configure/${va.slug}`} className="btn-primary-red">Reserve {va.name}</Link>
          <Link href={`/configure/${vb.slug}`} className="btn-secondary-light">Reserve {vb.name}</Link>
        </div>
      </div>
    </div>
  );
}
