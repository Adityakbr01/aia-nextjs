/**
 * Server-only SEO helpers (import only from Server Components / route
 * files — this module pulls in the server API client).
 *
 * A server page calls these from `generateMetadata` and renders the
 * matching JSON-LD via `<JsonLd seo={...} />`, so the `<head>` metadata
 * and the in-body `@graph` always come from the same resolved payload
 * and the same ISR fetch of CRM data.
 */
import type { Metadata } from "next";
import type {
  BlogRecord,
  FaqItem,
  RouteSeoEntry,
  SeoDynamicData,
  StudentStoryRecord,
} from "@/seo/types";
import {
  buildDynamicBlogSeo,
  buildDynamicStudentStorySeo,
  getSeoForRoute,
} from "@/seo/routes/resolve";
import { createMetadata } from "@/seo/metadata";
import { SITE_LOGO } from "@/seo/site";
import {
  blogImageUrl as resolveBlogImageUrl,
  getFaqBySlug,
  getTestimonialsForRoute,
  ROUTE_FAQ_CONFIG,
} from "@/lib/api-server";

export type { SeoDynamicData };

/** Resolved SEO payload for a static route (for JSON-LD rendering). */
export function getRouteSeo(
  path: string,
  dynamic?: SeoDynamicData,
): RouteSeoEntry {
  return getSeoForRoute(path, dynamic);
}

/** Next.js `Metadata` for a static route, without live enrichment. */
export function staticRouteMetadata(
  path: string,
  dynamic?: SeoDynamicData,
): Metadata {
  return createMetadata(getSeoForRoute(path, dynamic));
}

/**
 * Loads the auxiliary live data a static route needs: FAQ rows (FAQPage
 * schema + React Query seeding of the legacy FAQ component) and
 * testimonials (Review schemas). Mirrors the old prerenderer's
 * per-route seeding table.
 */
export async function loadStaticRouteData(path: string) {
  const cfg = ROUTE_FAQ_CONFIG[path];
  const [faqJson, testimonials] = await Promise.all([
    cfg ? getFaqBySlug(cfg.apiSlug) : Promise.resolve(null),
    getTestimonialsForRoute(path),
  ]);
  const faqKey = path === "/" ? "home" : path.slice(1);
  const dynamic: SeoDynamicData = {
    faqsBySlug: cfg ? { [faqKey]: faqJson?.data || [] } : undefined,
    testimonialsByRoute: { [path]: testimonials },
  };
  const seed: Array<[unknown[], unknown]> =
    cfg && faqJson ? [[cfg.queryKey, faqJson]] : [];
  return { dynamic, seed };
}

/** `generateMetadata` helper: live-enriched metadata for a static route. */
export async function routePageMetadata(path: string): Promise<Metadata> {
  const { dynamic } = await loadStaticRouteData(path);
  return staticRouteMetadata(path, dynamic);
}

export interface BlogResponse {
  data?: BlogRecord | null;
  faq?: FaqItem[];
  image_url?: Array<{ image_for: string; image_url: string }>;
}

/** Metadata + SEO payload for a blog article, or null when missing. */
export function blogMetadata(
  slug: string,
  blogResponse: BlogResponse | null,
): { metadata: Metadata; seo: RouteSeoEntry } | null {
  const blog = blogResponse?.data;
  if (!blog) return null;
  const seo = buildDynamicBlogSeo(blog, blogResponse?.faq || [], `/blogs/${slug}`);
  return {
    seo,
    metadata: createMetadata(seo, {
      ogImage: resolveBlogImageUrl(blogResponse, blog) || SITE_LOGO,
      type: "article",
      publishedTime: blog.blog_created,
      modifiedTime: blog.blog_updated || blog.blog_created,
    }),
  };
}

export interface StoryResponse {
  data?: StudentStoryRecord | null;
}

/** Metadata + SEO payload for a student success story, or null. */
export function storyMetadata(
  slug: string,
  storyResponse: StoryResponse | null,
): { metadata: Metadata; seo: RouteSeoEntry } | null {
  const story = storyResponse?.data;
  if (!story) return null;
  const seo = buildDynamicStudentStorySeo(story, `/passout-stories/${slug}`);
  const ogImage = story.student_story_banner_image
    ? `https://aia.in.net/webapi/public/assets/images/student_images/${story.student_story_banner_image}`
    : SITE_LOGO;
  return { seo, metadata: createMetadata(seo, { ogImage }) };
}
