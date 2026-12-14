"use client";
import * as React from "react";
import Image from "next/image";
import { usePathname } from "next/navigation";
import { SiteHeader } from "@/components/site-header";
import { SiteFooter } from "@/components/site-footer";
import { VEHICLES, asset } from "@/lib/data";

export function generateStaticParams() {
  return ["model-3", "model-y", "model-yl", "cybertruck"].map((slug) => ({ slug }));
}

export default function VehicleDetailPage() {
  const path = usePathname();
  const slug = path.split("/").filter(Boolean).pop() ?? "model-3";
  const v = VEHICLES.find((x) => x.slug === slug) ?? VEHICLES[0];

  const [activePhoto, setActivePhoto] = React.useState(0);
  const photos = [v.image, ...[v.image, v.image, v.image, v.image, v.image, v.image]];

  return (
    <div className="min-h-screen bg-background text-foreground">
      <SiteHeader />

      <div className="w-full overflow-x-hidden pt-24 pb-16 sm:pt-32 sm:pb-24">
        <div className="mx-auto w-full max-w-7xl px-4 sm:px-6">
          {/* Back link */}
          <a href="/vehicles" className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-widest text-[#666] hover:text-[#111]">
            <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="h-3.5 w-3.5"><path d="m12 19-7-7 7-7" /><path d="M19 12H5" /></svg>
            All Vehicles
          </a>

          {/* Main grid */}
          <div className="mt-6 grid gap-8 sm:mt-8 lg:grid-cols-[1.15fr_1fr] lg:gap-12">
            {/* Left: image gallery */}
            <div className="min-w-0">
              <div className="relative mx-auto aspect-[4/3] max-h-[380px] w-full overflow-hidden rounded-2xl border border-black/5">
                <Image src={asset(photos[activePhoto])} alt={`Tesla ${v.name}`} fill className="h-full w-full object-cover object-center" />
              </div>
              {/* Thumbnail strip */}
              <div className="mt-3 flex w-full snap-x gap-2 overflow-x-auto pb-2 sm:mt-4 sm:gap-3">
                {photos.map((p, i) => (
                  <button key={i} aria-label={`Photo ${i + 1}`} onClick={() => setActivePhoto(i)}
                    className={`h-14 w-20 shrink-0 snap-start overflow-hidden rounded-lg border-2 transition sm:h-20 sm:w-28 sm:rounded-xl ${activePhoto === i ? "border-black" : "border-transparent hover:border-black/20"}`}>
                    <Image src={asset(p)} alt="" width={112} height={80} className="h-full w-full object-cover" />
                  </button>
                ))}
              </div>
            </div>

            {/* Right: info */}
            <div className="min-w-0">
              <div className="text-xs font-semibold uppercase tracking-[0.3em] text-[#666]">{v.tagline}</div>
              <h1 className="mt-3 text-3xl font-semibold tracking-tight text-[#111] sm:text-4xl md:text-5xl">{v.name}</h1>
              <div className="mt-1 text-sm text-[#666]">{v.name} · 2026</div>

              <div className="mt-6 text-3xl font-semibold tabular-nums text-[#111]">${v.price.toLocaleString()}</div>
              <div className="text-xs uppercase tracking-widest text-[#666]">Starting price</div>

              <p className="mt-6 leading-relaxed text-[#555]">{v.tagline}</p>

              {/* Availability badge */}
              <div className="mt-6 inline-flex items-center gap-2 rounded-full border border-black/10 px-4 py-2 text-xs font-semibold uppercase tracking-widest text-[#111]">
                <span className="h-2 w-2 rounded-full bg-emerald-600" />
                Available
              </div>

              {/* Specs grid */}
              <div className="mt-8 grid grid-cols-2 gap-4 sm:grid-cols-3">
                {[
                  { label: "Range", value: `${v.range} mi` },
                  { label: "0-60", value: v.zeroToSixty },
                  { label: "Top Speed", value: v.topSpeed },
                  { label: "Drive", value: v.drive },
                  { label: "Seating", value: String(v.seating) },
                  { label: "Charging", value: v.charging },
                ].map((s) => (
                  <div key={s.label} className="rounded-2xl border border-black/10 bg-white p-4">
                    <div className="text-[10px] uppercase tracking-widest text-[#666]">{s.label}</div>
                    <div className="mt-1 text-lg font-semibold text-[#111]">{s.value}</div>
                  </div>
                ))}
              </div>

              {/* Colors */}
              <div className="mt-8">
                <div className="mb-3 text-xs font-semibold uppercase tracking-widest text-[#666]">Exterior Colors</div>
                <div className="flex flex-wrap gap-3">
                  {v.colors.map((c, i) => (
                    <div key={i} className="group flex items-center gap-2 rounded-2xl border border-black/10 px-3 py-2">
                      <span className="h-6 w-6 rounded-full border border-black/15" style={{ backgroundColor: c.swatch }} />
                      <span className="text-sm">{c.name}</span>
                      {c.price && c.price > 0 && <span className="ml-1 text-xs text-[#666]">+${c.price.toLocaleString()}</span>}
                    </div>
                  ))}
                </div>
              </div>

              {/* CTA */}
              <div className="mt-8">
                <a href={`/configure/${v.slug}`} className="block w-full rounded-full bg-black px-6 py-4 text-center text-sm font-bold uppercase tracking-widest text-white transition hover:bg-black/85">
                  Reserve This Vehicle
                </a>
              </div>
            </div>
          </div>
        </div>
      </div>

      <SiteFooter />
    </div>
  );
}
