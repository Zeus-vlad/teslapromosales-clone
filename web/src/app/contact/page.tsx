import type { Metadata } from "next";
import { ContactView } from "@/components/contact-view";

export const metadata: Metadata = { title: "Contact — Tesla Drive Elevate" };

export default function ContactPage() {
  return (
    <div className="min-h-screen bg-background text-foreground">
      <ContactView />
    </div>
  );
}
