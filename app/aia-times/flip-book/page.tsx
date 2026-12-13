import FlipbookPage from "@/modules/aia-times/components/flipbook-section";
import StaticPageShell from "../../_components/StaticPageShell";
import { routePageMetadata } from "@/seo/server";

export const revalidate = 60;

export function generateMetadata() {
  return routePageMetadata("/aia-times/flip-book");
}

export default function Page() {
  return (
    <StaticPageShell path="/aia-times/flip-book">
      <FlipbookPage />
    </StaticPageShell>
  );
}
