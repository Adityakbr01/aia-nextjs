/** Route SEO resolver: turns a pathname (+ optional live CRM data) into a complete RouteSeoEntry — static table lookup with breadcrumb/FAQ/review-schema injection, dynamic indexes for blog posts, course blog hubs, CFE practice modules, and passout stories, plus a noindex 404 fallback. Pure function: safe for concurrent ISR requests. */
import type { Thing } from "schema-dts";
import type {
  RouteSeoEntry,
  SeoDynamicData,
  StudentStoryRecord,
} from "@/seo/types";
import { organizationSchema, websiteSchema } from "@/seo/schema/organization";
import { createWebPageSchema, createBreadcrumbSchema } from "@/seo/schema/webpage";
import { createArticleSchema } from "@/seo/schema/article";
import { createFaqSchema } from "@/seo/schema/faq";
import {
  createStudentReviewSchema,
  createTestimonialReviewSchema,
} from "@/seo/schema/review";
import { DEFAULT_AUTHOR, DEFAULT_PUBLISHER, SITE_NAME } from "@/seo/site";
import {
  COURSE_SCHEMAS,
  ROUTE_BREADCRUMBS,
  ROUTE_FAQ_MAP,
  ROUTE_SEO,
} from "@/seo/routes/static-routes";

/**
 * Formats URL slug strings into readable title case.
 * Capitalizes known acronyms (AIA, CIA, CFE, CAMS, CISA, CIAC).
 */
function formatSlugToTitle(slug: string): string {
  return decodeURIComponent(slug)
    .split("-")
    .filter(Boolean)
    .map((word) => {
      const upper = word.toUpperCase();
      if (["AIA", "CIA", "CFE", "CAMS", "CISA", "CIAC"].includes(upper))
        return upper;
      return word.charAt(0).toUpperCase() + word.slice(1);
    })
    .join(" ");
}

/**
 * Constructs production-grade SEO metadata and Schema.org graph for a dynamic blog article.
 * Can be called both during SSG pre-rendering and on client-side React hydration when API data arrives.
 */
export function buildDynamicBlogSeo(
  blog: {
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
  },
  faq: Array<{ faq_que: string; faq_ans: string }> = [],
  path?: string,
): RouteSeoEntry {
  const b = blog;
  const canonicalPath = path || `/blogs/${b.blog_slug}`;
  const title = b.blog_meta_title || `${b.blog_heading} | ${SITE_NAME}`;
  const description =
    b.blog_meta_description ||
    b.blog_short_description ||
    `Read expert insights and exam preparation guide on ${b.blog_heading} by ${SITE_NAME}.`;
  const keywords =
    b.blog_meta_keywords ||
    `${b.blog_heading}, ${b.blog_course || "Internal Audit"} exam prep, AIA articles`;
  const schemas: Thing[] = [
    organizationSchema,
    websiteSchema,
    createWebPageSchema(canonicalPath, title, description),
    createBreadcrumbSchema(
      [
        { name: "Home", path: "/" },
        { name: "Blogs", path: "/blogs" },
        { name: b.blog_heading, path: canonicalPath },
      ],
      canonicalPath,
    ),
    createArticleSchema(b),
  ];

  if (faq && faq.length > 0) {
    schemas.push(createFaqSchema(faq, canonicalPath));
  }

  return {
    title,
    description,
    keywords,
    canonicalPath,
    author: DEFAULT_AUTHOR,
    publisher: DEFAULT_PUBLISHER,
    ...(b.blog_index === "no"
      ? { noIndex: true, robots: "noindex, follow" }
      : {}),
    schemas,
    isFallback: false,
  };
}

/**
 * Constructs production-grade SEO metadata and Schema.org Review graph for a dynamic student passout story.
 */
export function buildDynamicStudentStorySeo(
  story: StudentStoryRecord,
  path?: string,
): RouteSeoEntry {
  const s = story;
  const canonicalPath = path || `/passout-stories/${s.student_slug}`;
  const title = `${s.student_name} - ${s.student_course || "AIA"} Success Story | ${SITE_NAME}`;
  const description =
    s.student_story_short_description ||
    `Read how ${s.student_name} cleared the ${s.student_course || "certification"} exam with the Academy of Internal Audit.`;
  const keywords = `${s.student_name} success story, ${s.student_course || "AIA"} passout, AIA alumni, CIA CFE CAMS results`;

  return {
    title,
    description,
    keywords,
    canonicalPath,
    author: DEFAULT_AUTHOR,
    publisher: DEFAULT_PUBLISHER,
    noIndex: true,
    robots: "noindex, follow",
    schemas: [
      organizationSchema,
      websiteSchema,
      createWebPageSchema(canonicalPath, title, description),
      createBreadcrumbSchema(
        [
          { name: "Home", path: "/" },
          { name: "Alumni Network", path: "/alumni-network" },
          { name: `${s.student_name} Story`, path: canonicalPath },
        ],
        canonicalPath,
      ),
      createStudentReviewSchema(s),
    ],
    isFallback: false,
  };
}

/**
 * Core route resolver determining the exact SEO metadata and Schema.org graph for any URL.
 * Handles both registered static routes and dynamic parameterized patterns.
 *
 * RESOLUTION PIPELINE:
 * 1. Normalize Path: Strips query params, trailing slashes, and hash fragments.
 * 2. Static Route Lookup: Instant O(1) match against pre-compiled `ROUTE_SEO`.
 * 3. Dynamic Course Blogs (`/blogs/course/:courseName`): Generates course-specific collection metadata
 *    and breadcrumbs linking Home -> Blogs -> Course.
 * 4. Dynamic Blog Post (`/blogs/:id`): Reads article details, headings, and FAQs from the build-time
 *    `dynamicBlogsMap` cache. Generates valid `BlogPosting` and `FAQPage` schemas.
 * 5. Dynamic Practice Questions (`/cfe-free-resource/:questions_module`): Formats module title and breadcrumbs.
 * 6. Dynamic Student Stories (`/passout-stories/:slug`): Retrieves student testimonials and produces
 *    type-safe Schema.org `Review` entities for Google Rich Results.
 * 7. 404 Fallback: Marks unmatched routes with `noIndex: true` and generic metadata.
 *
 * @param url - Relative route URL or full pathname (e.g. '/cfe-curriculum' or '/blogs/aml-career')
 * @returns Complete `RouteSeoEntry`
 */
function schemaTypeOf(schema: Thing): unknown {
  return (schema as unknown as Record<string, unknown>)["@type"];
}

function resolveRawSeoForRoute(url: string, dynamic?: SeoDynamicData): RouteSeoEntry {
  const path = url.split("?")[0].split("#")[0].replace(/\/$/, "") || "/";

  // 1. Direct match in ROUTE_SEO table
  if (ROUTE_SEO[path]) {
    const baseEntry = ROUTE_SEO[path];
    const schemas = [...(baseEntry.schemas || [])];

    // Automatically inject BreadcrumbList schema for static routes
    const breadcrumbTrail = ROUTE_BREADCRUMBS[path];
    if (
      breadcrumbTrail &&
      !schemas.some((s) => schemaTypeOf(s) === "BreadcrumbList")
    ) {
      schemas.push(
        createBreadcrumbSchema(
          breadcrumbTrail,
          baseEntry.canonicalPath || path,
        ),
      );
    }

    // Automatically inject verified FAQPage schema if available for this route
    const faqSlug = ROUTE_FAQ_MAP[path];
    if (faqSlug) {
      const faqs = dynamic?.faqsBySlug?.[faqSlug];
      if (
        faqs &&
        faqs.length > 0 &&
        !schemas.some((s) => schemaTypeOf(s) === "FAQPage")
      ) {
        schemas.push(createFaqSchema(faqs, path));
      }
    }
    // Automatically inject Review schema from testimonials on matching route (when data exists)
    try {
      const testimonials = dynamic?.testimonialsByRoute?.[path];
      if (
        testimonials &&
        testimonials.length > 0 &&
        !schemas.some((s) => schemaTypeOf(s) === "Review")
      ) {
        testimonials.forEach((t) => {
          if (!t) return;
          schemas.push(createTestimonialReviewSchema(t, path));
        });
      }
    } catch (err: unknown) {
      console.warn(`⚠️ [SEO] Testimonial schema injection failed for ${path}:`, err);
    }

    return {
      ...baseEntry,
      schemas,
    };
  }

  // 2. Dynamic pattern match: /blogs/course/:courseName (e.g., /blogs/course/cfe)
  const courseMatch = path.match(/^\/blogs\/course\/([^/]+)$/);
  if (courseMatch) {
    const courseSlug = courseMatch[1];
    const courseTitle = formatSlugToTitle(courseSlug);
    const title = `${courseTitle} Certification Articles & Guides | ${SITE_NAME}`;
    const description = `Explore comprehensive ${courseTitle} certification articles, exam preparation tips, syllabus updates, and career insights from ${SITE_NAME} experts.`;
    return {
      title,
      description,
      keywords: `${courseTitle} blogs, ${courseTitle} certification articles, ${courseTitle} exam tips, AIA`,
      canonicalPath: path,
      schemas: [
        organizationSchema,
        websiteSchema,
        createWebPageSchema(path, title, description),
        createBreadcrumbSchema(
          [
            { name: "Home", path: "/" },
            { name: "Blogs", path: "/blogs" },
            { name: `${courseTitle} Articles`, path },
          ],
          path,
        ),
      ],
    };
  }

  // 3. Dynamic pattern match: /blogs/:id (e.g., /blogs/cfe-module-1)
  const blogMatch = path.match(/^\/blogs\/([^/]+)$/);
  if (blogMatch && blogMatch[1] !== "course") {
    const slug = blogMatch[1];
    // Live article fetched by the server page for this request (ISR).
    const dynamicBlog = dynamic?.blog;

    if (dynamicBlog && dynamicBlog.data) {
      return buildDynamicBlogSeo(dynamicBlog.data, dynamicBlog.faq || [], path);
    }

    // Graceful fallback if not yet loaded in memory
    const blogTitle = formatSlugToTitle(slug);
    const title = `${blogTitle} | ${SITE_NAME}`;
    const description = `Read expert insights and detailed exam preparation guide on ${blogTitle} by ${SITE_NAME}.`;
    return {
      title,
      description,
      keywords: `${blogTitle}, internal audit blog, exam prep, AIA articles`,
      canonicalPath: path,
      schemas: [
        organizationSchema,
        websiteSchema,
        createWebPageSchema(path, title, description),
        createBreadcrumbSchema(
          [
            { name: "Home", path: "/" },
            { name: "Blogs", path: "/blogs" },
            { name: blogTitle, path },
          ],
          path,
        ),
        createArticleSchema({
          blog_slug: slug,
          blog_heading: blogTitle,
          blog_short_description: description,
        }),
      ],
      isFallback: true,
    };
  }

  // 4. Dynamic pattern match: /cfe-free-resource/:questions_module
  const cfeResourceMatch = path.match(/^\/cfe-free-resource\/([^/]+)$/);
  if (cfeResourceMatch) {
    const modTitle = formatSlugToTitle(cfeResourceMatch[1]);
    const title = `${modTitle} Practice Questions | Free CFE Resources - ${SITE_NAME}`;
    const description = `Practice free ${modTitle} questions with answers and explanations from ${SITE_NAME} to strengthen your CFE exam preparation.`;
    return {
      title,
      description,
      keywords: `${modTitle} practice questions, CFE free resources, CFE exam preparation`,
      canonicalPath: path,
      schemas: [
        organizationSchema,
        createWebPageSchema(path, title, description),
        createBreadcrumbSchema(
          [
            { name: "Home", path: "/" },
            { name: "CFE Free Resources", path: "/cfe-free-resources" },
            { name: `${modTitle} Questions`, path },
          ],
          path,
        ),
      ],
    };
  }

  // 5. Dynamic pattern match: /passout-stories/:slug (e.g., /passout-stories/sahil-babbar-ciac)
  const passoutMatch = path.match(/^\/passout-stories\/([^/]+)$/);
  if (passoutMatch) {
    const slug = passoutMatch[1];
    // Live student story fetched by the server page for this request (ISR).
    const dynamicStory = dynamic?.story;

    if (dynamicStory && dynamicStory.data) {
      return buildDynamicStudentStorySeo(dynamicStory.data, path);
    }

    const studentName = formatSlugToTitle(slug);
    const title = `${studentName} | Student Success Story | ${SITE_NAME}`;
    const description = `Read ${studentName}'s success story after clearing CIA, CFE or CAMS exams with ${SITE_NAME}.`;
    return {
      title,
      description,
      keywords: `${studentName} success story, AIA alumni, CIA CFE CAMS results`,
      canonicalPath: path,
      noIndex: true,
      robots: "noindex, follow",
      schemas: [
        organizationSchema,
        createWebPageSchema(path, title, description),
        createBreadcrumbSchema(
          [
            { name: "Home", path: "/" },
            { name: "Alumni Network", path: "/alumni-network" },
            { name: studentName, path },
          ],
          path,
        ),
        createStudentReviewSchema({
          student_slug: slug,
          student_name: studentName,
          student_story_short_description: description,
        }),
      ],
      isFallback: true,
    };
  }

  // 6. Fallback 404 handler for unknown routes
  return {
    title: `${SITE_NAME} | Page Not Found`,
    description: "The requested page could not be found.",
    keywords: "404, not found",
    canonicalPath: path,
    noIndex: true,
    schemas: [
      organizationSchema,
      createBreadcrumbSchema(
        [
          { name: "Home", path: "/" },
          { name: "Page Not Found", path },
        ],
        path,
      ),
    ],
  };
}

export function getSeoForRoute(url: string, dynamic?: SeoDynamicData): RouteSeoEntry {
  const result = resolveRawSeoForRoute(url, dynamic);
  return {
    ...result,
    author: result.author || DEFAULT_AUTHOR,
    publisher: result.publisher || DEFAULT_PUBLISHER,
  };
}
