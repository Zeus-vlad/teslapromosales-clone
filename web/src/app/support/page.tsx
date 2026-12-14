import type { Metadata } from "next";
import { SUPPORT_TOPICS, FAQS } from "@/lib/data";
import { Card, CardContent } from "@/components/ui/card";

export const metadata: Metadata = { title: "Support" };

export default function SupportPage() {
  return (
    <div className="mx-auto max-w-5xl px-4 py-14 sm:px-6">
      <p className="text-sm font-medium tracking-wide text-muted-foreground uppercase">Support</p>
      <h1 className="font-display mt-2 text-4xl font-bold md:text-5xl">How can we help?</h1>
      <p className="mt-4 max-w-xl text-muted-foreground">Lifetime concierge support. Pick a topic or ask us anything.</p>

      <div className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {SUPPORT_TOPICS.map((t) => (
          <Card key={t.title} className="gap-2 py-5 transition-shadow hover:shadow-md">
            <CardContent>
              <h3 className="font-display font-semibold">{t.title}</h3>
              <p className="mt-1.5 text-sm text-muted-foreground">{t.desc}</p>
            </CardContent>
          </Card>
        ))}
      </div>

      <h2 className="font-display mt-14 text-2xl font-bold">Common questions</h2>
      <div className="mt-5 divide-y rounded-xl border">
        {FAQS.map((f) => (
          <details key={f.q} className="group px-5 py-4">
            <summary className="flex cursor-pointer list-none items-center justify-between text-sm font-medium">
              {f.q}
              <span className="text-muted-foreground transition-transform group-open:rotate-45">+</span>
            </summary>
            <p className="mt-3 text-sm text-muted-foreground">{f.a}</p>
          </details>
        ))}
      </div>
    </div>
  );
}
