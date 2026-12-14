"use client";
import * as React from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { usd } from "@/lib/utils";

const EXTERIOR = ["Solid Black", "Pearl White", "Ultra Red"];
const WHEELS = ['19" Aero', '20" Sport', '21" Überturbine'];
const INTERIOR = ["All Black", "Cream Premium", "Carbon Fiber"];
const WHEEL_PRICE: Record<string, number> = { '19" Aero': 0, '20" Sport': 1500, '21" Überturbine': 2500 };

export function HomePreview() {
  const [ext, setExt] = React.useState(EXTERIOR[0]);
  const [wheel, setWheel] = React.useState(WHEELS[0]);
  const [int, setInt] = React.useState(INTERIOR[0]);
  const price = 45000 + (WHEEL_PRICE[wheel] ?? 0) + (int === "Cream Premium" ? 1000 : 0) + (int === "Carbon Fiber" ? 1500 : 0) + (ext === "Pearl White" ? 1000 : ext === "Ultra Red" ? 2000 : 0);

  const Row = ({ label, opts, value, set }: { label: string; opts: string[]; value: string; set: (v: string) => void }) => (
    <div>
      <p className="text-xs font-medium tracking-wide text-muted-foreground uppercase">{label}</p>
      <div className="mt-2 flex flex-wrap gap-2">
        {opts.map((o) => (
          <button key={o} type="button" onClick={() => set(o)}
            className={`rounded-full border px-3 py-1.5 text-xs font-medium transition-colors ${value === o ? "border-foreground bg-foreground text-background" : "hover:border-foreground/40"}`}>
            {o}
          </button>
        ))}
      </div>
    </div>
  );

  return (
    <Card>
      <CardHeader><CardTitle>Live Preview</CardTitle></CardHeader>
      <CardContent className="space-y-5">
        <Row label="Exterior" opts={EXTERIOR} value={ext} set={setExt} />
        <Row label="Wheels" opts={WHEELS} value={wheel} set={setWheel} />
        <Row label="Interior" opts={INTERIOR} value={int} set={setInt} />
        <div className="flex items-center justify-between border-t pt-5">
          <p className="text-sm text-muted-foreground">Estimated Price</p>
          <p className="font-display text-2xl font-bold">{usd(price)}</p>
        </div>
      </CardContent>
    </Card>
  );
}
