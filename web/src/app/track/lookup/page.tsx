import type { Metadata } from "next";
import { TrackLookup } from "@/components/track-lookup";

export const metadata: Metadata = { title: "Track Order" };

export default function TrackLookupPage() {
  return <TrackLookup />;
}
