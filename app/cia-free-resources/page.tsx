import { CiaFreeResourcesPage } from "@/modules/free-resources";
import StaticPageShell from "../_components/StaticPageShell";
import { routePageMetadata } from "@/seo/server";

export const revalidate = 60;

export function generateMetadata() {
  return routePageMetadata("/cia-free-resources");
}

export default function Page() {
  return (
    <StaticPageShell path="/cia-free-resources" bannerSlug="cia-free-resources">
      <CiaFreeResourcesPage />
    </StaticPageShell>
  );
}
