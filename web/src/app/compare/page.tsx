import type { Metadata } from "next";
import { SiteHeader } from "@/components/site-header";
import { SiteFooter } from "@/components/site-footer";
import { CompareView } from "@/components/compare-view";

export const metadata: Metadata = { title: "Compare — Tesla Drive Elevate" };

export default function ComparePage() {
  return (
    <div className="min-h-screen bg-background text-foreground">
      <SiteHeader />
      <CompareView />
      <SiteFooter />
    </div>
  );
}
