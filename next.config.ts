import type { NextConfig } from "next";
import blogRedirects from "./src/routes/blog-redirects";

const legacyRedirects = [
  { source: "/become-cfe-in-just-30-days", destination: "/cfe-curriculum", permanent: true },
  { source: "/cia-challenge-prep-course", destination: "/cia-challenge-curriculum", permanent: true },
];

const blogRedirectEntries = Object.entries(blogRedirects).map(([source, destination]) => {
  // React-Router style "/x/*" suffix -> Next.js "/x/:path*"
  const nextSource = source.endsWith("/*") ? `${source.slice(0, -2)}/:path*` : source;
  return { source: nextSource, destination, permanent: true };
});

const nextConfig: NextConfig = {
  // Strict no-trailing-slash policy (project rule): every non-root URL is
  // canonical without a trailing slash; Next 308-redirects slashed variants.
  trailingSlash: false,
  experimental: {
    agentFeedback: true,
  },
  // Classic ISR model (fetch `next.revalidate` + segment `revalidate`) is used
  // for this migration instead of the Next 16 Cache Components model, matching
  // the Laravel-headless plan: CRM data refreshes every 60s per route.
  cacheComponents: false,
  partialPrefetching: false,
  images: {
    remotePatterns: [
      { protocol: "https", hostname: "aia.in.net", pathname: "/webapi/**" },
      { protocol: "https", hostname: "www.aia.in.net", pathname: "/webapi/**" },
    ],
  },
  async redirects() {
    return [...legacyRedirects, ...blogRedirectEntries];
  },
  turbopack: {
    rules: {
      "*.css": {
        loaders: ["@tailwindcss/turbopack"],
        as: "*.css",
      },
    },
  },
};

export default nextConfig;
