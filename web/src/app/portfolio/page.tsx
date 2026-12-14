"use client";
import * as React from "react";
import { SiteHeader } from "@/components/site-header";
import { SiteFooter } from "@/components/site-footer";

export default function PortfolioPage() {
  const [holdings, setHoldings] = React.useState<{ symbol: string; name: string; shares: number; avgPrice: number }[]>([]);

  React.useEffect(() => {
    const raw = localStorage.getItem("tde-portfolio");
    if (raw) setHoldings(JSON.parse(raw));
  }, []);

  return (
    <div className="min-h-screen bg-background text-foreground">
      <SiteHeader />

      <div className="overflow-x-hidden">
        {/* Black hero */}
        <section className="bg-black pt-28 pb-12 sm:pt-40 sm:pb-16">
          <div className="mx-auto max-w-6xl px-4 sm:px-6">
            <div className="text-[11px] font-semibold uppercase tracking-[0.3em] text-white/50">Your Portfolio</div>
            <h1 className="mt-3 text-3xl font-semibold tracking-tight text-white sm:text-5xl">Tesla Investment Dashboard</h1>
            <p className="mt-4 max-w-xl text-base text-white/70">Track your simulated Tesla holdings, performance and orders.</p>
          </div>
        </section>

        {/* White content */}
        <section className="bg-white py-8 sm:py-14">
          <div className="mx-auto max-w-6xl px-4 sm:px-6">
            {holdings.length === 0 ? (
              /* Empty state */
              <div className="rounded-2xl border border-dashed border-black/15 bg-black/[0.02] p-8 text-center sm:p-14">
                <h2 className="text-2xl font-semibold tracking-tight sm:text-3xl">Your portfolio is empty.</h2>
                <p className="mx-auto mt-3 max-w-md text-sm text-muted-foreground">Start investing in Tesla to build your simulated portfolio and track performance over time.</p>
                <a href="/invest" className="mt-7 inline-flex min-h-12 items-center rounded-full bg-black px-8 text-sm font-bold uppercase tracking-wider text-white transition hover:bg-black/85">
                  Start investing
                </a>
              </div>
            ) : (
              /* Holdings list */
              <div className="space-y-4">
                {holdings.map((h) => (
                  <section key={h.symbol} className="rounded-2xl border border-black/10 bg-white p-5 transition hover:border-black/20 sm:p-6">
                    <div className="grid grid-cols-[minmax(0,1fr)_auto] items-start gap-3">
                      <div className="min-w-0">
                        <div className="text-sm font-bold uppercase tracking-widest">{h.symbol}</div>
                        <div className="truncate text-xs text-muted-foreground">{h.name}</div>
                      </div>
                      <span className="shrink-0 rounded-full px-3 py-1 text-[10px] font-bold uppercase tracking-wider bg-black/[0.06] text-muted-foreground">
                        Unavailable
                      </span>
                    </div>
                    <p className="mt-4 rounded-xl bg-amber-500/10 px-3 py-2 text-sm font-semibold text-amber-800">
                      Market data temporarily unavailable
                    </p>
                    <div className="mt-4 flex justify-between text-sm">
                      <span className="text-muted-foreground">Shares</span>
                      <span className="font-semibold tabular-nums">{h.shares}</span>
                    </div>
                    <div className="flex justify-between text-sm">
                      <span className="text-muted-foreground">Avg. Price</span>
                      <span className="font-semibold tabular-nums">${h.avgPrice.toFixed(2)}</span>
                    </div>
                  </section>
                ))}
              </div>
            )}

            {/* Order history */}
            <section className="mt-8 rounded-3xl border border-black/10 bg-white p-5 shadow-[0_2px_10px_-4px_rgba(0,0,0,0.08)] sm:p-8">
              <h2 className="text-2xl font-semibold tracking-tight sm:text-3xl">Order history</h2>
              <p className="mt-2 text-sm text-muted-foreground">Your simulated TSLA trades.</p>
              <div className="mt-6 py-10 text-center text-sm text-muted-foreground">
                No orders yet. <a href="/invest" className="underline hover:text-foreground">Place your first order →</a>
              </div>
            </section>
          </div>
        </section>
      </div>

      <SiteFooter />
    </div>
  );
}
