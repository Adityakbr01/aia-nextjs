import type { Thing } from "schema-dts";
import type { PageSeo } from "@/seo/types";
import { createCompositeGraph } from "@/seo/schema/graph";

/**
 * Renders a page's Schema.org entities as ONE JSON-LD `@graph` script.
 *
 * Server Component — the structured data lands in the initial HTML
 * (view-source), which is what crawlers and rich-results validators read.
 * A single graph with stable `@id`s keeps Organization/WebSite/WebPage/
 * Course entities connected instead of scattered competing script tags.
 *
 * Accepts either a resolved SEO payload (`seo`) or a raw schema array.
 */
export default function JsonLd({
  seo,
  schemas,
}: {
  seo?: PageSeo;
  schemas?: Thing[];
}) {
  const entities = schemas ?? seo?.schemas;
  if (!entities?.length) return null;
  return (
    <script
      type="application/ld+json"
      // Escape "<" so CMS copy can never break out of the script tag.
      dangerouslySetInnerHTML={{
        __html: JSON.stringify(createCompositeGraph(entities)).replace(
          /</g,
          "\\u003c",
        ),
      }}
    />
  );
}
