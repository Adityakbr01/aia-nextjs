import React from "react";
import JsonLd from "@/seo/components/JsonLd";
import BannerScript from "./BannerScript";
import SeededPage from "./SeededPage";
import { loadStaticRouteData, getRouteSeo } from "@/seo/server";
import { getAllPassoutStudentsYear } from "@/lib/api-server";

/**
 * Shared shell for every static route: emits the JSON-LD `@graph`, seeds the
 * route's live FAQ data into React Query for the legacy page, optionally
 * seeds the alumni directory data, and (for hero routes) the ISR banner
 * snapshot. The legacy page itself renders inside <SeededPage>.
 */
export default async function StaticPageShell({
  path,
  bannerSlug,
  seedPassoutYear = false,
  extraSeed,
  children,
}: {
  path: string;
  bannerSlug?: string;
  seedPassoutYear?: boolean;
  extraSeed?: Array<[unknown[], unknown]>;
  children: React.ReactNode;
}) {
  const { dynamic, seed } = await loadStaticRouteData(path);
  const seo = getRouteSeo(path, dynamic);
  if (extraSeed?.length) seed.push(...extraSeed);

  if (seedPassoutYear) {
    const yearData = await getAllPassoutStudentsYear();
    if (yearData) seed.push([["passout-students-year"], yearData]);
  }

  return (
    <>
      <JsonLd seo={seo} />
      <BannerScript slug={bannerSlug} />
      <SeededPage seed={seed}>{children}</SeededPage>
    </>
  );
}
