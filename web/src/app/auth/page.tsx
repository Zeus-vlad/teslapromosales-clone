"use client";
import * as React from "react";
import { SiteHeader } from "@/components/site-header";
import { SiteFooter } from "@/components/site-footer";

export default function AuthPage() {
  const [mode, setMode] = React.useState<"signin" | "signup">("signin");
  const [email, setEmail] = React.useState("");
  const [password, setPassword] = React.useState("");
  const [loading, setLoading] = React.useState(false);

  const submit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    // Demo auth: store session in localStorage
    setTimeout(() => {
      localStorage.setItem("tde-session", JSON.stringify({
        email, name: email.split("@")[0], role: "admin", signedIn: new Date().toISOString(),
      }));
      window.location.href = "/admin";
    }, 600);
  };

  return (
    <div className="min-h-screen bg-background text-foreground">
      <SiteHeader />

      <div className="grid min-h-screen place-items-center bg-background px-6">
        <div className="w-full max-w-md rounded-3xl border border-black/10 bg-white shadow-[0_2px_10px_-4px_rgba(0,0,0,0.08)] p-8">
          <div className="mb-6 grid h-12 w-12 place-items-center rounded-2xl bg-[color:var(--tesla-red)]/10 text-[color:var(--tesla-red)]">
            <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="lucide lucide-log-in h-5 w-5"><path d="m10 17 5-5-5-5" /><path d="M15 12H3" /><path d="M15 3h2a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2h-2" /></svg>
          </div>

          <h1 className="text-3xl font-semibold tracking-tight">
            {mode === "signin" ? "Staff sign in" : "Create account"}
          </h1>
          <p className="mt-2 text-sm text-muted-foreground">
            {mode === "signin"
              ? "Access the Tesla Drive Elevate admin console."
              : "Join the Tesla Drive Elevate concierge platform."}
          </p>

          <form onSubmit={submit} className="mt-6 space-y-4">
            <div>
              <label className="mb-1.5 block text-xs uppercase tracking-widest text-muted-foreground">Email</label>
              <input required type="email" placeholder="you@example.com" value={email} onChange={(e) => setEmail(e.target.value)}
                className="w-full rounded-xl border border-black/10 bg-white px-4 py-3 text-sm outline-none focus:border-[color:var(--tesla-red)]" />
            </div>
            <div>
              <label className="mb-1.5 block text-xs uppercase tracking-widest text-muted-foreground">Password</label>
              <input required type="password" placeholder="••••••••" value={password} onChange={(e) => setPassword(e.target.value)}
                className="w-full rounded-xl border border-black/10 bg-white px-4 py-3 text-sm outline-none focus:border-[color:var(--tesla-red)]" />
            </div>
            <button type="submit" disabled={loading} className="btn-primary-red w-full disabled:opacity-60">
              {loading ? "Signing in…" : mode === "signin" ? "Sign in" : "Create account"}
            </button>
          </form>

          <button onClick={() => setMode(mode === "signin" ? "signup" : "signin")}
            className="mt-4 w-full text-center text-sm text-muted-foreground hover:text-foreground">
            {mode === "signin" ? "Need an account? Sign up" : "Have an account? Sign in"}
          </button>

          <p className="mt-6 text-xs text-muted-foreground">
            First signed-in user can promote themselves to admin.
          </p>
        </div>
      </div>

      <SiteFooter />
    </div>
  );
}
