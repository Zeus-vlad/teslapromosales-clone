import type { Metadata } from "next";
import { CompareView } from "@/components/compare-view";

export const metadata: Metadata = { title: "Compare — Tesla Drive Elevate" };

export default function ComparePage() {
  return (
    <div className="min-h-screen bg-background text-foreground">
      <CompareView />
    </div>
  );
}
