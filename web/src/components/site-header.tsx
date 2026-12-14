"use client";
import * as React from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";

const NAV = [
  { href: "/", label: "Home" },
  { href: "/vehicles", label: "Vehicles" },
  { href: "/inventory", label: "Inventory" },
  { href: "/invest", label: "Invest" },
  { href: "/portfolio", label: "Portfolio" },
  { href: "/reserve", label: "Reserve" },
  { href: "/compare", label: "Compare" },
  { href: "/track/lookup", label: "Track Order" },
  { href: "/about", label: "About" },
  { href: "/contact", label: "Contact" },
  { href: "/support", label: "Support" },
];

export function SiteHeader() {
  const pathname = usePathname();
  const [open, setOpen] = React.useState(false);
  const [scrolled, setScrolled] = React.useState(false);

  React.useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  React.useEffect(() => { setOpen(false); }, [pathname]);

  const isActive = (href: string) =>
    href === "/" ? pathname === "/" : pathname.startsWith(href);

  return (
    <>
      <header
        className={`fixed inset-x-0 top-0 z-50 transition-all duration-300 ease-out py-4 sm:py-6 ${
          scrolled ? "bg-black/80 backdrop-blur-xl" : "bg-transparent"
        } translate-y-0`}
      >
        <div className="mx-auto grid max-w-7xl grid-cols-[minmax(0,1fr)_auto] items-center gap-3 px-4 sm:px-6 md:px-12 xl:grid-cols-[auto_minmax(0,1fr)_auto] xl:gap-4">
          {/* Logo */}
          <a
            aria-label="Tesla Drive Elevate home"
            className="flex min-w-0 items-center leading-none text-white active"
            href="/"
          >
            <span
              aria-label="Tesla"
              role="img"
              className="inline-block select-none text-[1.1rem] sm:text-[1.35rem] md:text-[1.7rem]"
              style={{
                fontFamily: '"Sora", "Space Grotesk", "Inter", sans-serif',
                fontWeight: 800,
                letterSpacing: "0.3em",
                textIndent: "0.3em",
                lineHeight: 1,
                color: "#FFFFFF",
                WebkitFontSmoothing: "antialiased",
                MozOsxFontSmoothing: "grayscale",
                textRendering: "geometricPrecision",
                fontFeatureSettings: '"ss01"',
                filter: "drop-shadow(0 2px 10px rgba(0,0,0,0.45))",
              }}
            >
              TESLA
            </span>
          </a>

          {/* Desktop nav */}
          <nav className="hidden min-w-0 items-center justify-end gap-0 xl:flex">
            {NAV.map((item) => (
              <a
                key={item.href}
                className={`whitespace-nowrap rounded-full px-3 py-2 text-sm font-medium transition-colors hover:text-white hover:bg-white/10 ${
                  isActive(item.href) ? "text-white" : "text-white/75"
                }`}
                href={item.href}
                data-status={isActive(item.href) ? "active" : undefined}
                aria-current={isActive(item.href) ? "page" : undefined}
              >
                {item.label}
              </a>
            ))}
          </nav>

          {/* Right actions */}
          <div className="flex shrink-0 items-center gap-2">
            <a
              aria-label="Sign in"
              href="/auth"
              className="hidden rounded-full p-2 transition xl:inline-flex border border-white/25 text-white/80 hover:bg-white/10 hover:text-white"
            >
              <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="lucide lucide-user h-4 w-4">
                <path d="M19 21v-2a4 4 0 0 0-4-4H9a4 4 0 0 0-4 4v2" /><circle cx="12" cy="7" r="4" />
              </svg>
            </a>
            <a
              className="hidden rounded-full bg-black px-5 py-2 text-xs font-bold uppercase tracking-wider text-white transition-all hover:bg-black/85 xl:inline-flex"
              href="/reserve"
            >
              Reserve
            </a>
            {/* Mobile menu button */}
            <button
              className="rounded-full p-2.5 backdrop-blur-xl border transition xl:hidden bg-white/15 border-white/25 text-white hover:bg-white/25"
              onClick={() => setOpen(!open)}
              aria-label="Menu"
            >
              {open ? (
                <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="lucide lucide-x h-5 w-5">
                  <path d="M18 6 6 18" /><path d="m6 6 12 12" />
                </svg>
              ) : (
                <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="lucide lucide-menu h-5 w-5">
                  <line x1="4" x2="20" y1="6" y2="6" /><line x1="4" x2="20" y1="12" y2="12" /><line x1="4" x2="20" y1="18" y2="18" />
                </svg>
              )}
            </button>
          </div>
        </div>
      </header>

      {/* Mobile overlay */}
      <div
        className={`fixed inset-0 z-[60] bg-black transition-opacity duration-500 xl:hidden ${
          open ? "opacity-100" : "opacity-0 pointer-events-none"
        }`}
      >
        <div className="flex h-[100dvh] flex-col">
          <div className="flex shrink-0 items-center justify-between px-5 py-4 sm:px-6 sm:py-5">
            <span
              aria-label="Tesla"
              role="img"
              className="inline-block select-none text-xl sm:text-2xl"
              style={{
                fontFamily: '"Sora", "Space Grotesk", "Inter", sans-serif',
                fontWeight: 800, letterSpacing: "0.3em", textIndent: "0.3em",
                lineHeight: 1, color: "#FFFFFF",
              }}
            >
              TESLA
            </span>
            <button
              className="rounded-full p-2 text-white transition hover:bg-white/10"
              onClick={() => setOpen(false)}
              aria-label="Close"
            >
              <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="lucide lucide-x h-5 w-5">
                <path d="M18 6 6 18" /><path d="m6 6 12 12" />
              </svg>
            </button>
          </div>
          <nav className="flex flex-1 flex-col justify-center gap-0 overflow-y-auto overscroll-contain px-5 py-2 sm:px-8">
            {NAV.map((item) => (
              <a
                key={item.href}
                className="group flex items-center justify-between gap-3 border-b border-white/10 py-3.5 text-2xl font-medium tracking-tight text-white transition hover:text-white"
                href={item.href}
              >
                <span className="min-w-0 truncate">{item.label}</span>
                <span className="shrink-0 text-lg text-white/60 transition group-hover:translate-x-1 group-hover:text-white">→</span>
              </a>
            ))}
          </nav>
          <div className="shrink-0 p-5 sm:p-8">
            <a className="btn-secondary-light w-full" href="/reserve">
              Reserve Yours
            </a>
          </div>
        </div>
      </div>
    </>
  );
}
