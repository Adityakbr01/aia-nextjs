import { EnrollPage } from "@/modules/enroll";
import StaticPageShell from "../_components/StaticPageShell";
import { routePageMetadata } from "@/seo/server";

export const revalidate = 60;

export function generateMetadata() {
  return routePageMetadata("/enroll-now");
}

export default function Page() {
  return (
    <StaticPageShell path="/enroll-now">
      <EnrollPage />
    </StaticPageShell>
  );
}
