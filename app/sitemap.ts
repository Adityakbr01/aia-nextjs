import type { MetadataRoute } from "next";
import type { BlogRecord } from "@/seo";
import { ROUTE_SEO, getCanonicalUrl } from "@/seo";
import { getAllBlogs } from "@/lib/api-server";
import blogRedirects from "@/routes/blog-redirects";

/**
 * Sitemap rendered exclusively from Laravel CRM API data (project rule:
 * the CRM backend owns sitemap data; the frontend never calls the legacy
 * `getSitemap` endpoint and never invents URLs).
 *
 * Excluded: noindex routes (`/thank-you`), legacy redirect sources
 * (`/filter`, ...), blogs with `blog_index=no`, and passout stories
 * (always noindex). All URLs are slash-free except the root.
 */
export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const redirectSources = new Set(Object.keys(blogRedirects));
  const entries: MetadataRoute.Sitemap = [];

  for (const [path, seo] of Object.entries(ROUTE_SEO)) {
    if (seo.noIndex || redirectSources.has(path)) continue;
    entries.push({
      url: getCanonicalUrl(path),
      changeFrequency: path === "/" ? "daily" : "weekly",
      priority: path === "/" ? 1 : path.startsWith("/blogs") ? 0.8 : 0.7,
    });
  }

  const blogsResponse = await getAllBlogs();
  const blogs = (blogsResponse?.data ?? []) as BlogRecord[];
  const courses = new Set<string>();

  for (const blog of blogs) {
    if (!blog.blog_slug || blog.blog_index === "no") continue;
    const updated = blog.blog_updated || blog.updated_at || blog.blog_created;
    entries.push({
      url: getCanonicalUrl(`/blogs/${blog.blog_slug}`),
      lastModified: updated ? new Date(updated) : undefined,
      changeFrequency: "weekly",
      priority: 0.8,
    });
    if (blog.blog_course) {
      courses.add(
        String(blog.blog_course).trim().toLowerCase().replace(/\s+/g, "-"),
      );
    }
  }

  for (const course of courses) {
    entries.push({
      url: getCanonicalUrl(`/blogs/course/${course}`),
      changeFrequency: "weekly",
      priority: 0.6,
    });
  }

  return entries;
}
