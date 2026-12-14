"use client";
import * as React from "react";
import { useRouter } from "next/navigation";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Tabs, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { signInWithAuth, signUpWithAuth, useSession } from "@/lib/auth-client";
import { store } from "@/lib/store";

export function AuthView() {
  const [mode, setMode] = React.useState<"signin" | "signup">("signin");
  const [email, setEmail] = React.useState("");
  const [password, setPassword] = React.useState("");
  const [name, setName] = React.useState("");
  const [error, setError] = React.useState<string | null>(null);
  const [busy, setBusy] = React.useState(false);
  const router = useRouter();
  const session = useSession();

  React.useEffect(() => {
    if (session) router.push("/admin");
  }, [session, router]);

  const submit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError(null); setBusy(true);
    try {
      if (mode === "signin") await signInWithAuth(email, password);
      else await signUpWithAuth(email, password, name);
      router.push("/admin");
    } catch (err) {
      setError(err instanceof Error ? err.message : "Sign in failed.");
    } finally {
      setBusy(false);
    }
  };

  return (
    <div className="mx-auto flex min-h-[70vh] max-w-md flex-col justify-center px-4 py-16 sm:px-6">
      <div className="text-center">
        <div className="font-display text-lg font-bold tracking-[0.35em] uppercase">Tesla</div>
        <h1 className="font-display mt-3 text-3xl font-bold">Staff sign in</h1>
        <p className="mt-2 text-sm text-muted-foreground">Access the Tesla Drive Elevate admin console.</p>
      </div>

      <Card className="mt-8">
        <CardContent className="p-6">
          <Tabs value={mode} onValueChange={(v) => setMode(v as "signin" | "signup")}>
            <TabsList className="w-full">
              <TabsTrigger value="signin">Sign in</TabsTrigger>
              <TabsTrigger value="signup">Sign up</TabsTrigger>
            </TabsList>
          </Tabs>

          <form onSubmit={submit} className="mt-5 space-y-4">
            {mode === "signup" && (
              <div><Label htmlFor="aname">Full name</Label><Input id="aname" required className="mt-1.5" value={name} onChange={(e) => setName(e.target.value)} placeholder="Alex Rivera" /></div>
            )}
            <div><Label htmlFor="aemail">Email</Label><Input id="aemail" type="email" required autoComplete="email" className="mt-1.5" value={email} onChange={(e) => setEmail(e.target.value)} placeholder="staff@teslaelevate.com" /></div>
            <div><Label htmlFor="apass">Password</Label><Input id="apass" type="password" required autoComplete={mode === "signin" ? "current-password" : "new-password"} className="mt-1.5" value={password} onChange={(e) => setPassword(e.target.value)} placeholder="••••••••" /></div>
            {error && <p className="rounded-md bg-destructive/10 px-3 py-2 text-sm text-destructive">{error}</p>}
            <Button type="submit" className="w-full" disabled={busy}>{busy ? "Working…" : mode === "signin" ? "Sign in" : "Create account"}</Button>
          </form>

          <p className="mt-4 text-center text-sm text-muted-foreground">
            {mode === "signin" ? "Need an account? " : "Already have an account? "}
            <button type="button" className="font-medium underline-offset-4 hover:underline"
              onClick={() => setMode(mode === "signin" ? "signup" : "signin")}>
              {mode === "signin" ? "Sign up" : "Sign in"}
            </button>
          </p>
        </CardContent>
      </Card>

      <p className="mt-5 text-center text-xs text-muted-foreground">
        First signed-in user can promote themselves to admin via the SQL console.
        After that, admins manage roles.
      </p>
    </div>
  );
}
