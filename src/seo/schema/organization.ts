/** Site entity schemas (Organization, LocalBusiness, WebSite) with stable `@id`s every other entity links to. */
import type { Thing } from "schema-dts";
import { SITE_LOGO, SITE_NAME, SITE_ORIGIN, SITE_PHONE } from "@/seo/site";

/** Root Organization entity representing Academy of Internal Audit */
export const organizationSchema: Thing = {
  "@type": "Organization",
  "@id": `${SITE_ORIGIN}#organization`,
  name: SITE_NAME,
  alternateName: ["AIA", "AIA Institute", "Academy of Internal Audit"],
  url: SITE_ORIGIN,
  logo: {
    "@type": "ImageObject",
    url: SITE_LOGO,
  },
  sameAs: [
    "https://www.facebook.com/academyofinternalaudit",
    "https://twitter.com/AcademyAudit",
    "https://www.instagram.com/academyofia/",
    "https://www.linkedin.com/company/academy-of-internal-audit",
    "https://in.pinterest.com/academyofia/",
    "https://www.youtube.com/@academyofia",
  ],
} as Thing;

/** LocalBusiness entity providing verified physical office address and phone */
export const localBusinessSchema: Thing = {
  "@type": "LocalBusiness",
  "@id": `${SITE_ORIGIN}#localbusiness`,
  name: `${SITE_NAME} HQ`,
  image: `${SITE_ORIGIN}/android-chrome-512x512.png`,
  telephone: SITE_PHONE,
  priceRange: "5000",
  url: SITE_ORIGIN,
  address: {
    "@type": "PostalAddress",
    streetAddress: "C826-828, Vipul Plaza, Sector-81",
    addressLocality: "Faridabad",
    addressRegion: "Delhi - NCR",
    postalCode: "121002",
    addressCountry: "IN",
  },
  parentOrganization: { "@id": `${SITE_ORIGIN}#organization` },
} as Thing;

/** WebSite entity declaration */
export const websiteSchema: Thing = {
  "@type": "WebSite",
  "@id": `${SITE_ORIGIN}#website`,
  url: SITE_ORIGIN,
  name: SITE_NAME,
  publisher: { "@id": `${SITE_ORIGIN}#organization` },
} as Thing;
