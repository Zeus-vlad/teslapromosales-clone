import Link from "next/link";
import Image from "next/image";
import { asset } from "@/lib/data";
import { VEHICLES, TESTIMONIALS, WHY } from "@/lib/data";
import { VehicleCard } from "@/components/vehicle-card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent } from "@/components/ui/card";
import { HomePreview } from "@/components/home-preview";

export default function HomePage() {
  return (
    <>
      {/* hero */}
      <section className="relative flex min-h-[86vh] items-center overflow-hidden">
        <Image src={asset("/images/hero-VGtJftgy.jpg")} alt="Tesla Drive Elevate" fill priority className="object-cover" sizes="100vw" />
        <div className="absolute inset-0 bg-gradient-to-r from-black/70 via-black/40 to-transparent" />
        <div className="relative mx-auto w-full max-w-7xl px-4 sm:px-6">
          <Badge className="bg-white/10 text-white backdrop-blur">New 2026 Lineup Available</Badge>
          <h1 className="font-display mt-5 max-w-2xl text-5xl font-bold text-white md:text-7xl">
            Drive the <br />Future.
          </h1>
          <p className="mt-5 max-w-xl text-lg text-white/80">
            Experience the world&apos;s most advanced electric vehicles — curated, delivered, and supported for a lifetime.
          </p>
          <div className="mt-8 flex flex-wrap gap-3">
            <Link href="/vehicles"><Button size="lg">Explore Vehicles</Button></Link>
            <Link href="/reserve"><Button size="lg" variant="outline" className="border-white/30 bg-white/5 text-white hover:bg-white/15 hover:text-white">Reserve Yours</Button></Link>
            <Link href="/contact"><Button size="lg" variant="ghost" className="text-white/80 hover:bg-white/10 hover:text-white">Book Test Drive</Button></Link>
          </div>
          <p className="mt-14 text-xs tracking-[0.3em] text-white/50 uppercase">Scroll</p>
        </div>
      </section>

      {/* featured */}
      <section className="mx-auto max-w-7xl px-4 py-20 sm:px-6">
        <p className="text-sm font-medium tracking-wide text-muted-foreground uppercase">The Lineup</p>
        <h2 className="font-display mt-2 text-3xl font-bold md:text-4xl">Featured vehicles.</h2>
        <div className="mt-10 grid gap-6 md:grid-cols-2 xl:grid-cols-4">
          {VEHICLES.map((v) => <VehicleCard key={v.slug} v={v} />)}
        </div>
      </section>

      {/* build teaser */}
      <section className="border-y bg-surface">
        <div className="mx-auto grid max-w-7xl gap-10 px-4 py-20 sm:px-6 lg:grid-cols-2 lg:items-center">
          <div>
            <p className="text-sm font-medium tracking-wide text-muted-foreground uppercase">Configurator</p>
            <h2 className="font-display mt-2 text-3xl font-bold md:text-4xl">Build yours in seconds.</h2>
            <p className="mt-4 max-w-md text-muted-foreground">
              Preview exterior, wheels and interior. Watch the price update in real-time.
            </p>
            <Link href="/configure/model-y" className="mt-8 inline-block">
              <Button size="lg">Reserve this build</Button>
            </Link>
          </div>
          <HomePreview />
        </div>
      </section>

      {/* why */}
      <section className="mx-auto max-w-7xl px-4 py-20 sm:px-6">
        <p className="text-center text-sm font-medium tracking-wide text-muted-foreground uppercase">Why Tesla</p>
        <h2 className="font-display mt-2 text-center text-3xl font-bold md:text-4xl">The world&apos;s most advanced EV.</h2>
        <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {WHY.map((f) => (
            <Card key={f.title} className="gap-3">
              <CardContent>
                <h3 className="font-display text-lg font-semibold">{f.title}</h3>
                <p className="mt-2 text-sm text-muted-foreground">{f.desc}</p>
              </CardContent>
            </Card>
          ))}
        </div>
      </section>

      {/* testimonials */}
      <section className="border-t bg-surface">
        <div className="mx-auto max-w-7xl px-4 py-20 sm:px-6">
          <h2 className="font-display text-center text-3xl font-bold md:text-4xl">Loved by drivers, everywhere.</h2>
          <div className="mt-12 grid gap-6 md:grid-cols-3">
            {TESTIMONIALS.map((t) => (
              <Card key={t.name} className="gap-4">
                <CardContent>
                  <p className="text-3xl text-muted-foreground">&ldquo;</p>
                  <p className="mt-1 text-sm leading-relaxed">{t.quote}</p>
                  <div className="mt-5 border-t pt-4">
                    <p className="font-display text-sm font-semibold">{t.name}</p>
                    <p className="text-xs text-muted-foreground">{t.role}</p>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="mx-auto max-w-7xl px-4 py-24 text-center sm:px-6">
        <h2 className="font-display text-3xl font-bold md:text-5xl">Ready to own a Tesla?</h2>
        <p className="mx-auto mt-4 max-w-md text-muted-foreground">
          Configure your build, place a fully refundable $250 deposit, and we&apos;ll take it from there.
        </p>
        <div className="mt-8 flex justify-center gap-3">
          <Link href="/reserve"><Button size="lg">Reserve Yours</Button></Link>
          <Link href="/compare"><Button size="lg" variant="outline">Compare Models</Button></Link>
        </div>
      </section>
    </>
  );
}
