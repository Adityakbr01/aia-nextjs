import { AlumniPage as AlumniNetworkPage } from "@/modules/alumni";
import StaticPageShell from "../_components/StaticPageShell";
import { routePageMetadata } from "@/seo/server";

export const revalidate = 60;

export function generateMetadata() {
  return routePageMetadata("/alumni-network");
}

export default function Page() {
  return (
    <StaticPageShell path="/alumni-network" seedPassoutYear>
      <AlumniNetworkPage />
    </StaticPageShell>
  );
}
