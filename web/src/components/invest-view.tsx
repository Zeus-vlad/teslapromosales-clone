"use client";
import * as React from "react";
import Link from "next/link";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Tabs, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { demoHistory, store, uid } from "@/lib/store";
import { fmt, usd } from "@/lib/utils";

const RANGES: [string, number][] = [["1D", 1], ["1W", 7], ["1M", 30], ["3M", 90], ["1Y", 365], ["ALL", 730]];
const PRESETS = [100, 500, 1000, 5000];
const PRICE = 418.27;

function Chart({ days }: { days: number }) {
  const pts = React.useMemo(() => demoHistory(days, PRICE), [days]);
  const W = 720, H = 220, PAD = 8;
  const min = Math.min(...pts.map((p) => p.p)), max = Math.max(...pts.map((p) => p.p));
  const x = (i: number) => PAD + (i / (pts.length - 1)) * (W - 2 * PAD);
  const y = (p: number) => H - PAD - ((p - min) / (max - min || 1)) * (H - 2 * PAD);
  const line = pts.map((p, i) => `${i ? "L" : "M"}${x(i).toFixed(1)},${y(p.p).toFixed(1)}`).join(" ");
  const area = `${line} L${x(pts.length - 1)},${H} L${x(0)},${H} Z`;
  return (
    <svg viewBox={`0 0 ${W} ${H}`} className="w-full" role="img" aria-label="TSLA price history">
      <defs>
        <linearGradient id="g" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="var(--foreground)" stopOpacity="0.14" />
          <stop offset="100%" stopColor="var(--foreground)" stopOpacity="0" />
        </linearGradient>
      </defs>
      <path d={area} fill="url(#g)" />
      <path d={line} fill="none" stroke="var(--foreground)" strokeWidth="2" strokeLinejoin="round" />
    </svg>
  );
}

export function InvestView() {
  const [range, setRange] = React.useState("1M");
  const [amount, setAmount] = React.useState(1000);
  const [custom, setCustom] = React.useState("");
  const [done, setDone] = React.useState<string | null>(null);
  const days = RANGES.find(([l]) => l === range)?.[1] ?? 30;
  const shares = amount / PRICE;

  const submit = (e: React.FormEvent) => {
    e.preventDefault();
    store.addOrder({ side: "buy", amount, shares, price: PRICE });
    setDone(uid().slice(0, 6).toUpperCase());
  };

  return (
    <div className="mx-auto max-w-6xl px-4 py-14 sm:px-6">
      <p className="text-sm font-medium tracking-wide text-muted-foreground uppercase">Simulation</p>
      <h1 className="font-display mt-2 text-4xl font-bold md:text-5xl">Invest in Tesla</h1>
      <p className="mt-4 max-w-xl text-muted-foreground">
        Track Tesla stock and build your simulated TSLA portfolio.
      </p>

      <div className="mt-10 grid gap-6 lg:grid-cols-3">
        <Card className="lg:col-span-2">
          <CardHeader className="flex-row items-center justify-between">
            <div>
              <CardTitle className="text-lg">Tesla, Inc. · TSLA</CardTitle>
              <CardDescription>
                <Badge variant="secondary" className="mt-1.5">Demo data — not live</Badge>
              </CardDescription>
            </div>
            <div className="text-right">
              <p className="font-display text-2xl font-bold">{usd(PRICE)}</p>
              <p className="text-sm text-emerald-600">+$6.42 ( +1.56% )</p>
            </div>
          </CardHeader>
          <CardContent>
            <div className="grid grid-cols-3 gap-4 border-b pb-5 text-sm">
              <div><p className="text-muted-foreground">Current price</p><p className="font-medium">{usd(PRICE)}</p></div>
              <div><p className="text-muted-foreground">Previous close</p><p className="font-medium">{usd(PRICE - 6.42)}</p></div>
              <div><p className="text-muted-foreground">Day change %</p><p className="font-medium text-emerald-600">+1.56%</p></div>
            </div>
            <div className="mt-5">
              <div className="flex items-center justify-between">
                <h3 className="font-display text-sm font-semibold">TSLA price history</h3>
                <Tabs value={range} onValueChange={setRange}>
                  <TabsList>
                    {RANGES.map(([l]) => <TabsTrigger key={l} value={l}>{l}</TabsTrigger>)}
                  </TabsList>
                </Tabs>
              </div>
              <div className="mt-4"><Chart days={days} /></div>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>How much would you like to invest?</CardTitle>
            <CardDescription>Choose a preset or enter a custom amount. Fractional shares supported.</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="flex flex-wrap gap-2">
              {PRESETS.map((p) => (
                <button key={p} type="button" onClick={() => { setAmount(p); setCustom(""); }}
                  className={`rounded-full border px-3.5 py-1.5 text-sm font-medium ${amount === p && !custom ? "border-foreground bg-foreground text-background" : "hover:border-foreground/40"}`}>
                  {usd(p)}
                </button>
              ))}
            </div>
            <form onSubmit={submit} className="mt-4 space-y-4">
              <div>
                <p className="mb-1.5 text-xs font-medium tracking-wide text-muted-foreground uppercase">Custom amount $</p>
                <Input inputMode="decimal" placeholder="0.00" value={custom}
                  onChange={(e) => { setCustom(e.target.value); const n = parseFloat(e.target.value); if (!isNaN(n)) setAmount(n); }} />
              </div>
              <div className="space-y-1.5 rounded-lg bg-surface p-4 text-sm">
                <div className="flex justify-between"><span className="text-muted-foreground">Investment amount</span><span className="font-medium">{usd(amount).replace(/^$/, "$0")}</span></div>
                <div className="flex justify-between"><span className="text-muted-foreground">Current TSLA price</span><span className="font-medium">{usd(PRICE)}</span></div>
                <div className="flex justify-between"><span className="text-muted-foreground">Estimated shares</span><span className="font-medium">{fmt(shares, 4)} TSLA</span></div>
              </div>
              <Button type="submit" className="w-full">Continue to payment</Button>
              <p className="text-center text-xs text-muted-foreground">You&apos;ll choose a payment method at checkout. Simulated only.</p>
            </form>
            {done && (
              <div className="mt-4 rounded-lg border border-emerald-600/30 bg-emerald-600/5 p-4 text-sm">
                <p className="font-medium">Order recorded · #{done}</p>
                <p className="mt-1 text-muted-foreground">{fmt(shares, 4)} TSLA for {usd(amount)}.</p>
                <Link href="/portfolio" className="mt-2 inline-block font-medium underline-offset-4 hover:underline">View portfolio →</Link>
              </div>
            )}
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
