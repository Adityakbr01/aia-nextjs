import { BlogPage } from "@/modules/blog";
import JsonLd from "@/seo/components/JsonLd";
import SeededPage from "../_components/SeededPage";
import { routePageMetadata, getRouteSeo } from "@/seo/server";
import { getAllBlogs } from "@/lib/api-server";

export const revalidate = 60;

export function generateMetadata() {
  return routePageMetadata("/blogs");
}

export default async function Page() {
  const blogsResponse = await getAllBlogs();
  const seo = getRouteSeo("/blogs");
  const blogs = blogsResponse?.data || [];
  const imageBase =
    blogsResponse?.image_url?.find((item: any) => item.image_for === "Blog")?.image_url || "";

  return (
    <>
      <JsonLd seo={seo} />
      <SeededPage>
        <BlogPage initialBlogs={blogs} initialImageBase={imageBase} />
      </SeededPage>
    </>
  );
}
