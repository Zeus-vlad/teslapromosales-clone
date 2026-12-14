"use client";
import * as React from "react";
import { usePathname } from "next/navigation";
import { SiteHeader } from "@/components/site-header";
import { SiteFooter } from "@/components/site-footer";

const TIMELINE = [
  { label: "Reservation Received", desc: "Your reservation was received and queued for review." },
  { label: "Under Review", desc: "Our concierge team is verifying your details." },
  { label: "Payment Instructions Sent", desc: "Deposit instructions emailed to you." },
  { label: "Payment Pending", desc: "Deposit received, awaiting confirmation." },
  { label: "Payment Confirmed", desc: "Deposit confirmed. Your Tesla is being prepared." },
  { label: "Processing", desc: "Vehicle assigned, paperwork in progress." },
  { label: "Ready for Delivery", desc: "Your Tesla is ready. Delivery date being scheduled." },
  { label: "Delivered", desc: "Delivered. Welcome to the family." },
];

export function generateStaticParams() {
  return ["TES-1001", "TES-1002", "TES-1003", "TES-1004", "TES-1005"].map((number) => ({ number }));
}

export default function TrackDetailPage() {
  const path = usePathname();
  const number = decodeURIComponent(path.split("/").filter(Boolean).pop() ?? "TES-1001");

  // Demo: determine status from the number
  const statusIndex = Math.min(parseInt(number.replace(/\D/g, "").slice(-2) || "3", 10) % TIMELINE.length, TIMELINE.length - 1);
  const currentStatus = TIMELINE[statusIndex];

  return (
    <div className="min-h-screen bg-background text-foreground">
      <SiteHeader />

      <div className="pt-32 pb-24">
        <div className="mx-auto max-w-4xl px-4 sm:px-6">
          {/* Header */}
          <div className="mb-10 animate-fade-up">
            <a href="/track/lookup" className="mb-4 inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-widest text-muted-foreground hover:text-foreground">
              <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="h-3.5 w-3.5"><path d="m12 19-7-7 7-7" /><path d="M19 12H5" /></svg>
              Back to lookup
            </a>
            <div className="text-xs font-semibold uppercase tracking-[0.3em] text-[color:var(--tesla-red)]">Order tracking</div>
            <h1 className="mt-3 text-4xl font-semibold tracking-tight sm:text-5xl font-mono">{number}</h1>
            <div className="mt-2 inline-flex items-center gap-2 rounded-full bg-foreground px-3 py-2 text-[11px] font-bold uppercase tracking-wider text-background">
              <span className="h-3 w-3" />
              {currentStatus.label}
            </div>
          </div>

          {/* Timeline */}
          <div className="rounded-3xl border border-black/10 bg-white shadow-[0_2px_10px_-4px_rgba(0,0,0,0.08)] p-6 md:p-8">
            <div className="mb-5 text-xs font-semibold uppercase tracking-widest text-muted-foreground">Delivery Timeline</div>
            <div className="space-y-0">
              {TIMELINE.map((step, i) => {
                const done = i < statusIndex;
                const current = i === statusIndex;
                return (
                  <div key={step.label} className="relative flex gap-4 pb-8 last:pb-0">
                    {/* Line */}
                    {i < TIMELINE.length - 1 && (
                      <div className={`absolute left-[11px] top-6 h-full w-0.5 ${done ? "bg-[color:var(--tesla-red)]" : "bg-black/10"}`} />
                    )}
                    {/* Dot */}
                    <div className={`relative z-10 mt-1 grid h-6 w-6 shrink-0 place-items-center rounded-full border-2 ${done ? "border-[color:var(--tesla-red)] bg-[color:var(--tesla-red)]" : current ? "border-[color:var(--tesla-red)] bg-white" : "border-black/15 bg-white"}`}>
                      {done && <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" className="h-3 w-3 text-white"><path d="M20 6 9 17l-5-5" /></svg>}
                      {current && <span className="h-2.5 w-2.5 rounded-full bg-[color:var(--tesla-red)]" />}
                    </div>
                    {/* Content */}
                    <div className="min-w-0 pt-0.5">
                      <div className={`text-sm font-semibold ${done || current ? "text-foreground" : "text-muted-foreground"}`}>{step.label}</div>
                      <div className="mt-1 text-xs text-muted-foreground">{step.desc}</div>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>

          {/* Order details */}
          <div className="mt-6 grid gap-4 sm:grid-cols-2">
            <div className="rounded-2xl border border-black/10 bg-white p-5">
              <div className="mb-3 text-xs font-semibold uppercase tracking-widest text-muted-foreground">Reservation Details</div>
              <div className="grid gap-3 text-sm">
                <div className="flex justify-between"><span className="text-muted-foreground">Order ID</span><span className="font-mono font-semibold">{number}</span></div>
                <div className="flex justify-between"><span className="text-muted-foreground">Status</span><span className="font-semibold">{currentStatus.label}</span></div>
                <div className="flex justify-between"><span className="text-muted-foreground">Deposit</span><span className="font-semibold tabular-nums">$250</span></div>
              </div>
            </div>
            <div className="rounded-2xl border border-black/10 bg-white p-5">
              <div className="mb-3 text-xs font-semibold uppercase tracking-widest text-muted-foreground">Next Steps</div>
              <p className="text-sm text-muted-foreground">
                {statusIndex < TIMELINE.length - 1
                  ? `Moving to "${TIMELINE[statusIndex + 1].label}" — ${TIMELINE[statusIndex + 1].desc}`
                  : "Your Tesla has been delivered. Enjoy the drive!"}
              </p>
            </div>
          </div>
        </div>
      </div>

      <SiteFooter />
    </div>
  );
}
