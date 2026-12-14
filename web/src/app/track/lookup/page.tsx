"use client";
import * as React from "react";
import { useRouter } from "next/navigation";
import { SiteHeader } from "@/components/site-header";
import { SiteFooter } from "@/components/site-footer";

export default function TrackLookupPage() {
  const [query, setQuery] = React.useState("");
  const router = useRouter();

  const submit = (e: React.FormEvent) => {
    e.preventDefault();
    if (query.trim()) router.push(`/track/${encodeURIComponent(query.trim())}`);
  };

  return (
    <div className="min-h-screen bg-background text-foreground">
      <SiteHeader />

      <div className="pt-32 pb-24">
        <div className="mx-auto max-w-4xl px-4 sm:px-6">
          <div className="mb-10 animate-fade-up">
            <div className="text-xs font-semibold uppercase tracking-[0.3em] text-[color:var(--tesla-red)]">Order tracking</div>
            <h1 className="mt-3 text-4xl font-semibold tracking-tight sm:text-5xl">Where&apos;s my Tesla?</h1>
          </div>

          {/* Search form */}
          <form onSubmit={submit} className="mb-8 flex gap-3">
            <div className="relative flex-1">
              <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="lucide lucide-search absolute left-4 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground">
                <circle cx="11" cy="11" r="8" /><path d="m21 21-4.3-4.3" />
              </svg>
              <input type="text" placeholder="Enter your reservation number (e.g. TES-1001)" value={query} onChange={(e) => setQuery(e.target.value)}
                className="w-full rounded-xl border border-black/10 bg-white py-3 pl-11 pr-4 text-sm outline-none focus:border-[color:var(--tesla-red)]" />
            </div>
            <button type="submit" className="btn-primary-red">Lookup</button>
          </form>

          {/* Placeholder */}
          <div className="grid place-items-center rounded-3xl border border-black/10 bg-white shadow-[0_2px_10px_-4px_rgba(0,0,0,0.08)] py-20">
            <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="h-10 w-10 text-muted-foreground/30">
              <circle cx="11" cy="11" r="8" /><path d="m21 21-4.3-4.3" />
            </svg>
            <p className="mt-4 text-sm text-muted-foreground">Enter a reservation number above to track your order.</p>
          </div>
        </div>
      </div>

      <SiteFooter />
    </div>
  );
}
