import VehicleDetailPage from "@/components/vehicle-detail-view";

export function generateStaticParams() {
  return ["model-3", "model-y", "model-yl", "cybertruck"].map((slug) => ({ slug }));
}

export default function Page() {
  return <VehicleDetailPage />;
}
