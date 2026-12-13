/**
 * Normalizes any date string (e.g., "2026-06-23", "2026-01-01", or custom formats)
 * into a strict ISO-8601 string containing explicit timezone information (+05:30 or Z).
 *
 * ============================================================================
 * WHY THIS IS CRITICAL FOR GOOGLE SEARCH & RICH RESULTS:
 * ============================================================================
 * When Google's Rich Results Testing Tool (https://search.google.com/test/rich-results)
 * parses `BlogPosting`, `Article`, or `Review` schemas, it strictly enforces ISO-8601
 * with timezone offsets. Passing a plain SQL date (e.g. "2026-06-23" or "2026-01-01")
 * produces 4 non-critical warnings:
 * 1. `Invalid datetime value for "datePublished"`
 * 2. `Datetime property "datePublished" is missing a timezone"`
 * 3. `Invalid datetime value for "dateModified"`
 * 4. `Datetime property "dateModified" is missing a timezone"`
 *
 * HOW THIS HELPER RESOLVES IT:
 * 1. Checks if string already has an explicit timezone (e.g. contains 'T' and ('+' or 'Z')).
 * 2. If given a SQL standard "YYYY-MM-DD" date, appends midnight Indian Standard Time (`T00:00:00+05:30`).
 * 3. For any other parsable date string, parses via `Date` object and outputs `.toISOString()` (`Z` UTC).
 * 4. Provides a safe default fallback (`2026-01-01T00:00:00+05:30`) if date is undefined or empty.
 *
 * @param dateStr - Raw date string from backend API or fallback
 * @returns Fully qualified ISO-8601 string with timezone (e.g., "2026-06-23T00:00:00+05:30")
 */
export function formatIsoDateWithTimezone(dateStr?: string): string {
  const DEFAULT_DATE = "2026-01-01T00:00:00+05:30";
  if (!dateStr || typeof dateStr !== "string" || !dateStr.trim()) {
    return DEFAULT_DATE;
  }

  const trimmed = dateStr.trim();

  // If already formatted with timezone (e.g. 2026-06-23T00:00:00+05:30 or 2026-06-23T00:00:00Z)
  if (
    trimmed.includes("T") &&
    (trimmed.includes("+") || trimmed.endsWith("Z"))
  ) {
    return trimmed;
  }

  // If format is YYYY-MM-DD (standard SQL date string returned by backend API)
  if (/^\d{4}-\d{2}-\d{2}$/.test(trimmed)) {
    return `${trimmed}T00:00:00+05:30`;
  }

  // Try parsing with standard Date parser and emit full ISO string with UTC timezone
  const d = new Date(trimmed);
  if (isNaN(d.getTime())) {
    return DEFAULT_DATE;
  }

  return d.toISOString();
}

/**
 * Creates a BlogPosting Schema.org entity linked to the Organization publisher.
 * Valid for Google Article and Blog rich results.
 *
 * ============================================================================
 * GOOGLE RICH RESULTS REQUIREMENTS FOR BLOGPOSTING:
 * ============================================================================
 * 1. `headline`: Must accurately reflect article title (max 110 characters recommended).
 * 2. `image`: Absolute URL to high-resolution article cover image (min 1200px width recommended).
 * 3. `datePublished` & `dateModified`: Strict ISO-8601 formatted timestamps with timezone
 *    (e.g., "2026-06-23T00:00:00+05:30"). Managed via `formatIsoDateWithTimezone()`.
 * 4. `author` & `publisher`: Linked via `@id` to the site Organization entity (`#organization`)
 *    to preserve Google Knowledge Graph continuity.
 * 5. `mainEntityOfPage`: Points to the canonical URL of the blog post (`#webpage`).
 * 6. `schema-dts` Type Validation: Statically typed as `BlogPosting` to prevent typos
 *    in property names before compilation.
 *
 * @param blog - Dynamic blog detail object (from API or build-time pre-fetch cache)
 * @returns Type-safe Schema.org BlogPosting as `Thing`
 */
