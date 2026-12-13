/** FAQPage factory; strips CMS HTML from answers before emitting question/answer entities. */
import type { Thing } from "schema-dts";
import type { FaqItem } from "@/seo/types";
import { getCanonicalUrl } from "@/seo/site";

/**
 * Creates a FAQPage Schema.org entity for rich question-and-answer snippets in Google SERPs.
 *
 * GOOGLE RICH RESULTS REQUIREMENTS FOR FAQPAGE:
 * 1. Questions must be actual questions (`Question` entity with `name`).
 * 2. Answers must be complete answers without raw HTML or script injections (`acceptedAnswer.text`).
 * 3. Regular expression `.replace(/<[^>]*>?/gm, '')` strips WYSIWYG HTML tags (<p>, <br>, <strong>),
 *    delivering clean, crawlable text directly to search bots.
 *
 * @param faqs - Array of FAQ question and answer pairs
 * @param canonicalPath - The canonical path of the page containing the FAQs
 * @returns Type-safe Schema.org FAQPage as `Thing`
 */
export function createFaqSchema(
  faqs: Array<{ faq_que: string; faq_ans: string }>,
  canonicalPath: string,
): Thing {
  const canonicalUrl = getCanonicalUrl(canonicalPath);
  return {
    "@type": "FAQPage",
    "@id": `${canonicalUrl}#faq`,
    mainEntity: faqs.map((f) => ({
      "@type": "Question",
      name: f?.faq_que || "",
      acceptedAnswer: {
        "@type": "Answer",
        text: (f?.faq_ans !== undefined && f?.faq_ans !== null)
          ? String(f.faq_ans).replace(/<[^>]*>?/gm, "").trim()
          : "",
      },
    })),
  } as Thing;
}
