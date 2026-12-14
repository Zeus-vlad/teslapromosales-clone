"use client";
import * as React from "react";
import Link from "next/link";
import { VEHICLES, type Vehicle } from "@/lib/data";
import { Select } from "@/components/ui/select";
import { Button } from "@/components/ui/button";
import { usd } from "@/lib/utils";

const ROWS: { label: string; get: (v: Vehicle) => string }[] = [
  { label: "Starting Price", get: (v) => usd(v.price) },
  { label: "Drive", get: (v) => v.drive },
  { label: "Range", get: (v) => `${v.range} mi` },
  { label: "Seating", get: (v) => v.seating },
  { label: "Charging", get: (v) => v.charging },
  { label: "Top Speed", get: (v) => v.topSpeed },
  { label: "Acceleration", get: (v) => v.zeroToSixty },
  { label: "Horsepower", get: (v) => v.hp ?? "—" },
  { label: "Availability", get: () => "Available" },
];

export function CompareView() {
  const [a, setA] = React.useState("model-3");
  const [b, setB] = React.useState("model-yl");
  const va = VEHICLES.find((v) => v.slug === a)!;
  const vb = VEHICLES.find((v) => v.slug === b)!;

  const Picker = ({ value, set, exclude }: { value: string; set: (s: string) => void; exclude: string }) => (
    <Select value={value} onChange={(e) => { set(e.target.value); }} className="w-full max-w-xs">
      {VEHICLES.map((v) => (
        <option key={v.slug} value={v.slug} disabled={v.slug === exclude}>{v.name}</option>
      ))}
    </Select>
  );

  return (
    <div className="mx-auto max-w-5xl px-4 py-14 sm:px-6">
      <p className="text-sm font-medium tracking-wide text-muted-foreground uppercase">Side by Side</p>
      <h1 className="font-display mt-2 text-4xl font-bold md:text-5xl">Compare.</h1>
      <p className="mt-4 text-muted-foreground">Pick two models. See the differences instantly.</p>

      <div className="mt-10 grid gap-4 sm:grid-cols-2">
        <div className="rounded-xl border p-5">
          <Picker value={a} set={setA} exclude={b} />
          <p className="font-display mt-3 text-lg font-semibold">{va.name}</p>
          <p className="text-xs text-muted-foreground">{va.categoryLabel}</p>
        </div>
        <div className="rounded-xl border p-5">
          <Picker value={b} set={setB} exclude={a} />
          <p className="font-display mt-3 text-lg font-semibold">{vb.name}</p>
          <p className="text-xs text-muted-foreground">{vb.categoryLabel}</p>
        </div>
      </div>

      <div className="mt-10 overflow-hidden rounded-xl border">
        {ROWS.map((row, i) => {
          const av = row.get(va), bv = row.get(vb);
          const diff = av !== bv;
          return (
            <div key={row.label} className={`grid grid-cols-3 items-center gap-2 px-4 py-3.5 text-sm sm:px-6 ${i % 2 ? "bg-surface" : ""}`}>
              <div className={`font-medium ${diff ? "text-foreground" : "text-muted-foreground"}`}>{row.label}</div>
              <div className={diff ? "font-semibold" : "text-muted-foreground"}>{av}</div>
              <div className={diff ? "font-semibold" : "text-muted-foreground"}>{bv}</div>
            </div>
          );
        })}
      </div>

      <div className="mt-8 flex flex-wrap justify-center gap-3">
        <Link href={`/configure/${va.slug}`}><Button>Reserve {va.name}</Button></Link>
        <Link href={`/configure/${vb.slug}`}><Button variant="outline">Reserve {vb.name}</Button></Link>
      </div>
    </div>
  );
}
