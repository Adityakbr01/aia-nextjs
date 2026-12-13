import { BlogCoursePage as BlogCourse } from "@/modules/blog";
import JsonLd from "@/seo/components/JsonLd";
import SeededPage from "../../../_components/SeededPage";
import { routePageMetadata, getRouteSeo } from "@/seo/server";
import { getAllBlogs } from "@/lib/api-server";

export const revalidate = 60;

type Props = { params: Promise<{ courseName: string }> };

export async function generateMetadata({ params }: Props) {
  const { courseName } = await params;
  return routePageMetadata(`/blogs/course/${courseName}`);
}

export default async function Page({ params }: Props) {
  const { courseName } = await params;
  const blogsResponse = await getAllBlogs();
  const seo = getRouteSeo(`/blogs/course/${courseName}`);
  const blogs = blogsResponse?.data || [];
  const imageBase =
    blogsResponse?.image_url?.find((item: any) => item.image_for === "Blog")?.image_url || "";

  return (
    <>
      <JsonLd seo={seo} />
      <SeededPage>
        <BlogCourse initialBlogs={blogs} initialImageBase={imageBase} />
      </SeededPage>
    </>
  );
}
