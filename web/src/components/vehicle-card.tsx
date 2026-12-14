"use client";
import Link from "next/link";
import Image from "next/image";
import { asset } from "@/lib/data";

import type { Vehicle } from "@/lib/data";

export function VehicleCard({ vehicle, index = 0 }: { vehicle: Vehicle; index?: number }) {
  return (
    <article
      className="group relative flex flex-col overflow-hidden rounded-3xl bg-white border border-black/5 shadow-[0_2px_10px_-4px_rgba(0,0,0,0.08)] transition-all duration-500 hover:shadow-[0_20px_50px_-20px_rgba(0,0,0,0.25)] hover:border-black/10"
      style={{ animation: `fade-up 0.7s ${index * 120}ms both` }}
    >
      {/* Image */}
      <div className="relative aspect-[16/10] overflow-hidden bg-[#f4f4f4]">
        <Image
          src={asset(vehicle.image)}
          alt={`Tesla ${vehicle.name}`}
          fill
          sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
          className="h-full w-full object-cover transition-transform duration-[1200ms] ease-out group-hover:scale-105"
        />
        <div className="absolute left-5 top-5 rounded-full bg-white/85 px-3 py-1 text-[10px] font-semibold uppercase tracking-widest text-black backdrop-blur">
          {vehicle.tagline}
        </div>
      </div>

      {/* Content */}
      <div className="flex flex-1 flex-col p-6">
        <div className="flex items-baseline justify-between gap-4">
          <h3 className="text-2xl font-semibold text-[#111]">{vehicle.name}</h3>
          <div className="text-right">
            <div className="text-[10px] uppercase tracking-widest text-[#666]">From</div>
            <div className="text-lg font-semibold text-[#111] tabular-nums">
              ${vehicle.price.toLocaleString()}
            </div>
          </div>
        </div>

        <p className="mt-3 line-clamp-2 text-sm leading-relaxed text-[#555]">
          {vehicle.tagline}
        </p>

        {/* Specs */}
        <dl className="mt-5 grid grid-cols-3 gap-3 border-y border-black/8 py-4">
          <div>
            <dt className="text-[10px] uppercase tracking-widest text-[#666]">Range</dt>
            <dd className="mt-1 text-sm font-semibold text-[#111]">{vehicle.range + " mi"}</dd>
          </div>
          <div>
            <dt className="text-[10px] uppercase tracking-widest text-[#666]">0–60</dt>
            <dd className="mt-1 text-sm font-semibold text-[#111]">{vehicle.zeroToSixty}</dd>
          </div>
          <div>
            <dt className="text-[10px] uppercase tracking-widest text-[#666]">Top</dt>
            <dd className="mt-1 text-sm font-semibold text-[#111]">{vehicle.topSpeed}</dd>
          </div>
        </dl>

        {/* Actions */}
        <div className="mt-5 flex items-center justify-between">
          <Link
            href={`/vehicles/${vehicle.slug}`}
            className="text-sm font-medium text-[#111] underline-offset-4 hover:underline"
          >
            View Details
          </Link>
          <Link
            href={`/configure/${vehicle.slug}`}
            className="inline-flex items-center gap-1.5 rounded-full bg-[#111] px-4 py-2 text-xs font-bold uppercase tracking-wider text-white transition hover:bg-black"
          >
            Reserve
            <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="lucide lucide-arrow-right h-3.5 w-3.5">
              <path d="M5 12h14" /><path d="m12 5 7 7-7 7" />
            </svg>
          </Link>
        </div>
      </div>
    </article>
  );
}
