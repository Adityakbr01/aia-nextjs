import { TermsAndConditionsPage as TermsPage } from "@/modules/legal";
import StaticPageShell from "../_components/StaticPageShell";
import { routePageMetadata } from "@/seo/server";

export const revalidate = 60;

export function generateMetadata() {
  return routePageMetadata("/terms-and-conditions");
}

export default function Page() {
  return (
    <StaticPageShell path="/terms-and-conditions">
      <TermsPage />
    </StaticPageShell>
  );
}
