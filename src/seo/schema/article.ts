/** Article/BlogPosting factory for blog rich results: headline, image, ISO dates, Organization author/publisher. */
import type { Thing } from "schema-dts";
import type { BlogSchemaOptions } from "@/seo/types";
import { SITE_LOGO, SITE_NAME, SITE_ORIGIN, getCanonicalUrl } from "@/seo/site";
import { formatIsoDateWithTimezone } from "@/seo/schema/date";

/**
 * Creates an Article / BlogPosting Schema.org entity linked to the Organization publisher.
 * Valid for Google Article rich results, Google Discover, and Blog rich results.
 *
 * ============================================================================
 * GOOGLE RICH RESULTS REQUIREMENTS FOR ARTICLE & BLOGPOSTING:
 * ============================================================================
 * 1. `headline`: Must accurately reflect article title (max 110 characters recommended).
 * 2. `image`: Absolute URL to high-resolution article cover image (min 1200px width recommended).
 * 3. `datePublished` & `dateModified`: Strict ISO-8601 formatted timestamps with timezone
 *    (e.g., "2026-06-23T00:00:00+05:30"). Managed via `formatIsoDateWithTimezone()`.
 * 4. `author` & `publisher`: Linked via `@id` to the site Organization entity (`#organization`)
 *    or typed as Person if author name is provided.
 * 5. `mainEntityOfPage`: Points to the canonical URL of the blog post (`#webpage`).
 * 6. Dual-typing `["Article", "BlogPosting"]` satisfies both general article and blog post analyzers.
 *
 * @param blog - Dynamic blog detail object (from API or build-time pre-fetch cache)
 * @param options - Optional overrides for schema type or author
 * @returns Type-safe Schema.org Article / BlogPosting as `Thing`
 */
export function createArticleSchema(
  blog: {
    blog_slug: string;
    blog_heading: string;
    blog_short_description?: string;
    blog_meta_description?: string;
    blog_created?: string;
    blog_updated?: string;
    blog_images?: string;
    blog_course?: string;
  },
  options: BlogSchemaOptions = {}
): Thing {
  const canonicalUrl = getCanonicalUrl(`/blogs/${blog.blog_slug}`);
  const imageUrl = blog.blog_images
    ? `https://aia.in.net/webapi/public/assets/images/blog_images/${blog.blog_images}`
    : SITE_LOGO;

  const schemaType = options.schemaType || ["Article", "BlogPosting"];

  const schema = {
    "@type": schemaType,
    "@id": `${canonicalUrl}#article`,
    headline: blog.blog_heading,
    description:
      blog.blog_meta_description ||
      blog.blog_short_description ||
      blog.blog_heading,
    image: imageUrl,
    datePublished: formatIsoDateWithTimezone(blog.blog_created),
    dateModified: formatIsoDateWithTimezone(
      blog.blog_updated || blog.blog_created,
    ),
    mainEntityOfPage: { "@id": `${canonicalUrl}#webpage` },
    author: options.authorName
      ? {
          "@type": "Person",
          name: options.authorName,
        }
      : {
          "@type": "Organization",
          name: SITE_NAME,
          url: SITE_ORIGIN,
        },
    publisher: {
      "@type": "Organization",
      name: SITE_NAME,
      url: SITE_ORIGIN,
      logo: {
        "@type": "ImageObject",
        url: SITE_LOGO,
      },
    },
    articleSection: blog.blog_course || "Professional Certification",
    inLanguage: "en-US",
  };

  return schema as Thing;
}

/**
 * Creates a BlogPosting Schema.org entity.
 * Provided for backward compatibility; delegates directly to `createArticleSchema`.
 */
export function createBlogPostingSchema(blog: {
  blog_slug: string;
  blog_heading: string;
  blog_short_description?: string;
  blog_meta_description?: string;
  blog_created?: string;
  blog_updated?: string;
  blog_images?: string;
  blog_course?: string;
}): Thing {
  return createArticleSchema(blog, { schemaType: ["Article", "BlogPosting"] });
}
