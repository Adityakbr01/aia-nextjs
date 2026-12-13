import { getBannerSet } from "@/lib/api-server";
import { setBannerForSlug } from "@/config/bannerData";

/**
 * ISR-fetches the hero banner for `slug`, seeds the shared banner cache so
 * the legacy `HomeHero` renders the real first slide during SSR, preloads
 * that LCP image, and emits the `window.__SSG_BANNERS__` snapshot the client
 * hero reads on hydration (same mechanism as the old Vite prerenderer).
 */
export default async function BannerScript({ slug }: { slug?: string | null }) {
  if (!slug) return null;
  const set = await getBannerSet(slug);
  if (!set) return null;

  setBannerForSlug(slug, set);

  const payload = JSON.stringify({ [slug]: set }).replace(/</g, "\\u003c");
  const firstSlide = set.slides?.[0];

  return (
    <>
      {firstSlide?.imageUrl ? (
        <link rel="preload" as="image" href={firstSlide.imageUrl} fetchPriority="high" precedence="high" />
      ) : null}
      <script
        dangerouslySetInnerHTML={{ __html: `window.__SSG_BANNERS__=${payload};` }}
      />
    </>
  );
}
