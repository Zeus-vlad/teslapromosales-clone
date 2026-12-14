"use client";
import * as React from "react";
import Link from "next/link";
import { TRACK_STAGES, VEHICLES } from "@/lib/data";
import { store, type Reservation } from "@/lib/store";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { usd } from "@/lib/utils";

// deterministic stage from tracking number when no local record
function hashStage(n: string) {
  let h = 0;
  for (const c of n) h = (h * 31 + c.charCodeAt(0)) >>> 0;
  return h % TRACK_STAGES.length;
}

export function TrackDetail({ number }: { number: string }) {
  const [res, setRes] = React.useState<Reservation | null | undefined>(undefined);

  React.useEffect(() => {
    setRes(store.findReservation(number));
  }, [number]);

  if (res === undefined) return null;

  const v = res ? VEHICLES.find((x) => x.slug === res.vehicleSlug) : undefined;
  const stage = res ? res.stage : hashStage(number);
  const found = !!res || hashStage(number) >= 0; // lookup page always renders a timeline; record adds detail

  return (
    <div className="mx-auto max-w-3xl px-4 py-14 sm:px-6">
      <Link href="/track/lookup" className="text-sm text-muted-foreground hover:text-foreground">← Lookup another</Link>
      <div className="mt-6 flex flex-wrap items-center justify-between gap-3">
        <div>
          <p className="text-sm font-medium tracking-wide text-muted-foreground uppercase">Order tracking</p>
          <h1 className="font-display mt-1 text-3xl font-bold md:text-4xl">{number.toUpperCase()}</h1>
        </div>
        <Badge variant={stage >= TRACK_STAGES.length - 1 ? "success" : "warn"}>
          {TRACK_STAGES[stage]}
        </Badge>
      </div>

      {res && (
        <Card className="mt-8">
          <CardHeader><CardTitle className="text-lg">{res.vehicleName}</CardTitle></CardHeader>
          <CardContent className="grid gap-4 text-sm sm:grid-cols-2">
            <div><p className="text-muted-foreground">Exterior</p><p className="font-medium">{res.color}</p></div>
            <div><p className="text-muted-foreground">Wheels</p><p className="font-medium">{res.wheels}</p></div>
            <div><p className="text-muted-foreground">Interior</p><p className="font-medium">{res.interior}</p></div>
            <div><p className="text-muted-foreground">Accessories</p><p className="font-medium">{res.accessories.length ? res.accessories.join(", ") : "None"}</p></div>
            <div><p className="text-muted-foreground">Total</p><p className="font-medium">{usd(res.total)}</p></div>
            <div><p className="text-muted-foreground">Deposit paid</p><p className="font-medium">{usd(res.deposit)}</p></div>
            {v && (
              <div className="sm:col-span-2">
                <Link href={`/configure/${v.slug}`}><Button variant="outline" size="sm">Modify build</Button></Link>
              </div>
            )}
          </CardContent>
        </Card>
      )}

      <Card className="mt-6">
        <CardHeader><CardTitle className="text-lg">Delivery timeline</CardTitle></CardHeader>
        <CardContent>
          <ol className="space-y-0">
            {TRACK_STAGES.map((s, i) => {
              const done = i < stage, active = i === stage;
              return (
                <li key={s} className="relative flex gap-4 pb-8 last:pb-0">
                  {i < TRACK_STAGES.length - 1 && (
                    <span className={`absolute top-6 left-[11px] h-full w-px ${i < stage ? "bg-foreground" : "bg-border"}`} />
                  )}
                  <span className={`relative z-10 mt-0.5 flex size-6 shrink-0 items-center justify-center rounded-full border text-[10px] font-semibold
                    ${done ? "border-foreground bg-foreground text-background" : active ? "border-foreground bg-background" : "border-border bg-background text-muted-foreground"}`}>
                    {done ? "✓" : i + 1}
                  </span>
                  <div>
                    <p className={`text-sm font-medium ${done || active ? "" : "text-muted-foreground"}`}>{s}</p>
                    <p className="text-xs text-muted-foreground">
                      {done ? "Completed" : active ? "In progress — white-glove team on it" : "Upcoming"}
                    </p>
                  </div>
                </li>
              );
            })}
          </ol>
        </CardContent>
      </Card>

      {!found && (
        <p className="mt-6 text-center text-sm text-muted-foreground">
          Can&apos;t find it? Email <span className="font-medium">concierge@teslaelevate.com</span> and we&apos;ll locate your order.
        </p>
      )}
    </div>
  );
}
