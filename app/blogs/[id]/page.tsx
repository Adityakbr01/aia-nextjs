import { notFound } from "next/navigation";
import { BlogDetailsPage as BlogDetails } from "@/modules/blog";
import JsonLd from "@/seo/components/JsonLd";
import SeededPage from "../../_components/SeededPage";
import { blogMetadata } from "@/seo/server";
import { getAllBlogs, getBlogBySlug } from "@/lib/api-server";

export const revalidate = 60;

type Props = { params: Promise<{ id: string }> };

export async function generateStaticParams() {
  const res = await getAllBlogs();
  const blogs: any[] = res?.data || [];
  return blogs
    .filter((b: any) => b?.blog_slug)
    .map((b: any) => ({ id: b.blog_slug }));
}

export async function generateMetadata({ params }: Props) {
  const { id } = await params;
  if (id === "course") return {};
  const blogResponse = await getBlogBySlug(id);
  const result = blogMetadata(id, blogResponse);
  return result?.metadata || {};
}

export default async function Page({ params }: Props) {
  const { id } = await params;
  // "/blogs/course" is handled by the static segment route; a bare "course"
  // slug here would be a soft-404 in the old SPA, so emit a real 404.
  if (id === "course") notFound();

  const blogResponse = await getBlogBySlug(id);
  if (!blogResponse?.data) notFound();

  const result = blogMetadata(id, blogResponse);

  return (
    <>
      {result ? <JsonLd seo={result.seo} /> : null}
      <SeededPage seed={[[["blog-details", id], blogResponse]]}>
        <BlogDetails />
      </SeededPage>
    </>
  );
}
