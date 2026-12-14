"use client";
import * as React from "react";
import Link from "next/link";
import Image from "next/image";
import { notFound } from "next/navigation";
import { VEHICLES, ACCESSORIES, vehicle as findV } from "@/lib/data";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Separator } from "@/components/ui/separator";
import { Tabs, TabsList, TabsTrigger, TabsContent } from "@/components/ui/tabs";
import { store, trackingNumber } from "@/lib/store";
import { fmt, usd } from "@/lib/utils";

const STEPS = ["Build", "Details", "Review"];

export function Configurator({ vehicleId }: { vehicleId: string }) {
  const v = findV(vehicleId);
  if (!v) notFound();

  const [step, setStep] = React.useState("0");
  const [color, setColor] = React.useState(v.colors[0].name);
  const [wheel, setWheel] = React.useState(v.wheels[0].name);
  const [interior, setInterior] = React.useState(v.interiors[0].name);
  const [acc, setAcc] = React.useState<Record<string, boolean>>({});
  const [name, setName] = React.useState("");
  const [email, setEmail] = React.useState("");
  const [confirmed, setConfirmed] = React.useState<string | null>(null);

  React.useEffect(() => {
    setColor(v.colors[0].name); setWheel(v.wheels[0].name);
    setInterior(v.interiors[0].name); setAcc({}); setConfirmed(null);
  }, [vehicleId]);

  const colorOpt = v.colors.find((c) => c.name === color)!;
  const wheelOpt = v.wheels.find((x) => x.name === wheel)!;
  const intOpt = v.interiors.find((x) => x.name === interior)!;
  const accList = ACCESSORIES.filter((a) => acc[a.name]);
  const total = v.price + colorOpt.price + wheelOpt.price + intOpt.price + accList.reduce((s, a) => s + a.price, 0);
  const range = v.range + (wheelOpt.rangeDelta ?? 0);
  const tracking = trackingNumber();

  const toggle = (n: string) => setAcc((p) => ({ ...p, [n]: !p[n] }));

  const placeOrder = (e: React.FormEvent) => {
    e.preventDefault();
    store.addReservation({
      tracking, vehicleSlug: v.slug, vehicleName: v.name,
      color, wheels: wheel, interior, accessories: accList.map((a) => a.name),
      total, deposit: 250, name, email,
    });
    setConfirmed(tracking);
  };

  const Choice = ({ label, options, value, set, priceOf }: {
    label: string; options: { name: string }[]; value: string; set: (s: string) => void; priceOf: (n: string) => number;
  }) => (
    <div>
      <p className="text-xs font-medium tracking-wide text-muted-foreground uppercase">{label}</p>
      <div className="mt-2 grid gap-2">
        {options.map((o) => (
          <button key={o.name} type="button" onClick={() => set(o.name)}
            className={`flex items-center justify-between rounded-lg border px-4 py-2.5 text-sm transition-colors ${value === o.name ? "border-foreground bg-foreground text-background" : "hover:border-foreground/40"}`}>
            <span>{o.name}</span>
            <span className={value === o.name ? "opacity-80" : "text-muted-foreground"}>
              {priceOf(o.name) === 0 ? "Included" : `+${usd(priceOf(o.name))}`}
            </span>
          </button>
        ))}
      </div>
    </div>
  );

  return (
    <div className="mx-auto max-w-7xl px-4 py-10 sm:px-6">
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div>
          <Link href="/vehicles" className="text-sm text-muted-foreground hover:text-foreground">← Change model</Link>
          <h1 className="font-display mt-2 text-3xl font-bold md:text-4xl">Configure your {v.name}</h1>
        </div>
        <Tabs value={step} onValueChange={setStep}>
          <TabsList>
            {STEPS.map((s, i) => <TabsTrigger key={s} value={String(i)}>{i + 1} {s}</TabsTrigger>)}
          </TabsList>
        </Tabs>
      </div>

      <div className="mt-8 grid gap-8 lg:grid-cols-5">
        <div className="lg:col-span-3">
          <div className="relative aspect-[16/10] overflow-hidden rounded-xl border bg-surface">
            <Image src={v.image} alt={v.name} fill priority className="object-cover" sizes="(max-width: 1024px) 100vw, 60vw" />
            <div className="absolute bottom-4 left-4 flex items-center gap-2 rounded-full bg-background/85 px-3.5 py-1.5 text-xs font-medium backdrop-blur">
              <span className="size-3 rounded-full border" style={{ background: colorOpt.swatch }} />
              {color} · Est. Range {fmt(range)} mi
            </div>
          </div>

          <Tabs value={step} onValueChange={setStep} className="mt-6">
            <TabsContent value="0" className="space-y-6">
              <Choice label="Exterior" options={v.colors} value={color} set={setColor} priceOf={(n) => v.colors.find((c) => c.name === n)?.price ?? 0} />
              <Choice label="Wheels" options={v.wheels} value={wheel} set={setWheel} priceOf={(n) => v.wheels.find((c) => c.name === n)?.price ?? 0} />
              <Choice label="Interior" options={v.interiors} value={interior} set={setInterior} priceOf={(n) => v.interiors.find((c) => c.name === n)?.price ?? 0} />
              <div>
                <p className="text-xs font-medium tracking-wide text-muted-foreground uppercase">Accessories &amp; Add-ons</p>
                <div className="mt-2 grid gap-2 sm:grid-cols-2">
                  {ACCESSORIES.map((a) => (
                    <button key={a.name} type="button" onClick={() => toggle(a.name)}
                      className={`flex items-start justify-between gap-3 rounded-lg border px-4 py-3 text-left text-sm transition-colors ${acc[a.name] ? "border-foreground bg-foreground/5" : "hover:border-foreground/40"}`}>
                      <span>
                        <span className="block font-medium">{a.name}</span>
                        <span className="block text-xs text-muted-foreground">{a.desc}</span>
                      </span>
                      <span className="shrink-0 font-medium">{usd(a.price)}</span>
                    </button>
                  ))}
                </div>
              </div>
              <div className="flex justify-between">
                <Button variant="outline" onClick={() => setStep("2")}>← Back</Button>
                <Button onClick={() => setStep("1")}>Continue</Button>
              </div>
            </TabsContent>

            <TabsContent value="1">
              <div className="divide-y rounded-xl border">
                {([["Drive", v.drive], ["Range", `${fmt(range)} mi`], ["Seating", v.seating], ["Charging", v.charging], ["Top speed", v.topSpeed], ["Acceleration", v.zeroToSixty], ...(v.hp ? ([["Horsepower", v.hp]] as [string, string][]) : [])] as [string, string][]).map(([k, val]) => (
                  <div key={k} className="flex items-center justify-between px-5 py-3.5 text-sm">
                    <span className="text-muted-foreground">{k}</span><span className="font-medium">{val}</span>
                  </div>
                ))}
              </div>
              <div className="mt-6 flex justify-between">
                <Button variant="outline" onClick={() => setStep("0")}>← Back</Button>
                <Button onClick={() => setStep("2")}>Continue</Button>
              </div>
            </TabsContent>

            <TabsContent value="2">
              {confirmed ? (
                <Card>
                  <CardContent className="py-12 text-center">
                    <Badge variant="success">Reservation confirmed</Badge>
                    <h2 className="font-display mt-4 text-2xl font-bold">Your Tesla is on its way.</h2>
                    <p className="mt-2 text-sm text-muted-foreground">Tracking number</p>
                    <p className="font-mono mt-1 text-xl font-semibold">{confirmed}</p>
                    <p className="mt-1 text-sm text-muted-foreground">$250 refundable deposit · confirmation emailed to {email || "you"}</p>
                    <div className="mt-6 flex justify-center gap-3">
                      <Link href={`/track/${confirmed}`}><Button>Track my Tesla</Button></Link>
                      <Link href="/"><Button variant="outline">Back home</Button></Link>
                    </div>
                  </CardContent>
                </Card>
              ) : (
                <div className="grid gap-6 lg:grid-cols-2">
                  <form onSubmit={placeOrder} className="space-y-4">
                    <div><Label htmlFor="rname">Full name</Label><Input id="rname" required className="mt-1.5" value={name} onChange={(e) => setName(e.target.value)} placeholder="Alex Rivera" /></div>
                    <div><Label htmlFor="rmail">Email</Label><Input id="rmail" type="email" required className="mt-1.5" value={email} onChange={(e) => setEmail(e.target.value)} placeholder="you@email.com" /></div>
                    <Button type="submit" className="w-full" size="lg">Place reservation · {usd(250)} deposit</Button>
                    <p className="text-center text-xs text-muted-foreground">Fully refundable until you accept delivery.</p>
                  </form>
                  <div>
                    <OrderSummary v={v} color={colorOpt} wheel={wheelOpt.name} interior={intOpt.name} acc={accList.map((a) => [a.name, a.price] as [string, number])} total={total} />
                  </div>
                </div>
              )}
            </TabsContent>
          </Tabs>
        </div>

        <div className="lg:col-span-2">
          <div className="sticky top-24 space-y-4">
            <OrderSummary v={v} color={colorOpt} wheel={wheelOpt.name} interior={intOpt.name} acc={accList.map((a) => [a.name, a.price] as [string, number])} total={total} />
            <Card className="bg-surface">
              <CardContent className="p-5 text-xs text-muted-foreground">
                Have a reservation? <Link href="/track/lookup" className="font-medium underline-offset-4 hover:underline">Track it →</Link>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </div>
  );
}

function OrderSummary({ v, color, wheel, interior, acc, total }: {
  v: NonNullable<ReturnType<typeof findV>>; color: { name: string; price: number };
  wheel: string; interior: string; acc: [string, number][]; total: number;
}) {
  return (
    <Card>
      <CardHeader><CardTitle>Order summary</CardTitle></CardHeader>
      <CardContent className="space-y-2.5 text-sm">
        <div className="flex justify-between"><span className="text-muted-foreground">{v.name} base</span><span className="font-medium">{usd(v.price)}</span></div>
        <div className="flex justify-between"><span className="text-muted-foreground">{color.name}</span><span className="font-medium">{color.price ? usd(color.price) : "Included"}</span></div>
        <div className="flex justify-between"><span className="text-muted-foreground">{wheel}</span><span className="font-medium">{usd(v.wheels.find((x) => x.name === wheel)?.price ?? 0) || "Included"}</span></div>
        <div className="flex justify-between"><span className="text-muted-foreground">{interior}</span><span className="font-medium">{usd(v.interiors.find((x) => x.name === interior)?.price ?? 0) || "Included"}</span></div>
        {acc.map(([n, p]) => (
          <div key={n} className="flex justify-between"><span className="text-muted-foreground">{n}</span><span className="font-medium">{usd(p)}</span></div>
        ))}
        <Separator className="my-3" />
        <div className="flex items-center justify-between">
          <span className="font-medium">Estimated total</span>
          <span className="font-display text-xl font-bold">{usd(total)}</span>
        </div>
        <p className="text-xs text-muted-foreground">Due today: $250 refundable deposit</p>
      </CardContent>
    </Card>
  );
}
