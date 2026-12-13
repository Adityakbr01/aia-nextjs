import { CiaChallengePage as CIAChallengePage } from "@/modules/courses";
import StaticPageShell from "../_components/StaticPageShell";
import { routePageMetadata } from "@/seo/server";

export const revalidate = 60;

export function generateMetadata() {
  return routePageMetadata("/cia-challenge-curriculum");
}

export default function Page() {
  return (
    <StaticPageShell path="/cia-challenge-curriculum" bannerSlug="cia-challenge-curriculum">
      <CIAChallengePage />
    </StaticPageShell>
  );
}
