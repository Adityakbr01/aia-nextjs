import { ContactPage } from "@/modules/contact";
import StaticPageShell from "../_components/StaticPageShell";
import { routePageMetadata } from "@/seo/server";

export const revalidate = 60;

export function generateMetadata() {
  return routePageMetadata("/contact");
}

export default function Page() {
  return (
    <StaticPageShell path="/contact">
      <ContactPage />
    </StaticPageShell>
  );
}
