import { AiaTimesPage } from "@/modules/aia-times";
import StaticPageShell from "../_components/StaticPageShell";
import { routePageMetadata } from "@/seo/server";

export const revalidate = 60;

export function generateMetadata() {
  return routePageMetadata("/aia-times");
}

export default function Page() {
  return (
    <StaticPageShell path="/aia-times">
      <AiaTimesPage />
    </StaticPageShell>
  );
}
