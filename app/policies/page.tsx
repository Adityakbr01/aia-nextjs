import { PoliciesPage } from "@/modules/legal";
import StaticPageShell from "../_components/StaticPageShell";
import { routePageMetadata } from "@/seo/server";

export const revalidate = 60;

export function generateMetadata() {
  return routePageMetadata("/policies");
}

export default function Page() {
  return (
    <StaticPageShell path="/policies">
      <PoliciesPage />
    </StaticPageShell>
  );
}
