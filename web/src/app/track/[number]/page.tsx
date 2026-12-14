import TrackDetailPage from "@/components/track-detail-view";

export function generateStaticParams() {
  return ["TES-1001", "TES-1002", "TES-1003", "TES-1004", "TES-1005"].map((number) => ({ number }));
}

export default function Page() {
  return <TrackDetailPage />;
}
