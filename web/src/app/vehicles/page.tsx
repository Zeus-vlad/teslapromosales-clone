import type { Metadata } from "next";
import { VehiclesBrowser } from "@/components/vehicles-browser";

export const metadata: Metadata = { title: "Vehicles" };

export default function VehiclesPage() {
  return <VehiclesBrowser />;
}
