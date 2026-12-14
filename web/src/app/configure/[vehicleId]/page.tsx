import type { Metadata } from "next";
import { VEHICLES } from "@/lib/data";
import { Configurator } from "@/components/configurator";

export function generateStaticParams() {
  return VEHICLES.map((v) => ({ vehicleId: v.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ vehicleId: string }> }): Promise<Metadata> {
  const { vehicleId } = await params;
  const v = VEHICLES.find((x) => x.slug === vehicleId);
  return { title: v ? `Configure your ${v.name}` : "Configure" };
}

export default async function ConfigurePage({ params }: { params: Promise<{ vehicleId: string }> }) {
  const { vehicleId } = await params;
  return <Configurator vehicleId={vehicleId} />;
}
