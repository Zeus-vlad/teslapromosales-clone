"use client";
import Image from "next/image";
import { SiteHeader } from "@/components/site-header";
import { SiteFooter } from "@/components/site-footer";
import { asset } from "@/lib/data";

const STATS = [
  { value: "12k+", label: "Happy Owners" },
  { value: "48h", label: "Avg. Delivery" },
  { value: "4.98", label: "Owner Rating" },
  { value: "4", label: "Showrooms" },
];

export default function AboutPage() {
  return (
    <div className="min-h-screen bg-background text-foreground">
      <SiteHeader />

      {/* Hero */}
      <section className="relative min-h-[70vh] overflow-hidden">
        <Image src={asset("/images/hero-VGtJftgy.jpg")} alt="" fill className="absolute inset-0 h-full w-full object-cover animate-slow-zoom" />
        <div className="absolute inset-0 bg-gradient-to-b from-black/70 via-black/50 to-background" />
        <div className="relative z-10 mx-auto flex min-h-[70vh] max-w-7xl flex-col justify-end px-6 pb-16 pt-40">
          <div className="max-w-2xl animate-fade-up">
            <div className="text-xs font-semibold uppercase tracking-[0.3em] text-[color:var(--tesla-red)]">About Us</div>
            <h1 className="mt-3 text-4xl font-semibold tracking-tight text-white sm:text-5xl md:text-7xl">
              Not a dealership. <br />
              <span className="text-gradient-red">An experience.</span>
            </h1>
          </div>
        </div>
      </section>

      {/* Story */}
      <section className="mx-auto max-w-4xl px-4 py-16 sm:px-6 sm:py-24 text-lg leading-relaxed text-muted-foreground">
        <p className="animate-fade-up">
          Tesla Drive Elevate exists because buying the world&apos;s most advanced electric vehicle shouldn&apos;t feel like navigating a maze of dealerships, lot fees and pushy sales floors. We curated every vehicle in our inventory, priced it transparently, and wrapped the entire experience in white-glove service — from your first configuration to the moment the keys land in your hand.
        </p>
        <p className="mt-6 animate-fade-up" style={{ animationDelay: "150ms" }}>
          From your first configuration to your ten-thousand-mile service check, we&apos;re here. Our concierge team handles delivery logistics, financing paperwork, and lifetime support so the only thing left to focus on is the open road.
        </p>
      </section>

      {/* Stats */}
      <section className="border-t border-black/10 py-20">
        <div className="mx-auto grid max-w-6xl grid-cols-2 gap-8 px-4 sm:px-6 md:grid-cols-4">
          {STATS.map((s, i) => (
            <div key={s.label} className="text-center" style={{ animation: `fade-up 0.7s ${i * 100}ms both` }}>
              <div className="text-5xl font-semibold text-gradient-red">{s.value}</div>
              <div className="mt-2 text-xs uppercase tracking-widest text-muted-foreground">{s.label}</div>
            </div>
          ))}
        </div>
      </section>

      <SiteFooter />
    </div>
  );
}
