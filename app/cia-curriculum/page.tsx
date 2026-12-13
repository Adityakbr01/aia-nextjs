import { CiaCurriculumPage as CIACurriculumPage } from "@/modules/courses";
import StaticPageShell from "../_components/StaticPageShell";
import { routePageMetadata } from "@/seo/server";

export const revalidate = 60;

export function generateMetadata() {
  return routePageMetadata("/cia-curriculum");
}

export default function Page() {
  return (
    <StaticPageShell path="/cia-curriculum" bannerSlug="cia-curriculum">
      <CIACurriculumPage />
    </StaticPageShell>
  );
}
