/** Schema.org Course factory. Offer price / instance dates come from course-data.ts (CMS-owned); omit them rather than inventing values. */
import type { Thing } from "schema-dts";
import type { CourseInstance, CourseOffer } from "@/seo/types";
import { SITE_ORIGIN, getCanonicalUrl } from "@/seo/site";

export type { CourseInstance, CourseOffer };

/**
 * Creates a Schema.org Course entity linked to the canonical Organization publisher.
 *
 * @param course - Course name, description, and canonical path
 * @param course.offer - Optional valid Offer (price + priceCurrency) from the CMS/API
 * @param course.courseInstance - Optional CourseInstance (mode + dates) from the CMS/API
 * @returns Type-safe Schema.org Course as `Thing`
 */
export function createCourseSchema(course: {
  name: string;
  description: string;
  path: string;
  offer?: CourseOffer;
  courseInstance?: CourseInstance;
}): Thing {
  const schema: Thing = {
    "@type": "Course",
    "@id": `${getCanonicalUrl(course.path)}#course`,
    name: course.name,
    description: course.description,
    provider: { "@id": `${SITE_ORIGIN}#organization` },
    url: getCanonicalUrl(course.path),
  };

  if (course.offer) {
    const offer: Record<string, unknown> = {
      "@type": "Offer",
      price: String(course.offer.price),
      priceCurrency: course.offer.priceCurrency,
    };
    if (course.offer.category) offer.category = course.offer.category;
    if (course.offer.url) offer.url = course.offer.url;
    if (course.offer.availability) offer.availability = course.offer.availability;
    (schema as unknown as Record<string, unknown>).offers = offer;
  }

  if (course.courseInstance) {
    const instance: Record<string, unknown> = {
      "@type": "CourseInstance",
      courseMode: course.courseInstance.courseMode,
    };
    if (course.courseInstance.startDate) instance.startDate = course.courseInstance.startDate;
    if (course.courseInstance.endDate) instance.endDate = course.courseInstance.endDate;
    if (course.courseInstance.courseWorkload) instance.courseWorkload = course.courseInstance.courseWorkload;
    if (course.courseInstance.courseSchedule) instance.courseSchedule = course.courseInstance.courseSchedule;
    (schema as unknown as Record<string, unknown>).hasCourseInstance = instance;
  }

  return schema;
}
