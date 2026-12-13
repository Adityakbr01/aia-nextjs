import type { MetadataRoute } from "next";
import { SITE_NAME } from "@/seo/site";

/** Web app manifest (Next.js file convention) — served at /manifest.webmanifest. */
export default function manifest(): MetadataRoute.Manifest {
  return {
    name: SITE_NAME,
    short_name: "AIA",
    description:
      "Expert-led CIA, CFE, CAMS & CISA certification training by the Academy of Internal Audit.",
    id: "/",
    start_url: "/",
    scope: "/",
    display: "standalone",
    background_color: "#ffffff",
    theme_color: "#0F3652",
    lang: "en-IN",
    icons: [
      {
        src: "/android-chrome-192x192.png",
        sizes: "192x192",
        type: "image/png",
      },
      {
        src: "/android-chrome-512x512.png",
        sizes: "512x512",
        type: "image/png",
      },
      {
        src: "/apple-touch-icon.png",
        sizes: "180x180",
        type: "image/png",
      },
    ],
    related_applications: [],
    prefer_related_applications: false,
  };
}
