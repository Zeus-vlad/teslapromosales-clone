import type { Metadata } from "next";
import Link from "next/link";
import Image from "next/image";
import { notFound } from "next/navigation";
import { VEHICLES, vehicle } from "@/lib/data";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Separator } from "@/components/ui/separator";
import { usd } from "@/lib/utils";

export function generateStaticParams() {
  return VEHICLES.map((v) => ({ slug: v.slug }));
}

export function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  return params.then(({ slug }) => {
    const v = vehicle(slug);
    return { title: v ? v.name : "Vehicle" };
  });
}

export default async function VehiclePage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const v = vehicle(slug);
  if (!v) notFound();

  const specs: [string, string][] = [
    ["Drive", v.drive], ["Range", `${v.range} mi`], ["Seating", v.seating],
    ["Charging", v.charging], ["Top speed", v.topSpeed], ["Acceleration", v.zeroToSixty],
  ];

  return (
    <div className="mx-auto max-w-7xl px-4 py-14 sm:px-6">
      <Link href="/vehicles" className="text-sm text-muted-foreground hover:text-foreground">← All vehicles</Link>
      <div className="mt-6 grid gap-10 lg:grid-cols-2">
        <div>
          <div className="relative aspect-[16/10] overflow-hidden rounded-xl border bg-surface">
            <Image src={v.image} alt={v.name} fill priority className="object-cover" sizes="(max-width: 1024px) 100vw, 50vw" />
          </div>
          <div className="mt-4">
            <p className="text-xs font-medium tracking-wide text-muted-foreground uppercase">{v.categoryLabel}</p>
            <h1 className="font-display mt-1 text-4xl font-bold">{v.name} <span className="text-muted-foreground text-xl font-normal">· 2026</span></h1>
            <p className="mt-3 max-w-lg text-muted-foreground">{v.tagline}</p>
            <div className="mt-5 flex flex-wrap items-center gap-3">
              <p className="font-display text-2xl font-bold">{usd(v.price)} <span className="text-sm font-normal text-muted-foreground">Starting price</span></p>
              <Badge variant="success">Available to reserve</Badge>
            </div>
            <div className="mt-6 flex gap-3">
              <Link href={`/configure/${v.slug}`}><Button>Reserve This Vehicle</Button></Link>
              <Link href="/compare"><Button variant="outline">Compare models</Button></Link>
            </div>
          </div>
        </div>

        <div className="space-y-6">
          <Card>
            <CardHeader><CardTitle>Exterior colors</CardTitle></CardHeader>
            <CardContent className="flex flex-wrap gap-3">
              {v.colors.map((c) => (
                <div key={c.name} className="flex items-center gap-2 rounded-full border px-3 py-1.5">
                  <span className="size-4 rounded-full border" style={{ background: c.swatch }} />
                  <span className="text-sm">{c.name}</span>
                  {c.price > 0 && <span className="text-xs text-muted-foreground">+{usd(c.price)}</span>}
                </div>
              ))}
            </CardContent>
          </Card>
          <Card>
            <CardHeader><CardTitle>Interior</CardTitle></CardHeader>
            <CardContent className="flex flex-wrap gap-3">
              {v.interiors.map((c) => (
                <div key={c.name} className="flex items-center gap-2 rounded-full border px-3 py-1.5">
                  <span className="text-sm">{c.name}</span>
                  {c.price > 0 && <span className="text-xs text-muted-foreground">+{usd(c.price)}</span>}
                </div>
              ))}
            </CardContent>
          </Card>
          <Card>
            <CardHeader><CardTitle>Wheels</CardTitle></CardHeader>
            <CardContent className="space-y-2">
              {v.wheels.map((wh) => (
                <div key={wh.name} className="flex items-center justify-between text-sm">
                  <span>{wh.name}</span>
                  <span className="text-muted-foreground">{wh.price === 0 ? "Included" : `+${usd(wh.price)}`}</span>
                </div>
              ))}
            </CardContent>
          </Card>
        </div>
      </div>

      <Separator className="my-12" />

      <div className="grid gap-10 lg:grid-cols-2">
        <div>
          <h2 className="font-display text-2xl font-bold">Specifications</h2>
          <div className="mt-5 divide-y rounded-xl border">
            {specs.map(([k, val]) => (
              <div key={k} className="flex items-center justify-between px-5 py-3.5 text-sm">
                <span className="text-muted-foreground">{k}</span><span className="font-medium">{val}</span>
              </div>
            ))}
          </div>
        </div>
        <div>
          <h2 className="font-display text-2xl font-bold">Features &amp; options</h2>
          <ul className="mt-5 grid gap-3 sm:grid-cols-2">
            {v.features.map((f) => (
              <li key={f} className="flex items-center gap-2 rounded-lg border bg-surface px-4 py-3 text-sm">
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className="size-4 text-muted-foreground"><path d="M20 6 9 17l-5-5"/></svg>
                {f}
              </li>
            ))}
          </ul>
        </div>
      </div>
    </div>
  );
}
