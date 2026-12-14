"use client";
import * as React from "react";
import Image from "next/image";
import { SiteHeader } from "@/components/site-header";
import { SiteFooter } from "@/components/site-footer";
import { VEHICLES, asset } from "@/lib/data";

export default function ReservePage() {
  const [search, setSearch] = React.useState("");
  const list = VEHICLES.filter((v) => v.name.toLowerCase().includes(search.toLowerCase()));

  return (
    <div className="min-h-screen bg-background text-foreground">
      <SiteHeader />

      <div className="pt-32 pb-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6">
          <div className="mb-14 max-w-3xl animate-fade-up">
            <div className="text-xs font-semibold uppercase tracking-[0.3em] text-[#666]">Reserve</div>
            <h1 className="mt-3 text-4xl font-semibold tracking-tight sm:text-5xl md:text-6xl">Choose your Tesla.</h1>
            <p className="mt-4 text-lg text-muted-foreground">Configure exterior, wheels, interior and accessories. Reserve with a fully refundable deposit.</p>
          </div>

          {/* Search + track link */}
          <div className="mb-8 flex flex-wrap items-center justify-between gap-4">
            <div className="relative w-full max-w-sm">
              <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="lucide lucide-search absolute left-4 top-1/2 h-4 w-4 -translate-y-1/2 text-[#666]">
                <circle cx="11" cy="11" r="8" /><path d="m21 21-4.3-4.3" />
              </svg>
              <input type="text" placeholder="Search models…" value={search} onChange={(e) => setSearch(e.target.value)}
                className="w-full rounded-full border border-black/10 bg-white py-2.5 pl-11 pr-4 text-sm outline-none focus:border-black/30" />
            </div>
            <a href="/track/lookup" className="text-sm text-muted-foreground hover:text-foreground">
              Have a reservation? Track it →
            </a>
          </div>

          {/* Vehicle cards */}
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {list.map((v, i) => (
              <a key={v.slug} href={`/configure/${v.slug}`}
                className="group relative flex flex-col overflow-hidden rounded-3xl border border-black/10 bg-white shadow-[0_2px_10px_-4px_rgba(0,0,0,0.08)] transition-all duration-500 hover:shadow-[0_20px_50px_-20px_rgba(0,0,0,0.25)] hover:border-black/20"
                style={{ animation: `fade-up 0.7s ${i * 120}ms both` }}>
                <div className="aspect-[16/10] overflow-hidden bg-[#f4f4f4]">
                  <Image src={asset(v.image)} alt={v.name} width={640} height={400}
                    className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-105" />
                </div>
                <div className="flex flex-1 flex-col gap-4 p-6">
                  <div>
                    <h3 className="text-2xl font-semibold">{v.name}</h3>
                    <p className="text-sm text-muted-foreground">{v.tagline}</p>
                  </div>
                  <div className="mt-auto flex items-end justify-between">
                    <div>
                      <div className="text-xs uppercase tracking-widest text-muted-foreground">From</div>
                      <div className="text-xl font-semibold tabular-nums">${v.price.toLocaleString()}</div>
                    </div>
                    <span className="inline-flex items-center gap-2 rounded-full px-4 py-2 text-xs font-semibold uppercase tracking-wider bg-black text-white transition group-hover:bg-black/85">
                      Configure
                      <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="lucide lucide-arrow-right h-3.5 w-3.5"><path d="M5 12h14" /><path d="m12 5 7 7-7 7" /></svg>
                    </span>
                  </div>
                </div>
              </a>
            ))}
          </div>
        </div>
      </div>

      <SiteFooter />
    </div>
  );
}
