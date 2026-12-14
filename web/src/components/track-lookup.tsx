"use client";
import * as React from "react";
import { useRouter } from "next/navigation";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";

export function TrackLookup() {
  const [value, setValue] = React.useState("");
  const router = useRouter();
  return (
    <div className="mx-auto flex min-h-[60vh] max-w-xl flex-col items-center justify-center px-4 py-20 text-center sm:px-6">
      <p className="text-sm font-medium tracking-wide text-muted-foreground uppercase">Order tracking</p>
      <h1 className="font-display mt-2 text-4xl font-bold md:text-5xl">Where&apos;s my Tesla?</h1>
      <p className="mt-4 text-muted-foreground">Enter your tracking number (starts with TES-) to see live status.</p>
      <form className="mt-8 flex w-full max-w-md gap-2"
        onSubmit={(e) => { e.preventDefault(); if (value.trim()) router.push(`/track/${encodeURIComponent(value.trim())}`); }}>
        <Input placeholder="TES-XXXXXXXX" value={value} onChange={(e) => setValue(e.target.value)} className="font-mono" />
        <Button type="submit">Lookup</Button>
      </form>
    </div>
  );
}
