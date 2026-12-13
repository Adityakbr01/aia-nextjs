import { CisaFreeResourcesPage } from "@/modules/free-resources";
import StaticPageShell from "../_components/StaticPageShell";
import { routePageMetadata } from "@/seo/server";

export const revalidate = 60;

export function generateMetadata() {
  return routePageMetadata("/cisa-free-resources");
}

export default function Page() {
  return (
    <StaticPageShell path="/cisa-free-resources" bannerSlug="cisa-free-resources">
      <CisaFreeResourcesPage />
    </StaticPageShell>
  );
}
