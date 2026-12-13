import { CamsPage as CAMSPage } from "@/modules/courses";
import StaticPageShell from "../_components/StaticPageShell";
import { routePageMetadata } from "@/seo/server";

export const revalidate = 60;

export function generateMetadata() {
  return routePageMetadata("/cams");
}

export default function Page() {
  return (
    <StaticPageShell path="/cams" bannerSlug="cams">
      <CAMSPage />
    </StaticPageShell>
  );
}
