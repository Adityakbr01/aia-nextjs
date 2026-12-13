import { ThankYouPage } from "@/modules/thank-you";
import StaticPageShell from "../_components/StaticPageShell";
import { routePageMetadata } from "@/seo/server";

export const revalidate = 60;

export function generateMetadata() {
  return routePageMetadata("/thank-you");
}

export default function Page() {
  return (
    <StaticPageShell path="/thank-you">
      <ThankYouPage />
    </StaticPageShell>
  );
}
