import type { Metadata } from "next";
import { STATS } from "@/lib/data";

export const metadata: Metadata = { title: "About" };

export default function AboutPage() {
  return (
    <div className="mx-auto max-w-4xl px-4 py-20 sm:px-6">
      <p className="text-sm font-medium tracking-wide text-muted-foreground uppercase">About Us</p>
      <h1 className="font-display mt-2 text-4xl font-bold md:text-6xl">Not a dealership. An experience.</h1>
      <div className="mt-8 space-y-5 text-lg leading-relaxed text-muted-foreground">
        <p>
          Tesla Drive Elevate exists because buying the world&apos;s most advanced car should feel just as
          extraordinary as driving it. We curate every Tesla in our inventory, personally inspect every
          delivery, and stay by your side for the life of the vehicle.
        </p>
        <p>
          From your first configuration to your ten-thousandth mile, we&apos;re your single point of contact.
          No pressure. No pushy sales. Just a team of Tesla obsessives who care as much about your car as you do.
        </p>
      </div>
      <div className="mt-14 grid grid-cols-2 gap-6 border-t pt-10 md:grid-cols-4">
        {STATS.map((s) => (
          <div key={s.label} className="text-center">
            <p className="font-display text-3xl font-bold">{s.value}</p>
            <p className="mt-1 text-sm text-muted-foreground">{s.label}</p>
          </div>
        ))}
      </div>
    </div>
  );
}
