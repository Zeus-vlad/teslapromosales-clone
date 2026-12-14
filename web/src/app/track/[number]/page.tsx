import type { Metadata } from "next";
import { TrackDetail } from "@/components/track-detail";

export function generateStaticParams() {
  // one exported shell; every other tracking number is handled client-side
  // via the 404 fallback on GitHub Pages (and natively in server mode)
  return [{ number: "TES-TRACK" }];
}

export async function generateMetadata({ params }: { params: Promise<{ number: string }> }): Promise<Metadata> {
  const { number } = await params;
  return { title: `Track ${number}` };
}

export default async function TrackPage({ params }: { params: Promise<{ number: string }> }) {
  const { number } = await params;
  return <TrackDetail number={number} />;
}
