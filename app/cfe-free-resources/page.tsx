import { CfeFreeResourcesPage } from "@/modules/free-resources";
import StaticPageShell from "../_components/StaticPageShell";
import { routePageMetadata } from "@/seo/server";

export const revalidate = 60;

export function generateMetadata() {
  return routePageMetadata("/cfe-free-resources");
}

export default function Page() {
  return (
    <StaticPageShell path="/cfe-free-resources" bannerSlug="cfe-free-resources">
      <CfeFreeResourcesPage />
    </StaticPageShell>
  );
}
