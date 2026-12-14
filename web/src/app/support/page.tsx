"use client";
import * as React from "react";
import { SiteHeader } from "@/components/site-header";
import { SiteFooter } from "@/components/site-footer";

const TOPICS = [
  { icon: "truck", title: "Delivery", desc: "Track and schedule your white-glove delivery." },
  { icon: "wrench", title: "Service", desc: "Mobile service, warranty and mainstream repairs." },
  { icon: "credit-card", title: "Financing", desc: "Leasing, loans and lifetime residual guidance." },
  { icon: "shield", title: "Warranty", desc: "Coverage details and extended plans." },
  { icon: "mail", title: "Email Concierge", desc: "concierge@teslaelevate.com — 24h response." },
  { icon: "life-buoy", title: "Roadside", desc: "24/7 roadside assistance for every owner." },
];

const ICON_SVGS: Record<string, React.ReactNode> = {
  truck: <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="lucide lucide-truck h-5 w-5"><path d="M14 18V6a2 2 0 0 0-2-2H4a2 2 0 0 0-2 2v11a1 1 0 0 0 1 1h2" /><path d="M15 18H9" /><path d="M19 18h2a1 1 0 0 0 1-1v-3.65a1 1 0 0 0-.22-.624l-3.48-4.35A1 1 0 0 0 17.52 8H14" /><circle cx="17" cy="18" r="2" /><circle cx="7" cy="18" r="2" /></svg>,
  wrench: <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="lucide lucide-wrench h-5 w-5"><path d="M14.7 6.3a1 1 0 0 0 0 1.4l1.6 1.6a1 1 0 0 0 1.4 0l3.77-3.77a6 6 0 0 1-7.94 7.94l-6.91 6.91a2.12 2.12 0 0 1-3-3l6.91-6.91a6 6 0 0 1 7.94-7.94l-3.76 3.76z" /></svg>,
  "credit-card": <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="lucide lucide-credit-card h-5 w-5"><rect width="20" height="14" x="2" y="5" rx="2" /><line x1="2" x2="22" y1="10" y2="10" /></svg>,
  shield: <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="lucide lucide-shield h-5 w-5"><path d="M20 13c0 5-3.5 7.5-7.66 8.95a1 1 0 0 1-.67-.01C7.5 20.5 4 18 4 13V6a1 1 0 0 1 1-1c2 0 4.5-1.2 6.24-2.72a1.17 1.17 0 0 1 1.52 0C14.51 3.81 17 5 19 5a1 1 0 0 1 1 1z" /></svg>,
  mail: <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="lucide lucide-mail h-5 w-5"><rect width="20" height="16" x="2" y="4" rx="2" /><path d="m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7" /></svg>,
  "life-buoy": <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="lucide lucide-life-buoy h-5 w-5"><circle cx="12" cy="12" r="10" /><path d="M4.93 4.93l4.24 4.24" /><path d="M14.83 9.17l4.24-4.24" /><path d="M14.83 14.83l4.24 4.24" /><path d="M9.17 14.83l-4.24 4.24" /><circle cx="12" cy="12" r="4" /></svg>,
};

export default function SupportPage() {
  return (
    <div className="min-h-screen bg-background text-foreground">
      <SiteHeader />

      <div className="pt-32 pb-24">
        <div className="mx-auto max-w-6xl px-4 sm:px-6">
          <div className="mb-14 max-w-3xl animate-fade-up">
            <div className="text-xs font-semibold uppercase tracking-[0.3em] text-[color:var(--tesla-red)]">Support</div>
            <h1 className="mt-3 text-4xl font-semibold tracking-tight sm:text-5xl md:text-6xl">How can we help?</h1>
            <p className="mt-4 text-lg text-muted-foreground">Lifetime concierge support. Pick a topic or ask us directly.</p>
          </div>

          {/* Topic cards */}
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {TOPICS.map((t, i) => (
              <div key={t.title} className="group rounded-2xl border border-black/10 bg-white shadow-[0_2px_10px_-4px_rgba(0,0,0,0.08)] p-6 transition hover:border-black/20 hover:shadow-[0_12px_30px_-12px_rgba(0,0,0,0.15)]" style={{ animation: `fade-up 0.7s ${i * 80}ms both` }}>
                <div className="mb-4 inline-flex h-11 w-11 items-center justify-center rounded-xl bg-black/[0.05] text-foreground transition group-hover:bg-[color:var(--tesla-red)]/10 group-hover:text-[color:var(--tesla-red)]">
                  {ICON_SVGS[t.icon]}
                </div>
                <h3 className="font-semibold">{t.title}</h3>
                <p className="mt-1 text-sm text-muted-foreground">{t.desc}</p>
              </div>
            ))}
          </div>

          {/* Common questions */}
          <div className="mt-16">
            <h2 className="text-2xl font-semibold tracking-tight">Common questions</h2>
            <div className="mt-6 space-y-3">
              {[
                { q: "How long does delivery take?", a: "White-glove delivery in as little as 3 days for in-stock vehicles. Custom orders typically 2–4 weeks." },
                { q: "Can I schedule a test drive?", a: "Yes — book online, by phone, or through your concierge. Test drives available at all 4 showrooms." },
                { q: "What warranty is included?", a: "Every vehicle includes the manufacturer warranty plus our 2-year Elevate care plan." },
                { q: "Do you offer financing?", a: "Leasing, loans, and lifetime residual guidance through our finance concierge." },
              ].map((item, i) => (
                <details key={i} className="group rounded-2xl border border-black/10 bg-white shadow-[0_2px_10px_-4px_rgba(0,0,0,0.08)]">
                  <summary className="flex cursor-pointer items-center justify-between p-5 font-medium list-none [&::-webkit-details-marker]:hidden">
                    {item.q}
                    <span className="text-muted-foreground transition group-open:rotate-45">+</span>
                  </summary>
                  <div className="px-5 pb-5 text-sm text-muted-foreground">{item.a}</div>
                </details>
              ))}
            </div>
          </div>
        </div>
      </div>

      <SiteFooter />
    </div>
  );
}
