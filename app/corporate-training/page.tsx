import { CorporateTrainingPage } from "@/modules/corporate-training";
import StaticPageShell from "../_components/StaticPageShell";
import { routePageMetadata } from "@/seo/server";

export const revalidate = 60;

export function generateMetadata() {
  return routePageMetadata("/corporate-training");
}

export default function Page() {
  return (
    <StaticPageShell path="/corporate-training" bannerSlug="corporate-training">
      <CorporateTrainingPage />
    </StaticPageShell>
  );
}
