/**
 * Public SEO API. Import from "@/seo" for site constants, route data,
 * the resolver, schema factories, and the JSON-LD component.
 *
 * Server-only helpers (live CRM enrichment for `generateMetadata`) live
 * in "@/seo/server" so client components never pull in the API client.
 */
export {
  SITE_NAME,
  SITE_SHORT_NAME,
  SITE_ORIGIN,
  SITE_LOGO,
  SITE_PHONE,
  SITE_EMAIL,
  SITE_LOCALE,
  DEFAULT_AUTHOR,
  DEFAULT_PUBLISHER,
  getCanonicalUrl,
} from "@/seo/site";
export type {
  BlogRecord,
  BlogSchemaOptions,
  BreadcrumbItem,
  CourseInstance,
  CourseOffer,
  DynamicTestimonial,
  FaqItem,
  PageSeo,
  RouteSeoEntry,
  SeoDynamicData,
  StudentStoryRecord,
} from "@/seo/types";
export { ROUTE_SEO } from "@/seo/routes/static-routes";
export {
  buildDynamicBlogSeo,
  buildDynamicStudentStorySeo,
  getSeoForRoute,
} from "@/seo/routes/resolve";
export { createMetadata } from "@/seo/metadata";
export type { CreateMetadataOptions } from "@/seo/metadata";
export {
  organizationSchema,
  localBusinessSchema,
  websiteSchema,
} from "@/seo/schema/organization";
export { createProductSchema, createSoftwareAppSchema } from "@/seo/schema/product";
export { createCourseSchema } from "@/seo/schema/course";
export { createCompositeGraph } from "@/seo/schema/graph";
export {
  createWebPageSchema,
  createBreadcrumbSchema,
} from "@/seo/schema/webpage";
export { formatIsoDateWithTimezone } from "@/seo/schema/date";
export { createArticleSchema, createBlogPostingSchema } from "@/seo/schema/article";
export { createFaqSchema } from "@/seo/schema/faq";
export {
  createStudentReviewSchema,
  createTestimonialReviewSchema,
} from "@/seo/schema/review";
export {
  COURSE_ROUTES,
  normalizeRoutePath,
  normalizeInternalUrl,
  normalizeExternalUrl,
  normalizeHtmlInternalLinks,
} from "@/seo/route-path";
export { default as JsonLd } from "@/seo/components/JsonLd";
