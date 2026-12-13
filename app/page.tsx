import { HomePage } from "@/modules/home";
import JsonLd from "@/seo/components/JsonLd";
import BannerScript from "./_components/BannerScript";
import SeededPage from "./_components/SeededPage";
import { loadStaticRouteData, routePageMetadata, getRouteSeo } from "@/seo/server";
import { getFrontBlogs } from "@/lib/api-server";

export const revalidate = 60;

export function generateMetadata() {
  return routePageMetadata("/");
}

export default async function Page() {
  const [{ dynamic, seed }, homeBlogs] = await Promise.all([
    loadStaticRouteData("/"),
    getFrontBlogs(),
  ]);
  const seo = getRouteSeo("/", dynamic);
  const allSeed: Array<[unknown[], unknown]> = [
    ...seed,
    ...(homeBlogs ? ([[["aia-blog"], homeBlogs]] as Array<[unknown[], unknown]>) : []),
  ];

  return (
    <>
      <JsonLd seo={seo} />
      <BannerScript slug="home" />
      <SeededPage seed={allSeed}>
        <HomePage />
      </SeededPage>
    </>
  );
}
