import type { Metadata } from "next";
import Link from "next/link";
import Image from "next/image";
import { VEHICLES } from "@/lib/data";
import { Button } from "@/components/ui/button";
import { usd } from "@/lib/utils";

export const metadata: Metadata = { title: "Reserve" };

export default function ReservePage() {
  return (
    <div className="mx-auto max-w-7xl px-4 py-14 sm:px-6">
      <div className="flex flex-wrap items-end justify-between gap-4">
        <div>
          <p className="text-sm font-medium tracking-wide text-muted-foreground uppercase">Reserve</p>
          <h1 className="font-display mt-2 text-4xl font-bold md:text-5xl">Choose your Tesla.</h1>
          <p className="mt-4 max-w-xl text-muted-foreground">
            Configure exterior, wheels, interior and accessories.
            Refundable deposit locks in your build.
          </p>
        </div>
        <Link href="/track/lookup" className="text-sm font-medium underline-offset-4 hover:underline">
          Have a reservation? Track it →
        </Link>
      </div>

      <div className="mt-12 grid gap-6 md:grid-cols-2">
        {VEHICLES.map((v) => (
          <div key={v.slug} className="group overflow-hidden rounded-xl border transition-shadow hover:shadow-md">
            <div className="relative aspect-[16/9] overflow-hidden bg-surface">
              <Image src={v.image} alt={v.name} fill className="object-cover transition-transform group-hover:scale-[1.02]" sizes="(max-width: 768px) 100vw, 50vw" />
            </div>
            <div className="flex items-center justify-between gap-4 p-5">
              <div>
                <p className="text-xs font-medium tracking-wide text-muted-foreground uppercase">{v.categoryLabel}</p>
                <h2 className="font-display mt-1 text-xl font-semibold">{v.name}</h2>
                <p className="mt-1 text-sm text-muted-foreground">From {usd(v.price)}</p>
              </div>
              <Link href={`/configure/${v.slug}`}><Button>Configure</Button></Link>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
