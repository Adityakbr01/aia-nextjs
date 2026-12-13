/**
 * Shared SEO types — the single source of truth for page metadata,
 * Schema.org builders, and dynamic (CRM/API) SEO payloads.
 *
 * Previously these interfaces were duplicated across `seoEngine.ts` and
 * `schemaExamples.ts`; they now live here so route data, schema factories,
 * the metadata factory, and server helpers all agree on one shape.
 */
import type { Thing } from "schema-dts";

/** One FAQ entry as returned by the Laravel `getFAQbySlug` endpoint. */
export interface FaqItem {
  faq_que: string;
  faq_ans: string;
}

/** Testimonial row returned by the testimonial endpoints. */
export interface DynamicTestimonial {
  id?: number;
  student_name?: string;
  student_course?: string;
  student_testimonial?: string;
  student_testimonial_link?: string;
  student_image?: string;
  student_image_alt?: string;
  updated_at?: string;
}

/** Blog article record returned by `getBlogbySlug` / `getAllBlogs`. */
export interface BlogRecord {
  blog_slug: string;
  blog_heading: string;
  blog_meta_title?: string;
  blog_meta_description?: string;
  blog_short_description?: string;
  blog_meta_keywords?: string;
  blog_course?: string;
  blog_created?: string;
  blog_updated?: string;
  blog_images?: string;
  blog_index?: string;
  updated_at?: string;
  [key: string]: unknown;
}

/** Student success-story record returned by `getStudentsStorybySlug`. */
export interface StudentStoryRecord {
  student_slug: string;
  student_name: string;
  student_course?: string;
  student_story_short_description?: string;
  student_story_details?: string;
  student_story_date?: string;
  student_story_banner_image?: string;
  student_testimonial?: string;
  [key: string]: unknown;
}

/** Breadcrumb trail entry used by `createBreadcrumbSchema`. */
export interface BreadcrumbItem {
  name: string;
  path: string;
}

/**
 * One page's SEO payload: head metadata fields plus the Schema.org
 * entities to render as the page's single JSON-LD `@graph`.
 * `canonicalPath` is always the slash-free canonical route (`/` for home).
 */
export interface PageSeo {
  title: string;
  description: string;
  keywords: string;
  canonicalPath: string;
  author?: string;
  publisher?: string;
  noIndex?: boolean;
  robots?: string;
  schemas?: Thing[];
  isFallback?: boolean;
}

/** A fully resolved page SEO payload (schemas always present). */
export interface RouteSeoEntry extends PageSeo {
  schemas: Thing[];
}

/**
 * Live data a server page may hand to the resolver so FAQ/Review/Article
 * schemas are generated from the same CRM fetch that renders the page
 * (ISR), instead of a build-time snapshot.
 */
export interface SeoDynamicData {
  blog?: { data: BlogRecord; faq?: FaqItem[] } | null;
  story?: { data: StudentStoryRecord } | null;
  /** FAQ arrays keyed by the FAQ-route slug (e.g. "home", "cfe-curriculum"). */
  faqsBySlug?: Record<string, FaqItem[]>;
  /** Testimonial rows keyed by route path (e.g. "/", "/cfe-curriculum"). */
  testimonialsByRoute?: Record<string, DynamicTestimonial[]>;
}

/** Offer pricing block for a Course schema (values must come from the CMS). */
export interface CourseOffer {
  price: string | number;
  priceCurrency: string;
  category?: string;
  url?: string;
  availability?: string;
}

/** Course instance block (mode + session/batch dates) for a Course schema. */
export interface CourseInstance {
  courseMode: string;
  startDate?: string;
  endDate?: string;
  courseWorkload?: string;
  courseSchedule?:
    | {
        "@type"?: string;
        repeatFrequency?: string;
        repeatCount?: number;
        duration?: string;
      }
    | string;
}

/** Configuration options for the Article / BlogPosting schema factory. */
export interface BlogSchemaOptions {
  /** Defaults to dual-typing `["Article", "BlogPosting"]`. */
  schemaType?: "Article" | "BlogPosting" | ["Article", "BlogPosting"];
  /** Named individual author; falls back to the site Organization. */
  authorName?: string;
}
