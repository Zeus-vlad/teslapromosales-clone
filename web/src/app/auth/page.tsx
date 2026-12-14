import type { Metadata } from "next";
import { AuthView } from "@/components/auth-view";

export const metadata: Metadata = { title: "Staff sign in" };

export default function AuthPage() {
  return <AuthView />;
}
