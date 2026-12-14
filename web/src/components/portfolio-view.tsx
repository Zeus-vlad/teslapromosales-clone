"use client";
import * as React from "react";
import Link from "next/link";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Tabs, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { holdings, store, type Order } from "@/lib/store";
import { fmt, usd } from "@/lib/utils";

const PRICE = 418.27;

export function PortfolioView() {
  const [orders, setOrders] = React.useState<Order[]>([]);
  const [side, setSide] = React.useState<"buy" | "sell">("buy");
  const [byAmount, setByAmount] = React.useState(true);
  const [value, setValue] = React.useState("");
  const [msg, setMsg] = React.useState<string | null>(null);

  React.useEffect(() => setOrders(store.orders()), []);
  const h = holdings(orders, PRICE);
  const num = parseFloat(value) || 0;
  const estShares = byAmount ? num / PRICE : num;
  const estCost = byAmount ? num : num * PRICE;

  const submit = (e: React.FormEvent) => {
    e.preventDefault();
    if (estShares <= 0) return;
    store.addOrder({ side, amount: estCost, shares: estShares, price: PRICE });
    setOrders(store.orders());
    setMsg(`${side === "buy" ? "Bought" : "Sold"} ${fmt(estShares, 4)} TSLA`);
    setValue("");
  };

  return (
    <div className="mx-auto max-w-6xl px-4 py-14 sm:px-6">
      <p className="text-sm font-medium tracking-wide text-muted-foreground uppercase">Your Portfolio</p>
      <h1 className="font-display mt-2 text-4xl font-bold md:text-5xl">Tesla Investment Dashboard</h1>
      <p className="mt-4 max-w-xl text-muted-foreground">
        Track your simulated Tesla holdings, performance and transactions.
      </p>

      <div className="mt-10 grid gap-6 lg:grid-cols-3">
        <div className="space-y-6 lg:col-span-2">
          {h.shares <= 0 ? (
            <Card>
              <CardContent className="py-14 text-center">
                <h2 className="font-display text-xl font-semibold">Your portfolio is empty.</h2>
                <p className="mx-auto mt-2 max-w-sm text-sm text-muted-foreground">
                  Start investing in Tesla to build your simulated portfolio.
                </p>
                <Link href="/invest" className="mt-5 inline-block"><Button>Start investing</Button></Link>
              </CardContent>
            </Card>
          ) : (
            <Card>
              <CardHeader className="flex-row items-center justify-between">
                <div>
                  <CardTitle className="text-lg">TSLA · Tesla, Inc.</CardTitle>
                  <CardDescription>Demo price {usd(PRICE)}</CardDescription>
                </div>
                <Badge variant={h.pnl >= 0 ? "success" : "destructive"}>
                  {h.pnl >= 0 ? "+" : ""}{usd(h.pnl)} ({fmt(h.pnlPct, 2)}%)
                </Badge>
              </CardHeader>
              <CardContent className="grid grid-cols-2 gap-4 text-sm sm:grid-cols-4">
                <div><p className="text-muted-foreground">Shares owned</p><p className="font-display text-lg font-semibold">{fmt(h.shares, 4)}</p></div>
                <div><p className="text-muted-foreground">Total cost</p><p className="font-display text-lg font-semibold">{usd(h.cost)}</p></div>
                <div><p className="text-muted-foreground">Market value</p><p className="font-display text-lg font-semibold">{usd(h.value)}</p></div>
                <div><p className="text-muted-foreground">Day change</p><p className="font-display text-lg font-semibold text-emerald-600">+1.56%</p></div>
              </CardContent>
            </Card>
          )}

          <Card>
            <CardHeader><CardTitle>Transaction History</CardTitle></CardHeader>
            <CardContent>
              {orders.length === 0 ? (
                <p className="py-6 text-center text-sm text-muted-foreground">No transactions yet.</p>
              ) : (
                <div className="divide-y">
                  {orders.map((o) => (
                    <div key={o.id} className="flex items-center justify-between py-3 text-sm">
                      <div className="flex items-center gap-3">
                        <Badge variant={o.side === "buy" ? "success" : "secondary"}>{o.side.toUpperCase()}</Badge>
                        <span>{fmt(o.shares, 4)} TSLA @ {usd(o.price)}</span>
                      </div>
                      <div className="text-right">
                        <p className="font-medium">{o.side === "buy" ? "-" : "+"}{usd(o.amount)}</p>
                        <p className="text-xs text-muted-foreground">{new Date(o.ts).toLocaleString()}</p>
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </CardContent>
          </Card>
        </div>

        <Card className="h-fit">
          <CardHeader>
            <CardTitle>Buy &amp; Sell TSLA</CardTitle>
            <CardDescription>Enter a USD amount or a share count to record a simulated order.</CardDescription>
          </CardHeader>
          <CardContent>
            <Tabs value={side} onValueChange={(v) => setSide(v as "buy" | "sell")}>
              <TabsList className="w-full">
                <TabsTrigger value="buy">Buy TSLA</TabsTrigger>
                <TabsTrigger value="sell">Sell TSLA</TabsTrigger>
              </TabsList>
            </Tabs>
            <form onSubmit={submit} className="mt-4 space-y-4">
              <div className="flex gap-2">
                <button type="button" onClick={() => setByAmount(true)}
                  className={`flex-1 rounded-md border px-3 py-1.5 text-xs font-medium ${byAmount ? "border-foreground bg-foreground text-background" : ""}`}>
                  USD amount
                </button>
                <button type="button" onClick={() => setByAmount(false)}
                  className={`flex-1 rounded-md border px-3 py-1.5 text-xs font-medium ${!byAmount ? "border-foreground bg-foreground text-background" : ""}`}>
                  Share count
                </button>
              </div>
              <div>
                <p className="mb-1.5 text-xs font-medium tracking-wide text-muted-foreground uppercase">
                  {byAmount ? "Amount in USD $" : "Shares owned"}
                </p>
                <Input inputMode="decimal" placeholder="0.00" value={value} onChange={(e) => setValue(e.target.value)} />
              </div>
              <div className="space-y-1.5 rounded-lg bg-surface p-4 text-sm">
                <div className="flex justify-between"><span className="text-muted-foreground">Shares owned</span><span className="font-medium">{fmt(h.shares, 4)} TSLA</span></div>
                <div className="flex justify-between"><span className="text-muted-foreground">Current TSLA price</span><span className="font-medium">{usd(PRICE)}</span></div>
                <div className="flex justify-between"><span className="text-muted-foreground">Estimated shares</span><span className="font-medium">{fmt(estShares, 4)} TSLA</span></div>
                <div className="flex justify-between"><span className="text-muted-foreground">Total cost</span><span className="font-medium">{usd(estCost)}</span></div>
              </div>
              <Button type="submit" className="w-full" variant={side === "buy" ? "default" : "outline"}>
                {side === "buy" ? "Buy" : "Sell"} TSLA (simulated)
              </Button>
            </form>
            {msg && <p className="mt-3 text-center text-sm text-muted-foreground">{msg}</p>}
            <p className="mt-4 text-xs text-muted-foreground">
              Investment information shown on this platform is for demonstration purposes. This platform does not execute real stock trades or provide brokerage services.
            </p>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
