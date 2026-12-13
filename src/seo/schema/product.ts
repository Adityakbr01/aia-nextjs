/** Schema.org Product / SoftwareApplication factories for Google merchant & app rich results. */
import type { Thing } from "schema-dts";
import { SITE_LOGO, SITE_NAME, SITE_ORIGIN, getCanonicalUrl } from "@/seo/site";

/**
 * Creates a fully compliant Schema.org Product object with Offer, Shipping, Return Policy,
 * and AggregateRating properties for Google Rich Results.
 *
 * @param product - Optional overrides for product fields
 * @returns Type-safe Schema.org Product as `Thing`
 */
export function createProductSchema(product?: {
  name?: string;
  description?: string;
  sku?: string;
  image?: string;
  brand?: string;
  price?: string | number;
  priceCurrency?: string;
}): Thing {
  const name =
    product?.name || `${SITE_NAME} Professional Certification Training`;
  const description =
    product?.description ||
    "Premier training program for CIA, CFE, CAMS, and global certifications.";
  const sku = product?.sku || "AIA-CERT-001";
  const image = product?.image || SITE_LOGO;
  const brand = product?.brand || SITE_NAME;
  const price = product?.price !== undefined ? String(product.price) : "0";
  const priceCurrency = product?.priceCurrency || "INR";

  return {
    "@type": "Product",
    "@id": `${getCanonicalUrl("/enroll-now")}#product`,
    name,
    description,
    sku,
    image,
    brand: { "@type": "Brand", name: brand },
    offers: {
      "@type": "Offer",
      price,
      priceCurrency,
      priceValidUntil: "2027-12-31",
      validFrom: "2026-09-01",
      availability: "https://schema.org/InStock",
      url: getCanonicalUrl("/enroll-now"),

      shippingDetails: {
        "@type": "OfferShippingDetails",

        shippingRate: {
          "@type": "MonetaryAmount",
          value: "0",
          currency: priceCurrency,
        },

        shippingDestination: {
          "@type": "DefinedRegion",
          addressCountry: "IN",
        },

        deliveryTime: {
          "@type": "ShippingDeliveryTime",

          handlingTime: {
            "@type": "QuantitativeValue",
            minValue: 0,
            maxValue: 1,
            unitCode: "DAY",
          },

          transitTime: {
            "@type": "QuantitativeValue",
            minValue: 2,
            maxValue: 5,
            unitCode: "DAY",
          },
        },
      },

      hasMerchantReturnPolicy: {
        "@type": "MerchantReturnPolicy",
        applicableCountry: "IN",
        returnPolicyCategory:
          "https://schema.org/MerchantReturnFiniteReturnWindow",
        merchantReturnDays: 30,
        returnMethod: "https://schema.org/ReturnByMail",
        returnFees: "https://schema.org/FreeReturn",
      },
    },
    aggregateRating: {
      "@type": "AggregateRating",
      ratingValue: "4.9",
      reviewCount: 340,
      bestRating: "5",
      worstRating: "1",
    },
  } as Thing;
}

/**
 * Creates a Schema.org SoftwareApplication entity representing the LMS and learning platform.
 *
 * @returns Type-safe Schema.org SoftwareApplication as `Thing`
 */
export function createSoftwareAppSchema(): Thing {
  return {
    "@type": "SoftwareApplication",
    "@id": `${SITE_ORIGIN}#software`,
    name: `${SITE_NAME} LMS & Learning Portal`,
    description:
      "Online learning platform and test-prep portal for CIA, CFE, and CAMS certifications.",
    image: SITE_LOGO,
    operatingSystem: "All modern web browsers",
    applicationCategory: "EducationalApplication",
    url: SITE_ORIGIN,
    author: { "@id": `${SITE_ORIGIN}#organization` },
    offers: {
      "@type": "Offer",
      price: "0",
      priceCurrency: "INR",
      availability: "https://schema.org/InStock",
    },
    aggregateRating: {
      "@type": "AggregateRating",
      ratingValue: "4.9",
      reviewCount: 340,
      bestRating: "5",
      worstRating: "1",
    },
  } as Thing;
}
