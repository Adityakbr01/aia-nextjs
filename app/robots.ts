import type { MetadataRoute } from "next";
import { SITE_ORIGIN } from "@/seo/site";

/**
 * Generated robots.txt. Rules mirror the production `public/robots.txt` from
 * the Vite site; the sitemap pointer stays at the canonical backend-owned
 * URL `https://aia.in.net/sitemap.xml`.
 *
 * PERMANENT RULE: the sitemap is owned and served server-side by the
 * Laravel/CRM backend only. This frontend must NOT generate, fetch, or serve
 * `sitemap.xml` (no `app/sitemap.ts`, no `getSitemap`) — see AGENTS.md
 * "Sitemap Ownership" and README "Sitemap: server-side pass-through".
 */
export default function robots(): MetadataRoute.Robots {
  return {
    rules: [
      {
        userAgent: "*",
        allow: ["/", "/webapi/public/assets/", "/webapi/public/assets/images/"],
        disallow: [
          "/webapi/public/assets/images/student_images/",
          "/webapi/",
          "/admin",
          "/dashboard",
          "/login",
          "/auth",
          "/api",
          "/*?s=*",
          "/*?*s=*",
          "/*%7Bsearch_term_string%7D*",
          "/*{search_term_string}*",
        ],
      },
    ],
    sitemap: `${SITE_ORIGIN}/sitemap.xml`,
    host: SITE_ORIGIN,
  };
}
