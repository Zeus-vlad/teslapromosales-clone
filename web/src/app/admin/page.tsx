import type { Metadata } from "next";
import { AdminView } from "@/components/admin-view";

export const metadata: Metadata = { title: "Admin — Tesla Drive Elevate" };

export default function AdminPage() {
  return <AdminView />;
}
