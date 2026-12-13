import { CfeCurriculumPage as CFECurriculumPage } from "@/modules/courses";
import StaticPageShell from "../_components/StaticPageShell";
import { routePageMetadata } from "@/seo/server";

export const revalidate = 60;

export function generateMetadata() {
  return routePageMetadata("/cfe-curriculum");
}

export default function Page() {
  return (
    <StaticPageShell path="/cfe-curriculum" bannerSlug="cfe-curriculum">
      <CFECurriculumPage />
    </StaticPageShell>
  );
}
