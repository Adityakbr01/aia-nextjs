import { AboutPage } from "@/modules/about";
import StaticPageShell from "../_components/StaticPageShell";
import { routePageMetadata } from "@/seo/server";

export const revalidate = 60;

export function generateMetadata() {
  return routePageMetadata("/about-aia");
}

export default function Page() {
  return (
    <StaticPageShell path="/about-aia" bannerSlug="about-aia">
      <AboutPage />
    </StaticPageShell>
  );
}
