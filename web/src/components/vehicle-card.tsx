import Link from "next/link";
import Image from "next/image";
import type { Vehicle } from "@/lib/data";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { usd } from "@/lib/utils";

export function VehicleCard({ v }: { v: Vehicle }) {
  return (
    <Card className="overflow-hidden gap-0 py-0 transition-shadow hover:shadow-md">
      <div className="relative aspect-[16/10] overflow-hidden bg-surface">
        <Image src={v.image} alt={v.name} fill className="object-cover" sizes="(max-width: 768px) 100vw, 33vw" />
      </div>
      <CardContent className="flex flex-1 flex-col p-6">
        <p className="text-xs font-medium tracking-wide text-muted-foreground uppercase">{v.categoryLabel}</p>
        <h3 className="font-display mt-1 text-xl font-semibold">{v.name}</h3>
        <p className="mt-1 text-sm text-muted-foreground">
          From <span className="text-foreground font-semibold">{usd(v.price)}</span>
        </p>
        <p className="mt-3 flex-1 text-sm text-muted-foreground">{v.tagline}</p>
        <div className="mt-4 grid grid-cols-3 gap-2 border-t pt-4 text-center">
          <div><p className="font-display text-sm font-semibold">{v.range} mi</p><p className="text-[11px] text-muted-foreground">Range</p></div>
          <div><p className="font-display text-sm font-semibold">{v.zeroToSixty.split(" ")[0]}{v.zeroToSixty.includes("s ") ? " s" : ""}</p><p className="text-[11px] text-muted-foreground">0–60</p></div>
          <div><p className="font-display text-sm font-semibold">{v.topSpeed}</p><p className="text-[11px] text-muted-foreground">Top</p></div>
        </div>
        <div className="mt-4 flex items-center justify-between">
          <Badge variant="secondary">{v.colors.length} color{v.colors.length > 1 ? "s" : ""}</Badge>
          <div className="flex gap-2">
            <Link href={`/vehicles/${v.slug}`}><Button variant="outline" size="sm">View Details</Button></Link>
            <Link href={`/configure/${v.slug}`}><Button size="sm">Reserve</Button></Link>
          </div>
        </div>
      </CardContent>
    </Card>
  );
}
