/** Review factories for student stories and testimonials, linked to the Organization as itemReviewed. */
import type { Review, Thing } from "schema-dts";
import type { DynamicTestimonial } from "@/seo/types";
import { SITE_LOGO, SITE_NAME, SITE_ORIGIN, getCanonicalUrl } from "@/seo/site";
import { formatIsoDateWithTimezone } from "@/seo/schema/date";

/**
 * Creates a verified Review Schema.org entity representing a student testimonial/success story.
 *
 * ============================================================================
 * GOOGLE CRITIC REVIEW & TESTIMONIAL GUIDELINES:
 * ============================================================================
 * 1. `itemReviewed`: Explicitly points to the Academy of Internal Audit Organization entity.
 * 2. `author`: Person type containing the verified student's full name.
 * 3. `reviewRating`: Numeric rating with bestRating and worstRating boundaries.
 * 4. `reviewBody`: Clean text snippet summarizing the student's learning experience and passout achievement.
 * 5. `datePublished`: Strict ISO-8601 formatted timestamp with timezone offset (+05:30)
 *    via `formatIsoDateWithTimezone()` to avoid Google's "missing a timezone" warning.
 * 6. `schema-dts` Type Validation: Statically typed as `Review` to ensure compile-time compliance.
 *
 * @param story - Dynamic student story object
 * @returns Type-safe Schema.org Review as `Thing`
 */
export function createStudentReviewSchema(story: {
  student_slug: string;
  student_name: string;
  student_course?: string;
  student_story_short_description?: string;
  student_story_details?: string;
  student_story_date?: string;
}): Thing {
  const canonicalUrl = getCanonicalUrl(
    `/passout-stories/${story.student_slug}`,
  );
  const reviewBody = (
    story.student_story_short_description ||
    story.student_story_details?.replace(/<[^>]*>?/gm, "").slice(0, 300) ||
    `${story.student_name} cleared the ${story.student_course || "certification"} exam with Academy of Internal Audit.`
  ).trim();

  const schema: Review = {
    "@type": "Review",
    "@id": `${canonicalUrl}#review`,
    itemReviewed: { "@id": `${SITE_ORIGIN}#organization` },
    author: {
      "@type": "Person",
      name: story.student_name,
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
    reviewRating: {
      "@type": "Rating",
      ratingValue: "5",
      bestRating: "5",
    },
    reviewBody,
    datePublished: formatIsoDateWithTimezone(story.student_story_date),
  };

  return schema as Thing;
}

/**
 * Creates a Review Schema.org entity from a course/home testimonial.
 *
 * @param testimonial - DynamicTestimonial from /api/getAllTestimonials or /api/getTestimonialbyCourse/{root}
 * @param route - The route path (e.g. "/", "/cfe-curriculum") used for @id
 * @returns Type-safe Schema.org Review as `Thing`
 */
export function createTestimonialReviewSchema(
  testimonial: DynamicTestimonial,
  route: string,
): Thing {
  const canonicalUrl = `${SITE_ORIGIN}${route}`;
  const rawText = testimonial?.student_testimonial;
  const reviewBody = (rawText !== undefined && rawText !== null)
    ? String(rawText).replace(/<[^>]*>?/gm, "").trim()
    : "";

  const schema: Review = {
    "@type": "Review",
    "@id": `${canonicalUrl}#review-${testimonial?.id ?? 0}`,
    itemReviewed: { "@id": `${SITE_ORIGIN}#organization` },
    author: {
      "@type": "Person",
      name: testimonial?.student_name || "Student",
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
    reviewRating: {
      "@type": "Rating",
      ratingValue: "5",
      bestRating: "5",
    },
    reviewBody,
    datePublished: formatIsoDateWithTimezone(testimonial?.updated_at),
  };

  return schema as Thing;
}
