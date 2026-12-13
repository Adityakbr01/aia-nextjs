import { CisaPage as CISAPage } from "@/modules/courses";
import StaticPageShell from "../_components/StaticPageShell";
import { routePageMetadata } from "@/seo/server";

export const revalidate = 60;

export function generateMetadata() {
  return routePageMetadata("/cisa");
}

export default function Page() {
  return (
    <StaticPageShell path="/cisa" bannerSlug="cisa">
      <CISAPage />
    </StaticPageShell>
  );
}
