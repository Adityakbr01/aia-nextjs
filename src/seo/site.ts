/**
 * Site-wide SEO constants — the single source of truth for brand identity,
 * the canonical origin, and canonical URL derivation.
 *
 * Every canonical link, Open Graph URL, sitemap entry, and Schema.org
 * `@id` is derived from here, so URLs can never drift between
 * http/https, trailing-slash, or www/non-www variants (a classic cause of
 * duplicate-content and split-authority problems).
 *
 * The origin defaults to production and can be overridden per environment
 * with `NEXT_PUBLIC_SITE_URL` (e.g. staging) — unset in production, so
 * canonicals/schemas keep pointing at https://aia.in.net.
 */

const DEFAULT_SITE_ORIGIN = "https://aia.in.net";

export const SITE_ORIGIN = (
  process.env.NEXT_PUBLIC_SITE_URL ?? DEFAULT_SITE_ORIGIN
).replace(/\/+$/, "");

export const SITE_NAME = "Academy of Internal Audit";
export const SITE_SHORT_NAME = "AIA";
export const SITE_LOGO =
  "https://aia.in.net/webapi/public/assets/images/web_images/new_logo.webp";
export const SITE_PHONE = "+91 93113 20114";
export const SITE_EMAIL = "support@aia.in.net";
export const DEFAULT_AUTHOR = "Academy of Internal Audit";
export const DEFAULT_PUBLISHER = "Academy of Internal Audit (AIA)";
export const SITE_LOCALE = "en_IN";

/**
 * Normalizes a route pathname to an absolute canonical URL.
 * All URLs are slash-free (`https://aia.in.net/about-aia`); the root
 * keeps its single slash (`https://aia.in.net/`).
 */
export function getCanonicalUrl(pathname: string): string {
  const cleanPath = pathname
    .replace(/^\/+/, "")
    .replace(/\/+$/, "")
    .split(/[?#]/)[0]
    .replace(/\/+$/, "");
  if (!cleanPath) return `${SITE_ORIGIN}/`;
  return `${SITE_ORIGIN}/${cleanPath}`;
}
