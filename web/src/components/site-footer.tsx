"use client";
import Link from "next/link";

const SOCIAL = [
  { label: "Twitter", d: "M22 4s-.7 2.1-2 3.4c1.6 10-9.4 17.3-18 11.6 2.2.1 4.4-.6 6-2C3 15.5.5 9.6 3 5c2.2 2.6 5.6 4.1 9 4-.9-4.2 4-6.6 7-3.8 1.1 0 3-1.2 3-1.2z" },
  { label: "Instagram", d: "M16 3.13a6 6 0 0 1 4.87 4.87M16 3.13A6 6 0 0 0 11.13 8M16 3.13a6 6 0 0 1 4.87 4.87M21 16v2a5 5 0 0 1-5 5H8a5 5 0 0 1-5-5V8a5 5 0 0 1 5-5h2M12 15a3 3 0 1 0 0-6 3 3 0 0 0 0 6z" },
  { label: "YouTube", d: "M2.5 17a24.12 24.12 0 0 1 0-10 2 2 0 0 1 1.4-1.4 49.56 49.56 0 0 1 16.2 0A2 2 0 0 1 21.5 7a24.12 24.12 0 0 1 0 10 2 2 0 0 1-1.4 1.4 49.55 49.55 0 0 1-16.2 0A2 2 0 0 1 2.5 17M10 15l5-3-5-3z" },
  { label: "Facebook", d: "M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z" },
];

export function SiteFooter() {
  return (
    <footer className="border-t border-black/10 bg-white shadow-[0_2px_10px_-4px_rgba(0,0,0,0.08)] py-16">
      <div className="mx-auto max-w-7xl px-4 sm:px-6">
        <div className="grid gap-12 md:grid-cols-4">
          {/* Brand */}
          <div>
            <div className="text-lg font-semibold tracking-tight">
              Tesla Drive <span className="text-gradient-red">Elevate</span>
            </div>
            <p className="mt-3 text-sm text-muted-foreground">
              Premium Tesla dealership. Curated inventory, expert delivery, lifetime support.
            </p>
          </div>

          {/* Vehicles */}
          <div>
            <h4 className="text-xs font-semibold uppercase tracking-widest text-muted-foreground">Vehicles</h4>
            <ul className="mt-4 space-y-2 text-sm">
              {[
                { label: "Model 3", href: "/vehicles/model-3" },
                { label: "Model Y", href: "/vehicles/model-y" },
                { label: "Model S", href: "/vehicles" },
                { label: "Model X", href: "/vehicles" },
                { label: "Cybertruck", href: "/vehicles/cybertruck" },
              ].map((l) => (
                <li key={l.label}>
                  <Link href={l.href} className="hover:text-[color:var(--tesla-red)]">{l.label}</Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Company */}
          <div>
            <h4 className="text-xs font-semibold uppercase tracking-widest text-muted-foreground">Company</h4>
            <ul className="mt-4 space-y-2 text-sm">
              {[
                { label: "About", href: "/about" },
                { label: "Contact", href: "/contact" },
                { label: "Support", href: "/support" },
                { label: "Reserve", href: "/reserve" },
              ].map((l) => (
                <li key={l.label}>
                  <Link href={l.href} className="hover:text-[color:var(--tesla-red)]">{l.label}</Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Follow */}
          <div>
            <h4 className="text-xs font-semibold uppercase tracking-widest text-muted-foreground">Follow</h4>
            <div className="mt-4 flex gap-3">
              {SOCIAL.map((s) => (
                <a
                  key={s.label}
                  href="#"
                  aria-label={s.label}
                  className="grid h-10 w-10 place-items-center rounded-full border border-black/10 text-muted-foreground transition hover:border-[color:var(--tesla-red)] hover:text-[color:var(--tesla-red)]"
                >
                  <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="lucide lucide-icon h-4 w-4">
                    <path d={s.d} />
                  </svg>
                </a>
              ))}
            </div>
          </div>
        </div>

        {/* Bottom bar */}
        <div className="mt-12 flex flex-col items-center justify-between gap-4 border-t border-black/10 pt-8 text-xs text-muted-foreground sm:flex-row">
          <p>© 2026 Tesla Drive Elevate. All rights reserved.</p>
          <div className="flex gap-6">
            <a href="#" className="hover:text-foreground">Privacy Policy</a>
            <a href="#" className="hover:text-foreground">Terms</a>
            <Link href="/contact" className="hover:text-foreground">Contact</Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
