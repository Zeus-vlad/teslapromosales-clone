"use client";
import * as React from "react";
import Image from "next/image";
import { usePathname } from "next/navigation";
import { SiteHeader } from "@/components/site-header";
import { SiteFooter } from "@/components/site-footer";
import { VEHICLES, asset } from "@/lib/data";

const STEPS = ["Exterior", "Wheels", "Interior"];

export function generateStaticParams() {
  return ["model-3", "model-y", "model-yl", "cybertruck"].map((vehicleId) => ({ vehicleId }));
}

export default function ConfigurePage() {
  const path = usePathname();
  const slug = path.split("/").filter(Boolean).pop() ?? "model-3";
  const v = VEHICLES.find((x) => x.slug === slug) ?? VEHICLES[0];

  const [step, setStep] = React.useState(0);
  const [color, setColor] = React.useState(0);
  const [wheel, setWheel] = React.useState(0);
  const [interior, setInterior] = React.useState(0);
  const [accessories, setAccessories] = React.useState<string[]>([]);

  const total = v.price + (v.colors[color]?.price ?? 0) + (v.wheels?.[wheel]?.price ?? 0) + (v.interiors?.[interior]?.price ?? 0);
  const deposit = 250;

  const toggleAccessory = (id: string) => {
    setAccessories((prev) => prev.includes(id) ? prev.filter(x => x !== id) : [...prev, id]);
  };

  return (
    <div className="min-h-screen bg-background text-foreground">
      <SiteHeader />

      <div className="pt-28 pb-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6">
          {/* Header */}
          <div className="mb-8 flex flex-wrap items-end justify-between gap-6">
            <div className="min-w-0">
              <button onClick={() => setStep(0)} className="mb-3 inline-flex items-center gap-2 text-xs uppercase tracking-widest text-muted-foreground hover:text-foreground">
                <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="h-3.5 w-3.5"><path d="m12 19-7-7 7-7" /><path d="M19 12H5" /></svg>
                Back
              </button>
              <h1 className="text-3xl font-semibold tracking-tight sm:text-4xl md:text-5xl">Configure your {v.name}</h1>
            </div>

            {/* Step indicators */}
            <ul className="flex items-center gap-2">
              {STEPS.map((s, i) => (
                <li key={s} className={`flex items-center gap-1.5 rounded-full border px-2.5 py-1.5 sm:gap-2 sm:px-3 ${step === i ? "border-[color:var(--tesla-red)] text-[color:var(--tesla-red)]" : "border-black/10 text-muted-foreground"}`}>
                  <span className={`grid h-5 w-5 shrink-0 place-items-center rounded-full text-[10px] font-bold ${step === i ? "bg-[color:var(--tesla-red)] text-white" : "bg-black/[0.03]"}`}>{i + 1}</span>
                  <span className="text-xs font-semibold uppercase tracking-wider">{s}</span>
                </li>
              ))}
            </ul>
          </div>

          {/* Main grid */}
          <div className="grid gap-8 lg:grid-cols-[1.4fr_1fr]">
            {/* Left: preview + options */}
            <div className="space-y-6">
              {/* Preview */}
              <div className="relative flex aspect-[16/10] items-center justify-center overflow-hidden rounded-3xl border border-black/10 bg-white shadow-[0_2px_10px_-4px_rgba(0,0,0,0.08)]">
                <div className="absolute inset-x-16 bottom-8 h-52 rounded-full blur-3xl opacity-70 transition-all duration-700" style={{ backgroundColor: v.colors[color]?.swatch ?? "#ccc" }} />
                <Image src={asset(v.image)} alt={v.name} width={800} height={500} className="relative z-10 max-h-[85%] w-auto object-contain drop-shadow-2xl" />
                <div className="absolute right-6 top-6 rounded-full glass px-4 py-2 text-xs uppercase tracking-widest">
                  {v.colors[color]?.name}
                </div>
                <div className="absolute left-6 bottom-6 rounded-2xl glass px-4 py-3 text-xs">
                  <div className="text-muted-foreground uppercase tracking-widest">Est. Range</div>
                  <div className="mt-1 text-lg font-semibold">{v.range} mi</div>
                </div>
              </div>

              {/* Options */}
              <div className="space-y-8 rounded-3xl border border-black/10 bg-white shadow-[0_2px_10px_-4px_rgba(0,0,0,0.08)] p-6 sm:p-8">
                {/* Exterior */}
                <div>
                  <div className="mb-3 text-xs font-semibold uppercase tracking-widest text-muted-foreground">Exterior</div>
                  <div className="flex flex-wrap gap-3">
                    {v.colors.map((c, i) => (
                      <button key={i} aria-label={c.name} onClick={() => { setColor(i); setStep(0); }}
                        className={`group flex items-center gap-3 rounded-2xl border px-3 py-2 transition ${color === i ? "border-[color:var(--tesla-red)] bg-[color:var(--tesla-red)]/5" : "border-black/10 hover:border-black/20"}`}>
                        <span className="h-6 w-6 rounded-full border border-black/15" style={{ backgroundColor: c.swatch }} />
                        <span className="text-sm">{c.name}</span>
                        {c.price && c.price > 0 && <span className="ml-2 text-xs text-muted-foreground">+${c.price.toLocaleString()}</span>}
                      </button>
                    ))}
                  </div>
                </div>

                {/* Wheels */}
                {v.wheels && v.wheels.length > 0 && (
                  <div>
                    <div className="mb-3 text-xs font-semibold uppercase tracking-widest text-muted-foreground">Wheels</div>
                    <div className="flex flex-wrap gap-3">
                      {v.wheels.map((w, i) => (
                        <button key={i} onClick={() => { setWheel(i); setStep(1); }}
                          className={`group flex items-center gap-3 rounded-2xl border px-3 py-2 transition ${wheel === i ? "border-[color:var(--tesla-red)] bg-[color:var(--tesla-red)]/5" : "border-black/10 hover:border-black/20"}`}>
                          <span className="text-sm">{w.name}</span>
                          {w.price && w.price > 0 && <span className="ml-2 text-xs text-muted-foreground">+${w.price.toLocaleString()}</span>}
                          {(!w.price || w.price === 0) && <span className="ml-2 text-xs text-muted-foreground">Included</span>}
                        </button>
                      ))}
                    </div>
                  </div>
                )}

                {/* Interior */}
                {v.interiors && v.interiors.length > 0 && (
                  <div>
                    <div className="mb-3 text-xs font-semibold uppercase tracking-widest text-muted-foreground">Interior</div>
                    <div className="flex flex-wrap gap-3">
                      {v.interiors.map((int, i) => (
                        <button key={i} onClick={() => { setInterior(i); setStep(2); }}
                          className={`group flex items-center gap-3 rounded-2xl border px-3 py-2 transition ${interior === i ? "border-[color:var(--tesla-red)] bg-[color:var(--tesla-red)]/5" : "border-black/10 hover:border-black/20"}`}>
                          <span className="text-sm">{int.name}</span>
                          {int.price && int.price > 0 && <span className="ml-2 text-xs text-muted-foreground">+${int.price.toLocaleString()}</span>}
                        </button>
                      ))}
                    </div>
                  </div>
                )}

                {/* Accessories */}
                <div>
                  <div className="mb-3 text-xs font-semibold uppercase tracking-widest text-muted-foreground">Accessories</div>
                  <div className="grid gap-2 sm:grid-cols-2">
                    {[
                      { id: "fsd", name: "Full Self-Driving Capability", price: 12000 },
                      { id: "audio", name: "Premium Audio", price: 2200 },
                      { id: "hitch", name: "Tow Hitch", price: 1200 },
                      { id: "weather", name: "All-Weather Interior Kit", price: 350 },
                      { id: "wall", name: "Home Wall Connector", price: 550 },
                      { id: "ppf", name: "Paint Protection Film", price: 4800 },
                    ].map((a) => (
                      <button key={a.id} onClick={() => toggleAccessory(a.id)}
                        className={`flex items-center justify-between rounded-2xl border px-4 py-3 text-left transition ${accessories.includes(a.id) ? "border-[color:var(--tesla-red)] bg-[color:var(--tesla-red)]/5" : "border-black/10 hover:border-black/20"}`}>
                        <span className="text-sm font-medium">{a.name}</span>
                        <span className="text-xs text-muted-foreground">${a.price.toLocaleString()}</span>
                      </button>
                    ))}
                  </div>
                </div>
              </div>
            </div>

            {/* Right: order summary */}
            <div className="space-y-6">
              <div className="sticky top-28 rounded-3xl border border-black/10 bg-white shadow-[0_2px_10px_-4px_rgba(0,0,0,0.08)] p-6">
                <div className="mb-5 text-xs font-semibold uppercase tracking-widest text-muted-foreground">Order Summary</div>
                <div className="space-y-3 text-sm">
                  <div className="flex justify-between">
                    <span className="text-muted-foreground">{v.name}</span>
                    <span className="font-semibold tabular-nums">${v.price.toLocaleString()}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-muted-foreground">{v.colors[color]?.name}</span>
                    <span className="font-semibold tabular-nums">{v.colors[color]?.price ? `+$${v.colors[color].price.toLocaleString()}` : "Included"}</span>
                  </div>
                  {v.wheels?.[wheel] && (
                    <div className="flex justify-between">
                      <span className="text-muted-foreground">{v.wheels[wheel].name}</span>
                      <span className="font-semibold tabular-nums">{v.wheels[wheel].price ? `+$${v.wheels[wheel].price.toLocaleString()}` : "Included"}</span>
                    </div>
                  )}
                  {v.interiors?.[interior] && (
                    <div className="flex justify-between">
                      <span className="text-muted-foreground">{v.interiors[interior].name}</span>
                      <span className="font-semibold tabular-nums">{v.interiors[interior].price ? `+$${v.interiors[interior].price.toLocaleString()}` : "Included"}</span>
                    </div>
                  )}
                  {accessories.map((id) => {
                    const a = [{ id: "fsd", name: "FSD", price: 12000 }, { id: "audio", name: "Premium Audio", price: 2200 }, { id: "hitch", name: "Tow Hitch", price: 1200 }, { id: "weather", name: "Weather Kit", price: 350 }, { id: "wall", name: "Wall Connector", price: 550 }, { id: "ppf", name: "PPF", price: 4800 }].find(x => x.id === id);
                    return a ? (
                      <div key={id} className="flex justify-between">
                        <span className="text-muted-foreground">{a.name}</span>
                        <span className="font-semibold tabular-nums">+${a.price.toLocaleString()}</span>
                      </div>
                    ) : null;
                  })}
                </div>
                <div className="mt-5 border-t border-black/10 pt-5">
                  <div className="flex justify-between text-lg">
                    <span className="font-semibold">Total</span>
                    <span className="font-semibold tabular-nums">${total.toLocaleString()}</span>
                  </div>
                  <div className="mt-1 flex justify-between text-xs text-muted-foreground">
                    <span>Due today (refundable deposit)</span>
                    <span className="font-semibold tabular-nums">${deposit}</span>
                  </div>
                </div>
                <a href={`/reserve`} className="mt-6 block w-full rounded-full bg-black px-6 py-4 text-center text-sm font-bold uppercase tracking-widest text-white transition hover:bg-black/85">
                  Reserve — ${deposit} Due Today
                </a>
                <p className="mt-3 text-center text-xs text-muted-foreground">Fully refundable. No credit check required.</p>
              </div>
            </div>
          </div>
        </div>
      </div>

      <SiteFooter />
    </div>
  );
}
