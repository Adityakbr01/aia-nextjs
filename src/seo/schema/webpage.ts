/** WebPage and BreadcrumbList factories, linked to the WebSite/Organization `@id`s. */
import type { Thing } from "schema-dts";
import type { BreadcrumbItem } from "@/seo/types";
import { SITE_LOGO, SITE_NAME, SITE_ORIGIN, getCanonicalUrl } from "@/seo/site";

/** Helper creating a WebPage schema node connected to the root WebSite and Organization */
export function createWebPageSchema(
  canonicalPath: string,
  title: string,
  description: string,
): Thing {
  const url = getCanonicalUrl(canonicalPath);
  return {
    "@type": "WebPage",
    "@id": `${url}#webpage`,
    url,
    name: title,
    description,
    isPartOf: { "@id": `${SITE_ORIGIN}#website` },
    about: { "@id": `${SITE_ORIGIN}#organization` },
    author: {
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
  } as Thing;
}

/**
 * Creates a BreadcrumbList Schema.org entity for enhanced SERP breadcrumb navigation.
 *
 * @param items - List of breadcrumb levels with name and route path
 * @param currentPath - The canonical path of the current page
 * @returns Type-safe Schema.org BreadcrumbList as `Thing`
 */
export function createBreadcrumbSchema(
  items: BreadcrumbItem[],
  currentPath: string,
): Thing {
  const url = getCanonicalUrl(currentPath);
  return {
    "@type": "BreadcrumbList",
    "@id": `${url}#breadcrumb`,
    itemListElement: items.map((item, index) => ({
      "@type": "ListItem",
      position: index + 1,
      name: item.name,
      item: getCanonicalUrl(item.path),
    })),
  } as Thing;
}
