import type { Metadata } from "next";
import NotFoundPage from "@/components/common/not-found";
import JsonLd from "@/seo/components/JsonLd";
import { getRouteSeo } from "@/seo/server";

export const metadata: Metadata = {
  title: "Page Not Found | Academy of Internal Audit",
  robots: { index: false, follow: false },
};

export default function NotFound() {
  const seo = getRouteSeo("/404");
  return (
    <>
      <JsonLd seo={seo} />
      <NotFoundPage />
    </>
  );
}
