"use client";
import Image from "next/image";
import { SiteHeader } from "@/components/site-header";
import { SiteFooter } from "@/components/site-footer";
import { VehicleCard } from "@/components/vehicle-card";
import { VEHICLES, asset } from "@/lib/data";

const WHY = [
  { icon: "zap", title: "Longest EV Range", body: "Up to 405 miles on a single charge — go further than any competitor." },
  { icon: "battery", title: "Supercharger Network", body: "50,000+ Superchargers worldwide. Add 200 miles in 15 minutes." },
  { icon: "cpu", title: "Autopilot AI", body: "Advanced driver assistance powered by full self-driving hardware." },
  { icon: "shield", title: "Safety First", body: "Five-star ratings in every category. Rigid body, low center of gravity." },
  { icon: "gauge", title: "Ludicrous Performance", body: "Instant torque. 0-60 in as little as 2.6 seconds." },
  { icon: "leaf", title: "Zero Emissions", body: "No tailpipes. No gas stations. Just the open road and the grid." },
];

const TESTIMONIALS = [
  { quote: "The delivery experience was unmatched. Tesla Drive Elevate treated me like royalty from reservation to keys.", name: "Marcus Chen", role: "Model S Owner" },
  { quote: "Buying an EV felt intimidating until I met their team. Now I'll never own another car brand.", name: "Sofia Alvarez", role: "Model Y Owner" },
  { quote: "Best-in-class showroom. The configurator preview sold me the moment I walked in.", name: "James Whitfield", role: "Cybertruck Reservation" },
];

const ICONS: Record<string, string> = {
  zap: "M4 14a1 1 0 0 1-.78-1.63l9.9-10.2a.5.5 0 0 1 .86.46l-1.92 6.02A1 1 0 0 0 13 10h7a1 1 0 0 1 .78 1.63l-9.9 10.2a.5.5 0 0 1-.86-.46l1.92-6.02A1 1 0 0 0 11 14z",
  battery: "M10 4h4M10 20h4M6 4h12a2 2 0 0 1 2 2v12a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2V6a2 2 0 0 1 2-2z",
  cpu: "M12 20v2M12 2v2M17 20v2M17 2v2M2 12h2M2 17h2M2 7h2M20 12h2M20 17h2M20 7h2M7 7h10v10H7z",
  shield: "M20 13c0 5-3.5 7.5-7.66 8.95a1 1 0 0 1-.67-.01C7.5 20.5 4 18 4 13V6a1 1 0 0 1 1-1c2 0 4.5-1.2 6.24-2.72a1.17 1.17 0 0 1 1.52 0C14.51 3.81 17 5 19 5a1 1 0 0 1 1 1z",
  gauge: "M12 14l4-4M3.34 19a10 10 0 1 1 17.32 0",
  leaf: "M11 20A7 7 0 0 1 9.8 6.9C15.5 4.9 17 3.5 19 2c1 2 2 4.5 2 8 0 5.5-4.78 10-10 10ZM2 21c0-3 1.85-5.36 5.08-6C9.5 14.52 12 13 13 12",
};

export default function HomePage() {
  return (
    <div className="min-h-screen bg-background text-foreground">
      <SiteHeader />

      {/* ===== HERO ===== */}
      <section className="relative min-h-[100svh] w-full overflow-hidden">
        <div className="absolute inset-0">
          <Image
            src={asset("/images/hero-VGtJftgy.jpg")}
            alt=""
            width={1920}
            height={1080}
            priority
            className="h-full w-full object-cover animate-slow-zoom"
          />
          <div className="absolute inset-0 bg-gradient-to-b from-black/60 via-black/30 to-background" />
          <div className="absolute inset-0 bg-gradient-to-r from-black/60 to-transparent" />
        </div>

        <div className="relative z-10 mx-auto flex min-h-[100svh] max-w-7xl flex-col justify-center px-6 pt-32 pb-24">
          <div className="max-w-2xl">
            <div className="mb-6 inline-flex items-center gap-2 rounded-full border border-white/20 bg-black/30 px-4 py-1.5 text-xs uppercase tracking-[0.25em] text-white/90 backdrop-blur animate-fade-in">
              <span
                className="h-2 w-2 rounded-full bg-[color:var(--tesla-red)]"
                style={{ animation: "shimmer 2s ease-in-out infinite" }}
              />
              New 2026 Lineup Available
            </div>
            <h1 className="animate-fade-up text-5xl font-semibold tracking-tight text-white sm:text-7xl md:text-8xl">
              Drive the <br />
              <span className="text-white">Future.</span>
            </h1>
            <p className="mt-6 max-w-xl text-lg text-white/80 animate-fade-up" style={{ animationDelay: "150ms" }}>
              Experience the world&apos;s most advanced electric vehicles — curated, delivered, and supported for a lifetime.
            </p>
            <div className="mt-10 flex flex-wrap gap-3 animate-fade-up" style={{ animationDelay: "300ms" }}>
              <a href="/vehicles" className="btn-primary-red">Explore Vehicles</a>
              <a href="/reserve" className="btn-ghost-light">Reserve Yours</a>
              <a href="/contact" className="btn-ghost-light">Book Test Drive</a>
            </div>
          </div>
        </div>

        {/* Scroll indicator */}
        <div className="absolute bottom-8 left-1/2 z-10 -translate-x-1/2 text-center text-xs uppercase tracking-[0.3em] text-white/60">
          <div>Scroll</div>
          <div className="mx-auto mt-2 h-8 w-px bg-white/40" />
        </div>
      </section>

      {/* ===== FEATURED VEHICLES ===== */}
      <section className="relative bg-white py-28">
        <div className="mx-auto max-w-7xl px-4 sm:px-6">
          <div className="mb-14 flex items-end justify-between gap-6">
            <div>
              <div className="text-xs font-semibold uppercase tracking-[0.3em] text-[#666]">The Lineup</div>
              <h2 className="mt-3 text-4xl font-semibold tracking-tight text-[#111] md:text-5xl">Featured vehicles.</h2>
            </div>
            <a href="/inventory" className="hidden text-sm uppercase tracking-widest text-[#666] hover:text-[#111] md:inline">
              View Inventory →
            </a>
          </div>
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {VEHICLES.map((v, i) => (
              <VehicleCard key={v.slug} vehicle={v} index={i} />
            ))}
          </div>
        </div>
      </section>

      {/* ===== BUILD PREVIEW ===== */}
      <section className="relative overflow-hidden bg-[#f7f7f7] py-28">
        <div className="mx-auto max-w-7xl px-4 sm:px-6">
          <div className="mb-14 text-center">
            <div className="text-xs font-semibold uppercase tracking-[0.3em] text-[#666]">Configurator</div>
            <h2 className="mt-3 text-4xl font-semibold tracking-tight text-[#111] md:text-5xl">Build yours in seconds.</h2>
            <p className="mt-4 text-base text-[#555]">Preview exterior, wheels and interior. Watch the price update in real-time.</p>
          </div>
          <div className="mx-auto grid max-w-4xl gap-8 lg:grid-cols-[1.4fr_1fr]">
            {/* Preview image */}
            <div className="relative overflow-hidden rounded-3xl bg-white shadow-[0_2px_10px_-4px_rgba(0,0,0,0.08)]">
              <div className="relative aspect-[16/10]">
                <Image
                  src={asset("/images/model-3/1786456649097-83nmlc.jpeg")}
                  alt="Tesla Model 3"
                  fill
                  className="object-cover"
                />
              </div>
            </div>
            {/* Options */}
            <div className="flex flex-col justify-center gap-6">
              <div>
                <div className="text-xs font-semibold uppercase tracking-widest text-[#666]">Exterior</div>
                <div className="mt-2 flex gap-2">
                  {["Solid Black", "Pearl White", "Ultra Red"].map((c, i) => (
                    <button key={c} className={`rounded-full px-3 py-1.5 text-xs font-medium transition ${i === 0 ? "bg-[#111] text-white" : "bg-white text-[#111] border border-black/10"}`}>
                      {c}
                    </button>
                  ))}
                </div>
              </div>
              <div>
                <div className="text-xs font-semibold uppercase tracking-widest text-[#666]">Wheels</div>
                <div className="mt-2 flex gap-2">
                  {['19" Aero', '20" Sport', '21" Überturbine'].map((w, i) => (
                    <button key={w} className={`rounded-full px-3 py-1.5 text-xs font-medium transition ${i === 0 ? "bg-[#111] text-white" : "bg-white text-[#111] border border-black/10"}`}>
                      {w}
                    </button>
                  ))}
                </div>
              </div>
              <div>
                <div className="text-xs font-semibold uppercase tracking-widest text-[#666]">Interior</div>
                <div className="mt-2 flex gap-2">
                  {["All Black", "Cream Premium"].map((c, i) => (
                    <button key={c} className={`rounded-full px-3 py-1.5 text-xs font-medium transition ${i === 0 ? "bg-[#111] text-white" : "bg-white text-[#111] border border-black/10"}`}>
                      {c}
                    </button>
                  ))}
                </div>
              </div>
              <div className="border-t border-black/8 pt-6">
                <div className="text-xs font-semibold uppercase tracking-widest text-[#666]">Estimated Price</div>
                <div className="mt-1 text-3xl font-semibold text-[#111] tabular-nums">$45,000</div>
              </div>
              <a href="/configure/model-3" className="btn-primary-red w-full justify-center">
                Open Full Configurator
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* ===== WHY TESLA ===== */}
      <section className="relative bg-white py-28">
        <div className="mx-auto max-w-7xl px-4 sm:px-6">
          <div className="mb-14 text-center">
            <div className="text-xs font-semibold uppercase tracking-[0.3em] text-[#666]">Why Tesla</div>
            <h2 className="mt-3 text-4xl font-semibold tracking-tight text-[#111] md:text-5xl">The world&apos;s most advanced EV.</h2>
          </div>
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {WHY.map((item, i) => (
              <div
                key={item.title}
                className="rounded-3xl border border-black/5 bg-white p-8 shadow-[0_2px_10px_-4px_rgba(0,0,0,0.08)] transition-all duration-500 hover:shadow-[0_20px_50px_-20px_rgba(0,0,0,0.25)]"
                style={{ animation: `fade-up 0.7s ${i * 80}ms both` }}
              >
                <div className="grid h-12 w-12 place-items-center rounded-2xl bg-[#f4f4f4]">
                  <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="lucide lucide-icon h-5 w-5 text-[#111]">
                    <path d={ICONS[item.icon]} />
                  </svg>
                </div>
                <h3 className="mt-5 text-lg font-semibold text-[#111]">{item.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-[#555]">{item.body}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ===== TESTIMONIALS ===== */}
      <section className="relative bg-[#f7f7f7] py-28">
        <div className="mx-auto max-w-7xl px-4 sm:px-6">
          <div className="mb-14 text-center">
            <div className="text-xs font-semibold uppercase tracking-[0.3em] text-[#666]">Reviews</div>
            <h2 className="mt-3 text-4xl font-semibold tracking-tight text-[#111] md:text-5xl">Loved by drivers, everywhere.</h2>
          </div>
          <div className="grid gap-6 md:grid-cols-3">
            {TESTIMONIALS.map((t, i) => (
              <div
                key={t.name}
                className="rounded-3xl border border-black/5 bg-white p-8 shadow-[0_2px_10px_-4px_rgba(0,0,0,0.08)]"
                style={{ animation: `fade-up 0.7s ${i * 100}ms both` }}
              >
                <div className="flex gap-1">
                  {Array.from({ length: 5 }).map((_, j) => (
                    <svg key={j} xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="currentColor" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="lucide lucide-star h-4 w-4 text-[#111]">
                      <path d="M11.525 2.295a.53.53 0 0 1 .95 0l2.31 4.679a2.12 2.12 0 0 0 1.595 1.16l5.166.756a.53.53 0 0 1 .294.904l-3.736 3.638a2.12 2.12 0 0 0-.611 1.878l.882 5.14a.53.53 0 0 1-.771.56l-4.618-2.428a2.12 2.12 0 0 0-1.973 0L6.396 21.01a.53.53 0 0 1-.77-.56l.881-5.139a2.12 2.12 0 0 0-.611-1.879L2.16 9.795a.53.53 0 0 1 .294-.906l5.165-.755a2.12 2.12 0 0 0 1.597-1.16z" />
                    </svg>
                  ))}
                </div>
                <blockquote className="mt-4 text-sm leading-relaxed text-[#555]">&ldquo;{t.quote}&rdquo;</blockquote>
                <div className="mt-6 flex items-center gap-3">
                  <div className="grid h-10 w-10 place-items-center rounded-full bg-[#f4f4f4] text-sm font-semibold text-[#111]">
                    {t.name.split(" ").map((n) => n[0]).join("")}
                  </div>
                  <div>
                    <div className="text-sm font-semibold text-[#111]">{t.name}</div>
                    <div className="text-xs text-[#666]">{t.role}</div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ===== CTA ===== */}
      <section className="relative overflow-hidden bg-white py-32">
        <div className="mx-auto max-w-3xl px-4 text-center sm:px-6">
          <div className="text-xs font-semibold uppercase tracking-[0.3em] text-[#666]">Get Started</div>
          <h2 className="mt-3 text-4xl font-semibold tracking-tight text-[#111] md:text-5xl">Ready to own a Tesla?</h2>
          <p className="mt-4 text-base text-[#555]">
            Configure your build, place a fully refundable $250 deposit, and we&apos;ll take it from there.
          </p>
          <div className="mt-10 flex flex-wrap justify-center gap-3">
            <a href="/reserve" className="btn-primary-red">Reserve Yours</a>
            <a href="/compare" className="btn-secondary-light">Compare Models</a>
          </div>
        </div>
      </section>

      <SiteFooter />
    </div>
  );
}
