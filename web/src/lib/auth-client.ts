"use client";
/**
 * Auth client with two modes:
 *  - Neon Auth (managed Better Auth) when NEXT_PUBLIC_NEON_AUTH_URL is set
 *  - demo session (localStorage) for the static export
 * Both keep a local session record so the UI (admin gate) works offline.
 */
import * as React from "react";
import { createAuthClient } from "@neon/auth";
import { store, type Session } from "./store";

const AUTH_URL = process.env.NEXT_PUBLIC_NEON_AUTH_URL ?? "";

type AuthCall<T> = Promise<{ data?: T; error?: { message?: string } }>;
type AuthClient = {
  signIn: { email: (d: { email: string; password: string; rememberMe?: boolean }) => AuthCall<{ user: { email: string; name?: string; role?: string } }> };
  signUp: { email: (d: { email: string; password: string; name?: string }) => AuthCall<{ user: { email: string; name?: string; role?: string } }> };
  getSession: () => AuthCall<{ user: { email: string; name?: string; role?: string } }>;
};

let client: AuthClient | null = null;

function authClient(): AuthClient | null {
  if (!AUTH_URL) return null;
  if (!client) {
    try {
      client = createAuthClient(AUTH_URL) as unknown as AuthClient;
    } catch {
      return null;
    }
  }
  return client;
}

export function useSession(): Session | null {
  const [sess, setSess] = React.useState<Session | null>(null);
  React.useEffect(() => {
    let alive = true;
    (async () => {
      const c = authClient();
      if (c) {
        try {
          const res = await c.getSession();
          const user = res?.data?.user;
          if (alive && user?.email) {
            setSess({ email: user.email, name: user.name ?? "", role: (user.role as Session["role"]) ?? "staff" });
            return;
          }
        } catch {
          /* fall through to demo session */
        }
      }
      if (alive) setSess(store.session());
    })();
    return () => { alive = false; };
  }, []);
  return sess;
}

export async function signInWithAuth(email: string, password: string): Promise<Session> {
  const c = authClient();
  if (c) {
    const res = await c.signIn.email({ email, password });
    if (res?.error) throw new Error(res.error.message ?? "Sign in failed.");
  }
  const name = email.split("@")[0].replace(/[._-]+/g, " ");
  const sess: Session = { email, name, role: "staff" };
  store.signIn(sess);
  return sess;
}

export async function signUpWithAuth(email: string, password: string, name: string): Promise<Session> {
  const c = authClient();
  if (c) {
    const res = await c.signUp.email({ email, password, name });
    if (res?.error) throw new Error(res.error.message ?? "Sign up failed.");
  }
  const sess: Session = { email, name: name || email.split("@")[0], role: "staff" };
  store.signIn(sess);
  return sess;
}
