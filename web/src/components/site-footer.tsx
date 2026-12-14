import Link from "next/link";

export function SiteFooter() {
  return (
    <footer className="border-t bg-surface">
      <div className="mx-auto max-w-7xl px-4 py-14 sm:px-6">
        <div className="grid gap-10 md:grid-cols-4">
          <div>
            <div className="font-display text-lg font-bold tracking-[0.35em] uppercase">Tesla</div>
            <p className="mt-1 text-sm font-medium">Drive Elevate</p>
            <p className="mt-3 max-w-xs text-sm text-muted-foreground">
              Premium Tesla dealership. Curated inventory, expert delivery, lifetime support.
            </p>
          </div>
          <div>
            <h4 className="font-display text-sm font-semibold">Vehicles</h4>
            <ul className="mt-4 space-y-2 text-sm text-muted-foreground">
              {["Model 3", "Model Y", "Model S", "Model X", "Cybertruck"].map((m) => (
                <li key={m}>
                  <Link href="/vehicles" className="hover:text-foreground">{m}</Link>
                </li>
              ))}
            </ul>
          </div>
          <div>
            <h4 className="font-display text-sm font-semibold">Company</h4>
            <ul className="mt-4 space-y-2 text-sm text-muted-foreground">
              {[["About", "/about"], ["Contact", "/contact"], ["Support", "/support"], ["Reserve", "/reserve"]].map(([label, href]) => (
                <li key={href}><Link href={href} className="hover:text-foreground">{label}</Link></li>
              ))}
            </ul>
          </div>
          <div>
            <h4 className="font-display text-sm font-semibold">Follow</h4>
            <ul className="mt-4 space-y-2 text-sm text-muted-foreground">
              <li><Link href="/about" className="hover:text-foreground">Instagram</Link></li>
              <li><Link href="/about" className="hover:text-foreground">X / Twitter</Link></li>
              <li><Link href="/about" className="hover:text-foreground">YouTube</Link></li>
            </ul>
          </div>
        </div>
        <div className="mt-12 border-t pt-6">
          <p className="max-w-3xl text-xs text-muted-foreground">
            Investment information shown on this platform is for demonstration purposes.
            This platform does not execute real stock trades or provide brokerage services.
          </p>
          <div className="mt-4 flex flex-col gap-2 text-xs text-muted-foreground sm:flex-row sm:items-center sm:justify-between">
            <span>© 2026 Tesla Drive Elevate. All rights reserved.</span>
            <span className="flex gap-4">
              <Link href="/about" className="hover:text-foreground">Privacy Policy</Link>
              <Link href="/about" className="hover:text-foreground">Terms</Link>
              <Link href="/contact" className="hover:text-foreground">Contact</Link>
            </span>
          </div>
        </div>
      </div>
    </footer>
  );
}
