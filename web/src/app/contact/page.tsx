import type { Metadata } from "next";
import { SiteHeader } from "@/components/site-header";
import { SiteFooter } from "@/components/site-footer";
import { ContactView } from "@/components/contact-view";

export const metadata: Metadata = { title: "Contact — Tesla Drive Elevate" };

export default function ContactPage() {
  return (
    <div className="min-h-screen bg-background text-foreground">
      <SiteHeader />
      <ContactView />
      <SiteFooter />
    </div>
  );
}
