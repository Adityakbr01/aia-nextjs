/**
 * Next.js Metadata factory — converts a resolved {@link PageSeo} payload
 * into the standard `Metadata` object consumed by `generateMetadata`.
 *
 * Industry-standard choices made here:
 * - `title: { absolute }` — every title in the route registry already
 *   carries its full brand suffix exactly as indexed, so no layout-level
 *   template is appended (that would rewrite every SERP title).
 * - Canonicals are absolute URLs from `getCanonicalUrl`, never relative.
 * - Robots directives include Googlebot image/snippet allowances.
 * - Open Graph / Twitter cards mirror title, description, canonical URL.
 */
import type { Metadata } from "next";
import type { PageSeo } from "@/seo/types";
import {
  DEFAULT_AUTHOR,
  DEFAULT_PUBLISHER,
  SITE_LOCALE,
  SITE_LOGO,
  SITE_NAME,
  getCanonicalUrl,
} from "@/seo/site";

export interface CreateMetadataOptions {
  /** Absolute OG/Twitter image URL. Defaults to the site logo. */
  ogImage?: string;
  /** Open Graph type. Use "article" for blog posts. */
  type?: "website" | "article";
  /** ISO timestamps for article-type pages. */
  publishedTime?: string;
  modifiedTime?: string;
}

export function createMetadata(
  seo: PageSeo,
  opts: CreateMetadataOptions = {},
): Metadata {
  const ogImage = opts.ogImage || SITE_LOGO;
  const canonical = getCanonicalUrl(seo.canonicalPath);
  const nofollow = /nofollow/.test(seo.robots ?? "");
  const indexable = !seo.noIndex;

  return {
    title: { absolute: seo.title },
    description: seo.description,
    keywords: seo.keywords,
    authors: [{ name: seo.author || DEFAULT_AUTHOR }],
    publisher: seo.publisher || DEFAULT_PUBLISHER,
    creator: DEFAULT_AUTHOR,
    applicationName: SITE_NAME,
    category: "Education",
    alternates: { canonical },
    robots: {
      index: indexable,
      follow: !nofollow,
      googleBot: {
        index: indexable,
        follow: !nofollow,
        "max-image-preview": "large",
        "max-snippet": -1,
        "max-video-preview": -1,
      },
    },
    openGraph: {
      title: seo.title,
      description: seo.description,
      url: canonical,
      siteName: SITE_NAME,
      locale: SITE_LOCALE,
      type: opts.type || "website",
      images: [{ url: ogImage, alt: seo.title }],
      ...(opts.type === "article"
        ? {
            publishedTime: opts.publishedTime,
            modifiedTime: opts.modifiedTime,
          }
        : {}),
    },
    twitter: {
      card: "summary_large_image",
      title: seo.title,
      description: seo.description,
      images: [ogImage],
    },
  };
}
