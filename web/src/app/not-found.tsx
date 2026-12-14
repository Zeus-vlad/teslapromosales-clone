"use client";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Button } from "@/components/ui/button";
import { TrackDetail } from "@/components/track-detail";

export default function NotFound() {
  const pathname = usePathname();
  const m = pathname.match(/track\/([^/]+)/);
  if (m) return <TrackDetail number={decodeURIComponent(m[1])} />;
  return (
    <div className="mx-auto flex min-h-[60vh] max-w-xl flex-col items-center justify-center px-4 text-center sm:px-6">
      <p className="font-display text-6xl font-bold tracking-tight">404</p>
      <h1 className="font-display mt-3 text-2xl font-bold">Off the map.</h1>
      <p className="mt-2 text-sm text-muted-foreground">This page took a supercharger detour.</p>
      <Link href="/" className="mt-6"><Button>Back home</Button></Link>
    </div>
  );
}
