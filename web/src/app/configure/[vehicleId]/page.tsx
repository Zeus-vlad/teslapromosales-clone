import ConfigurePage from "@/components/configure-view";

export function generateStaticParams() {
  return ["model-3", "model-y", "model-yl", "cybertruck"].map((vehicleId) => ({ vehicleId }));
}

export default function Page() {
  return <ConfigurePage />;
}
