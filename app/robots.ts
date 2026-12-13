import type { MetadataRoute } from "next";
import { SITE_ORIGIN } from "@/seo/site";

/**
 * Generated robots.txt. Rules mirror the production `public/robots.txt` from
 * the Vite site; the sitemap pointer stays at the canonical backend-owned
 * URL `https://aia.in.net/sitemap.xml` (project rule: Laravel/CRM owns
 * sitemap data — see app/sitemap.ts, which renders only Laravel API data).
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
