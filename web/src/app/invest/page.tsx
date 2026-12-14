"use client";
import * as React from "react";
import { SiteHeader } from "@/components/site-header";
import { SiteFooter } from "@/components/site-footer";

const RANGES = ["1D", "1W", "1M", "3M", "1Y"];

export default function InvestPage() {
  const [range, setRange] = React.useState("1M");

  return (
    <div className="min-h-screen bg-background text-foreground">
      <SiteHeader />

      {/* Black hero */}
      <section className="relative bg-black pt-32 pb-16 sm:pt-40 sm:pb-20">
        <div className="mx-auto max-w-6xl px-4 sm:px-6">
          <div className="max-w-3xl animate-fade-up">
            <div className="text-xs font-semibold uppercase tracking-[0.3em] text-white/50">Simulation</div>
            <h1 className="mt-3 text-4xl font-semibold tracking-tight text-white sm:text-5xl md:text-6xl">Invest in Tesla</h1>
            <p className="mt-4 text-lg text-white/70">Track Tesla stock and build your simulated TSLA portfolio. No real money — just the experience.</p>
          </div>

          {/* Price card */}
          <div className="mt-10">
            <div className="rounded-3xl border border-white/15 bg-white/[0.06] p-6 backdrop-blur-xl sm:p-8">
              <div className="flex flex-wrap items-center gap-3">
                <span className="text-sm font-semibold uppercase tracking-[0.25em] text-white/70">Tesla, Inc. · TSLA</span>
                <span className="rounded-full px-3 py-1 text-[11px] font-semibold uppercase tracking-wider bg-white/10 text-white/70">Market Closed</span>
              </div>
              <div className="mt-5 flex flex-wrap items-end gap-x-5 gap-y-2">
                <div className="text-5xl font-semibold tracking-tight text-white tabular-nums sm:text-6xl md:text-7xl">$0.00</div>
              </div>
              <p className="mt-5 text-xs text-white/50">Market data temporarily unavailable — figures shown are for demonstration.</p>
            </div>
          </div>
        </div>
      </section>

      {/* White content */}
      <section className="bg-white py-14 sm:py-20">
        <div className="mx-auto max-w-6xl space-y-8 px-4 sm:px-6">
          {/* Price history */}
          <section className="rounded-3xl border border-black/10 bg-white p-4 shadow-[0_2px_10px_-4px_rgba(0,0,0,0.08)] sm:p-6">
            <div className="mb-4 flex flex-wrap items-center justify-between gap-3">
              <div>
                <h2 className="text-lg font-semibold tracking-tight">TSLA price history</h2>
                <p className="text-xs text-muted-foreground">Demo data — not live</p>
              </div>
              <div className="flex flex-wrap gap-1 rounded-full bg-black/[0.04] p-1">
                {RANGES.map((r) => (
                  <button key={r} aria-pressed={range === r} onClick={() => setRange(r)}
                    className={`rounded-full px-3 py-1.5 text-xs font-semibold transition ${range === r ? "bg-black text-white" : "text-muted-foreground hover:text-foreground"}`}>
                    {r}
                  </button>
                ))}
              </div>
            </div>
            <div className="rounded-2xl bg-black/[0.03] p-6 text-center">
              <p className="text-sm text-muted-foreground">Price chart placeholder — demo data for the {range} range.</p>
            </div>
          </section>

          {/* Buy/Sell form */}
          <section className="rounded-3xl border border-black/10 bg-white p-5 shadow-[0_2px_10px_-4px_rgba(0,0,0,0.08)] sm:p-8">
            <h2 className="text-2xl font-semibold tracking-tight sm:text-3xl">Buy &amp; Sell TSLA</h2>
            <p className="mt-2 text-sm text-muted-foreground">Enter a USD amount or a share count to record a simulated trade.</p>
            <div className="mt-6 grid grid-cols-2 gap-3">
              <button className="rounded-2xl border border-emerald-500/30 bg-emerald-50 px-4 py-3.5 text-sm font-bold uppercase tracking-wider text-emerald-700 transition">
                Buy TSLA
              </button>
              <button className="rounded-2xl border border-black/10 bg-white px-4 py-3.5 text-sm font-bold uppercase tracking-wider text-muted-foreground transition hover:border-black/20">
                Sell TSLA
              </button>
            </div>
            <div className="mt-6 grid gap-4 sm:grid-cols-2">
              <div>
                <label className="mb-1.5 block text-xs uppercase tracking-widest text-muted-foreground">USD Amount</label>
                <input type="number" placeholder="1000" className="w-full rounded-xl border border-black/10 bg-white px-4 py-3 text-sm outline-none focus:border-black/30" />
              </div>
              <div>
                <label className="mb-1.5 block text-xs uppercase tracking-widest text-muted-foreground">Share Count</label>
                <input type="number" placeholder="10" className="w-full rounded-xl border border-black/10 bg-white px-4 py-3 text-sm outline-none focus:border-black/30" />
              </div>
            </div>
            <button className="mt-6 inline-flex min-h-12 items-center rounded-full bg-black px-8 text-sm font-bold uppercase tracking-wider text-white transition hover:bg-black/85">
              Place Order
            </button>
          </section>
        </div>
      </section>

      <SiteFooter />
    </div>
  );
}
