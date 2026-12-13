import { CamsFreeResourcesPage } from "@/modules/free-resources";
import StaticPageShell from "../_components/StaticPageShell";
import { routePageMetadata } from "@/seo/server";

export const revalidate = 60;

export function generateMetadata() {
  return routePageMetadata("/cams-free-resources");
}

export default function Page() {
  return (
    <StaticPageShell path="/cams-free-resources" bannerSlug="cams-free-resources">
      <CamsFreeResourcesPage />
    </StaticPageShell>
  );
}
