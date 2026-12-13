import { FilterPage } from "@/modules/alumni";
import StaticPageShell from "../_components/StaticPageShell";
import { routePageMetadata } from "@/seo/server";

export const revalidate = 60;

export function generateMetadata() {
  return routePageMetadata("/fillter");
}

export default function Page() {
  return (
    <StaticPageShell path="/fillter" seedPassoutYear>
      <FilterPage />
    </StaticPageShell>
  );
}
